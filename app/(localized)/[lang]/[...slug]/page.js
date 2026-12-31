import { notFound } from 'next/navigation';
import App from '../../../../src/App';
import { ToolPageFrame } from '../../../../src/components/creator-tools/ToolPageFrame';
import { PinItLinkExpander } from '../../../../src/components/PinItLinkExpander';
import { PinterestThumbnailDownloader } from '../../../../src/components/PinterestThumbnailDownloader';
import { InfoPageShell } from '../../../../src/components/InfoPageShell';
import { Batch1DownloaderView, Batch1ToolView } from '../../../../src/components/Batch1PageView';
import { buildBatch1Metadata, BATCH1_LANG_STATIC_PARAMS, EXPANDER_HREFLANGS, getBatch1LangRoute } from '../../../../src/lib/batch1Meta';
import { getSeoPage } from '../../../../src/seoPages';

const site = 'https://kikpin.me';
const corePaths = [
  '/pinterest-video-downloader',
  '/pinterest-image-downloader',
  '/pinterest-gif-downloader',
  '/pinterest-idea-pin-downloader',
  '/pinterest-story-downloader',
  '/pinterest-carousel-downloader',
  '/pinterest-thumbnail-downloader',
  '/pin-it-link-expander',
];

const standalonePages = {
  '/pinterest-thumbnail-downloader': {
    title: 'تنزيل غلاف فيديو Pinterest بجودة عالية',
    heading: 'أداة تنزيل صورة غلاف الفيديو من Pinterest',
    description: 'تحميل صورة مصغرة لفيديو بنترست بدون علامة التشغيل: احفظ صورة الغلاف التي يتيحها Pinterest من دون التقاط لقطة شاشة لمشغّل الفيديو.',
    eyebrow: 'أداة غلاف فيديو Pinterest',
    howTo: 'ألصق رابط فيديو Pin عامًّا، واعرض صورة الغلاف المتاحة، ثم نزّل نسخة JPG إلى جهازك.',
    faqs: [
      ['ما المنشورات التي تعمل مع أداة الغلاف؟', 'تعمل عندما يتيح Pinterest صورة غلاف أو معاينة لمنشور فيديو عام. لا تتوفر Pins الخاصة أو المحذوفة أو المقيدة أو التي لا تملك صورة غلاف.'],
      ['هل تُرفع الصورة إلى خادم KikPin؟', 'لا. يجلب KikPin صورة المعاينة العامة، ويحوّل نسخة JPG محليًا في متصفحك.'],
      ['لماذا لا تظهر صورة الغلاف؟', 'لا يتيح Pinterest صورة غلاف منفصلة لكل Pin. جرّب منشور فيديو عامًا آخر.'],
      ['كيف أنزّل الغلاف من دون علامة التشغيل؟', 'يحفظ KikPin صورة الملصق التي يقدمها Pinterest، لا لقطة شاشة لمشغّل الفيديو؛ لذلك لا تظهر أزرار المشغّل في الصورة. إذا كانت علامة التشغيل جزءًا من صورة المصدر نفسها فلا يمكن حذفها من دون تعديل الصورة.'],
      ['ما الفرق بين صورة الغلاف المصغرة وملف الفيديو الأصلي؟', 'صورة الغلاف هي الإطار الثابت الذي يعرضه بنترست قبل تشغيل الفيديو، وتكون بصيغة JPG خفيفة وحادة ومناسبة للتصميم أو المدونات أو أرشفة الأفكار، بينما يحفظ الفيديو الكامل الحركة والصوت بصيغة MP4.'],
      ['هل تناسب صور الغلاف المستخرجة التصميم على Canva أو الجوال؟', 'نعم. تُحفظ الصورة بالدقة الكاملة التي يرسلها بنترست دون قصّ أو ضغط إضافي، ويمكن فتحها مباشرة في تطبيقات التصميم أو تحرير الصور على الآيفون والأندرويد أو سطح المكتب.'],
      ['هل يمكن استخراج الغلاف من روابط pin.it المختصرة؟', 'بالتأكيد. تدعم الأداة روابط pin.it القصيرة وجميع نطاقات بنترست الإقليمية، وتستخرج صورة المعاينة تلقائيًا بمجرد لصق الرابط والضغط على زر البحث.'],
    ],
  },
  '/pin-it-link-expander': {
    title: 'فتح رابط pin.it — فك روابط بنترست المختصرة بأمان',
    heading: 'فتح وفك روابط pin.it المختصرة من بنترست',
    description: 'اكشف الرابط الأصلي لأي رابط pin.it مختصر من بنترست قبل فتحه. أداة مجانية لفحص وفك روابط بنترست وتوجيهها بسرعة على الجوال والكمبيوتر.',
    eyebrow: 'أداة روابط بنترست · فحص آمن',
    howTo: 'ألصق رابط pin.it، واضغط توسيع الرابط، ثم راجع عنوان Pinterest الناتج وانسخه أو افتحه في أداة التنزيل.',
    faqs: [
      ['كيف يمكن فتح رابط pin.it إذا لم يعمل على الجوال؟', 'الصق الرابط المختصر في الأداة أعلاه للحصول على رابط pinterest.com الكامل وفتحه مباشرة في المتصفح بدون حلقات إعادة توجيه تطبيق بنترست.'],
      ['ما الذي يعيده موسّع الرابط؟', 'يعرض عنوان Pin الأصلي على Pinterest ومعرّفه الرقمي الذي يصل إليه رابط pin.it العام، لتتمكن من نسخه أو فتحه في KikPin.'],
      ['هل يكشف Pins الخاصة أو المحذوفة؟', 'لا. تستخدم الأداة مستخرج الروابط العامة فقط ولا تتجاوز خصوصية اللوحات أو المنشورات المقيدة.'],
      ['لماذا تعذّر توسيع الرابط القصير؟', 'تحقق من نسخ الرابط كاملًا ومن أنه يفتح منشورًا عامًا في Pinterest. لا يمكن توسيع الروابط المنتهية أو غير الصالحة أو غير المتاحة.'],
      ['لماذا تفشل روابط pin.it في بعض المتصفحات أو تطبيقات المراسلة؟', 'تقوم تطبيقات مثل واتساب أو المتصفحات المدمجة أحيانًا بإضافة نص حول الرابط أو اعتراض التوجيه التلقائي لفتح تطبيق بنترست بدل صفحة الويب. فك الرابط يمنحك عنوان Pin المباشر الذي يعمل بثبات في أي متصفح.'],
      ['هل فحص رابط pin.it قبل فتحه آمن؟', 'نعم. تعرض لك الأداة الوجهة النهائية ومعرّف المنشور الرقمي دون تحميل أي ملفات على جهازك، مما يساعدك على التأكد من أن الرابط يشير فعلًا إلى منشور بنترست عام وليس إلى موقع خارجي.'],
      ['ماذا أفعل بعد الحصول على رابط pinterest.com/pin/ الكامل؟', 'يمكنك فتح الرابط مباشرة في المتصفح، أو مشاركته بشكل أنظف، أو لصقه في أداة تحميل الفيديو أو تحميل الصوت MP3 على KikPin لحفظ المحتوى بجودته الأصلية.'],
    ],
  },
};

