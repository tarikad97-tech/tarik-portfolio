# Tarik Adraoui — Portfolio

موقع شخصي ثابت (HTML / CSS / JS) بهوية بيضاء وذهبية، بثلاث لغات: العربية (الافتراضية، RTL) / Français / English.
بدون Build وبدون مكتبات JavaScript خارجية. المصدر الخارجي الوحيد: خطوط Google Fonts (Cairo, Inter, Playfair Display).

## البنية
```
index.html            الصفحة الرئيسية (Hero → About → Skills → Projects → Journey → Contact)
404.html              صفحة الخطأ (Cloudflare Pages يستعملها تلقائياً)
_headers              ترويسات الأمان (CSP…) والتخزين المؤقت
robots.txt
assets/css/style.css  التصميم (المتغيرات في أعلى الملف)
assets/js/i18n.js     كل النصوص بالثلاث لغات
assets/js/main.js     تبديل اللغة، القائمة، النموذج، الحركة
assets/images/        صورة الهيرو (jpg/webp)، favicon، og-image.jpg
```

## النشر على Cloudflare Pages
1. ارفع محتوى المجلد إلى مستودع GitHub (أو استعمل Direct Upload).
2. Create project → Connect to Git → اختر المستودع.
3. Framework preset: **None** · Build command: *(اتركه فارغاً)* · Build output directory: **/** (الجذر).
4. بعد النشر تأكد أن ملف `_headers` مُطبَّق (DevTools ← Network ← Response Headers).

## بعد تحديد الدومين النهائي
1. في `index.html` أزل علامتي التعليق `<!--` و`-->` حول كتلة canonical / og:image وبدّل `YOUR-DOMAIN` بدومينك
   (روابط og:image وcanonical يجب أن تكون مطلقة لتعمل معاينات المشاركة).
2. في `robots.txt` أضف السطر: `Sitemap: https://YOUR-DOMAIN/sitemap.xml`
3. أنشئ `sitemap.xml` (الموقع صفحة واحدة):
   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url><loc>https://YOUR-DOMAIN/</loc></url>
   </urlset>
   ```
4. إن ربطت دومين خطوط أو خدمة أخرى، حدّث `Content-Security-Policy` في `_headers`.

## التعديل
- **النصوص:** `assets/js/i18n.js`. النص العربي الافتراضي مكتوب أيضاً داخل `index.html` (للـ SEO ولحالة تعطّل JS)، فعند تعديل نص عربي غيّره في الملفين.
- **الألوان:** المتغيرات أعلى `style.css` (`--gold`, `--gold-deep`, `--ivory` …). `--gold-deep` مخصص للنص الذهبي الصغير لضمان التباين.
- **مشروع جديد:** انسخ عنصر `<article class="card project">` في `#projects`، وأضف مفاتيح نصوصه في `i18n.js` بالثلاث لغات. عند توفر لقطة شاشة حقيقية استبدل `.p-visual` بوسم `<img loading="lazy" width height alt>`.
- **الروابط الاجتماعية والبريد:** داخل `index.html`.

## نموذج التواصل
يفتح تطبيق البريد لدى الزائر برسالة جاهزة (`mailto:`)، ولا يرسل الموقع شيئاً بنفسه، والصفحة لا تدّعي أن الرسالة أُرسلت.
لاستقبال الرسائل مباشرة يلزم خدمة خارجية (مثل Formspree أو Cloudflare Worker)؛ لم تُضف لأنها تتطلب حساباً وموافقة.

## الأيقونات والتراخيص
الأيقونات: Font Awesome Free (CC BY 4.0) مدمجة داخل الصفحات. الخطوط: SIL OFL عبر Google Fonts.
