# NextID

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** [NextID](https://github.com/human-centered-computing/nextid)
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework tanımı](../NextRole/README.tr.md)
- [NextOrg](https://github.com/human-centered-computing/nextorg) · [Framework tanımı](../NextOrg/README.tr.md)
- [NextLog](https://github.com/human-centered-computing/nextlog) · [Framework tanımı](../NextLog/README.tr.md)
- [NextPerson](https://github.com/human-centered-computing/next-person) · [Framework tanımı](../NextPerson/README.tr.md)
- [NextConfig](https://github.com/human-centered-computing/nextconfig)

## Amaç

NextID, NextLife platformunda merkezî kimlik, kimlik doğrulama, tek oturum açma ve hesap yaşam döngüsü için planlanan uygulama çalışma alanıdır.

## NextPerson entegrasyonu (önerilen)

[NextPerson](../NextPerson/README.tr.md) bağımsız kişi bilgi yönetimi modülü olarak kalır. NextID hesapların kimliğini doğrular, kimlik doğrulama bilgilerini ve oturumları yönetir, doğrulanmış kimlik eşlemelerini sağlar; tüm kişisel, öğrenci veya personel bilgilerinin esas kayıt deposuna dönüşmez. NextPerson yetkili kaynak sistem kayıtlarını bütünleştirir ve hesabı olmayan kişileri de temsil edebilir. Yetkilendirme politikası NextRole'da, kurumsal ilişkiler NextOrg'da kalır. Bu bir tasarım sınırıdır; çalışan entegrasyon değildir.

## Tasarım ve kabul ölçütleri (önerilen)

Kimlik doğrulama, kimlik yaşam döngüsü ve federasyonu rol yetkilendirmesinden ayrı tanımlayın. Seçim veya geçişten önce mevcut kimlik sağlayıcılarını değerlendirin.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextID uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextID) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.

## Bağımsız ürün

Ürün geliştirmesi, NextOpenSource içindeki [NextID-Core](https://github.com/human-centered-computing/nextopensource/tree/main/Core/NextID-Core) temelini kullanan bağımsız [NextID](https://github.com/human-centered-computing/nextid) deposunda yürütülür. Bu klasör uygulamanın ikinci bir kopyası değil, çerçeve tanımıdır. Bkz. [ilk ürün PR'ı](https://github.com/human-centered-computing/nextid/pull/1). Derleme ve kabul doğrulamaları henüz tamamlanmadı.
