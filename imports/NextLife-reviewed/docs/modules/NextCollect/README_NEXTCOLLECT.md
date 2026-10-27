# NextCollect Kurulum Paketi

Bu paket mevcut `docker-compose.yml` dosyanı silmeden NextCollect eklemek için hazırlanmıştır.

## Dosyalar

- `docker-compose.nextcollect.yml`: NextCollect servisleri ve gerekli override ayarları
- `.env.nextcollect.append`: `.env` dosyasına eklenecek değişkenler
- `infra/nginx/conf.d/nextcollect.conf`: Nginx route dosyası

## 1. Dosyaları proje köküne kopyala

```bash
cd /Users/muratdelen/Documents/NETXLIFE/NextLife
cp /indirilen/paket/docker-compose.nextcollect.yml ./docker-compose.nextcollect.yml
cp /indirilen/paket/infra/nginx/conf.d/nextcollect.conf ./infra/nginx/conf.d/nextcollect.conf
cat /indirilen/paket/.env.nextcollect.append >> .env
```

## 2. Hosts ekle

```bash
sudo nano /etc/hosts
```

Ekle:

```text
127.0.0.1 nextcollect.harran.edu.tr
```

Sonra:

```bash
sudo dscacheutil -flushcache
sudo killall -HUP mDNSResponder
```

## 3. NextID client oluştur

Realm: `harranuniversity`

Client:

```text
Client ID: nextcollect-proxy
Client type: OpenID Connect
Client authentication: ON
Standard flow: ON
```

Ayarlar:

```text
Valid redirect URIs:
http://nextcollect.harran.edu.tr/oauth2/callback

Web origins:
http://nextcollect.harran.edu.tr

Valid post logout redirect URIs:
http://nextcollect.harran.edu.tr/*
```

Client secret değerini `.env` içindeki şu satıra yaz:

```env
NEXTCOLLECT_OAUTH2_CLIENT_SECRET=...
```

## 4. Çalıştır

```bash
cd /Users/muratdelen/Documents/NETXLIFE/NextLife

docker compose -f docker-compose.yml -f docker-compose.nextcollect.yml --profile core --profile collect up -d \
  nextcollect-db nextcollect nextlife-redis nextcollect-oauth2-proxy nextlife-proxy
```

## 5. Test

```bash
curl -I -H 'Cookie:' http://nextcollect.harran.edu.tr/
```

Beklenen:

```text
HTTP/1.1 302 Found
Location: http://login.harran.edu.tr/realms/harranuniversity/...
```

Tarayıcı:

```text
http://nextcollect.harran.edu.tr/
```

LimeSurvey admin:

```text
http://nextcollect.harran.edu.tr/index.php/admin
```

Admin:

```text
Kullanıcı adı: admin
Şifre: nextlife_change_me
```
