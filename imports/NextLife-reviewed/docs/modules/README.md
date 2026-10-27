# NextLife Modül Kataloğu

Bu belge NextLife mimarisindeki 25 kullanıcı modülü ile 5 platform altyapı
bileşeninin kaynak ve geliştirme durumunu gösterir.

## Kaynak Türleri

- **Açık kaynak tabanlı:** Upstream açık kaynak proje, NextLife uyarlaması için
  `muratdelen/Next*-Core` reposuna alınır ve mümkün olduğunda GHCR imajı bu
  repodan üretilir.
- **Doğrudan açık kaynak servis:** Proje fork edilmeden resmi container imajı
  veya paketi NextLife tarafından altyapı bağımlılığı olarak kullanılır.
- **Özgün NextLife geliştirmesi:** İş kuralları ve servis kodu NextLife
  tarafından geliştirilecektir. Açık kaynak altyapı bağımlılıkları kullanılabilir.

## Kimlik ve Organizasyon

| No | Modül | Amaç | Kaynak ve repo durumu |
|---:|---|---|---|
| 1 | **NextID** | Kimlik yönetimi, SSO, MFA | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextID-Core](https://github.com/muratdelen/NextID-Core). Upstream: [Keycloak](https://github.com/keycloak/keycloak). |
| 2 | **NextRole** | Rol ve yetki yönetimi | **Özgün NextLife geliştirmesi.** Repo: [muratdelen/NextRole-Core](https://github.com/muratdelen/NextRole-Core). NextID ile merkezi yetkilendirme entegrasyonu kuracaktır. |
| 3 | **NextOrg** | Organizasyon yapısı yönetimi | **Özgün NextLife geliştirmesi.** Repo: [muratdelen/NextOrg-Core](https://github.com/muratdelen/NextOrg-Core). |
| 4 | **NextPerson** | Kişi, öğrenci, personel ve kullanıcı profilleri | **Özgün NextLife geliştirmesi.** Repo: [muratdelen/NextPerson-Core](https://github.com/muratdelen/NextPerson-Core). |

## Süreç Yönetimi

| No | Modül | Amaç | Kaynak ve repo durumu |
|---:|---|---|---|
| 5 | **NextApproval** | Onay ve karar süreçleri | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextApproval-Core](https://github.com/muratdelen/NextApproval-Core). Upstream: [Flowable](https://github.com/flowable/flowable-engine). |
| 6 | **NextTask** | Görev ve iş takip sistemi | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextTask-Core](https://github.com/muratdelen/NextTask-Core). Upstream: [OpenProject](https://github.com/opf/openproject). |
| 7 | **NextVote** | Oylama ve seçim sistemi | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextVote-Core](https://github.com/muratdelen/NextVote-Core). Upstream: [Helios Voting](https://github.com/benadida/helios-server). |
| 8 | **NextForm** | Form, anket ve veri toplama sistemi | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextForm-Core](https://github.com/muratdelen/NextForm-Core). Upstream: [Form.io](https://github.com/formio/formio). |

## Belge ve Bilgi Yönetimi

| No | Modül | Amaç | Kaynak ve repo durumu |
|---:|---|---|---|
| 9 | **NextDocs** | Doküman yönetimi | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextDocs-Core](https://github.com/muratdelen/NextDocs-Core). Upstream: [Paperless-ngx](https://github.com/paperless-ngx/paperless-ngx). |
| 10 | **NextStorage** | Dosya ve nesne depolama | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextStorage-Core](https://github.com/muratdelen/NextStorage-Core). Upstream: [MinIO](https://github.com/minio/minio). Resmi MinIO imajı NextLife GHCR alanında yeniden yayımlanır. |
| 11 | **NextArchive** | Dijital arşiv ve saklama yönetimi | **Özgün NextLife geliştirmesi.** Şimdilik [muratdelen/NextLife](https://github.com/muratdelen/NextLife) içindeki modül alanında planlanmaktadır. |
| 12 | **NextKnowledge** | Kurumsal bilgi bankası ve wiki | **Özgün NextLife geliştirmesi.** Şimdilik NextLife içindeki modül alanında planlanmaktadır. |

## Veri ve Analitik

| No | Modül | Amaç | Kaynak ve repo durumu |
|---:|---|---|---|
| 13 | **NextData** | Veri yönetimi ve büyük veri altyapısı | **Özgün NextLife geliştirmesi.** Veri altyapısı için açık kaynak servisler kullanılabilir; ayrı çekirdek repo henüz belirlenmemiştir. |
| 14 | **NextSearch** | Kurumsal arama motoru | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextSearch-Core](https://github.com/muratdelen/NextSearch-Core). Upstream: [OpenSearch](https://github.com/opensearch-project/OpenSearch). |
| 15 | **NextView** | Dashboard ve veri görselleştirme | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextView-Core](https://github.com/muratdelen/NextView-Core). Upstream: [Apache Superset](https://github.com/apache/superset). Resmi Superset imajı NextLife GHCR alanında yeniden yayımlanır. |
| 16 | **NextReport** | PDF, Excel ve kurumsal raporlama | **Özgün NextLife geliştirmesi.** Repo: [muratdelen/NextReport-Core](https://github.com/muratdelen/NextReport-Core). |

## IoT ve Veri Akışı

| No | Modül | Amaç | Kaynak ve repo durumu |
|---:|---|---|---|
| 17 | **NextFlow** | IoT cihazları, sensörler, periyodik örnekleme ve veri akışı yönetimi | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextFlow-Core](https://github.com/muratdelen/NextFlow-Core). Upstream: [ThingsBoard](https://github.com/thingsboard/thingsboard). |

## İletişim

| No | Modül | Amaç | Kaynak ve repo durumu |
|---:|---|---|---|
| 18 | **NextMessage** | Kurum içi mesajlaşma ve duyuru sistemi | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextMessage-Core](https://github.com/muratdelen/NextMessage-Core). Upstream: [Mattermost](https://github.com/mattermost/mattermost). |
| 19 | **NextNotify** | E-posta, SMS, Push ve alarm bildirimleri | **Özgün NextLife geliştirmesi.** RabbitMQ, SMTP ve harici bildirim sağlayıcılarını adaptörlerle kullanacaktır; ayrı çekirdek repo henüz yoktur. |

## Yapay Zeka ve Entegrasyon

| No | Modül | Amaç | Kaynak ve repo durumu |
|---:|---|---|---|
| 20 | **NextAI** | Yapay zeka servisleri ve kurumsal asistanlar | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextAI-Core](https://github.com/muratdelen/NextAI-Core). Upstream: [Open WebUI](https://github.com/open-webui/open-webui). Model çalıştırma için [Ollama](https://github.com/ollama/ollama) doğrudan kullanılır. |
| 21 | **NextIntegration** | e-Devlet, OBS, LDAP, AD, ERP ve diğer sistem entegrasyonları | **Özgün NextLife geliştirmesi.** Repo: [muratdelen/NextIntegration-Core](https://github.com/muratdelen/NextIntegration-Core). |
| 22 | **NextDeveloper** | API, SDK ve geliştirici portalı | **Açık kaynak tabanlı.** NextLife reposu: [muratdelen/NextDeveloper-Core](https://github.com/muratdelen/NextDeveloper-Core). Upstream: [Backstage](https://github.com/backstage/backstage). |

## İzleme ve Denetim

| No | Modül | Amaç | Kaynak ve repo durumu |
|---:|---|---|---|
| 23 | **NextLog** | Merkezi log yönetimi | **Özgün NextLife katmanı + açık kaynak altyapı.** Log indeksleme için NextSearch/OpenSearch kullanılacaktır; ayrı çekirdek repo henüz yoktur. |
| 24 | **NextAudit** | Denetim ve işlem kayıtları | **Özgün NextLife geliştirmesi.** Repo: [muratdelen/NextAudit-Core](https://github.com/muratdelen/NextAudit-Core). |
| 25 | **NextMonitor** | Sistem, servis ve altyapı izleme | **Özgün NextLife katmanı + doğrudan açık kaynak servisler.** [Prometheus](https://github.com/prometheus/prometheus) ve [Grafana](https://github.com/grafana/grafana) kullanılacaktır; ayrı çekirdek repo henüz yoktur. |

## Platform Altyapısı

Bu bileşenler son kullanıcı modülü değildir.

| No | Bileşen | Amaç | Kaynak ve repo durumu |
|---:|---|---|---|
| 1 | **NextLife** | Ana platform ve Docker orkestrasyonu | **Özgün NextLife geliştirmesi.** Repo: [muratdelen/NextLife](https://github.com/muratdelen/NextLife). |
| 2 | **NextGateway** | API Gateway | **Özgün NextLife geliştirmesi.** NextLife içinde yer alır; NGINX gibi açık kaynak proxy bileşenlerini kullanabilir. |
| 3 | **NextTenant** | Çok kurumlu yapı | **Özgün NextLife geliştirmesi.** NextLife içinde yer alır. |
| 4 | **NextEventBus** | Olay ve mesaj altyapısı | **Doğrudan açık kaynak servisler + NextLife sözleşmeleri.** [Apache Kafka](https://github.com/apache/kafka) ve [RabbitMQ](https://github.com/rabbitmq/rabbitmq-server) kullanılır. |
| 5 | **NextConfig** | Merkezi yapılandırma yönetimi | **Özgün NextLife geliştirmesi.** NextLife içinde yer alır. |

## Özet

- **25 kullanıcı modülü**
- **5 platform altyapı bileşeni**
- **30 bileşenli NextLife mimarisi**
- **13 açık kaynak tabanlı `muratdelen/Next*-Core` modülü**
- **Doğrudan kullanılan altyapılar:** PostgreSQL, Redis, RabbitMQ, Ollama ve diğer ortak servisler
- **12 özgün veya NextLife'a özel kullanıcı modülü**
- **5 platform bileşeni:** özgün NextLife servisleri ve doğrudan açık kaynak altyapıların birleşimi

## Lisans İlkesi

Açık kaynak tabanlı veya doğrudan kullanılan projelerin `LICENSE`, `NOTICE`,
telif ve kaynak bildirimleri korunmalıdır. NextLife markası, entegrasyon kodu
ve ek özellikler upstream projenin lisansını ortadan kaldırmaz veya değiştirmez.
Her proje dağıtımdan önce kendi lisans koşulları bakımından ayrıca
değerlendirilmelidir.

Ayrıntılı kısa eşleştirme için
[açık kaynak haritasına](./open-source-map.md) bakılabilir.
