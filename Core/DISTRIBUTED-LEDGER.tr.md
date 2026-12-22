# Çekirdek hizmetler: NextLedger ve NextLifeCoin

[English](DISTRIBUTED-LEDGER.md)

- **NextLedger**, NextLife'ın izinli ve dağıtık blokzincir altyapısıdır. Kayıt bütünlüğünü ve kesinleşmiş doğrulama kanıtlarını yönetir. Asıl kayıt kaynak modülde kalır.
- **NextLifeCoin**, doğrulanmış katkılara dayalı tahsis ve cüzdan kurallarının sahibi olan ayrı çekirdek hizmettir. NextLedger makbuzunu NextAPI'de tanımlanan servis sözleşmesiyle kullanır. Bu mimari karar ihraç, gerçek bakiye veya canlı cüzdan aktivasyonu değildir.
- Her hizmet bağımsız dağıtılır. NextSetup ilgili kurulum profilinde güvenli servis keşfini ve bağımlılıkları otomatik hazırlar. GitHub'ın erişilememesi zincirin çalışmasını durdurmaz. Kurulum profillerindeki zorunluluk ve canlılık durumu ayrıca izlenir; bu karar mevcut kurulum listesini değiştirmez.

## Cüzdana erişim

Cüzdanı açmak için **NextID üzerinden GitHub ile giriş zorunludur**. Cüzdan, doğrulanmış GitHub hesap kimliğine bağlanır; ilk bağlamada cüzdan sahipliği ayrıca doğrulanır. GitHub girişi işlem imzası veya depo izni değildir. Kimlik bağı özel kalır, günlük arşive girmez. Kural diğer modüllere uygulanmaz; canlı giriş henüz etkin değil.

## GitHub'a 24 saatlik arşiv

Her 24 saatte bir, ayrı bir arşiv görevi en son **kesinleşmiş ve paylaşımı onaylı** doğrulama özetini belirlenmiş GitHub deposuna aktarır. GitHub arşiv kopyasıdır; konsensüs düğümü, asıl defter veya tek başına geri yükleme kaynağı değildir.

1. Yalnız onaylı, asgari kontrol noktası alanları dışarı çıkar: şema sürümü, yayın için ayrılmış ağ etiketi, kesinleşmiş yükseklik, UTC aralık bilgisi ve bağımsız doğrulanabilir olduğu onaylanmış bütünlük özeti. Kesinleşmemiş işlemler, ham bloklar, kişi/kurum kayıtları, cüzdan adresleri ve bakiyeleri, makbuz içerikleri ve anahtarlar arşive girmez. Bütünlük özetinin de kayıtları ilişkilendirmediği doğrulanır.
2. Tek bir yetkili arşiv işçisi, aynı ağ ve yüksekliği ikinci kez yazmaz. Yazma sonucu doğrulanmadan son başarılı aktarım işareti ilerlemez. Bağlantı kesintisinde yeniden denenir; kayıtlar GitHub'a ulaşmadı diye defter işlemleri durmaz.
3. GitHub hedefi, depo görünürlüğü ve sınırlandırılmış NextGithub yazma kimliği doğrulanmadan aktarım açılmaz. Hata NextLog'a yalnız teknik durum kodlarıyla düşer. İlk kabul: sentetik kontrol noktası, tekrarsız yazma, kesinti–geri dönüş ve kişisel verisiz çıktı.

**Durum:** Mimari karar. Zamanlanmış yazıcı, hedef depo, GitHub yetkisi ve canlı gönderim etkinleştirilmedi.

Dağıtık NextLife profili: korunan modül işlemleri için ayrıca Human Centered Computing GitHub kuruluşuna doğrulanmış aktif üyelik ve NextRole modül yetkisi gerekir. Hesap sahibi olmak, bekleyen davet ve dış işbirlikçiliği yeterli değildir. Üyelik depo yazma veya doğrulayıcı yetkisi vermez. Bu erişim kapısı henüz etkin değildir.
