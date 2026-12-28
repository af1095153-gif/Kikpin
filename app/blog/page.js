import { cms } from '../../lib/cms';
import { BlogIndex } from '../../src/components/BlogContent';
import { InfoPageShell } from '../../src/components/InfoPageShell';
import { getReadingTime } from '../../lib/blog-reading-time.js';

export const metadata = {
  title: 'Pinterest download guides, copyright & troubleshooting | KikPin',
  description: 'Straight answers on saving Pinterest videos, audio, phone downloads, copyright, creator notifications, and common download problems.',
  alternates: {
    canonical: 'https://kikpin.me/blog',
    languages: {
      en: 'https://kikpin.me/blog',
      ar: 'https://kikpin.me/ar/blog',
      'hi-Latn': 'https://kikpin.me/hinglish/blog',
      'x-default': 'https://kikpin.me/blog',
    },
  },
  openGraph: { url: 'https://kikpin.me/blog', type: 'website', siteName: 'KikPin' },
};

export default async function BlogPage() {
  const entries = await cms.getEntries('blog');
  const cmsGuides = entries
    .filter(({ data }) => data.status === 'published' && data.locale === 'en')
    .map(({ slug, title, body, data }) => ({ slug, title, category: data.category, readTime: getReadingTime(body, data.locale), excerpt: data.excerpt, date: data.date, datePublished: data.date, dateModified: data.modifiedDate, coverAlt: data.coverAlt, image: data.image }));
  return <InfoPageShell eyebrow="KikPin blog · Guides and answers" title="Pinterest download guides" description="Clear, practical answers for saving public Pinterest media, understanding formats, and troubleshooting downloads."><BlogIndex cmsGuides={cmsGuides} /></InfoPageShell>;
}
