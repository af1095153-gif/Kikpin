import { notFound } from 'next/navigation';
import App from '../../../src/App';
import { ToolPageFrame } from '../../../src/components/creator-tools/ToolPageFrame';
import { PinItLinkExpander } from '../../../src/components/PinItLinkExpander';
import { PinterestThumbnailDownloader } from '../../../src/components/PinterestThumbnailDownloader';
import { InfoPageShell } from '../../../src/components/InfoPageShell';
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
    title: 'موسّع رابط pin.it — تحويل الرابط القصير إلى Pin عام',
    description: 'وسّع رابط pin.it عامًا إلى عنوان Pinterest المنظّف، واعرض معرّف Pin ثم انسخ الرابط أو افتحه في أداة التنزيل.',
    eyebrow: 'أداة روابط Pinterest',
    howTo: 'ألصق رابط pin.it، واضغط توسيع الرابط، ثم راجع عنوان Pinterest الناتج وانسخه أو افتحه في أداة التنزيل.',
    faqs: [
      ['ما الذي يعيده موسّع الرابط؟', 'يعرض عنوان Pin على Pinterest الذي يصل إليه رابط pin.it العام، لتتمكن من نسخه أو فتحه في KikPin.'],
      ['هل يكشف Pins الخاصة أو المحذوفة؟', 'لا. يستخدم الأداة مستخرج الروابط العامة ولا يتجاوز خصوصية اللوحات أو المنشورات المقيدة.'],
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
  return corePaths.map((path) => ({ lang: 'ar', slug: path.split('/').filter(Boolean) }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (lang !== 'ar') return {};
  const pathname = `/${slug.join('/')}`;
  const page = routeMetadata(pathname);
  if (!page) return {
    title: 'هذه الصفحة قيد التعريب | KikPin',
    description: 'نعمل على إعداد المحتوى العربي لهذه الصفحة. استخدم أحد أدوات التنزيل المتاحة باللغة العربية.',
    robots: { index: false, follow: true },
  };
  const canonical = `${site}/ar${pathname}`;
  const englishCanonical = `${site}${pathname}`;
  return {
    title: `${page.title} | KikPin`,
    description: page.description,
    alternates: {
      canonical,
      languages: { en: englishCanonical, ar: canonical, 'x-default': englishCanonical },
    },
    openGraph: { title: `${page.title} | KikPin`, description: page.description, type: 'website', url: canonical, siteName: 'KikPin' },
    twitter: { card: 'summary_large_image', title: `${page.title} | KikPin`, description: page.description },
  };
}

export default async function ArabicCoreRoute({ params }) {
  const { lang, slug } = await params;
  if (lang !== 'ar') notFound();
  const pathname = `/${slug.join('/')}`;
  const page = routeMetadata(pathname);
  if (!page) {
    return <InfoPageShell locale="ar" eyebrow="KikPin بالعربية" title="هذه الصفحة قيد التعريب" description="لم يكتمل المحتوى العربي لهذا المسار بعد، ولن نعرض النسخة الإنجليزية بدلًا منه. يمكنك متابعة استخدام أدوات التنزيل العربية المتاحة أدناه.">
      <nav aria-label="أدوات التنزيل العربية" className="flex flex-wrap gap-3 text-sm">
        <a href="/ar/pinterest-video-downloader" className="rounded-lg border border-white/10 px-4 py-3 text-zinc-200">منزّل الفيديو</a>
        <a href="/ar/pinterest-image-downloader" className="rounded-lg border border-white/10 px-4 py-3 text-zinc-200">منزّل الصور</a>
        <a href="/ar/pinterest-gif-downloader" className="rounded-lg border border-white/10 px-4 py-3 text-zinc-200">منزّل GIF</a>
        <a href="/ar/pinterest-idea-pin-downloader" className="rounded-lg border border-white/10 px-4 py-3 text-zinc-200">منزّل Idea Pin</a>
      </nav>
    </InfoPageShell>;
  }

  if (getSeoPage(pathname, 'ar')) return <App pathname={pathname} locale="ar" />;

  if (pathname === '/pinterest-thumbnail-downloader') {
    return <ToolPageFrame eyebrow={page.eyebrow} title={page.heading || page.title} description={page.description} howTo={page.howTo} faqs={page.faqs} locale="ar"><PinterestThumbnailDownloader locale="ar" /><section className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h2 className="text-lg font-bold text-white">ما الذي يعمل وما الذي لا يعمل</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">تتوفر صورة الغلاف عندما يتيح Pinterest معاينة لمنشور عام. لا يمكن معالجة Pins الخاصة أو المحذوفة أو المقيدة أو التي لا تملك صورة ملصق.</p></section></ToolPageFrame>;
  }

  if (pathname === '/pin-it-link-expander') {
    return <ToolPageFrame eyebrow={page.eyebrow} title={page.title} description={page.description} howTo={page.howTo} faqs={page.faqs} locale="ar"><PinItLinkExpander locale="ar" /><section className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h2 className="text-lg font-bold text-white">ما الذي يعمل وما الذي لا يعمل</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">لا يكشف الموسّع اللوحات الخاصة أو المنشورات المحذوفة، وقد يتطلب إرجاع العنوان توفر ملف مصدر عام.</p></section></ToolPageFrame>;
  }

  notFound();
}
