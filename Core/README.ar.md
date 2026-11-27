# Core

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

> هذه خلاصة مترجمة قيد المراجعة وليست ترجمة كاملة. يرجع إلى [المصدر الإنجليزي](README.md) للتفاصيل ومعايير القبول.

كتالوج التكامل المثبت بالإصدار لمكونات NextLife المشتركة، لا نسخ لتاريخ المصدر أو تفويض نشر أو ترخيص. ثلاثة submodules مثبتة في 27 أكتوبر 2026: NextID-Core (Apache-2.0، Keycloak)، NextRole-Core (README فقط، لا ترخيص مفتوح مختار)، NextLog-Core (خاص، يتطلب وصولاً منفصلاً وإعدادات تطوير لا تصلح للإنتاج). التحديثات الجديدة لا تحدث الوحدات تلقائياً.

الاستنساخ المتكرر بـ `git clone --recurse-submodules https://github.com/human-centered-computing/nextlife-framework.git` أو `git submodule update --init --recursive` ثم `git submodule status`. لا إعادة ترخيص تحت AGPL تلقائياً؛ حافظ على التراخيص، ولا أسرار أو بيانات حية في Git. افحص الأمن والتبعيات والعقود والتوافق والاختبار قبل التكامل؛ ثلاثة مراجع لا شجرات مصدر مضمّنة أو خدمات عاملة.

## روابط المصدر

- [`Core/NextID-Core`](./NextID-Core)
- [muratdelen/NextID-Core](https://github.com/muratdelen/NextID-Core)
- [`8ec0daff8187`](https://github.com/muratdelen/NextID-Core/commit/8ec0daff818713f106ebbd816581fbe6358f2557)
- [`Core/NextRole-Core`](./NextRole-Core)
- [muratdelen/NextRole-Core](https://github.com/muratdelen/NextRole-Core)
- [`11fb66ece3e6`](https://github.com/muratdelen/NextRole-Core/commit/11fb66ece3e6b6f5ecc51cab05521f5619d61b56)
- [`Core/NextLog-Core`](./NextLog-Core)
- [muratdelen/NextLog-Core](https://github.com/muratdelen/NextLog-Core)
- [`f8b19a813c41`](https://github.com/muratdelen/NextLog-Core/commit/f8b19a813c419a636af01ccd95b5c187473301f2)
- [NextLife main README](../README.md)