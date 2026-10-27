# NextLife UI Templates

Bu dizin NextLife modülleri ve kullanılan açık kaynak altyapılar için ortak
marka ve ürün arayüzü template'lerini içerir.

## Preview

```bash
docker compose --env-file .env.example --profile templates up -d
```

Template merkezi:

```text
http://localhost:8087
```

Template ekranları `/api/modules/{module}` runtime servisi üzerinden ilgili
Docker bileşeninin canlı durumunu kontrol eder. Kullanıcı arayüzü sunan açık
kaynak uygulamalar template içinde gömülü olarak, servis tabanlı bileşenler
ise canlı API bağlantısı olarak gösterilir.

Çalışan entegrasyonlar:

- NextSearch / NextLog: OpenSearch Dashboards
- NextFlow / NextApproval: Flowable REST API
- NextView: Apache Superset
- NextDocs: MinIO Console
- NextAI: Ollama API

Kafka / Airflow / NiFi ve Backstage kurulmadığında template ekranı bu
bileşenleri planlandı durumunda gösterir.

## Modules

- NextSearch / OpenSearch
- NextLog / OpenSearch
- NextFlow / Flowable
- NextApproval / Flowable
- NextView / Apache Superset
- NextDocs / MinIO
- NextAI / Ollama
- NextData / Kafka, Airflow and NiFi
- NextDeveloper / Backstage

Template'ler açık kaynak ürünlerin yönetim ekranlarını doğrudan değiştirmez.
NextLife'ın geliştireceği özel ürün arayüzleri için ortak tasarım yönünü ve
bilgi mimarisini tanımlar.

## Language Support

Template merkezi ve tüm modül ekranları Türkçe (`TR`) ve İngilizce (`EN`)
dillerini destekler. Dil tercihi tarayıcıda saklanır ve modüller arasında
geçiş yapıldığında korunur.
