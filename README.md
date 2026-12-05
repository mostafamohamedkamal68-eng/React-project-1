# React-project-1
React-project-1
## فكرة المشروع

ده متجر خضار معمول بـ React وTypeScript. واجهته بتعرض المنتجات وبتسمح بالبحث والتصفية والمفضلة والسلة. فيه كمان خادم Strapi منفصل عشان يجيب بيانات المنتجات.

## التطبيق بيبدأ إزاي؟

1. [index.html](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/index.html>) فيه المكان اللي الموقع بيظهر جواه وبيظهر فيه تحميل مبدئي قبل ما React يشتغل
2. [main.tsx](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/main.tsx>) بيشغّل React ويحمل التنسيق ويجهّز React Query لإدارة طلبات البيانات
3. [App.tsx](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/App.tsx>) بيشغّل نظام التنقل بين الصفحات
4. [AppRoutes.tsx](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/componant 2/Router/AppRoutes.tsx>) بيحدد الصفحة اللي تظهر وبيوصل السلة والبحث والمفضلة بواجهة المتجر

## الصفحات والتنقل

- `/` و`/shop`: صفحة المتجر كاملة.
 `/products`: صفحة بتعرض قائمة المنتجات اللي جت من Strapi
 `/header` و`/nav` و`/breadcrumb`: كل رابط منهم بيعرض جزء من الواجهة لوحده.
 `/login` و`/add-user`: بيرجعوا الزائر للمتجر؛ مفيش تسجيل دخول شغال حاليًا.
- أي رابط تاني بيرجع للمتجر برضه.

## أجزاء واجهة المتجر

 [EcobazarHeader.tsx](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/componant 2/EcobazarHeader.tsx>) فيه البحث زر المفضلة والسلة مع عدد المنتجات والإجمالي
 [EcobazarNav.tsx](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/componant 2/EcobazarNav.tsx>) فيه روابط التنقل وزر فتح وقفل القائمة
 [EcobazarBreadcrumb.tsx](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/componant 2/EcobazarBreadcrumb.tsx>) بيعرض مكان الزائر في الموقع زي «الرئيسية ثم الخضار»
[EcobazarShop.tsx](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/componant 2/EcobazarShop.tsx>) هو الجزء الأساسي: بيعرض المنتجات وبيفلترها بالسعر والتقييم والوسوم وبيسمح بالترتيب والبحث وإظهار المفضلة

في كارت المنتج الزائر يقدر يضيفه للمفضلة أو للسلة المنتج اللي خلص مخزونه بيظهر إنه غير متاح وزر إضافته للسلة بيكون مقفول السلة بتحسب عدد القطع والإجمالي لكن مفيش دفع أو تأكيد طلب حقيقي

## البيانات والخصائص

useState بيحفظ حاجات مؤقتة جوه الجزء اللي بيستخدمه زي فتح نافذة إضافة منتج، أو القيم اللي بتتكتب في النموذج أو فتح فلاتر المتجر
Zustand  بيجمع البيانات المشتركة بين أجزاء الموقع زي محتويات السلة والبحث والمفضلة بياناته بتفضل طول ما الموقع مفتوح لكنها مش محفوظة بعد تحديث الصفحة
Routes بتختار الصفحة حسب الرابط هي للتنقل مش لحفظ بيانات المستخدم
useQuery بيطلب منتجات المتجر من الـ API وبيتابع إذا كانت لسه بتحمّل أو حصل خطأ أو وصلت البيانات النتيجة بتتخزن مؤقتا لمدة خمس دقايق
useEffect مستخدم في صفحة المنتجات عشان يبدأ طلب التحميل وكمان في نموذج التعديل عشان يحدّث الاسم والسعر لما يتغير المنتج المختار
localStorage بيحفظ المنتجات اللي اتضافت أو اتعدلت أو اتمسحت في نفس المتصفح عشان التغييرات تفضل بعد تحديث الصفحة

## المنتجات والـ API

[useProducts.ts](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/hooks/useProducts.ts>) بيطلب المنتجات من Strapi عن طريق Axios وبعدها بيرتب شكل البيانات عشان الواجهة تعرف تعرض الاسم والسعر والصورة والتصنيف لو Strapi مش شغال المتجر بيعرض قائمة خضار احتياطية

صفحة `/products` بتستخدم [ProductsApi.tsx](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/componant 2/ProductsApi.tsx>) عشان تجيب المنتجات وتعرض حالة التحميل أو الخطأ، وفيها إعادة محاولة للتحميل.

أزرار الإضافة والتعديل والحذف اسمها Addapi وUpdateapi وDeleteapi لكن حاليا هي مش بتبعت التغييرات لـ Strapi بتخزنها محليًا في المتصفح. كمان السلة نفسها للتجربة داخل الموقع، ومش بتعمل حجز مخزون أو عملية شراء فعلية.

## الخادم والتصميم

خادم Strapi موجود في مجلد منفصل جوه المشروع. نموذج المنتج فيه الاسم والسعر والصورة، وفيه نموذج منفصل للتصنيفات فيه نقطة محتاجة مراجعة مستقبلًا: علاقة التصنيف في إعداد المنتج متوصلة حاليًا بنموذج المقالات، مش نموذج التصنيفات.

التصميم موجود في [index.css](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/index.css>) و[tailwindStyles.ts](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/tailwindStyles.ts>)، ومبني باستخدام Tailwind. الفوتر فيه روابط ونموذج اشتراك شكلي، لكن الاشتراك مش متوصل بخدمة فعلية حاليًا.

 التعديل اللي اتعمل

في [EcobazarShop.tsx](<C:/Users/Dell/Documents/e-commerce/React-project-end/React-1-project/react-1-1/src/componant 2/EcobazarShop.tsx>) أضفت تعريف التصنيف الناقص وربطته بحالة الفلاتر عشان يختفي خطأ TypeScript. فحص TypeScript نجح بعد التعديل. 
