# NextPerson

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** [NextPerson](https://github.com/human-centered-computing/next-person)
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework tanımı](../NextID/README.tr.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework tanımı](../NextRole/README.tr.md)
- [NextIntegration](https://github.com/human-centered-computing/nextintegration) · [Framework tanımı](../NextIntegration/README.tr.md)
- [NextOrg](https://github.com/human-centered-computing/nextorg) · [Framework tanımı](../NextOrg/README.tr.md)
- [NextLog](https://github.com/human-centered-computing/nextlog) · [Framework tanımı](../NextLog/README.tr.md)
- [NextConfig](https://github.com/human-centered-computing/nextconfig)

## Amaç

NextPerson, kişi profillerini, kişiler arasındaki ilişkileri ve gizliliği gözeten kişi kayıtlarını yöneten bağımsız bir NextLife uygulama modülüdür. Öğrenci bilgi sistemi ve personel sistemi gibi yetkili iç ve dış servislerdeki bilgileri birleştirerek kişinin erişim yetkilerine uygun bütünleşik görünümünü sağlar.

## Kimlik ve servis entegrasyonu (önerilen)

- **NextID:** hesapların kimliğini doğrular, kimlik doğrulama bilgilerini ve oturumları yönetir. NextPerson kişi kayıtlarını hesap yaşam döngüsünden bağımsız yönetir; NextID hesabı olmayan kişiler de temsil edilebilir. Kayıtları ad veya e-posta benzerliğine göre tahmin ederek değil, doğrulanmış NextID kimlik tanımlayıcılarıyla açık eşleme üzerinden ilişkilendirir.
- **NextIntegration:** kaynak sistemlere yetkili, sürümlenmiş bağlantıları destekler. NextPerson yalnızca tanımlı amaç için gerekli verileri birleştirir; kaynak, son güncelleme ve doğrulama durumunu kaydeder.
- **NextRole / NextOrg:** sırasıyla yetkilendirme politikası ve kurumsal üyelik/organizasyon yapısından sorumlu kalır. Bütünleşik kişi görünümü tek başına erişim veya rol ataması sağlamaz.
- **Veri sahipliği:** mümkün olduğunda esas kayıt kaynak sistemde kalır. Yetki denetimli erişim tercih edilir; yalnızca gerekçelendirilmiş alanlar, hukuki dayanak, güncellik, saklama ve düzeltme kuralları belgelenerek kopyalanır veya önbelleğe alınır. Belirsiz kişi kayıtları sessizce birleştirilmez. Görünürlük amaç ve rolle sınırlandırılır, erişim ve düzeltmeler denetlenir, yetkili kişilerin yanlış bilgilere itirazı desteklenir.

## Tasarım ve kabul ölçütleri (önerilen)

Veri minimizasyonunu, rızayı veya hukuki dayanağı, profil görünürlüğünü, düzeltme hakkını ve kimlik doğrulama bilgilerinden ayrımı tanımlayın.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextPerson uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextPerson) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.
