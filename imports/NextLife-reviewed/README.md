# nextlife

Core backend infrastructure, open-source integrations and shared deployment assets for the NextLife platform.

## NextLog

NextLog; audit kayıtlarını, uygulama loglarını, developer hatalarını ve
güvenlik olaylarını merkezi olarak sunar. Angular ekranı `/nextlog` route'unda
çalışır ve `nextlog.view` yetkisiyle korunur.

```text
NextID -> POST /api/audit-events -> nextlog-core -> PostgreSQL
NextLife /api/nextlog/* -> nextlife-proxy -> nextlog-core /api/*
```

Yerel core profili:

```bash
docker compose --profile core up -d --build \
  nextlog-db nextlog-core nextlife-frontend nextlife-proxy
```

```text
Frontend: https://nextlife.harran.edu.tr/nextlog
Backend:  http://localhost:8100
Health:   http://localhost:8100/actuator/health
Swagger:  http://localhost:8100/swagger-ui.html
```

Varsayılan geliştirme realm'i `harranuniversity` değeridir. NextID,
`NEXTLOG_AUDIT_URL=http://nextlog-core:8095/api/audit-events` adresine
`NEXTLOG_MODULE=nextid` ile olay gönderir. Ingest güvenliği açık olduğunda iki
servis aynı `NEXTLOG_INGEST_API_KEY` yapılandırmasını kullanmalıdır; gerçek
anahtar repoya yazılmamalıdır.

## Repository Strategy

NextLife platform orchestration and the active Angular frontend are maintained
in this repository.

