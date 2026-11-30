# NextArchive

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** [NextArchive](https://github.com/human-centered-computing/nextarchive)
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextDocs](https://github.com/human-centered-computing/nextdocs) · [Framework tanımı](../NextDocs/README.tr.md)
- [NextStorage](https://github.com/human-centered-computing/nextstorage) · [Framework tanımı](../NextStorage/README.tr.md)
- [NextSearch](https://github.com/human-centered-computing/nextsearch) · [Framework tanımı](../NextSearch/README.tr.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [Framework tanımı](../NextAudit/README.tr.md)

## Amaç

NextArchive, NextLife platformunda kayıtların saklanması, arşivlenmesi, geri getirilmesi ve yaşam döngüsü yönetimi için planlanan uygulama çalışma alanıdır.

## Tasarım ve kabul ölçütleri (önerilen)

Kayıtları saklamadan önce saklama süreleri, erişim ve silme kuralları belirlenmeli; gereksiz kişisel veri saklanmadan kaynak bilgisi korunmalıdır.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextArchive uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextArchive) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.
