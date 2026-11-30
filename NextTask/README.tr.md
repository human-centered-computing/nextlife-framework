# NextTask

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** [NextTask](https://github.com/human-centered-computing/nexttask)
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework tanımı](../NextID/README.tr.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework tanımı](../NextRole/README.tr.md)
- [NextVoice](https://github.com/human-centered-computing/nextvoice) · [Framework tanımı](../NextVoice/README.tr.md)
- [NextProject](https://github.com/human-centered-computing/nextproject) · [Framework tanımı](../NextProject/README.tr.md)

## Amaç

NextTask, NextLife platformunda görev atama, durum takibi, son tarihler ve ekip koordinasyonu için planlanan uygulama çalışma alanıdır.

## Geri bildirim bağlantısı ve sorumluluk ayrımı

Her geri bildirim **(1) yanıt/bilgilendirme**, **(2) kurum içi görev** ve **(3) kalıcı dönüşüm projesi** olarak üç etki bakımından değerlendirilir. NextTask, bunların **yalnızca görev boyutunu** yönetir. Görev gerektiğinde ilk geri bildirim kaydına, sorumlu birime, termin tarihine ve sonuç kanıtlarına bağlantılı olarak açılır. Görev gerekmiyorsa sahte bir görev üretmek yerine geri bildirim kaydına gerekçesi yazılır.

Aynı sorun için hem kısa vadeli NextTask görevi hem de yapısal çözüm sağlayacak [NextProject](../NextProject/README.tr.md) projesi bulunabilir. NextProject uygulama işlerini buradaki alt görevlere bağlayabilir. Görevin tamamlanması geri bildirimin kalıcı çözüme kavuştuğunun otomatik kanıtı değildir. Entegrasyonlar henüz bu depoda geliştirilmemiştir.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextTask uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextTask) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.
