# Core

[English](README.md) | [Türkçe](README.tr.md)

## Amaç

Bu klasör, NextLife uygulamalarının kullandığı ortak Core bileşenleri için **merkezî katalog ve entegrasyon ilkeleri** içerir. Core kaynak kodlarının ikinci bir kopyası değildir.

Her Core bağımsız bir Git deposunda yönetilir. NextLife uygulamaları test edilmiş belirli bir sürüm, etiket veya commit'e bağlanır. Uygulamaya özgü ayarlar ayrı tutulur; yeni sürümler uyumluluk, güvenlik ve lisans incelemesinden sonra kullanılır.

## Mevcut kaynaklar

Kişisel GitHub hesabındaki [depolar](https://github.com/muratdelen?tab=repositories) arasında `NextID-Core`, `NextRole-Core`, `NextLog-Core`, `NextDocs-Core` ve diğer Core projeleri bulunuyor. Bu kaynaklara atıf yapılması, kodların taşındığı veya kurulduğu anlamına gelmez. Özel depoların erişim kısıtları korunur.

## İlkeler

- Açık kaynak lisansları, bildirimleri, asıl geliştiricilerin katkıları ve Git geçmişi korunacak.
- Her uygulamada test edilmiş Core sürümü sabitlenecek; en güncel dal otomatik üretime alınmayacak.
- Parolalar, anahtarlar, kurum ayarları ve kişisel veriler kaynak kod deposuna eklenmeyecek.
- Kaynak, yerel uyarlama, sürüm, bağımlılıklar, güvenlik ve taşıma durumu belgelenmeden Core etkinleştirilmeyecek.
- Kod taşıma, depo transferi ve otomatik Core indirme ayrıca ele alınacak.

**Durum:** Yalnızca açıklama belgeleri oluşturuldu; Core kaynak kodu veya otomatik çekme altyapısı henüz eklenmedi.
