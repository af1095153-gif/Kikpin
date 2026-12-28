import { notFound } from 'next/navigation';
import App from '../../../src/App';
import { ToolPageFrame } from '../../../src/components/creator-tools/ToolPageFrame';
import { PinItLinkExpander } from '../../../src/components/PinItLinkExpander';
import { PinterestThumbnailDownloader } from '../../../src/components/PinterestThumbnailDownloader';
import { InfoPageShell } from '../../../src/components/InfoPageShell';
import { Batch1DownloaderView, Batch1ToolView } from '../../../src/components/Batch1PageView';
import { buildBatch1Metadata, BATCH1_LANG_STATIC_PARAMS, EXPANDER_HREFLANGS, getBatch1LangRoute } from '../../../src/lib/batch1Meta';
import { getSeoPage } from '../../../src/seoPages';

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
    openGraph: { title: finalTitle, description: page.description, type: 'website', url: canonical, siteName: 'KikPin', locale: 'ar_SA' },
    twitter: { card: 'summary_large_image', title: finalTitle, description: page.description },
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
    return <ToolPageFrame eyebrow={page.eyebrow} title={page.heading || page.title} description={page.description} howTo={page.howTo} faqs={page.faqs} locale="ar"><PinterestThumbnailDownloader locale="ar" /><section className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h2 className="text-lg font-bold text-white">ما الذي يعمل وما الذي لا يعمل</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">تتوفر صورة الغلاف عندما يتيح Pinterest معاينة لمنشور عام. لا يمكن معالجة Pins الخاصة أو المحذوفة أو المقيدة أو التي لا تملك صورة ملصق.</p><p className="mt-3 text-xs text-zinc-400">تريد استخراج الصوت فقط من فيديو بنترست؟ جرّب أداة <a href="/ar/pinterest-audio-downloader" className="font-semibold text-[#FF7182] underline underline-offset-2">تحميل صوت فيديو بنترست (MP3)</a>.</p></section></ToolPageFrame>;
  }

  if (pathname === '/pin-it-link-expander') {
    return (
      <ToolPageFrame eyebrow={page.eyebrow} title={page.heading || page.title} description={page.description} howTo={page.howTo} faqs={page.faqs} locale="ar">
        <PinItLinkExpander locale="ar" />
        <section className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
          <h2 className="text-lg font-bold text-white">3 خطوات لحل مشكلة عدم فتح رابط pin.it</h2>
          <ol className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-300 md:grid-cols-3">
            <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">1. تأكد من الرابط الكامل:</strong> يجب أن يبدأ بـ <span dir="ltr" className="font-mono text-zinc-200">https://pin.it/</span> دون حذف أحرف من النهاية.</li>
            <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">2. فك الرابط هنا:</strong> انسخ الرابط الأصلي الكامل لتتجاوز أخطاء التوجيه داخل تطبيق بنترست.</li>
            <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">3. تحقق من الخصوصية:</strong> إذا ظهر أن المنشور غير موجود أو خاص فهذا يعني أنه محذوف أو في لوحة سرية.</li>
          </ol>
          <p className="mt-4 text-xs text-zinc-400">أدوات عربية إضافية: <a href="/ar/pinterest-audio-downloader" className="font-semibold text-[#FF7182] underline underline-offset-2">تحميل صوت فيديو بنترست (MP3)</a> · <a href="/ar/tools/pinterest-font-generator" className="font-semibold text-[#FF7182] underline underline-offset-2">زخرفة اسماء بنترست</a></p>
        </section>
      </ToolPageFrame>
    );
  }

  notFound();
}
