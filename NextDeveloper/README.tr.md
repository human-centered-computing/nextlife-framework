# NextDeveloper

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** [NextDeveloper](https://github.com/human-centered-computing/nextdeveloper)
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextCode](https://github.com/human-centered-computing/nextcode) · [Framework tanımı](../NextCode/README.tr.md)
- [NextAI](https://github.com/human-centered-computing/nextai) · [Framework tanımı](../NextAI/README.tr.md)
- [NextProject](https://github.com/human-centered-computing/nextproject) · [Framework tanımı](../NextProject/README.tr.md)
- [NextContribution](https://github.com/human-centered-computing/nextcontribution) · [Framework tanımı](../NextContribution/README.tr.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [Framework tanımı](../NextAudit/README.tr.md)
- [NextResult](https://github.com/human-centered-computing/nextresult) · [Framework tanımı](../NextResult/README.tr.md)
- [NextRoadmap](https://github.com/human-centered-computing/nextroadmap)

## Amaç

NextDeveloper, Human-Centered Computing'in planlanan bağımsız, açık kaynaklı insan merkezli yazılım fabrikasıdır. İnsan, yapay zekâ ve hibrit geliştirmeyi koordine eder; üretilen yazılımların kaynak kodu depolarının sahibi değildir. Bu çalışma alanı NextLife ile entegrasyon sınırlarını tanımlar.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Fabrika kapsamı

- Java/Spring Boot modüler çekirdek, sağlayıcıdan bağımsız görev, aktör, rol ve kanıt sözleşmeleri; kalıcı iş akışları (Temporal aday), izole yürütme ve insan onayı.
- Codex, diğer ticari veya yerel modeller için ayrı adaptörler ve yetenek, gizlilik, maliyet ve güvenlik politikaları. NextAI gelecekte ortak yapay zekâ hizmeti olarak entegre edilecek.
- Özgün geliştirme ve orijinal açık kaynak sürümlerini koruyarak uyarlama hatları; bağımsız tasarım, test, güvenlik ve denetim. Üreten kendi çalışmasını onaylayamaz.
- İlk aşamada GitHub Projects/Issues ve Repositories/PR/Actions kullanılacak. NextProject, NextCode ve yerel çalışma için taşınabilir sözleşmeler korunacak; üretilen uygulamalar çalışırken fabrikaya bağımlı olmayacak.
- NextContribution için insan katkısı kanıtları, NextAudit için denetim kayıtları, NextResult için gerçek insan faydası ölçümü. Commit sayısı veya yapay zekâ kullanımı insan katkısının ölçüsü değildir.

Fabrikanın kendi uygulama kodunun `human-centered-computing/nextdeveloper` adlı bağımsız depoda geliştirilmesi planlanır. Ürün depoları ayrıdır. Bkz. [geliştirme mimarisi](../docs/software-factory-architecture.md).

## Mevcut çalışma

Kişisel NextLife deposunda [mevcut NextDeveloper uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextDeveloper) bulunuyor. Bu bağlantı ileride inceleme ve uyarlama için referanstır; **kaynak kodlar ve yapılandırmalar bu depoya henüz aktarılmadı**. Taşımadan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

**Durum:** Yalnızca başlangıç dokümantasyonu; uygulama kodunun aktarımı yapılmadı.
