# NextID

[English](README.md) | [Türkçe](README.tr.md)

## Amaç

NextID, NextLife platformunda merkezî kimlik, kimlik doğrulama, tek oturum açma ve hesap yaşam döngüsü. alanı için planlanan uygulama çalışma alanıdır.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextID uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextID) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.

## Bağımsız ürün

Ürün geliştirmesi, NextOpenSource içindeki [NextID-Core](https://github.com/human-centered-computing/nextopensource/tree/main/Core/NextID-Core) temelini kullanan bağımsız [NextID](https://github.com/human-centered-computing/nextid) deposunda yürütülür. Bu klasör uygulamanın ikinci bir kopyası değil, çerçeve tanımıdır. Bkz. [ilk ürün PR'ı](https://github.com/human-centered-computing/nextid/pull/1). Derleme ve kabul doğrulamaları henüz tamamlanmadı.
