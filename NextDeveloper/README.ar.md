# NextDeveloper

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **معيار التوطين:** الإنجليزية هي اللغة المرجعية والافتراضية والاحتياطية؛ والألمانية والتركية والعربية ترجمات إلزامية قابلة للاختيار. يجوز الاحتفاظ باللغات الإضافية الموجودة. راجع [سياسة HCC](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## المستودع واعتماديات الوحدات

- **مستودع المنتج المستقل:** [NextDeveloper](https://github.com/human-centered-computing/nextdeveloper)
- [دليل مستودعات إطار العمل](../README.ar.md)

**الوحدات والمستودعات المرتبطة (مراجع تصميمية وليست دليلًا على تكامل عامل):**

- [NextCode](https://github.com/human-centered-computing/nextcode) · [مواصفات إطار العمل](../NextCode/README.ar.md)
- [NextAI](https://github.com/human-centered-computing/nextai) · [مواصفات إطار العمل](../NextAI/README.ar.md)
- [NextProject](https://github.com/human-centered-computing/nextproject) · [مواصفات إطار العمل](../NextProject/README.ar.md)
- [NextContribution](https://github.com/human-centered-computing/nextcontribution) · [مواصفات إطار العمل](../NextContribution/README.ar.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [مواصفات إطار العمل](../NextAudit/README.ar.md)
- [NextResult](https://github.com/human-centered-computing/nextresult) · [مواصفات إطار العمل](../NextResult/README.ar.md)
- [NextRoadmap](https://github.com/human-centered-computing/nextroadmap)

## الغرض

NextDeveloper هو مصنع البرمجيات المستقل المخطط له والمفتوح المصدر والمتمحور حول الإنسان التابع لـ Human-Centered Computing. ينسق التطوير البشري وتطوير الذكاء الاصطناعي والهجين بدل امتلاك مستودعات المصادر للمنتجات التي يبنيها. تحدد مساحة عمل NextLife هذه علاقته بالإطار الأوسع.

## الهندسة المعمارية

تندرج هنا الإعدادات والواجهات والتكاملات الخاصة بالتطبيق. يجب أن تبقى مكونات Core المشتركة مفتوحة المصدر ذات إصدارات مستقلة وأن تتم الإشارة إليها عبر [دليل Core المركزي](../Core/README.md) بدلًا من نسخها إلى هذه الوحدة.

## نطاق المصنع

- نواة Java/Spring Boot معيارية وعقود مستقلة عن المزود للمهام والمنفذين والأدوار والأدلة؛ سير عمل دائم (Temporal مرشح)، وتنفيذ معزول وموافقة بشرية صريحة.
- محولات مزود منفصلة (Codex ونماذج تجارية أو محلية أخرى) مع سياسات القدرات والخصوصية والتكلفة والأمن. يظل NextAI خدمة التكامل المشتركة المخطط لها.
- مساران للإنتاج: التطوير الأصلي وتكييف المصادر المفتوحة مع الحفاظ على المصدر الأصلي. تصميم واختبار وأمن ومراجعة مستقلة؛ لا يجوز للمؤلفين اعتماد عملهم.
- استخدام GitHub Projects/Issues لتنسيق المشاريع مبدئيًا والمستودعات وطلبات الدمج وActions للمصدر والتسليم. الحفاظ على واجهات مستقلة عن المزود لـ NextProject وNextCode والاستعادة المحلية؛ لا تجعل التطبيقات المنتجة تعتمد على المصنع في وقت التشغيل.
- تسجيل أدلة المساهمة البشرية المتحقق منها لـ NextContribution وسجلات التدقيق المستقلة لـ NextAudit؛ وتقييم الفائدة الفعلية عبر NextResult. لا تساوِ بين عمليات الإيداع أو استخدام الذكاء الاصطناعي والقيمة البشرية.

يُفترض أن يكون تنفيذ المصنع نفسه في مستودع المنظمة المستقل `human-centered-computing/nextdeveloper`. وتظل مستودعات المنتجات مستقلة. راجع [هندسة التطوير](../docs/software-factory-architecture.md).

## العمل الحالي

يحتوي مستودع NextLife الشخصي على [مساحة عمل تطبيق NextDeveloper القائمة](https://github.com/muratdelen/NextLife/tree/main/apps/NextDeveloper). وهي مرجع للتقييم والترحيل لاحقًا؛ **لم يُنسخ كودها المصدري أو إعداداتها إلى هنا بعد**. راجع التبعيات والتراخيص والخصوصية والأسرار قبل أي ترحيل.

**الحالة:** هيكل توثيقي فقط؛ لا يحتوي هذا المستودع بعد على تنفيذ التطبيق المُرحّل.
