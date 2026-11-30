# NextRole

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Yerelleştirme standardı:** İngilizce esas, varsayılan ve yedek dildir; Almanca, Türkçe ve Arapça zorunlu seçilebilir çevirilerdir. Mevcut ek diller korunabilir. Bkz. [HCC politikası](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Depo ve modül bağımlılıkları

- **Bağımsız ürün deposu:** [NextRole](https://github.com/human-centered-computing/nextrole)
- [Framework depo kataloğu](../README.tr.md)

**İlgili modüller ve depolar (tasarım bağlantılarıdır; çalışan entegrasyon kanıtı değildir):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework tanımı](../NextID/README.tr.md)
- [NextApproval](https://github.com/human-centered-computing/nextapproval) · [Framework tanımı](../NextApproval/README.tr.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [Framework tanımı](../NextAudit/README.tr.md)
- [NextPerson](https://github.com/human-centered-computing/next-person) · [Framework tanımı](../NextPerson/README.tr.md)

## Amaç

NextRole, NextLife platformunda rol tanımları, rol atamaları ve rol tabanlı erişim kontrolü için planlanan uygulama çalışma alanıdır.

## Tasarım ve kabul ölçütleri (önerilen)

Rol kapsamını, atama onayını, asgari yetkiyi, iptali ve görevler ayrılığını tanımlayın. Rol atamaları denetlenebilir olmalıdır.

## Mimari

Uygulamaya özgü ayarlar, arayüzler ve entegrasyonlar burada bulunur. Ortak açık kaynak Core bileşenlerini buraya kopyalamak yerine [merkezî Core kataloğundan](../Core/README.tr.md) sürümleri belirlenerek kullanırız.

## Mevcut çalışma ve yerel uygulama

[Kişisel NextLife uygulama klasörü](https://github.com/muratdelen/NextLife/tree/main/apps/NextRole) tarihsel referans olarak korunur. Sonraki taşımalardan önce bağımlılıklar, lisanslar, gizlilik ve sır niteliğindeki veriler gözden geçirilmelidir.

Bu çalışma alanı artık bağımsız bir Compose projesi içerir. Arayüz `../NextLife/frontend` üzerinden, özel NextConfig tarafından sağlanan modüle özgü çalışma zamanı ayarlarıyla derlenir. Her kurulum kendi ağına ve yaşam döngüsüne sahiptir. NextID'ye modüller arası Compose bağımlılığı yerine URL üzerinden erişilir.

NextRole servis kodu, kullanıcıya ait NextLife çalışma kopyasından `service/` klasörüne taşındı.

Harran ayarları yalnızca [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr) içinde tutulur. `scripts/module.sh` başlatıcısını kullanın. Bkz. [taşıma kaynak bilgisi](../migration-provenance.json). 30 Kasım 2026 yerel SSO/API kontrollerinin başarılı olduğu raporlandı; canlı sisteme geçiş iddiası yoktur. Uygulama kodu ve yerel Compose projesi şu anda Framework içinde kalmaktadır; bağımsız kod aktarımı ve doğrulaması ayrı çalışmadır. Bu depo çalışan bir kurulum iddiasında bulunmaz.
