import LocalizedHome from '../src/LocalizedHome';
import { cms } from '../lib/cms';
import { getReadingTime } from '../lib/blog-reading-time.js';

const site = 'https://kikpin.me';
const languages = { en: `${site}/`, ru: `${site}/ru`, hi: `${site}/hi`, es: `${site}/es`, pt: `${site}/pt`, fr: `${site}/fr`, de: `${site}/de`, ar: `${site}/ar`, 'hi-Latn': `${site}/hinglish`, 'x-default': `${site}/` };

export const metadata = {
  title: 'KikPin: Pinterest Downloader for Videos, Images & GIFs',
  description: 'Download Pinterest videos, Reels, photos, and GIFs in original HD MP4 with no watermark or login—plus 9 free zero-upload Pinterest creator tools.',
  keywords: ['Pinterest video downloader', 'Pinterest image downloader', 'Pinterest GIF downloader', 'KikPin', 'pin.it downloader', 'Pinterest reels downloader', 'Pinterest story downloader'],
  alternates: { canonical: `${site}/`, languages },
  openGraph: {
    title: 'KikPin: Pinterest Downloader for Videos, Images & GIFs',
    description: 'Download Pinterest videos, Reels, photos, and GIFs in original HD MP4 with no watermark or login—plus 9 free zero-upload Pinterest creator tools.',
    type: 'website',
    url: `${site}/`,
    siteName: 'KikPin',
    images: [{ url: `${site}/icon.png`, width: 96, height: 96, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KikPin: Pinterest Downloader for Videos, Images & GIFs',
    description: 'Download Pinterest videos, Reels, photos, and GIFs in original HD MP4 with no watermark or login—plus 9 free zero-upload Pinterest creator tools.',
    images: [`${site}/icon.png`],
  },
};

export default async function HomePage() {
  const entries = await cms.getEntries('blog');
  const localizedGuides = entries
    .filter(({ data }) => data.status === 'published' && data.locale === 'en')
    .map(({ slug, title, body, data }) => ({ slug, title, category: data.category, readTime: getReadingTime(body, data.locale), excerpt: data.excerpt, date: data.date, coverAlt: data.coverAlt, image: data.image, routePath: data.routePath }));
  return <LocalizedHome locale="en" localizedGuides={localizedGuides} />;
}
