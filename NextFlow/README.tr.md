# NextFlow

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** [NextFlow](https://github.com/human-centered-computing/nextflow)
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextApproval](https://github.com/human-centered-computing/nextapproval) · [Framework tanımı](../NextApproval/README.tr.md)
- [NextTask](https://github.com/human-centered-computing/nexttask) · [Framework tanımı](../NextTask/README.tr.md)
- [NextIntegration](https://github.com/human-centered-computing/nextintegration) · [Framework tanımı](../NextIntegration/README.tr.md)

## Amaç

NextFlow, NextLife platformunda yapılandırılabilir iş süreçleri, orkestrasyon ve iş akışı yürütme için planlanan uygulama çalışma alanıdır.

## Tasarım ve kabul ölçütleri (önerilen)

İş akışı tetikleyicilerini, durum geçişlerini, hata kurtarmayı, insan karar noktalarını ve denetim olaylarını tanımlayın. İş akışı tanımlarını görev ve onay yetkilerinden ayrı tutun.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextFlow uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextFlow) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.
