import LocalizedHome from '../src/LocalizedHome';
import { cms } from '../lib/cms';
import { getReadingTime } from '../lib/blog-reading-time.js';

const site = 'https://kikpin.me';
const languages = { en: `${site}/`, ru: `${site}/ru`, hi: `${site}/hi`, es: `${site}/es`, pt: `${site}/pt`, fr: `${site}/fr`, de: `${site}/de`, ar: `${site}/ar`, 'hi-Latn': `${site}/hinglish`, 'x-default': `${site}/` };

export const metadata = {
  title: 'KikPin — Pinterest Downloader for HD Videos, Images & GIFs',
  description: 'Download public Pinterest videos, Idea Pins with audio, carousels, GIFs, and original images in the best source quality available. Free, no login, and no pop-up ads.',
  keywords: ['Pinterest video downloader', 'Pinterest image downloader', 'Pinterest GIF downloader', 'KikPin', 'pin.it downloader', 'Pinterest reels downloader', 'Pinterest story downloader'],
  alternates: { canonical: `${site}/`, languages },
};

export default async function HomePage() {
  const entries = await cms.getEntries('blog');
  const localizedGuides = entries
    .filter(({ data }) => data.status === 'published' && data.locale === 'en')
    .map(({ slug, title, body, data }) => ({ slug, title, category: data.category, readTime: getReadingTime(body, data.locale), excerpt: data.excerpt, date: data.date, coverAlt: data.coverAlt, image: data.image, routePath: data.routePath }));
  return <LocalizedHome locale="en" localizedGuides={localizedGuides} />;
}
