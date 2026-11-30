# NextAudit

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** [NextAudit](https://github.com/human-centered-computing/nextaudit)
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextContribution](https://github.com/human-centered-computing/nextcontribution) · [Framework tanımı](../NextContribution/README.tr.md)
- [NextResult](https://github.com/human-centered-computing/nextresult) · [Framework tanımı](../NextResult/README.tr.md)
- [NextLog](https://github.com/human-centered-computing/nextlog) · [Framework tanımı](../NextLog/README.tr.md)
- [NextID](https://github.com/human-centered-computing/nextid) · [Framework tanımı](../NextID/README.tr.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework tanımı](../NextRole/README.tr.md)

## Amaç

NextAudit, NextLife platformunda i̇şlem denetimi, hesap verebilirlik ve incelenebilir kayıt geçmişi için planlanan uygulama çalışma alanıdır.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextAudit uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextAudit) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.

## NextDeveloper entegrasyonu

Bağımsız inceleme ve test kanıtları, ilgili kod sürümü, görev kapsamı, aktör, onay ve yayın kararıyla ilişkilendirilir. Üreten aktör kendi denetim sonucunu değiştiremez veya işini onaylayamaz; gizliliği gözeten denetim izi tutulur. Entegrasyon henüz planlamadır.
