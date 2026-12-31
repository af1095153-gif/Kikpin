import LocalizedHome from '../../src/LocalizedHome';
import { cms } from '../../lib/cms';
import { getReadingTime } from '../../lib/blog-reading-time.js';

const site = 'https://kikpin.me';
const languages = { en: `${site}/`, ru: `${site}/ru`, hi: `${site}/hi`, es: `${site}/es`, pt: `${site}/pt`, fr: `${site}/fr`, de: `${site}/de`, ar: `${site}/ar`, 'hi-Latn': `${site}/hinglish`, 'x-default': `${site}/` };

export const metadata = {
  title: 'KikPin — Free Pinterest Video Downloader (HD MP4 & GIF)',
  description: 'Free, ad-free Pinterest downloader by KikPin. Save Pinterest videos, Reels, photos, thumbnails & GIFs in original HD MP4—no watermark, no login, fast.',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  keywords: ['Pinterest video downloader', 'Pinterest link to video downloader', 'Pinterest image downloader', 'Pinterest GIF downloader', 'KikPin', 'pin.it downloader', 'Pinterest reels downloader', 'Pinterest story downloader'],
  alternates: { canonical: `${site}/`, languages },
  openGraph: {
    title: 'KikPin — Free Pinterest Video Downloader (HD MP4 & GIF)',
    description: 'Free, ad-free Pinterest downloader by KikPin. Save Pinterest videos, Reels, photos, thumbnails & GIFs in original HD MP4—no watermark, no login, fast.',
    type: 'website',
    url: `${site}/`,
    siteName: 'KikPin',
    locale: 'en_US',
    images: [{ url: `${site}/icons/icon-512.png`, width: 512, height: 512, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KikPin — Free Pinterest Video Downloader (HD MP4 & GIF)',
    description: 'Free, ad-free Pinterest downloader by KikPin. Save Pinterest videos, Reels, photos, thumbnails & GIFs in original HD MP4—no watermark, no login, fast.',
    images: [`${site}/icons/icon-512.png`],
  },
};

export default async function HomePage() {
  const entries = await cms.getEntries('blog');
  const localizedGuides = entries
    .filter(({ data }) => data.status === 'published' && data.locale === 'en')
    .map(({ slug, title, body, data }) => ({ slug, title, category: data.category, readTime: getReadingTime(body, data.locale), excerpt: data.excerpt, date: data.date, coverAlt: data.coverAlt, image: data.image, routePath: data.routePath }));
  return <LocalizedHome locale="en" localizedGuides={localizedGuides} />;
}
