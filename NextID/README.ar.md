# NextID

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **معيار التوطين:** الإنجليزية هي اللغة المرجعية والافتراضية والاحتياطية؛ والألمانية والتركية والعربية ترجمات إلزامية قابلة للاختيار. يجوز الاحتفاظ باللغات الإضافية الموجودة. راجع [سياسة HCC](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## المستودع واعتماديات الوحدات

- **مستودع المنتج المستقل:** [NextID](https://github.com/human-centered-computing/nextid)
- [دليل مستودعات إطار العمل](../README.ar.md)

**الوحدات والمستودعات المرتبطة (مراجع تصميمية وليست دليلًا على تكامل عامل):**

- [NextRole](https://github.com/human-centered-computing/nextrole) · [مواصفات إطار العمل](../NextRole/README.ar.md)
- [NextOrg](https://github.com/human-centered-computing/nextorg) · [مواصفات إطار العمل](../NextOrg/README.ar.md)
- [NextLog](https://github.com/human-centered-computing/nextlog) · [مواصفات إطار العمل](../NextLog/README.ar.md)
- [NextPerson](https://github.com/human-centered-computing/next-person) · [مواصفات إطار العمل](../NextPerson/README.ar.md)
- [NextConfig](https://github.com/human-centered-computing/nextconfig)

## الغرض

NextID هو مساحة عمل تطبيق ضمن NextLife مخصصة لـالهوية المركزية والمصادقة وتسجيل الدخول الموحد ودورة حياة الحسابات.

## تكامل NextPerson (مقترح)

يبقى [NextPerson](../NextPerson/README.ar.md) وحدة مستقلة لإدارة معلومات الأشخاص. يصادق NextID على الحسابات ويدير بيانات الاعتماد والجلسات ويوفر تعيينات الهوية المتحقق منها، ولا يصبح المستودع المرجعي لجميع البيانات الشخصية أو بيانات الطلاب والموظفين. يدمج NextPerson سجلات الأنظمة المصدرية المصرح بها ويمكنه تمثيل الأشخاص دون حسابات. تظل سياسة التفويض لدى NextRole والعلاقات التنظيمية لدى NextOrg. هذا حد تصميمي وليس تكاملًا مُشغّلًا.

## معايير التصميم والقبول (مقترحة)

حدّد المصادقة ودورة حياة الهوية واتحاد الهويات بصورة منفصلة عن التفويض حسب الدور. قيّم موفري الهوية الحاليين قبل اختيار الحلول أو ترحيلها.

## الهندسة المعمارية

تندرج هنا الإعدادات والواجهات والتكاملات الخاصة بالتطبيق. يجب أن تبقى مكونات Core المشتركة مفتوحة المصدر ذات إصدارات مستقلة، وأن تتم الإشارة إليها عبر [دليل Core المركزي](../Core/README.md) بدلًا من نسخها إلى هذه الوحدة.

## العمل الحالي

يحتوي مستودع NextLife الشخصي على [مساحة عمل تطبيق NextID القائمة](https://github.com/muratdelen/NextLife/tree/main/apps/NextID). وهي مرجع للتقييم والترحيل لاحقًا؛ **لم يُنسخ كودها المصدري أو إعداداتها إلى هنا بعد**. راجع التبعيات والتراخيص والخصوصية والأسرار قبل أي ترحيل.

**الحالة:** هيكل توثيقي فقط؛ لا يحتوي هذا المستودع بعد على تنفيذ التطبيق المُرحّل.