function routeMetadata(pathname) {
  const page = getSeoPage(pathname, 'ar');
  if (page) return page;
  return standalonePages[pathname] || null;
}

export function generateStaticParams() {
  return [
    ...corePaths.map((path) => ({ lang: 'ar', slug: path.split('/').filter(Boolean) })),
    ...BATCH1_LANG_STATIC_PARAMS,
  ];
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const pathname = `/${slug.join('/')}`;
  const batch1 = getBatch1LangRoute(lang, pathname);
  if (batch1) return buildBatch1Metadata(batch1.page, batch1.hreflangs);

  if (lang !== 'ar') return {};
  const page = routeMetadata(pathname);
  if (!page) return {
    title: 'هذه الصفحة قيد التعريب | KikPin',
    description: 'نعمل على إعداد المحتوى العربي لهذه الصفحة. استخدم أحد أدوات التنزيل المتاحة باللغة العربية.',
    robots: { index: false, follow: true },
  };
  const canonical = `${site}/ar${pathname}`;
  const englishCanonical = `${site}${pathname}`;
  const hreflangs = pathname === '/pin-it-link-expander'
    ? EXPANDER_HREFLANGS
    : pathname === '/pinterest-thumbnail-downloader'
      ? { en: englishCanonical, hi: `${site}/hi/pinterest-thumbnail-downloader`, ar: canonical, 'x-default': englishCanonical }
      : pathname === '/pinterest-gif-downloader'
        ? { en: englishCanonical, hi: `${site}/hi/pinterest-gif-downloader`, 'hi-Latn': `${site}/hinglish/pinterest-gif-downloader`, ar: canonical, 'x-default': englishCanonical }
        : pathname === '/pinterest-image-downloader'
          ? { en: englishCanonical, 'hi-Latn': `${site}/hinglish/pinterest-image-downloader`, ar: canonical, 'x-default': englishCanonical }
          : { en: englishCanonical, ar: canonical, 'x-default': englishCanonical };
  const finalTitle = pathname === '/pin-it-link-expander' ? page.title : `${page.title} | KikPin`;
  return {
    title: finalTitle,
    description: page.description,
    alternates: {
      canonical,
      languages: hreflangs,
    },
    openGraph: {
      title: finalTitle,
      description: page.description,
      type: 'website',
      url: canonical,
      siteName: 'KikPin',
      locale: 'ar_SA',
      images: [{ url: `${site}/icons/icon-512.png`, width: 512, height: 512, alt: 'KikPin' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: finalTitle,
      description: page.description,
      images: [`${site}/icons/icon-512.png`],
    },
  };
}

export default async function LocalizedCatchAllRoute({ params }) {
  const { lang, slug } = await params;
  const pathname = `/${slug.join('/')}`;
  const batch1 = getBatch1LangRoute(lang, pathname);
  if (batch1) {
    return batch1.type === 'downloader'
      ? <Batch1DownloaderView page={batch1.page} />
      : <Batch1ToolView page={batch1.page} />;
  }

  if (lang !== 'ar') notFound();
  const page = routeMetadata(pathname);
  if (!page) {
    return <InfoPageShell locale="ar" eyebrow="KikPin بالعربية" title="هذه الصفحة قيد التعريب" description="لم يكتمل المحتوى العربي لهذا المسار بعد، ولن نعرض النسخة الإنجليزية بدلًا منه. يمكنك متابعة استخدام أدوات التنزيل العربية المتاحة أدناه.">
      <nav aria-label="أدوات التنزيل العربية" className="flex flex-wrap gap-3 text-sm">
        <a href="/ar/pinterest-video-downloader" className="rounded-lg border border-white/10 px-4 py-3 text-zinc-200">منزّل الفيديو</a>
        <a href="/ar/pinterest-image-downloader" className="rounded-lg border border-white/10 px-4 py-3 text-zinc-200">منزّل الصور</a>
        <a href="/ar/pinterest-gif-downloader" className="rounded-lg border border-white/10 px-4 py-3 text-zinc-200">منزّل GIF</a>
        <a href="/ar/pinterest-audio-downloader" className="rounded-lg border border-white/10 px-4 py-3 text-zinc-200">تحميل الصوت MP3</a>
      </nav>
    </InfoPageShell>;
  }

  if (getSeoPage(pathname, 'ar')) return <App pathname={pathname} locale="ar" />;

  if (pathname === '/pinterest-thumbnail-downloader') {
    return (
      <ToolPageFrame eyebrow={page.eyebrow} title={page.heading || page.title} description={page.description} howTo={page.howTo} faqs={page.faqs} locale="ar">
        <PinterestThumbnailDownloader locale="ar" />
        <section className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
          <h2 className="text-lg font-bold text-white">خطوات حفظ صورة غلاف فيديو بنترست بجودة واضحة</h2>
          <ol className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-300 md:grid-cols-3">
            <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="block text-white">1. انسخ رابط المنشور</strong><p className="mt-2 text-zinc-400">افتح فيديو بنترست العام واضغط على زر المشاركة ثم نسخ الرابط سواء كان عنوان <span dir="ltr" className="font-mono text-zinc-200">pinterest.com</span> أو رابطًا مختصرًا <span dir="ltr" className="font-mono text-zinc-200">pin.it</span>.</p></li>
            <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="block text-white">2. استخرج صورة الغلاف الأصلية</strong><p className="mt-2 text-zinc-400">الصق الرابط في الحقل أعلاه لتعرض الأداة صورة الملصق الثابتة كما يقدمها بنترست من دون أيقونة التشغيل أو شريط التقدم.</p></li>
            <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="block text-white">3. نزّل نسخة JPG محليًا</strong><p className="mt-2 text-zinc-400">اضغط على زر التنزيل لحفظ الصورة فورًا بصيغة JPG عالية الوضوح في معرض الصور أو مجلد التنزيلات.</p></li>
          </ol>
        </section>
        <section className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
          <h2 className="text-lg font-bold text-white">متى يحتاج صنّاع المحتوى إلى صورة الغلاف؟</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">تساعدك صورة الغلاف النظيفة على إنشاء لوحات إلهام متناسقة، ومقارنة أفكار التصاميم والألوان قبل إطلاق حملة جديدة، أو حفظ مرجع بصري سريع لوصفات الطبخ والديكور والمشاريع اليدوية بدل التقاط لقطات شاشة مشوّشة تحتوي على أزرار التطبيق. كما يمكنك الاستفادة من هذه الصورة مباشرة داخل محررات التصميم لإعداد صور مصغرة واضحة للمقالات أو الفيديوهات.</p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">تتوفر صورة الغلاف عندما يتيح Pinterest معاينة لمنشور عام فقط. لا يمكن معالجة المنشورات الخاصة أو المحذوفة أو المقيدة أو التي لا تملك صورة ملصق منفصلة.</p>
          <p className="mt-3 text-xs text-zinc-400">تريد استخراج الصوت فقط من فيديو بنترست؟ جرّب أداة <a href="/ar/pinterest-audio-downloader" className="font-semibold text-[#FF7182] underline underline-offset-2">تحميل صوت فيديو بنترست (MP3)</a> أو فك الروابط المختصرة عبر <a href="/ar/pin-it-link-expander" className="font-semibold text-[#FF7182] underline underline-offset-2">موسّع رابط pin.it</a>.</p>
        </section>
      </ToolPageFrame>
    );
  }

  if (pathname === '/pin-it-link-expander') {
    return (
      <ToolPageFrame eyebrow={page.eyebrow} title={page.heading || page.title} description={page.description} howTo={page.howTo} faqs={page.faqs} locale="ar">
        <PinItLinkExpander locale="ar" />
        <section className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
          <h2 className="text-lg font-bold text-white">لماذا لا تفتح روابط pin.it المختصرة أحيانًا؟</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">يولّد تطبيق بنترست روابط قصيرة تبدأ بـ <span dir="ltr" className="font-mono text-zinc-200">pin.it</span> لتسهيل المشاركة السريعة عبر واتساب والرسائل، لكن بعض المتصفحات المدمجة تعترض التحويل التلقائي أو تفقد معرّف المنشور، ما يؤدي إلى صفحة فارغة أو رسالة بأن الرابط غير صالح. عند توسيع الرابط عبر KikPin تحصل على عنوان <span dir="ltr" className="font-mono text-zinc-200">pinterest.com/pin/</span> المباشر النظيف الذي يفتح بسلاسة على الأندرويد والآيفون والكمبيوتر.</p>
        </section>
        <section className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
          <h2 className="text-lg font-bold text-white">3 خطوات لحل مشكلة عدم فتح رابط pin.it</h2>
          <ol className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-300 md:grid-cols-3">
            <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">1. تأكد من الرابط الكامل:</strong> يجب أن يبدأ بـ <span dir="ltr" className="font-mono text-zinc-200">https://pin.it/</span> دون حذف أحرف من النهاية، كما تتجاهل الأداة أي نص إضافي ملتصق بالرسالة تلقائيًا.</li>
            <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">2. فك الرابط هنا:</strong> اضغط توسيع الرابط ثم انسخ العنوان الأصلي الكامل لتتجاوز أخطاء التوجيه وحلقات التحميل داخل تطبيق بنترست.</li>
            <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">3. تحقق من الخصوصية:</strong> إذا ظهر أن المنشور غير موجود أو خاص فهذا يعني أنه محذوف أو موضوع داخل لوحة سرية لا يمكن الوصول إليها بدون حساب.</li>
          </ol>
          <p className="mt-4 text-xs text-zinc-400">أدوات عربية إضافية: <a href="/ar/pinterest-audio-downloader" className="font-semibold text-[#FF7182] underline underline-offset-2">تحميل صوت فيديو بنترست (MP3)</a> · <a href="/ar/pinterest-thumbnail-downloader" className="font-semibold text-[#FF7182] underline underline-offset-2">تنزيل غلاف فيديو بنترست</a> · <a href="/ar/tools/pinterest-font-generator" className="font-semibold text-[#FF7182] underline underline-offset-2">زخرفة اسماء بنترست</a></p>
        </section>
      </ToolPageFrame>
    );
  }

  notFound();
}
