# NextLog

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** Henüz oluşturulmadı
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework tanımı](../NextID/README.tr.md)
- **NextRole** — Henüz oluşturulmadı · [Framework tanımı](../NextRole/README.tr.md)
- **NextMonitor** — Henüz oluşturulmadı · [Framework tanımı](../NextMonitor/README.tr.md)
- **NextAudit** — Henüz oluşturulmadı · [Framework tanımı](../NextAudit/README.tr.md)

## Amaç

NextLog, NextLife platformunda uygulama günlükleri, operasyonel izleme, hata inceleme ve güvenlik olaylarının toplanması için planlanan uygulama çalışma alanıdır.

## Tasarım ve kabul ölçütleri (önerilen)

Yapılandırılmış olayları, hassas verilerin maskelenmesini, saklama koşullarını ve asgari yetkiyle erişimi tanımlayın. Operasyonel günlükleri bağımsız denetim kanıtlarından ayırın.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextLog uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextLog) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.
