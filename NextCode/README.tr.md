# NextCode

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

NextCode, NextLife'ın sağlayıcıdan bağımsız kaynak kod ve sürüm yönetimi bileşeni olarak planlanmaktadır. GitHub ilk çalışma altyapısıdır; yerel altyapı yalnızca yayın hedefi değil, iş sürekliliği ve gelecekteki entegrasyon seçeneğidir.

## Kapsam

- Bağımsız ürün depoları, Git geçmişi, dallar, etiketler, pull request, inceleme kanıtları ve sürüm kayıtları.
- İlk aşamada Human-Centered Computing altındaki GitHub Repositories ve Pull Requests kullanılacak. Mevcut gizlilik ve erişim kontrolleri korunacak; yalnızca onaylanan yayınlar açık olacak.
- NextDeveloper ve NextContribution için kalıcı depo/sürüm kimlikleri, adaptör sözleşmeleri ve katkı olayları tanımlanacak.
- Yetkili yerel altyapı için Forgejo veya self-managed GitLab pilotla değerlendirilecek. Hiçbiri zorunlu bağımlılık değildir. NextCode kendi servislerini geliştirdiğinde GitHub entegrasyonu korunacak.
- Git geçmişi ve LFS güvenli şekilde aynalanacak; görevler, incelemeler, proje kayıtları ve ekler ayrıca dışa aktarılacak. Geri yükleme, bağımsız CI ve bağımlılık önbelleği test edilecek; çakışmalar kontrolsüz üzerine yazmayla değil, denetlenerek çözülecek.

## Geliştirme sırası

1. GitHub öncelikli iş akışları ve sağlayıcıdan bağımsız sözleşmeler.
2. Yerel yedekleme ve geri yükleme pilotu; çevrim dışı derleme/test ve kontrollü senkronizasyon.
3. Bağımsız NextCode servisleri ve GitHub ile doğrulanmış yerel altyapı entegrasyonu.

**Durum:** Planlama ve dokümantasyon. NextCode servisi veya yerel Git sunucusu henüz kurulmuş değildir. Bkz. [fabrika mimarisi](../docs/software-factory-architecture.md).
