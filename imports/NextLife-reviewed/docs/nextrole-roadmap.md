# NextRole Backend Roadmap

## Amaç

NextRole; kullanıcı, grup, rol, uygulama ve etkili izin ilişkilerini tek bir
merkezden görünür ve yönetilebilir hale getirir. İlk hedef, mevcut frontend
MVP'sinin kullandığı sözleşmeyi gerçek bir `nextrole-core` servisine taşımak;
ikinci hedef ise yüksek riskli atamalar için onay, süre ve denetim politikaları
uygulamaktır.

## NextID İlişkisi

- Kimlik doğrulama ve kullanıcı oturumu NextID tarafından sağlanır.
- Realm standardı `harranuniversity` olarak kalır.
- NextRole, NextID yönetim API'sine ayrı bir confidential service account ile
  bağlanır.
- Service account yalnızca ihtiyaç duyduğu kullanıcı, grup, client ve rol
  görüntüleme/yönetme izinlerini alır.
- Client secret yalnızca ortam değişkeni veya secret manager üzerinden
  sağlanır; repoya yazılmaz.
- NextID/Keycloak realm rolleri, client rolleri ve grup üyelikleri NextRole'un
  etkili yetki haritasına dönüştürülür.

## Yetki Kaynakları

- `DIRECT`: Kullanıcıya veya hedef gruba doğrudan atanmış rol.
- `GROUP`: Kullanıcının grup üyeliği üzerinden kazandığı rol.
- `CLIENT`: Bir OpenID Connect client'ına ait client role.
- `SYSTEM`: NextLife platformu tarafından hesaplanan veya korunan sistem rolü.

## Risk Seviyeleri

- `LOW`: Standart uygulama kullanımı ve salt okunur erişim.
- `MEDIUM`: Kurumsal veri, rapor veya audit görüntüleme erişimi.
- `HIGH`: Kullanıcı, grup, rol veya uygulama yönetimi.
- `CRITICAL`: Platform geneli yönetim, süper yönetici veya güvenlik politikası
  değiştirme erişimi.

`HIGH` ve `CRITICAL` roller riskli olarak işaretlenir. `CRITICAL` roller,
platform yöneticisi rolleri ve görev ayrılığı politikasını ihlal eden
kombinasyonlar onay akışına gönderilir. Onay tamamlanmadan NextID üzerinde
atama yapılmaz.

## Veritabanı Tabloları

| Tablo | Amaç |
|---|---|
| `nr_applications` | NextLife uygulama kataloğu ve NextID client eşlemesi |
| `nr_roles` | Rol kodu, uygulama, risk ve onay politikası |
| `nr_role_permissions` | Rol ile etkili permission ilişkileri |
| `nr_assignments` | Kullanıcı/grup rol atamaları, kaynak ve süre |
| `nr_assignment_approvals` | Bekleyen, onaylanan ve reddedilen talepler |
| `nr_assignment_reasons` | Atama/kaldırma gerekçesi ve işlem bağlamı |
| `nr_sync_runs` | NextID senkronizasyon çalışmaları ve sonuçları |
| `nr_audit_outbox` | NextLog'a güvenilir gönderim için audit outbox kayıtları |

Kullanıcılar ve gruplar NextID'nin sahibi olduğu veriler olarak kalır.
NextRole yalnızca gerekli kimlikleri ve eşleme bilgilerini saklar.

## API Sözleşmesi

- `GET /api/nextrole/summary`
- `GET /api/nextrole/users/search?query=`
- `GET /api/nextrole/users/{id}/permission-map`
- `GET /api/nextrole/groups`
- `GET /api/nextrole/groups/{id}/permission-map`
- `GET /api/nextrole/roles`
- `GET /api/nextrole/applications`
- `POST /api/nextrole/assignments`
- `DELETE /api/nextrole/assignments/{id}`
- `GET /api/nextrole/audit-events`

Atama ve kaldırma işlemlerinde gerekçe zorunludur. API idempotency anahtarı,
optimistic locking ve yetki kontrolü uygulamalıdır. Frontend `nextRoleMock`
özelliği kapatıldığında aynı sözleşmeye `ApiClient` üzerinden bağlanır.

## NextLog Audit Entegrasyonu

NextRole aşağıdaki olayları NextLog'a gönderir:

- `ROLE_ASSIGNMENT_REQUESTED`
- `ROLE_ASSIGNED`
- `ROLE_ASSIGNMENT_APPROVED`
- `ROLE_ASSIGNMENT_REJECTED`
- `ROLE_REVOKED`
- `ROLE_EXPIRED`
- `PERMISSION_MAP_VIEWED`
- `NEXTID_SYNC_COMPLETED`
- `NEXTID_SYNC_FAILED`

Audit kaydı aktör, hedef, rol, kaynak, risk, gerekçe, onay bilgisi, request ID
ve correlation ID içermelidir. Gönderim `nr_audit_outbox` üzerinden tekrar
denenebilir olmalıdır.

## Docker Compose

Sonraki aşamada aşağıdaki servisler eklenir:

```yaml
nextrole-db:
  image: postgres:17
  environment:
    POSTGRES_DB: ${NEXTROLE_DB_NAME:-nextrole}
    POSTGRES_USER: ${NEXTROLE_DB_USER:-nextrole}
    POSTGRES_PASSWORD: ${NEXTROLE_DB_PASSWORD}

nextrole-core:
  build:
    context: ${NEXTROLE_BUILD_CONTEXT:-../NextRole-Core/backend}
  environment:
    SPRING_DATASOURCE_URL: jdbc:postgresql://nextrole-db:5432/${NEXTROLE_DB_NAME:-nextrole}
    NEXTROLE_ISSUER_URI: https://login.harran.edu.tr/realms/harranuniversity
    NEXTROLE_NEXTID_URL: http://nextid:8080
    NEXTROLE_NEXTID_CLIENT_ID: nextrole-core
    NEXTROLE_NEXTID_CLIENT_SECRET: ${NEXTROLE_NEXTID_CLIENT_SECRET}
    NEXTROLE_NEXTLOG_URL: http://nextlog-core:8095/api/audit-events
    NEXTROLE_NEXTLOG_API_KEY: ${NEXTROLE_NEXTLOG_API_KEY}
```

Parolalar ve client secret değerleri `.env.example` içinde yalnızca açıklayıcı
placeholder olarak yer alır. Gerçek değerler repoya eklenmez.

## Uygulama Sırası

İlk gerçek entegrasyon adaptörü `services/nextrole-core` altında devreye
alınmıştır. Bu servis NextID Admin API verisini doğrudan sunar ve NextLog'a
gerekçeli audit olayı gönderir. Kalıcı süreli atama, onay ve outbox özellikleri
için aşağıdaki veritabanlı aşamalar devam eder.

1. Kalıcı veritabanı gerektiren özellikler için Spring Boot `nextrole-core`
   ve Flyway tablolarını oluştur.
2. NextID service account ve en az yetki rol setini tanımla.
3. Salt okunur katalog ve permission-map endpointlerini tamamla.
4. Atama/kaldırma transaction'larını ve zorunlu gerekçeyi uygula.
5. NextLog outbox entegrasyonunu ekle.
6. `HIGH`/`CRITICAL` roller için onay akışını uygula.
7. Docker Compose proxy ve healthcheck yapılandırmasını ekle.
8. Frontend `nextRoleMock` değerini `false` yaparak entegrasyon testlerini çalıştır.
