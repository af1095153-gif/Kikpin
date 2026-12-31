import { ArabicGuidesHub } from '../../../../src/ArabicHubs';

const site = 'https://kikpin.me';
const title = 'كيفية تحميل فيديو من بنترست وبينتريست — أدلة خطوة بخطوة | KikPin';
const description = 'دليل تحميل فيديوهات بنترست وبينتريست على الآيفون والأندرويد والحاسوب. احفظ الفيديو في الاستديو أو المعرض بدون تطبيق وبدون علامة مائية، مع Idea Pins والصوت والجودة وصيغ MP4 وGIF وWebP.';

export const metadata = {
  title,
  description,
  keywords: ['كيفية تحميل فيديو من بنترست', 'تنزيل فيديو بينتريست', 'حفظ فيديو بنترست في الاستديو', 'تحميل فيديو بنترست بدون تطبيق', 'أدلة KikPin العربية'],
  alternates: {
    canonical: `${site}/ar/guides`,
    languages: {
      en: `${site}/how-to-download-pinterest-videos`,
      ar: `${site}/ar/guides`,
      'hi-Latn': `${site}/hinglish/guides`,
      'x-default': `${site}/how-to-download-pinterest-videos`,
    },
  },
  openGraph: {
    title,
    description,
    url: `${site}/ar/guides`,
    siteName: 'KikPin',
    type: 'website',
    locale: 'ar_AR',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function ArabicGuidesPage() {
  return <ArabicGuidesHub />;
}
