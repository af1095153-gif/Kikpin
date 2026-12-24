import { ArabicBlogHub } from '../../../src/ArabicHubs';

const site = 'https://kikpin.me';
const title = 'مدونة KikPin العربية — أدلة تحميل فيديوهات بنترست وبينتريست | KikPin';
const description = 'أدلة عملية لتحميل فيديوهات بنترست وبينتريست وحفظها في الاستديو أو المعرض بدون علامة مائية وبدون تطبيق. نصائح الأمان وحقوق النشر، Idea Pins والصوت، حل المشكلات، والجودة والصيغ.';

export const metadata = {
  title,
  description,
  keywords: ['تحميل فيديو من بنترست', 'تنزيل فيديو من بينتريست', 'حفظ فيديو بنترست', 'مدونة KikPin العربية', 'تحميل فيديو بنترست بدون علامة مائية'],
  alternates: {
    canonical: `${site}/ar/blog`,
    languages: {
      en: `${site}/blog`,
      ar: `${site}/ar/blog`,
      'hi-Latn': `${site}/hinglish/blog`,
      'x-default': `${site}/blog`,
    },
  },
  openGraph: {
    title,
    description,
    url: `${site}/ar/blog`,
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

export default function ArabicBlogPage() {
  return <ArabicBlogHub />;
}
