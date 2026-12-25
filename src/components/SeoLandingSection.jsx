import FAQStructuredData from './FAQStructuredData';
import { FormatBenchmarkTable } from './FormatBenchmarkTable';
import { FreshnessBadge } from './FreshnessBadge';
import { GoogleFavoritesLink } from './GoogleFavoritesLink';
import PriorityToolContent from './PriorityToolContent';

const formatNotes = {
  '/pinterest-video-downloader': {
    heading: 'Video troubleshooting and format limits',
    works: 'Public video Pins with a source file Pinterest makes available; source audio stays when included.',
    limits: 'Private or deleted Pins cannot be accessed. Missing source audio cannot be restored, and unsupported streams may not download.',
    help: 'If a video is silent, preview its source and try another available source variant. On iPhone, open the downloaded MP4 in Files > Downloads, tap Share, then Save Video to Photos.',
  },
  '/pinterest-image-downloader': {
    heading: 'Image troubleshooting and format limits',
    works: 'Public image Pins and exposed carousel slides at the dimensions Pinterest provides.',
    limits: 'Pinterest may show thumbnails as well as originals; only exposed source files are downloadable. WebP stays WebP unless converted locally.',
    help: 'If the preview looks small, check its pixel dimensions and source URL before saving. WebP files can be converted to JPG or PNG in a browser-based image tool; no server upload is needed.',
  },
  '/pinterest-gif-downloader': {
    heading: 'Animated Pin troubleshooting and format limits',
    works: 'Animated Pins in the format Pinterest provides, including looping MP4 video.',
    limits: 'A Pin that looks like a GIF may not be stored as a .gif file. KikPin does not convert video into a GIF unless a GIF source is available.',
    help: 'Check the downloaded file extension. If Pinterest serves an MP4, open it in a video player; if it serves a GIF, open it in a compatible image viewer.',
  },
  '/pinterest-carousel-downloader': {
    heading: 'Carousel troubleshooting and format limits',
    works: 'Public multi-slide Pins with each image or video item Pinterest exposes.',
    limits: 'Some slides may not be returned as separate files. Private Pins are inaccessible, and resolution is determined by the source.',
    help: 'Copy the direct Pin share link rather than a board URL. If a slide is missing, reopen the Pin and retry; KikPin cannot recreate items Pinterest does not expose.',
  },
  '/pinterest-idea-pin-downloader': {
    heading: 'Idea Pin troubleshooting and format limits',
    works: 'Available public video clips and images from a multi-page Idea Pin.',
    limits: 'Pinterest may omit slides or source audio. KikPin cannot restore missing clips or add audio that is not in the source video.',
    help: 'Use the direct Idea Pin share link. If a clip has no sound, check whether Pinterest includes audio in the source. On iPhone, save the downloaded video from Files > Downloads with Share > Save Video.',
  },
  '/pinterest-story-downloader': {
    heading: 'Story Pin troubleshooting and format limits',
    works: 'Public Story Pin media that Pinterest still makes available.',
    limits: 'Expired, private, deleted, or restricted media cannot be extracted; the source format and resolution vary.',
    help: 'Copy the direct Story Pin share link and retry. If it no longer opens publicly on Pinterest, its source media is unavailable to KikPin.',
  },
};

