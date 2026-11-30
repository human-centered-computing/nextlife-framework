# NextReport

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** [NextReport](https://github.com/human-centered-computing/nextreport)
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextView](https://github.com/human-centered-computing/nextview) · [Framework tanımı](../NextView/README.tr.md)
- [NextData](https://github.com/human-centered-computing/nextdata) · [Framework tanımı](../NextData/README.tr.md)
- [NextResult](https://github.com/human-centered-computing/nextresult) · [Framework tanımı](../NextResult/README.tr.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [Framework tanımı](../NextAudit/README.tr.md)

## Amaç

NextReport, NextLife platformunda operasyonel raporlar, analiz çıktıları ve dışa aktarılabilir özetler için planlanan uygulama çalışma alanıdır.

## Tasarım ve kabul ölçütleri (önerilen)

Rapor kaynaklarını, zaman aralıklarını, yetkileri ve belirsizliği tanımlayın. Operasyonel metrikler tek başına insan faydasını kanıtlamaz; etki değerlendirmesini NextResult ile ilişkilendirin.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextReport uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextReport) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.
