# NextMessage Branding

NextMessage, NextLife platformundaki merkezi mesajlaşma, bildirim ve duyuru modülüdür.

Bu klasör NextMessage ile ilgili görsel özelleştirme dosyaları için ayrılmıştır.

## Branding Strategy

- NextLife ortak marka değişkenleri `themes/shared/css/nextlife-brand.css` üzerinden kullanılacaktır.
- NextMessage UI ayrı geliştirilecektir.
- Novu gibi açık kaynak bildirim araçları doğrudan fork edilmeden servis olarak değerlendirilecektir.
- NextLife arayüzü, kurum kimliğiyle uyumlu özel bir bildirim merkezi sunacaktır.

## Implemented Prototype Areas

- Notification center
- Announcement center
- Message inbox
- Notification preferences
- Admin notification templates
- Delivery status screen

## Local Preview

NextMessage Docker profili çalışırken arayüz:

```text
http://localhost:8086
```

Arayüz `/api/status` üzerinden NextMessage runtime API'sine bağlanır ve
PostgreSQL, RabbitMQ ile Mailpit servislerinin canlı durumunu gösterir.

Dosya yapısı:

```text
themes/
  shared/css/nextlife-brand.css
  nextmessage/
    index.html
    css/nextmessage.css
    js/nextmessage.js
```
