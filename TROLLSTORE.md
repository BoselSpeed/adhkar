# التثبيت الدائم على آيفون عبر TrollStore

TrollStore يثبّت ملف `Adhkar-iOS.ipa` تثبيتًا دائمًا، بلا مدة 7 أيام وبلا إعادة توقيع.

## المتطلبات

- الآيفون على iOS 15.0 حتى 16.6.1، أو 16.7 RC (رقم البناء 20H18)، أو 17.0.
- لا يعمل TrollStore على iOS 17.0.1 وما بعده (ولا على iOS 18 أو 26 أو 27).
- طريقة تثبيت TrollStore تختلف حسب الطراز وإصدار iOS. اتبع الدليل الرسمي: <https://ios.cfw.guide/installing-trollstore>

## الخطوات

1. ثبّت TrollStore على الآيفون من الدليل الرسمي.
2. من إعدادات TrollStore اختر تطبيق نظام (مثل «نصائح») في خيار Persistence Helper، ليبقى TrollStore وتطبيقاته يعملون بعد إعادة تحميل أيقونات النظام.
3. نزّل `Adhkar-iOS.ipa` من GitHub Actions (Artifacts ← `Adhkar-iOS-unsigned`) وانقله إلى تطبيق «الملفات».
4. افتح TrollStore ← Apps ← + ← Install IPA File واختر الملف، أو اضغط على الملف في «الملفات» ← مشاركة ← TrollStore.
5. يظهر تطبيق «أذكار» في الشاشة الرئيسية ويعمل دائمًا.

## ملاحظات

- لا تحتاج إلى Apple ID ولا إلى AltStore.
- إزالة التطبيق تكون من TrollStore: Apps ثم اسحب التطبيق إلى اليسار (أو اضغط عليه) ثم Delete.
- لا تحدّث iOS: التحديث يزيل TrollStore وقد يمنع تثبيته مرة أخرى.