| Repository | Visibility | Purpose |
|---|---:|---|
| [`muratdelen/NextLife`](https://github.com/muratdelen/NextLife) | Public | Docker Compose orchestration, active Angular frontend, NextID/SSO integrations, shared themes and deployment documentation |

The active frontend source is located at:

```text
/Users/muratdelen/Documents/NETXLIFE/NextLife/frontend
```

`NextLife` must not contain customer data or production secrets.

## NextID Realm Standard

All NextLife integrations must target the `harranuniversity` realm.

Default local URLs:

```text
NextID admin console:
https://login.harran.edu.tr/admin/master/console/#/harranuniversity

Public issuer URL:
https://login.harran.edu.tr/realms/harranuniversity

Internal Docker issuer URL:
http://nextid:8080/realms/harranuniversity
```

Environment variables:

```env
NEXTID_REALM=harranuniversity
NEXTID_PUBLIC_URL=https://login.harran.edu.tr
NEXTID_ADMIN_CONSOLE_URL=https://login.harran.edu.tr/admin/master/console/#/harranuniversity
NEXTID_PUBLIC_ISSUER_URL=https://login.harran.edu.tr/realms/harranuniversity
NEXTID_INTERNAL_ISSUER_URL=http://nextid:8080/realms/harranuniversity
```

NextLife applications, users, clients, groups and roles are created under the `harranuniversity` realm.

## NextID

NextID, NextLife uygulamaları için merkezi kimlik ve erişim yönetimi dağıtımıdır. Temel `core` profili NextID ile birlikte merkezi denetim kayıtlarını alan NextLog servisini de çalıştırır.

### Bileşenler

- `nextid-core`: Kimlik, oturum ve yetkilendirme servisi
- `nextid-db`: PostgreSQL veritabanı
- `nextlog-core`: NextID olaylarını alan merkezi log ve denetim servisi
- `nextlog-db`: NextLog PostgreSQL veritabanı
- `themes/nextid`: NextId kullanıcı arayüzü teması

### Yerel Çalıştırma

Yerel domaini işletim sistemine tanıtın. `/etc/hosts` dosyasına aşağıdaki
satırı kullanıcı yetkinizle ekleyin; proje sistem dosyasını otomatik değiştirmez:

```text
127.0.0.1 nextlife.harran.edu.tr
127.0.0.1 login.harran.edu.tr
127.0.0.1 nextdocs.harran.edu.tr
127.0.0.1 nextstorage.harran.edu.tr
127.0.0.1 nextstorage-console.harran.edu.tr
```

```bash
cp .env.example .env
# harranuniversity realm değerleri .env.example içinde varsayılan olarak gelir.
docker compose --profile core up -d
```

NextLife Angular paneli `https://nextlife.harran.edu.tr` adresinde çalışır.
NextID varsayılan olarak `http://localhost:8080`, NextLog API ise
`http://localhost:8100/api/audit-events` adresinde çalışır.

### Frontend Geliştirme ve Güncelleme

Frontend kaynak kodları doğrudan `NextLife/frontend` klasöründedir.
Docker Compose içindeki `nextlife-frontend` servisi bu klasörü build context
olarak kullanır:

```bash
cd /Users/muratdelen/Documents/NETXLIFE/NextLife/frontend
npm install
npm run build
```

Frontend değişikliklerini çalışan ortama aktarmak için:

```bash
cd /Users/muratdelen/Documents/NETXLIFE/NextLife
docker compose --profile core up -d --build nextlife-frontend
```

Bu komut Angular uygulamasını `NextLife/frontend` kaynaklarından yeniden
derler ve `nextlife-frontend` container'ını yeni image ile oluşturur. Reverse
proxy `nextlife-proxy`, HTTPS trafiğini bu container'a yönlendirir.

Servis durumunu kontrol etmek için:

```bash
docker compose ps nextlife-frontend nextlife-proxy
docker compose logs --tail=100 nextlife-frontend
```

NextLog image'ı varsayılan olarak kardeş `NextLog-Core/backend` deposundan
yerel olarak derlenir. Dizin yapısı farklıysa `.env` içindeki
`NEXTLOG_BUILD_CONTEXT` değerini NextLog backend dizinine ayarlayın.

## NextDocs ve NextStorage

`docs` profili NextDocs, NextStorage API ve NextStorage Console servislerini
birlikte ayağa kaldırır. NextDocs, NextID üzerinden merkezi giriş kullanır;
lokal kullanıcı/şifre girişi devre dışı bırakılabilir. NextStorage API ise S3
uyumlu MinIO endpoint'i olarak kalır.

```bash
cd /Users/muratdelen/Documents/NETXLIFE/NextLife
docker compose --profile core --profile docs up -d
```

Public geliştirme URL'leri:

```text
NextDocs:              https://nextdocs.harran.edu.tr/
NextStorage API:       https://nextstorage.harran.edu.tr/
NextStorage Console:   https://nextstorage-console.harran.edu.tr/login
NextLife Docs ekranı:  https://nextlife.harran.edu.tr/nextdocs
```

NextID bootstrap script'i `nextdocs`, `nextstorage-console` ve
`nextstorage-api` client'larını, realm rollerini, grup hiyerarşisini ve token
mapper'larını idempotent olarak oluşturur:

```bash
chmod +x scripts/nextid/bootstrap-nextdocs-nextstorage.sh
KEYCLOAK_ADMIN_PASSWORD=change_me scripts/nextid/bootstrap-nextdocs-nextstorage.sh
```

Gerçek client secret değerleri yalnızca local `.env` dosyasında tutulmalıdır.
Örnek dosyalarda `change_me` kalır.

### NextDocs OIDC

NextDocs, `PAPERLESS_SOCIALACCOUNT_PROVIDERS` ile NextID OpenID Connect
provider'ını kullanır. Discovery container içinden
`http://nextid:8080/realms/harranuniversity/.well-known/openid-configuration`
üzerinden yapılır; Keycloak authorization ve token endpoint'leri public
issuer olan `https://login.harran.edu.tr` değerini ilan eder.

Self-signed yerel sertifika nedeniyle NextDocs container'ı
`./certs/local-harran.crt` dosyasını `/etc/ssl/certs/local-harran.crt`
olarak mount eder ve `REQUESTS_CA_BUNDLE` / `SSL_CERT_FILE` değerleriyle
token exchange sırasında `login.harran.edu.tr` sertifikasına güvenir.

Mevcut NextDocs kullanıcıları NextID ile aynı e-posta/kullanıcı adına sahipse
signup ekranına düşmemeleri için provider ayarında
`email_authentication=true` ve `verified_email=true` kullanılır.

### NextStorage Yetkileri

NextStorage yetkileri NextID realm rolleri ve grup üyelikleriyle modellenir.
Önemli roller:

| Rol | Kullanım |
|---|---|
| `nextstorage.api.admin` | API yönetimi |
| `nextstorage.console.admin` | Console yönetimi |
| `nextstorage.object.upload` | Nesne yükleme |
| `nextstorage.object.view` | Nesne görüntüleme |
| `nextstorage.object.download` | Nesne indirme |
| `nextstorage.object.delete` | Nesne silme |

Console erişimi özellikle sınırlandırılmıştır:

```text
/system/superadmins
/apps/appsuperadmins
/apps/nextstorage/console-admins
/apps/nextstorage/consoleAdmin
```

`/system/admins` grubu NextDocs admin ve NextStorage API admin yetkisi alır,
ama Console admin yetkisi almaz.

MinIO OIDC için `nextstorage-console` client'ı `policy` claim'i üretir.
`/apps/nextstorage/consoleAdmin` grup adı token'a kısa grup adı olarak
aktarılır ve MinIO tarafında `role_policy=consoleAdmin` ile eşleşir.

> Not: Mevcut `ghcr.io/muratdelen/nextstorage-core:latest` image'ı MinIO
> server tarafında OIDC rolünü yükler (`IAM Roles: arn:minio...`), ancak
> gömülü Console API halen `loginStrategy=form` döndürür. Bu nedenle browser
> üzerinden otomatik NextID Console girişi için OIDC destekli bir Console build'i
> veya ayrı bir web-identity bridge gerekir. API/STS tarafındaki NextID policy
> altyapısı hazırdır.

Bucket initialization ana `docs` profilinden ayrıdır; yalnızca gerektiğinde
çalıştırılır:

```bash
docker compose --profile storage-init up nextstorage-init
```

## Platform Mimarisi

NextLife; bağımsız geliştirilebilen iş modüllerini, ortak platform servislerini, olay altyapısını, dağıtım bileşenlerini ve temaları tek bir monorepo altında düzenler.

```text
NextLife/
├── frontend/    # Aktif NextLife Angular uygulaması
├── apps/        # İş ve ürün modülleri
├── gateway/     # API ağ geçidi
├── tenant/      # Çok kiracılı yapı yönetimi
├── event-bus/   # Kafka ve RabbitMQ altyapısı
├── config/      # Merkezi yapılandırma
├── infra/       # Veritabanı, depolama, proxy ve izleme
├── themes/      # Ortak ve modüle özel temalar
├── docs/        # Mimari, modül, dağıtım ve API belgeleri
└── scripts/     # Operasyon ve geliştirme otomasyonları
```

### Uygulama Modülleri

- `NextID`: Kimlik doğrulama, oturum ve erişim yönetimi
- `NextRole`: Rol, yetki ve erişim politikaları
- `NextOrg`: Kurum ve organizasyon hiyerarşileri
- `NextPerson`: Kişi profilleri ve yaşam döngüsü
- `NextApproval`: Kurumsal onay süreçleri
- `NextTask`: Görev atama ve takip
- `NextVote`: Oylama, anket ve sonuç yönetimi
- `NextForm`: Dinamik form ve veri toplama
- `NextDocs`: Belge oluşturma ve yaşam döngüsü
- `NextStorage`: Dosya ve nesne depolama
- `NextArchive`: Uzun süreli saklama ve arşiv politikaları
- `NextKnowledge`: Kurumsal bilgi tabanı
- `NextData`: Veri alma, dönüştürme ve kataloglama
- `NextSearch`: İndeksleme ve platform araması
- `NextView`: Veri görünümleri ve panolar
- `NextReport`: Rapor tasarımı ve dağıtımı
- `NextFlow`: İş akışı ve süreç yürütme
- `NextMessage`: Kullanıcı ve uygulama mesajlaşması
- `NextNotify`: Çok kanallı bildirim yönetimi
- `NextAI`: Yapay zeka servisleri ve akıllı özellikler
- `NextIntegration`: Harici sistem entegrasyonları
- `NextDeveloper`: Geliştirici portalı ve servis kataloğu
- `NextLog`: Merkezi log toplama ve sorgulama
- `NextAudit`: Denetim izi ve uyumluluk kayıtları
- `NextMonitor`: Metrik, alarm ve servis sağlığı

### NextRole

NextRole; kullanıcıların ve grupların hangi NextLife uygulamalarına hangi rol
ve yetki kaynağı üzerinden eriştiğini gösterir. `/nextrole` ekranında kullanıcı
ve grup yetki haritaları, doğrudan ve grup kaynaklı roller, riskli yetkiler,
gerekçeli yetki verme/kaldırma işlemleri ve audit geçmişi bulunur.

Mevcut sürüm NextID `harranuniversity` realm'iyle gerçek zamanlı çalışır.
`nextrole-core`, kullanıcı bearer token'ını
`https://login.harran.edu.tr/realms/harranuniversity` issuer ve realm JWKS
anahtarlarıyla doğrular; kullanıcı, grup, realm rolü ve client rolü verilerini
NextID Admin API'sinden okur. Yetki atama ve kaldırma işlemleri NextID'ye
yazılır, gerekçeli audit olayı NextLog'a gönderilir. Frontend
`features.nextRoleMock: false` ayarıyla `/api/nextrole/*` uçlarını kullanır.
Ayrıntılı plan için [NextRole Backend Roadmap](docs/nextrole-roadmap.md)
belgesine bakın.

## Açık Kaynak ve Repo Haritası

NextLife dağıtımları mümkün olduğunda `muratdelen/Next*-Core` repolarından üretilen GHCR imajlarını kullanır. Bu repoların dayandığı upstream projelerin lisans, telif ve bildirim dosyaları korunmalıdır.

| NextLife modülü | NextLife GitHub reposu | Kaynak açık kaynak proje | Kullanım |
|---|---|---|---|
| NextID | [muratdelen/NextID-Core](https://github.com/muratdelen/NextID-Core) | [Keycloak](https://github.com/keycloak/keycloak) | Merkezi kimlik, oturum, OIDC ve yetkilendirme altyapısı |
| NextApproval | [muratdelen/NextApproval-Core](https://github.com/muratdelen/NextApproval-Core) | [Flowable](https://github.com/flowable/flowable-engine) | Onay ve BPM süreç motoru |
| NextSearch | [muratdelen/NextSearch-Core](https://github.com/muratdelen/NextSearch-Core) | [OpenSearch](https://github.com/opensearch-project/OpenSearch) | Arama, indeksleme ve log sorgulama altyapısı |
| NextTask | [muratdelen/NextTask-Core](https://github.com/muratdelen/NextTask-Core) | [OpenProject](https://github.com/opf/openproject) | Görev, proje ve iş paketi yönetimi |
| NextVote | [muratdelen/NextVote-Core](https://github.com/muratdelen/NextVote-Core) | [Helios Voting](https://github.com/benadida/helios-server) | Güvenli oylama ve sonuç yönetimi |
| NextForm | [muratdelen/NextForm-Core](https://github.com/muratdelen/NextForm-Core) | [Form.io](https://github.com/formio/formio) | Form tasarımı ve veri toplama |
| NextDocs | [muratdelen/NextDocs-Core](https://github.com/muratdelen/NextDocs-Core) | [Paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | Belge alma, sınıflandırma ve arşivleme |
| NextStorage | [muratdelen/NextStorage-Core](https://github.com/muratdelen/NextStorage-Core) | [MinIO](https://github.com/minio/minio) | S3 uyumlu nesne ve dosya depolama |
| NextView | [muratdelen/NextView-Core](https://github.com/muratdelen/NextView-Core) | [Apache Superset](https://github.com/apache/superset) | Analitik görünümler, grafikler ve panolar |
| NextFlow | [muratdelen/NextFlow-Core](https://github.com/muratdelen/NextFlow-Core) | [ThingsBoard](https://github.com/thingsboard/thingsboard) | Olay, kural zinciri ve süreç akışları |
| NextMessage | [muratdelen/NextMessage-Core](https://github.com/muratdelen/NextMessage-Core) | [Mattermost](https://github.com/mattermost/mattermost) | Kurumsal mesajlaşma ve iş birliği |
| NextAI | [muratdelen/NextAI-Core](https://github.com/muratdelen/NextAI-Core) | [Open WebUI](https://github.com/open-webui/open-webui) | Yapay zeka kullanıcı arayüzü ve model erişimi |
| NextDeveloper | [muratdelen/NextDeveloper-Core](https://github.com/muratdelen/NextDeveloper-Core) | [Backstage](https://github.com/backstage/backstage) | Geliştirici portalı ve servis kataloğu |

## Yerel Erişim Linkleri

Bu linkler Docker Compose ile yerel makinede çalışan geliştirme ortamı içindir.

| Uygulama | Yerel link | Not |
|---|---|---|
| NextLife | [http://nextlife.harran.edu.tr](http://nextlife.harran.edu.tr) | Angular platform paneli |
| NextID | [http://localhost:8080](http://localhost:8080) | Keycloak / NextID |
| NextID Admin Console | [http://localhost:8080/admin/master/console/#/harranuniversity](http://localhost:8080/admin/master/console/#/harranuniversity) | Realm: `harranuniversity` |
| NextLog API | [http://localhost:8100/api/audit-events](http://localhost:8100/api/audit-events) | Merkezi log ve denetim API'si |
| NextSearch OpenSearch | [http://localhost:9200](http://localhost:9200) | OpenSearch API |
| NextSearch Dashboards | [http://localhost:5601](http://localhost:5601) | OpenSearch arayüzü |
| NextTask | [http://localhost:8091](http://localhost:8091) | OpenProject |
| NextVote | [http://localhost:8092](http://localhost:8092) | Helios Voting |
| NextForm | [http://localhost:8093](http://localhost:8093) | Form.io |
| NextDocs | [http://localhost:8094](http://localhost:8094) | Paperless-ngx |
| NextApproval | [http://localhost:8095](http://localhost:8095) | Flowable |
| NextMessage | [http://localhost:8096](http://localhost:8096) | Mattermost |
| NextMessage UI | [http://localhost:8086](http://localhost:8086) | NextLife özel mesaj arayüzü |
| NextView | [http://localhost:8088](http://localhost:8088) | Apache Superset |
| NextAI | [http://localhost:8097](http://localhost:8097) | Open WebUI |
| NextDeveloper | [http://localhost:8098](http://localhost:8098) | Backstage |
| NextFlow-Core | [http://localhost:8099](http://localhost:8099) | ThingsBoard |
| NextStorage API | [http://localhost:9000](http://localhost:9000) | MinIO API |
| NextStorage Console | [http://localhost:9001](http://localhost:9001) | MinIO yönetim paneli |
| NextLife Templates | [http://localhost:8087](http://localhost:8087) | Ortak tema/demo hub |
| Mailpit | [http://localhost:8025](http://localhost:8025) | Test e-posta arayüzü |
| RabbitMQ Management | [http://localhost:15672](http://localhost:15672) | RabbitMQ panel |
| Ollama API | [http://localhost:11434](http://localhost:11434) | Yerel AI model API |

## GitHub Repo Linkleri

| Uygulama | GitHub |
|---|---|
| NextLife | [github.com/muratdelen/NextLife](https://github.com/muratdelen/NextLife) |
| NextLife Private | `github.com/muratdelen/NextLife` |
| NextID-Core | [github.com/muratdelen/NextID-Core](https://github.com/muratdelen/NextID-Core) |
| NextApproval-Core | [github.com/muratdelen/NextApproval-Core](https://github.com/muratdelen/NextApproval-Core) |
| NextSearch-Core | [github.com/muratdelen/NextSearch-Core](https://github.com/muratdelen/NextSearch-Core) |
| NextTask-Core | [github.com/muratdelen/NextTask-Core](https://github.com/muratdelen/NextTask-Core) |
| NextVote-Core | [github.com/muratdelen/NextVote-Core](https://github.com/muratdelen/NextVote-Core) |
| NextForm-Core | [github.com/muratdelen/NextForm-Core](https://github.com/muratdelen/NextForm-Core) |
| NextDocs-Core | [github.com/muratdelen/NextDocs-Core](https://github.com/muratdelen/NextDocs-Core) |
| NextStorage-Core | [github.com/muratdelen/NextStorage-Core](https://github.com/muratdelen/NextStorage-Core) |
| NextView-Core | [github.com/muratdelen/NextView-Core](https://github.com/muratdelen/NextView-Core) |
| NextFlow-Core | [github.com/muratdelen/NextFlow-Core](https://github.com/muratdelen/NextFlow-Core) |
| NextMessage-Core | [github.com/muratdelen/NextMessage-Core](https://github.com/muratdelen/NextMessage-Core) |
| NextAI-Core | [github.com/muratdelen/NextAI-Core](https://github.com/muratdelen/NextAI-Core) |
| NextDeveloper-Core | [github.com/muratdelen/NextDeveloper-Core](https://github.com/muratdelen/NextDeveloper-Core) |

## NextLife Tarafından Geliştirilecek Özel Ürün Katmanı

Aşağıdaki servisler ve iş kuralları private `muratdelen/NextLife` deposunda geliştirilecektir:

- NextLife özel uygulama kabuğu
- NextRole özel yetki yönetimi
- NextOrg kurum/organizasyon modeli
- NextPerson kişi ve profil yönetimi
- NextAudit denetim ve uyumluluk katmanı
- NextReport özel raporlama katmanı
- NextIntegration harici sistem bağlayıcıları
- Kuruma özel süreç, veri modeli, ekran ve iş mantıkları

`NextLife` bu özel katmanı barındırmaz. Yalnızca açık kaynak uygulamaların NextID ile entegre edilmesi, Docker profilleri, tema standardı ve ortak dokümantasyonu içerir.

## Docker Profiles

Temel servisleri çalıştırmak için:

```bash
docker compose --profile core up -d
```

Modülleri ayrı ayrı çalıştırmak için:

```bash
docker compose --profile search up -d
docker compose --profile task up -d
docker compose --profile vote up -d
docker compose --profile form up -d
docker compose --profile docs up -d
docker compose --profile storage up -d
docker compose --profile flow up -d
docker compose --profile flow-core up -d
docker compose --profile message up -d
docker compose --profile view up -d
docker compose --profile ai up -d
docker compose --profile developer up -d
docker compose --profile templates up -d
```

Core ile birlikte etkinleştirilmiş tüm modül servislerini çalıştırmak için:

```bash
docker compose --profile core --profile all up -d
```

Bu komut temel altyapı kapsamında NextID, NextLog ve bunların PostgreSQL veritabanlarını da başlatır. NextID denetim olaylarını Docker ağı üzerinden `nextlog-core:8095` adresine gönderir.

Tüm servisleri aynı anda çalıştırmak yüksek RAM ve CPU kullanabilir.

Modül imajları ilgili `muratdelen/Next*-Core` GitHub repolarındaki Actions akışlarıyla `ghcr.io/muratdelen/next*-core:latest` altında yayımlanır.
