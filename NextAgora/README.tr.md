# NextAgora

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md)

**Fikirden hikâyeye, hikâyeden çıkarıma; çıkarımdan araştırmaya ve uygulamaya.**

NextAgora, NextLife bünyesindeki ortak düşünme, tartışma ve bilimsel çalışma alanıdır. Burada fikirler kaydedilir; gerekçeleri, karşı görüşleri, araştırma kaynakları ve etik-hukuki etkileri tartışılır. Makale taslakları ve bilişim projeleri de bu alanda geliştirilir.

## Neden “Agora” adı?

**Agora**, Antik Yunan kentlerinde insanların buluştuğu; kamusal meseleleri tartıştığı, fikir alışverişinde bulunduğu, ticaret yaptığı ve toplumsal yaşamı paylaştığı meydandı. **NextAgora**, bu kamusal buluşma alanı fikrini NextLife'ın dijital dünyasına taşır. İnsanların ve yapay zekâ sistemlerinin birlikte düşündüğü, önerileri tartıştığı, katkıları kayıt altına aldığı ve fikirleri bilimsel araştırmalara veya uygulanabilir projelere dönüştürdüğü ortak bir alandır. Sıradan bir forumdan farklı olarak tartışmaların gerekçeleri, karşıt görüşleri ve katkı geçmişi izlenebilir biçimde korunur.

## Birbirini tamamlayan iki ortam

**NextAgora — tartışma ve geliştirme merkezi.** Fikirler burada doğar, gerekçelendirilir, eleştirilir, yeniden değerlendirilir ve olgunlaştırılır.

**[Human-Centered Universe](https://github.com/human-centered-computing/human-centered-universe) — hikâye temelli düşünce laboratuvarı.** Uygun fikirler burada alternatif durumlara, bağlantılı hikâyelere ve okuyucu seçimlerine dönüştürülebilir. Evrenin HUMAN, LIGHT ve DARK merkezleriyle kurduğu ilişki, farklı bakış açılarından olası sonuçları düşünmemizi sağlar.

[**Human-Centered Universe canlı uygulaması**](https://human-centered-computing.github.io/human-centered-universe/) · [Projenin ana açıklaması](https://github.com/human-centered-computing/human-centered-universe/blob/main/README.md)

Hikâyelerde gözlenen çelişkiler, beklenmedik sonuçlar veya eksik varsayımlar NextAgora'ya geri taşınır. **Bir hikâyenin sonucu, fikrin gerçekte doğru ya da yanlış olduğunun bilimsel kanıtı değildir.** Gerçek uygulanabilirlik için araştırma, prototip, etik değerlendirme ve saha testleri gereklidir.

## Birlikte geliştirme döngüsü

1. **Fikir üretimi:** [ideas](ideas/README.md) altında ihtiyaç, öneri ve sorular kaydedilir.
2. **Tartışma:** [discussions](discussions/README.md) altında kanıtlar, itirazlar, paydaşlar ve alternatif çözümler ele alınır.
3. **Hikâyeleştirme:** Uygun fikir, Human-Centered Universe'de bir hikâye ya da senaryoyla keşfedilir; ilgili hikâye kimliği kaydedilir.
4. **Çıkarım:** Hikâyenin ortaya çıkardığı riskler, eksikler ve yeni sorular [scenario-reviews](scenario-reviews/README.md) altında not edilir.
5. **Geri dönüş:** Bulgular NextAgora'da yeniden tartışılır; fikir değiştirilir, geliştirilir veya gerektiğinde bırakılır.
6. **Bilimsel ve uygulamalı çıktı:** Gelişen fikir [article](article/README.tr.md) altında makaleye, [projects](projects/README.md) altında projeye ya da her ikisine dönüşebilir.

**Bu süreç tek yönlü değil, tekrarlanan bir öğrenme döngüsüdür.**

## Çalışma alanları

- [Fikirler](ideas/README.md)
- [Tartışmalar](discussions/README.md)
- [Senaryo değerlendirmeleri](scenario-reviews/README.md)
- [Makale geliştirme](article/README.tr.md) — bilimsel makalelerin tek ana geliştirme alanı; her makale ayrı klasörde.
- [Önceki araştırma belgeleri](papers/README.tr.md) — eski `papers` alanı korunur; yeni makaleler `article` altında geliştirilir.
- [Projelendirme](projects/README.md)

## Klasör ve proje belgelendirme standardı

**NextAgora altında açılan her yeni klasörde**, klasörün **ne amaçla oluşturulduğunu**, hangi içeriği barındırdığını, nasıl kullanılacağını ve sorumlusunu açıklayan bir `README.md` bulunur. Her yeni klasör üst klasörün README dosyasından bağlantılanır. İngilizce temel belgedir; mümkün olduğunda `README.tr.md` ve `README.de.md` çevirileri eklenir. Açıklamasız veya boş klasör oluşturulmaz.

**Her proje için** [projects](projects/README.tr.md) altında ayrı bir klasör açılır. Klasör adı kısa, benzersiz, küçük harfli ve `kebab-case` biçiminde olur (örnek: `projects/citizen-feedback/`). Proje klasörü, [proje şablonundan](projects/PROJECT_TEMPLATE.tr.md) yararlanılarak hazırlanmış bir `README.md` ile başlar. Bu dosya projenin amacını, kapsamını, sorumlularını, durumunu, ilgili fikir/tartışma/araştırma/senaryo bağlantılarını ve katkı kayıtlarını açıklar. Yeni proje [proje dizinine](projects/README.tr.md) de eklenir. Fikir ve tartışma geçmişi kendi çalışma alanında korunur; proje içinden bağlantı verilir.

**Makale standardı:** Her bilimsel makale `article/<makale-adi>/` altında ayrı klasörde, açıklayıcı README, makale taslağı, kaynaklar, gerçek katkı sahipleri ve ilgili konu/tartışma bağlantılarıyla geliştirilir. Her makale [makale dizinine](article/README.tr.md) eklenir ve bulguları ilgili konu README'sine geri bağlanır. Öncelikle konu klasörlerinde çalışılır; daha geniş GitHub Discussions tartışması ancak konu olgunlaşınca açılabilir.

Klasör oluşturma, README yazma ve dizin güncelleme işlemleri şimdilik GitHub üzerinde elle yapılır; otomatik eşitleme henüz yoktur.

## İlkeler

- Her fikrin tanımlayıcı numarası, gerekçesi, sürümleri ve bağlantılı hikâye, araştırma veya proje kayıtları olmalıdır.
- İlk fikir sahibi ve sonraki katkı sahipleri ayrı kaydedilir; [NextContribution](../NextContribution/README.md) ilkeleri esas alınır.
- Farklı görüşler, belirsizlikler ve karar gerekçeleri korunur.
- Kurgu yoluyla ortaya çıkan çıkarımlarla bilimsel olarak doğrulanan sonuçlar açıkça ayrılır.
- Gizli çalışmalar, izin ve hak değerlendirmesi yapılmadan kamuya açık hikâyelerde paylaşılmaz.
- Uygulamaya alınacak işler [NextTask](../NextTask/README.md) üzerinden takip edilebilir.

**Durum:** Klasörler ve açıklamalar hazırdır. HCU ile otomatik eşitleme, yayın, görev aktarımı ve otomatik inceleme henüz geliştirilmedi.
