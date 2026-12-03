# NextLife kurulumu

[English](README.md) · [Türkçe](README.tr.md) · [Framework kataloğu](../README.tr.md)

Bu rehber başka bir bilgisayarda sıfırdan yerel kurulum, Linux sunucuya dağıtım hazırlığı ve mevcut sistemi taşıma işlemlerini açıklar. Framework deposu mimari tanım/katalogdur; tek başına çalıştırılabilir bir dağıtım değildir. Kurumun dağıtım yapılandırması [NextConfig](https://github.com/human-centered-computing/nextconfig), uygulama kaynakları ve sürüm seçimi [NextCode](https://github.com/human-centered-computing/nextcode), ortak arayüz ise [NextDesign](https://github.com/human-centered-computing/nextdesign) üzerinden yönetilir.

Referans kurulum Harran kurum yapılandırmasıdır. Aşağıdaki adımlar yedi temel modülü (NextID, NextLife, NextLog, NextRole, NextSupport, NextOrg, NextVoice) kurar; katalogdaki tüm depoları etkinleştirmez. Kurumun alan adlarını yalnız yetkili ortamda kullanın.

## 1. Gereksinimler

- Linux veya macOS; Bash, Git, Python 3.10+, OpenSSL, Docker Engine/Desktop, Buildx ve Docker Compose **2.24.4 veya üzeri** (`additional_contexts` ve `!reset` desteği). Windows'ta Docker bağlantısı etkin WSL2 kullanın. Eski komut yerine `docker compose` kullanın.
- Kuruluşun özel depolarına okuma izni ve çalışan GitHub SSH kimlik doğrulaması. İlk derleme için bağımlılık ve imaj kayıt servislerine (npm ve Maven dahil) internet erişimi gerekir.
- Seçilen modül ve kaynak derlemelerine yeterli işlemci, bellek ve disk. Ölçülmüş asgari donanım gereksinimi henüz belirlenmemiştir; üretim öncesi kapasite testi yapın. Node/Java derlemeleri konteynerlerde yapılır.

Araçları ve erişimi kontrol edin:

```bash
git --version
python3 --version
openssl version
docker version
docker buildx version
docker compose version
ssh -T git@github.com
```

GitHub SSH testi başarılı kimlik doğrulamasında bile sıfırdan farklı çıkış kodu döndürebilir; mesajını kontrol edin. Bir geliştiricinin özel SSH anahtarını paylaşımlı sunucuya kopyalamayın; onaylı kimlik bilgilerini kullanın.

## 2. Depoları klonlayın ve kaynak sürümlerini sabitleyin

Yeni, boş bir çalışma dizininde başlayın. Komutları aynı Bash oturumunda çalıştırın, beklenmeyen hata olursa devam etmeyin ve üç depoyu yan yana tutun.

```bash
git clone git@github.com:human-centered-computing/nextcode.git nextcode
git clone git@github.com:human-centered-computing/nextconfig.git nextconfig
git clone git@github.com:human-centered-computing/nextdesign.git nextdesign

NEXTCODE_REVISION="$(git -C nextcode rev-parse HEAD)"
NEXTCONFIG_REVISION="$(git -C nextconfig rev-parse HEAD)"
NEXTDESIGN_REVISION="$(git -C nextdesign rev-parse HEAD)"
git -C nextcode checkout --detach "$NEXTCODE_REVISION"
git -C nextconfig checkout --detach "$NEXTCONFIG_REVISION"
git -C nextdesign checkout --detach "$NEXTDESIGN_REVISION"
printf '%s\n' "$NEXTCODE_REVISION" "$NEXTCONFIG_REVISION" "$NEXTDESIGN_REVISION"
```

Üretimde rastgele güncel dal uçları yerine gözden geçirilmiş, birbirleriyle uyumlu commit SHA'larını veya sürüm çıktılarını kullanın. Tam kaynak revizyonlarını, imaj özetlerini (digest) ve yapılandırmayı kurulum kaydına yazın. NextCode kaynak dizinini temiz tutun.

## 3. Ortak arayüzü ve NextID imajlarını hazırlayın

[Arayüz kilit dosyasını](https://github.com/human-centered-computing/nextconfig/blob/main/harran.edu.tr/deployment/frontend.lock.json) inceleyin. Bu dosyada `hcc/nextdesign-ui:local` seçili olduğu sürece ortak arayüzü modüllerin çalışacağı aynı Docker motorunda derleyin:

```bash
docker build --build-arg NEXTDESIGN_REVISION="$NEXTDESIGN_REVISION" \
  -t hcc/nextdesign-ui:local nextdesign
```

Kilit dosyası yayımlanmış bir sürüme işaret ediyorsa [NextDesign sürüm prosedürünü](https://github.com/human-centered-computing/nextdesign/blob/main/docs/FRONTEND-RELEASE.md) izleyerek onaylanmış, değişmez imajı yetkili kayıt servisinden alın. Yayımlanmış digest yerine incelenmemiş yerel imaj kullanmayın.

NextID, core kilit dosyasında sabitlenmiş Keycloak kaynağından derlenir. Onaylı kimlik yönteminiz HCC HTTPS klonunu zaten destekliyorsa aşağıdaki Git yönlendirmesini atlayın. Aksi durumda belgelenen SSH alternatifi, bu işletim sistemi kullanıcısı için tüm HCC depolarının Git URL davranışını değiştirir:

```bash
git config --global url."git@github.com:human-centered-computing/".insteadOf \
  "https://github.com/human-centered-computing/"
```

```bash
cd nextcode/NextID
bash scripts/fetch-core.sh
bash scripts/build-local.sh
cd ../..
```

Referans NextID derlemesi yerel core ve ürün imajlarını üretir. Seçili sürümdeki betiklerin ve hazır imaj Compose ek dosyasının belirlediği uyumlu etiketleri kullanın. Yerel imajlara erişebilen varsayılan derleyiciyi kullanın; uzak derleyici için onaylı imaj aktarımı veya kayıt servisi gerekir. Gizli bilgileri Git'e, imajlara ve Docker derleme argümanlarına koymayın.

## 4. Temel dağıtımı hazırlayın

Üç deponun bulunduğu üst dizinde:

```bash
python3 nextconfig/scripts/prepare-deployment.py \
  --nextcode-root "$PWD/nextcode" --nextcode-revision "$NEXTCODE_REVISION" \
  --module NextID --module NextLife --module NextLog --module NextRole \
  --module NextSupport --module NextOrg --module NextVoice
```

Hazırlama işlemi kaynakları doğrular ve gerekli `.runtime` dosyalarını üretir; mevcut gizli bilgileri korur. Sabit NextCode kaynak modunu eski toplu başlatıcıyla veya bağımsız modül deposu moduyla karıştırmayın. Çözümlenmiş Compose yapılandırmasını veya runtime env dosyalarını yayımlamayın.

## 5. Önce kimliği, sonra uygulama modüllerini başlatın

```bash
docker network inspect hcc-harran-ingress >/dev/null 2>&1 || \
  docker network create hcc-harran-ingress

cd nextconfig/harran.edu.tr/NextID
docker compose --env-file .runtime/deployment.env -f docker-compose.yml \
  -f compose.prebuilt-product.yaml build nextid-core institution-init
docker compose --env-file .runtime/deployment.env -f docker-compose.yml \
  -f compose.prebuilt-product.yaml up -d nextid-db nextid-core institution-init
docker compose --env-file .runtime/deployment.env -f docker-compose.yml \
  -f compose.prebuilt-product.yaml wait institution-init
```

**Yalnız institution-init başarıyla tamamlandığında devam edin.** Başarısız başlatmanın günlüklerini inceleyip sorunu giderin. Ardından:

```bash
cd ../../..
for module in NextLog NextRole NextSupport NextOrg NextVoice NextLife; do
  HCC_SKIP_PREPARE=1 HCC_DEFER_GATEWAY=1 \
    bash nextconfig/scripts/deploy-module.sh "$module" up -d --build || break
done
```

Bir modül başarısız olursa devam etmeden sorunu çözün. NextLife ağ geçidi son sırada başlatılır; `HCC_SKIP_PREPARE=1` hazırlanan kaynak modunu korur. Veri içeren kurulumlarda `docker compose down -v` kullanmayın.

## 6. Yerel erişim ve ilk giriş

Bu bilgisayarda yetkili Harran yerel denemesi için:

```bash
cd nextconfig/harran.edu.tr
bash install-local.command
cd ../..
```

Betik yerel hosts kayıtlarını değiştirir ve yönetici izni gerektirir; macOS'ta sertifika güvenini de ayarlar. Linux'ta yalnız `nextconfig/harran.edu.tr/.runtime/tls/identity.crt` açık sertifikasını ilgili güvenilir CA deposuna ekleyin. Tarayıcı WSL2 dışında çalışıyorsa Windows hosts kayıtlarını ve sertifika deposunu da ayarlayın. Sertifika parmak izini güvenilir operatör kanalıyla doğrulayın; TLS denetimini kapatmayın ve özel anahtarı dağıtmayın. Mevcut kurum hosts kayıtlarının üzerine izinsiz yazmayın.

- NextLife: [https://nextlife.harran.edu.tr](https://nextlife.harran.edu.tr)
- NextID: [https://nextid.harran.edu.tr](https://nextid.harran.edu.tr)
- Yeni kurulumda `harran-admin` yoksa oluşturulur. İlk giriş bilgilerini `nextconfig/harran.edu.tr/.runtime/initial-admin.env`, NextID başlangıç yönetim bilgilerini `nextconfig/harran.edu.tr/NextID/deployment/.runtime/nextid.env` dosyalarından özel olarak okuyun. Parola/MFA kurulumunu tamamlayın ve dosyaları koruyun. Mevcut hesaplar sıfırlanmaz; Git klonu bunları geri getirmez.

## 7. Kurulumu doğrulayın

```bash
docker ps
python3 nextconfig/scripts/check-domain-deployment.py --resolve-local
python3 nextconfig/scripts/check-module-menu.py
```

`--resolve-local` alan adı kontrolü yerel yapılandırma içindir. Sunucuda doğru uçları yapılandırdıktan sonra yerel çözümleme seçeneği olmadan normal DNS/TLS kontrolü yapın. Tarayıcıda giriş, çıkış, MFA, yetkili modüllere erişim, izinli örnek kayıt işlemi ve yetkisiz erişimin reddini sınayın. Konteynerin sağlıklı olması tam entegrasyon kanıtı değildir.

Sorun giderme: Docker durumunu ve servis günlüklerini, arayüz imajı/kilit uyumunu, kaynak revizyonlarını, ingress ağını, DNS/hosts kayıtlarını, sertifika güvenini, kimlik sağlayıcısı issuer değerini, yönlendirme adreslerini ve rol izinlerini inceleyin. Günlük paylaşmadan önce gizli bilgileri ve kişisel verileri temizleyin.

## 8. Uzak Linux sunucuya kurulum

Yerel adımlar başlangıç noktasıdır; doğrudan üretime hazır otomatik kurulum değildir.

1. Ayrılmış sunucu veya izole test ortamı, asgari yetkili dağıtım hesabı, özel depolama ve onaylı gizli bilgi yönetimi hazırlayın. Docker'ı resmî talimatlarla kurun.
2. Yetkili kurumsal alan adını seçin; NextConfig içindeki kurum dizinini inceleyin. Referans `harran.edu.tr/deployment/domains.json` ağ geçidini varsayılan olarak loopback'e bağlar. Hedef ağ arayüzünü/ters vekil sunucuyu (reverse proxy) yapılandırın; yetkili DNS ve genel/kurumsal olarak güvenilen TLS sağlayın. Yerel hosts/sertifika kısayolunu üretim DNS kurulumu yerine kullanmayın.
3. Genel ve iç servis adreslerini, NextID hostname, realm, istemci callback/logout adreslerini, audience ve kurum claim'lerini birlikte düzenleyin. NextLife katalog/ağ geçidini, NextCode etkinse ROOT_URL, SSH ve CA ayarlarını inceleyin. Yeni kurum için ayrı yapılandırma ve doğrulama gerekir; mevcut betiklerde Harran'a özgü varsayımlar vardır.
4. Yalnız onaylanmış ağ geçidi portlarını (genellikle 443, gerekiyorsa yönlendirme/sertifika için 80) ve açıkça onaylanmış kısıtlı SSH erişimini açın. Veritabanlarını ve iç API'leri özel tutun. Deneme sırlarını tekrar kullanmayın, runtime dosyalarını erişime açmayın.
5. Sabit sürümlü hazırlama, kimlik ve modül başlatma sırasını test ortamında uygulayın. Onaylı trafik geçişinden önce DNS, TLS, yetkilendirme, yedekleme, yeniden başlatma sonrası kurtarma, izleme ve denetim kayıtlarını doğrulayın.

## 9. Mevcut bilgisayarı veya sunucuyu taşıma

Temiz Git klonu yalnız kodu/yapılandırmayı kurar; **mevcut kullanıcıları, parola özetlerini, MFA'yı, kayıtları veya yüklenen dosyaları taşımaz.**

- Eski sistemin kaynak revizyonlarını, imajlarını, veritabanı şema sürümlerini, kalıcı birimlerini ve gizli bilgi bağımlılıklarını listeleyip kaydedin.
- NextID PostgreSQL, etkin modüllerin veritabanları, yüklenen dosyalar ve depolama için tutarlı veritabanı dökümleri veya servisler durdurularak anlık kopyalar alın. Etkinse Forgejo veri/yapılandırması, ledger durumu ve gerekli imza malzemesini dahil edin. Çalışan SQLite veritabanını tutarlılık yöntemi olmadan kopyalamayın.
- Gerekli `.runtime` gizli bilgilerini, şifreleme/imza anahtarlarını ve yapılandırmayı güvenli biçimde yedekleyin; aktarımı şifreleyin. Gizli değerleri yayımlamayın ve TLS özel anahtarlarını tarayıcı istemcilerine vermeyin.
- Hedef sistemde uyumlu yazılım/şema ile yeni, izole birimlere geri yükleyin. Gerekli kimlik ve anahtarları yanlışlıkla yenilemeden hedefe özgü yolları ve ağ ayarlarını yeniden hazırlayın. Hesapları, MFA'yı, izinleri, veri bütünlüğünü, dosyaları ve kurtarma işlemini sınayın.
- Kabul tamamlanana kadar eski dağıtımı ve yedekleri koruyun; trafiği yalnız yetkili doğrulamadan sonra aktarın. Başlatma sorununu gidermek için üretim birimlerini silmeyin.

## 10. Ek modüller, güncelleme ve geri dönüş

Yedi modüllük temel kurulum tüm isteğe bağlı ürünleri etkinleştirmez. Her ek modülü uyumlu sabit kaynakla ayrıca hazırlayın ve ürün belgelerine uyun. İsteğe bağlı NextCode Git hizmeti için [NextCode işletim rehberini](https://github.com/human-centered-computing/nextcode/blob/main/docs/OPERATIONS.md) inceleyin. NextAI ayrıca sağlayıcı/model onayı ve kimlik bilgileri, NextContribution kısıtlı kimlikler, NextLedger ise başlatılmış durum ve onaylı imza malzemesi gerektirir. Deponun varlığı çalışır durumda olduğunun kanıtı değildir.

Güncellemeden önce kalıcı verileri yedekleyin, şema geçişlerini gözden geçirin, eski/yeni kaynak revizyonlarını ve imaj digest'lerini kaydedip izole ortamda sınayın. Geri dönüş yalnız eski imaja dönmekle gerçekleşmeyebilir; uyumlu veritabanı geri yüklemesi gerekebilir. Değişebilir `latest` etiketini veya otomatik yıkıcı geri yüklemeyi kullanmayın.

## Diğer belgeler ve doğrulama

- [NextConfig dağıtım rehberi (Türkçe)](https://github.com/human-centered-computing/nextconfig/blob/main/docs/DEPLOYMENT.tr.md)
- [NextDesign arayüz sürüm prosedürü](https://github.com/human-centered-computing/nextdesign/blob/main/docs/FRONTEND-RELEASE.md)
- [NextOpenSource](https://github.com/human-centered-computing/nextopensource) — sabitlenmiş özgün kaynaklar ve lisanslar
- [Docker Engine kurulumu](https://docs.docker.com/engine/install/) · [Docker Compose kurulumu](https://docs.docker.com/compose/install/)

**Doğrulama durumu:** Bu kurulum prosedürü ilgili depoların kaynaklarıyla, mevcut yerel NextDesign imajı dahil, uyumludur. Başka bir fiziksel bilgisayarda temiz kurulum veya uzak üretim sunucusunda tam dağıtım bu rehber kapsamında gerçekleştirilmemiştir; hedef sistemde kabul doğrulaması gerekir. Gerçek kimlik bilgileri ve runtime verileri içermez.
