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

**NextPerson, insanla ilgili tüm bilgilerin bir araya getirildiği bağımsız NextLife modülüdür.** Yetkili kurumlar, servisler ve diğer modüllerdeki kişi bilgilerinin tek noktada toplandığı, kişi merkezli bilgi ve erişim merkezidir; yalnızca temel profil veya kişi dizini değildir.

## Bilgi kapsamı (tasarım)

- Yetkili kaynaklardan erişilebilen insanla ilgili tüm bilgiler: temel profil ve ilişkiler, kurumsal üyelikler, eğitim, çalışma hayatı, görevler, projeler, katkılar, belgeler, geri bildirimler, hizmet geçmişi ve diğer ilgili alan kayıtları. Liste genişletilebilir; hiçbir veri kategorisi varsayılan olarak toplanmaz veya açıklanmaz.
- Kişi, NextID ile kimliği doğrulandıktan ve gerekli yetkilendirme yapıldıktan sonra kendisine ait erişilebilir bilgileri tek noktadan görebilir. Kurumsal veya vekâlete dayalı erişim onaylanan amaç ve alanlarla sınırlıdır.
- NextPerson, dağıtık kayıtları doğrulanmış kişi referanslarıyla eşleyerek bütünleştirir. Zamanlanmış veri toplama veya kayıt gerekiyorsa onaylı kaynak arayüzleri (uygun olduğunda NextIntegration/NextCollect) kullanılır; kaynak sahipliği, veri kökeni, güncellik ve düzeltme yolları korunur. Yalnızca gerekçelendirilen bilgiler saklanır; kimlik doğrulama bilgileri NextID'de, alana özgü esas kayıtlar kaynak sistemlerde kalır.
- Ortak çok kurumlu NextID ve kurumun kendi NextID'si kurulumlarının ikisini destekler; varsayılan küresel kimlik, ad veya e-posta eşleşmesi yerine doğrulanmış sağlayıcı/kurum kapsamlı tanımlayıcılar ve eşlemeler kullanır. Kurumlar arası yetkisiz açıklama engellenir.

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
