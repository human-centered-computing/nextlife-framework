# NextLog

> Güncel yerel durum (30 Kasım 2026): NextLife arayüzü, NextRole ve NextSupport kodları taşındı; NextLog sabitlenmiş Core kaynağıyla ayrı paketlendi. Modüller bağımsız kuruluyor ve ortak NextID girişini kullanıyor. Harran ayarları yalnızca NextConfig/harran.edu.tr altında. Diğer modüllerin taşıma durumu kurum kataloğunda; canlı sisteme geçiş yapılmadı.

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Amaç

NextLog, NextLife platformunda uygulama günlükleri, operasyonel izleme, hata inceleme ve güvenlik olaylarının toplanması için planlanan uygulama çalışma alanıdır.

## Tasarım ve kabul ölçütleri (önerilen)

Yapılandırılmış olayları, hassas verilerin maskelenmesini, saklama koşullarını ve asgari yetkiyle erişimi tanımlayın. Operasyonel günlükleri bağımsız denetim kanıtlarından ayırın.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextLog uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextLog) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.
