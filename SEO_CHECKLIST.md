# دليل السيو والإطلاق النهائي — مستقبل الديكور (Mostakbal El-Decor)

هذا الدليل يلخص الخطوات السريعة لتجهيز الموقع قبل النشر الرسمي وربطه بمحركات البحث.

## 1. تحديث بيانات التواصل والمناطق (Local SEO)
افتح الملف:
- `src/data/siteConfig.ts`

عدّل القيم التالية:
- `contact.phoneDisplay` و `contact.phoneHref` (رقم الهاتف الحقيقي بصيغة دولية).
- `contact.whatsappNumber` (رقم الواتساب بصيغة دولية مثل `2010XXXXXXXX` بدون علامة `+` أو مسافات).
- `contact.email` و `contact.officeNote` و `contact.workingHours`.
- `serviceAreas` (المدن والأحياء الفعلية التي تستهدفها، مثل: التجمع الخامس، الشيخ زايد، أكتوبر، العاصمة الإدارية، المعادي...).
- `canonicalUrl` (رابط الدومين النهائي بعد ربطه).

## 2. ربط النطاق المخصص و Google Search Console
افتح الملف:
- `index.html`

وقم بالتالي:
1. استبدل `https://mostakbal-eldecor.example.com/` بالنطاق النهائي في:
   - `<link rel="canonical">`
   - `<link rel="alternate" hreflang="ar">`
   - `<link rel="alternate" hreflang="x-default">`
   - `<meta property="og:url">`
   - حقل `"url"` داخل بيانات JSON-LD (`HomeAndConstructionBusiness`).
2. حدّث حقل `"telephone"` و `"areaServed"` داخل JSON-LD لتطابق `src/data/siteConfig.ts`.
3. فعّل سطر التحقق من Search Console بإلغاء التعليق وإضافة رمز التحقق الخاص بك:
   ```html
   <meta name="google-site-verification" content="YOUR_VERIFICATION_CODE" />
   ```
4. أضف صورة مشاركة اجتماعية (`og:image` و `twitter:image`) بمقاس `1200×630` بدون علامات مائية بعد رفعها على النطاق الرسمي.

## 3. تحديث الصور ومراجعة العلامات المائية
افتح الملف:
- `src/data/catalogData.ts`

- افحص كل صورة من صور المواقع بعناية قبل إضافتها، وقم **بقص أو استبدال أي صورة تحتوي على علامة مائية للمصوّر أو تاريخ/شعار الهاتف**.
- ضع الصور النهائية النظيفة بصيغة `WebP` أو `JPG` مضغوطة (عرض `1200px` تقريباً) داخل `src/assets/images/`، ثم حدّث مسار `image` ونص `alt` العربي لكل عمل.

## 4. الأسئلة الشائعة (FAQ Schema)
عند تعديل أي سؤال أو إجابة في:
- `src/data/processAndFaqData.ts` (`FAQ_ITEMS`)

تأكد من تحديث نفس النص داخل `<script type="application/ld+json">` (`FAQPage`) في `index.html` للحفاظ على تطابق المحتوى المرئي مع البيانات المنظمة.
