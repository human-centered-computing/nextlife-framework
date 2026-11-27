# Core — NextLife ortak bileşenleri

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Amaç

Bu dizin, bağımsız geliştirilen NextLife Core bileşenlerinin **sürümü sabitlenmiş entegrasyon kataloğudur**. Üç kaynak proje, özgün depolarının geçmişini ve yetkilerini koruyan **Git submodule** yöntemiyle `Core/` altına bağlandı. Bu yöntem, yetkili bir Git klonunda tüm kaynak kodlarını bu klasörler altında getirebilir; ancak **bu depoya fiziksel kaynak kodu kopyalamak değildir**. Kurulum, güvenlik onayı veya üretim entegrasyonu da değildir.

## Bağlanan üç Core (27 Ekim 2026 kaynak sürümleri)

| Core | Kaynak | Sabitlenen commit | Durum / dikkat noktası |
| --- | --- | --- | --- |
| [NextID-Core](./NextID-Core) | [muratdelen/NextID-Core](https://github.com/muratdelen/NextID-Core) | [`8ec0daff8187`](https://github.com/muratdelen/NextID-Core/commit/8ec0daff818713f106ebbd816581fbe6358f2557) | Keycloak tabanlı büyük kaynak ağacı; Apache-2.0 lisanslı üçüncü taraf bileşenler içerir. |
| [NextRole-Core](./NextRole-Core) | [muratdelen/NextRole-Core](https://github.com/muratdelen/NextRole-Core) | [`11fb66ece3e6`](https://github.com/muratdelen/NextRole-Core/commit/11fb66ece3e6b6f5ecc51cab05521f5619d61b56) | Henüz yalnızca README içeriyor; açık kaynak lisansı seçilmediği kaynakta açıkça belirtiliyor. |
| [NextLog-Core](./NextLog-Core) | [muratdelen/NextLog-Core](https://github.com/muratdelen/NextLog-Core) | [`f8b19a813c41`](https://github.com/muratdelen/NextLog-Core/commit/f8b19a813c419a636af01ccd95b5c187473301f2) | Özel depo; Spring Boot log/denetim servisi, testler ve entegrasyonlar var. Erişim yetkisi gerekiyor. Geliştirme ayarları üretimde kullanılmamalı. |

**Sürüm kuralı:** Yukarıdaki commit'ler kaynak anlık görüntüleridir; test edilip üretime onaylanmış sürümler değildir. Kaynak depodaki yeni commit'ler kendiliğinden bu projeye geçmez.

## Kaynak kodlarını çekmek

```bash
git clone --recurse-submodules https://github.com/human-centered-computing/nextlife-framework.git
```

Depo zaten bilgisayarda varsa:

```bash
git submodule update --init --recursive
git submodule status
```

Özellikle **NextLog-Core özel deposuna** Git hesabınızın ayrıca erişebilmesi gerekir. GitHub web arayüzünde Core altındaki isimler alt modüle bağlantı olarak görünebilir; gerçek dosyalar submodule başlatılınca yerel `Core/<isim>/` klasörüne iner.

## Güvenlik, lisans ve kullanım sınırları

1. Ana deponun AGPL-3.0 lisansı bu bağımsız bileşenlerin lisansını otomatik olarak değiştirmez. Keycloak kaynaklarının Apache-2.0 bildirimleri korunur; lisansı belirlenmemiş NextRole yazılımı açık lisanslı gibi dağıtılamaz.
2. NextLog kaynak kodunda geliştirme amaçlı varsayılan parola/API anahtarı ve kapalı güvenlik denetimi seçenekleri bulunduğundan üretim ortamına aktarmadan önce güvenlik incelemesi, dış secret yönetimi ve varsayılanların değiştirilmesi gerekir.
3. Parolalar, özel anahtarlar, kişisel veri, kurum yapılandırmaları ve gerçek log kayıtları sürüm kontrolüne eklenmez.
4. Test, lisans, yetki, bağımlılık, API uyumluluğu, entegrasyon ve güvenlik kontrolleri tamamlanmadan hiçbir Core otomatik devreye alınmaz.
5. Özel Core kaynakları, ana deponun ileride kamuya açılmasıyla otomatik olarak kamuya açılmaz; ayrı yetki gerektirir.
6. Diğer Core depoları hâlen aday kaynaklardır; bu değişiklikle kopyalanmadı veya bağlanmadı.

## Durum

**Üç Git submodule kaydı yapıldı; kaynak ağaçları ana deponun Git geçmişine fiziksel olarak kopyalanmadı.** Bu işlem otomatik kurulum, canlı servis, üretime alma veya güvenlik testi anlamına gelmez.

[NextLife ana sayfası](../README.tr.md)
