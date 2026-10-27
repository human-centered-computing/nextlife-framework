# NextCode

**NextLife için yerel kaynak kodu ve proje geliştirme ortamı.**

[English](README.md) | [Türkçe](README.tr.md)

NextCode, projelerin kurumun denetimindeki altyapıda geliştirilmesini sağlayacak, NextLife bünyesinde planlanan bir çalışma alanıdır. İlk aşamada **yerel GitLab** kullanılmasını; açık kaynak olarak yayımlanmasına karar verilen projeler için GitHub'ın isteğe bağlı olarak kullanılmasını öneriyoruz.

## Amaçlar

- Yayımlanmamış ve kurum içi projeleri yetki kontrollü biçimde barındırmak.
- GitLab üzerinden sürüm geçmişi, proje yönetimi, kod inceleme ve CI/CD sağlamak.
- Gerektiğinde NextID ile uyumlu kimlik doğrulama ve yetkilendirme tasarlamak.
- Yalnızca onaylanan projeleri, hak ve güvenlik kontrollerinden sonra GitHub'da yayımlamak.
- Katkı kanıtlarını NextContribution'a aktarmak; gizli kaynak kodlarını ve kişisel bilgileri gereksiz yere paylaşmamak.

## Önerilen bileşenler

1. **GitLab self-managed:** Depolar, erişim izinleri ve birleştirme istekleri.
2. **Kimlik ve yetki:** Rol tabanlı erişim, mümkün olduğunda çok faktörlü kimlik doğrulama ve denetim izleri.
3. **Yedekleme:** Depo ve verilerin güvenli saklanması ve geri yükleme testleri.
4. **Güvenlik:** HTTPS, uygun ağ erişimi ve gizli anahtar yönetimi.
5. **Entegrasyon:** NextContribution için GitLab API/webhook bağlantısı; GitHub'a yalnızca onaylı aktarım.

## İlk uygulama sırası

1. Sunucu ve kurumsal gereksinimleri belirlemek.
2. Yetkili altyapıda yerel GitLab pilotu kurmak.
3. Erişim, yedekleme, inceleme ve otomasyon testlerini yapmak.
4. NextContribution entegrasyonunu eklemek.
5. GitHub'a kontrollü yayın süreci oluşturmak.

**Durum:** Yalnızca planlama ve dokümantasyon. Yerel GitLab sunucusu henüz kurulmadı.
