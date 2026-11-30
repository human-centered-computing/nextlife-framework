# NextIntegration

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** [NextIntegration](https://github.com/human-centered-computing/nextintegration)
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework tanımı](../NextID/README.tr.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework tanımı](../NextRole/README.tr.md)
- [NextLog](https://github.com/human-centered-computing/nextlog) · [Framework tanımı](../NextLog/README.tr.md)
- [NextPerson](https://github.com/human-centered-computing/next-person) · [Framework tanımı](../NextPerson/README.tr.md)
- [NextConfig](https://github.com/human-centered-computing/nextconfig)

## Amaç

NextIntegration, NextLife platformunda bağlayıcılar, haricî sistem entegrasyonları ve birlikte çalışabilir veri alışverişi için planlanan uygulama çalışma alanıdır.

## Tasarım ve kabul ölçütleri (önerilen)

Sürümlendirilmiş arayüz sözleşmelerini, eşlemeleri, hata yönetimini, yeniden denemeleri ve güvenli servis erişimini tanımlayın. Yetkili kaynak kayıtlarını çoğaltmayın.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextIntegration uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextIntegration) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.