export default function SeoLandingSection({ page }) {
  const isArabic = page.locale === 'ar';
  if (!isArabic && ['/pinterest-video-downloader', '/pinterest-image-downloader', '/pinterest-gif-downloader', '/how-to-download-pinterest-videos'].includes(page.pathname)) {
    return <PriorityToolContent page={page} />;
  }
  const ui = isArabic
    ? { works: 'ما الذي يعمل', limits: 'القيود', troubleshooting: 'استكشاف الأخطاء',
      defaultHeading: 'حدود المصدر ومشكلات التنزيل', defaultLimits: 'تتوقف الإتاحة والصيغة والدقة على الملفات العامة التي يتيحها Pinterest لهذا Pin. لا يتجاوز KikPin إعدادات الخصوصية ولا يستعيد ملفات مفقودة.',
      defaultHelp: 'تحقق من أن الرابط يشير إلى Pin عام واحد، ثم راجع معاينة الملف وأبعاده قبل التنزيل.' }
    : { works: 'What works', limits: 'What does not', troubleshooting: 'Troubleshooting', defaultHeading: 'Troubleshooting and source limits', defaultLimits: 'Availability, format, and resolution depend on the public files Pinterest exposes for this Pin.', defaultHelp: 'Check that the link points to one public Pin, then review the preview and dimensions before downloading.' };
  const notes = isArabic
    ? { heading: ui.defaultHeading, works: page.sectionIntro, limits: ui.defaultLimits, help: ui.defaultHelp }
    : formatNotes[page.pathname];
  const howToArticleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.h1,
    description: page.description,
    inLanguage: 'en',
    datePublished: '2026-11-24',
    dateModified: '2026-12-25',
    author: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
    publisher: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
    mainEntityOfPage: 'https://kikpin.me/how-to-download-pinterest-videos',
  };
  return (
    <section className="mt-16 border-t border-white/10 pt-12">
      <FAQStructuredData faqs={page.faqs} />
      {page.pathname === '/how-to-download-pinterest-videos' && <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-zinc-500"><span>Published <time dateTime="2026-11-24">Nov 24, 2026</time></span><FreshnessBadge datePublished="2026-11-24" dateModified="2026-12-25" /></div>}
      <h2 className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">{page.sectionTitle}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">{page.sectionIntro}</p>
      {page.imageVariantComparison && <section aria-labelledby="image-variant-comparison-heading" className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#141418]"><h3 id="image-variant-comparison-heading" className="px-5 pt-5 text-lg font-semibold text-white">{page.imageVariantComparison.title}</h3><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[640px] text-start text-sm"><caption className="sr-only">{page.imageVariantComparison.title}</caption><thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-zinc-400"><tr>{page.imageVariantComparison.headers.map((header) => <th key={header} scope="col" className="px-5 py-3">{header}</th>)}</tr></thead><tbody className="divide-y divide-white/10 text-zinc-300">{page.imageVariantComparison.rows.map(([path, role, detail]) => <tr key={path}><th scope="row" className="whitespace-nowrap px-5 py-3 font-mono font-semibold text-white">{path}</th><td className="px-5 py-3">{role}</td><td className="px-5 py-3">{detail}</td></tr>)}</tbody></table></div><p className="px-5 pb-5 pt-3 text-xs leading-relaxed text-zinc-500">{page.imageVariantComparison.note}</p></section>}
      {notes && (
        <section aria-labelledby="format-guidance-heading" className="mt-8 rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
          <h3 id="format-guidance-heading" className="text-lg font-semibold text-white">{notes.heading}</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <article><h4 className="text-sm font-semibold text-zinc-200">{ui.works}</h4><p className="mt-2 text-sm leading-relaxed text-zinc-400">{notes.works}</p></article>
            <article><h4 className="text-sm font-semibold text-zinc-200">{ui.limits}</h4><p className="mt-2 text-sm leading-relaxed text-zinc-400">{notes.limits}</p></article>
          </div>
          <details className="mt-4 border-t border-white/10 pt-4">
            <summary className="cursor-pointer text-sm font-semibold text-zinc-200">{ui.troubleshooting}</summary>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{notes.help}</p>
          </details>
        </section>
      )}
      {page.pathname === '/pinterest-video-downloader' && !isArabic && <FormatBenchmarkTable />}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">{page.topics.map((topic) => <article key={topic.title} className="rounded-2xl border border-white/10 bg-[#141418] p-6"><h3 className="text-base font-semibold text-white">{topic.title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{topic.description}</p></article>)}</div>
      <section aria-labelledby="download-guide-heading" className="mt-12 border-t border-white/10 pt-10"><h2 id="download-guide-heading" className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">{page.guideTitle}</h2><ol className="mt-6 grid gap-4 md:grid-cols-3">{page.steps.map((step, index) => <li key={step.title} className="rounded-2xl border border-white/10 bg-[#141418] p-5"><span className="flex size-8 items-center justify-center rounded-full border border-[#E60023]/40 bg-[#E60023]/10 text-sm font-semibold text-[#FF7182]">{index + 1}</span><h3 className="mt-4 text-sm font-semibold text-white">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.description}</p></li>)}</ol></section>
      <section aria-labelledby="download-faq-heading" className="mt-12 border-t border-white/10 pt-10"><h2 id="download-faq-heading" className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">{page.faqTitle}</h2><div className="mt-5 grid gap-4 md:grid-cols-3">{page.faqs.map((faq) => <article key={faq.question} className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h3 className="text-sm font-semibold leading-relaxed text-white">{faq.question}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{faq.answer}</p></article>)}</div></section>
      {page.pathname === '/how-to-download-pinterest-videos' && <><div className="mt-8 rounded-2xl border border-white/10 bg-[#141418] p-6"><h3 className="text-base font-semibold text-white">Troubleshooting pin.it links and private Pins</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">If a pin.it link does not open, copy it again from the Pinterest share menu or paste the full destination URL. KikPin cannot save private Pins, deleted Pins, or content whose owner has restricted access. Only public Pins and content you own or are permitted to use can be downloaded.</p></div><GoogleFavoritesLink className="mt-8" /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToArticleLd).replace(/</g, '\\u003c') }} /></>}
    </section>
  );
}
