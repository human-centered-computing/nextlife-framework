# NextAI

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** [NextAI](https://github.com/human-centered-computing/nextai)
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework tanımı](../NextID/README.tr.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework tanımı](../NextRole/README.tr.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [Framework tanımı](../NextAudit/README.tr.md)
- [NextDeveloper](https://github.com/human-centered-computing/nextdeveloper) · [Framework tanımı](../NextDeveloper/README.tr.md)

## Amaç

NextAI, NextLife platformunda sorumlu yapay zekâ servisleri, model erişimi, istem yönetimi ve insan denetimli iş akışları için planlanan uygulama çalışma alanıdır.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextAI uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextAI) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.

## NextDeveloper entegrasyonu

NextDeveloper ilk aşamada sağlayıcıdan bağımsız yürütme sözleşmesini ve sağlayıcı adaptörlerini yönetir. NextAI gelecekte ortak yapay zekâ entegrasyon servisi olacak; sözleşmeler tekrar üretilmemeli, fabrika Codex veya başka bir modele bağlanmamalıdır. Yetenek, veri sınıfı, maliyet ve erişim politikaları istem dışında uygulanır.
