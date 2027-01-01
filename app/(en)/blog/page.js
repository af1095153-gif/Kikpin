import { cms } from '../../../lib/cms';
import { BlogIndex } from '../../../src/components/BlogContent';
import { InfoPageShell } from '../../../src/components/InfoPageShell';
import { getReadingTime } from '../../../lib/blog-reading-time.js';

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
  openGraph: { title: 'Pinterest download guides, copyright & troubleshooting | KikPin', description: 'Straight answers on saving Pinterest videos, audio, phone downloads, copyright, creator notifications, and common download problems.', url: 'https://kikpin.me/blog', type: 'website', siteName: 'KikPin', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'Pinterest download guides, copyright & troubleshooting | KikPin', description: 'Straight answers on saving Pinterest videos, audio, phone downloads, copyright, creator notifications, and common download problems.', images: ['https://kikpin.me/icons/icon-512.png'] },
};

export default async function BlogPage() {
  const entries = await cms.getEntries('blog');
  const wpGuideCard = {
    slug: 'how-to-use-kikpin-creator-tools-wordpress-plugin',
    title: 'How to Install & Use the KikPin Creator Tools WordPress Plugin',
    category: 'Creator tools',
    readTime: '5 min read',
    excerpt: 'Learn how to install our official WordPress.org plugin and embed 4 zero-upload HTML5 Canvas creator tools on any post or page with simple shortcodes.',
    date: 'Jan 1, 2027',
    datePublished: '2027-01-01',
    dateModified: '2027-01-01',
    coverAlt: 'KikPin Creator Tools WordPress.org plugin v1.0.0 guide showing all 5 zero-upload shortcodes',
    image: '/images/blog/how-to-use-kikpin-creator-tools-wordpress-plugin.svg',
  };
  const cmsGuides = [
    wpGuideCard,
    ...entries
      .filter(({ data }) => data.status === 'published' && data.locale === 'en')
      .map(({ slug, title, body, data }) => ({ slug, title, category: data.category, readTime: getReadingTime(body, data.locale), excerpt: data.excerpt, date: data.date, datePublished: data.date, dateModified: data.modifiedDate, coverAlt: data.coverAlt, image: data.image })),
  ];
  return <InfoPageShell eyebrow="KikPin blog · Guides and answers" title="Pinterest download guides" description="Clear, practical answers for saving public Pinterest media, understanding formats, and troubleshooting downloads."><BlogIndex cmsGuides={cmsGuides} /></InfoPageShell>;
}
