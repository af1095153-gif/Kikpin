import { notFound } from 'next/navigation';
import { cms } from '../../../../lib/cms';
import { BlogArticle, guides } from '../../../../src/components/BlogContent';
import { CmsBlogArticle } from '../../../../src/components/CmsBlogArticle';
import { InfoPageShell } from '../../../../src/components/InfoPageShell';

const site = 'https://kikpin.me';
const arabicBlogSlugs = {
  'is-it-legal-safe-to-download-pinterest-videos': 'is-it-legal-safe-to-download-pinterest-videos',
  'save-pinterest-videos-to-iphone-camera-roll-android-gallery': 'save-pinterest-videos-to-iphone-camera-roll-android-gallery',
  'how-to-download-pinterest-videos-idea-pins-with-audio': 'how-to-download-pinterest-videos-idea-pins-with-audio',
  'troubleshooting-pinterest-downloads': 'troubleshooting-pinterest-downloads',
  'pinterest-video-quality-720p-1080p-4k': 'pinterest-video-quality-720p-1080p-4k',
};
const hinglishBlogSlugs = {
  'is-it-legal-safe-to-download-pinterest-videos': 'kya-pinterest-video-download-karna-safe-legal-hai',
  'save-pinterest-videos-to-iphone-camera-roll-android-gallery': 'iphone-camera-roll-android-gallery-pinterest-video-save',
  'how-to-download-pinterest-videos-idea-pins-with-audio': 'pinterest-video-idea-pins-audio-ke-sath-download',
  'troubleshooting-pinterest-downloads': 'pinterest-video-download-nahi-ho-raha-fix-guide',
  'pinterest-video-quality-720p-1080p-4k': 'pinterest-video-quality-720p-1080p-4k-formats',
  'save-pinterest-content-offline-without-account': 'bina-account-bina-login-pinterest-content-offline-save',
  'privacy-first-pinterest-downloader-extension': 'safe-pinterest-downloader-extension-kaise-chune',
};

export async function generateStaticParams() {
  const entries = await cms.getEntries('blog');
  const slugs = new Set([
    ...guides.map(({ slug }) => slug),
    ...entries.filter(({ data }) => data.status === 'published' && data.locale === 'en').map(({ slug }) => slug),
  ]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = await cms.getEntry('blog', slug);
  const publishedEntry = entry?.data.status === 'published' && entry.data.locale === 'en' ? entry : null;
  const guide = guides.find((item) => item.slug === slug);
  if (!publishedEntry && !guide) return {};

  const translations = (await cms.getEntries('blog')).filter(({ data }) => data.status === 'published' && data.translationOf === slug && data.routePath);
  const languages = Object.fromEntries([
    ...(hinglishBlogSlugs[slug] ? [['hi-Latn', `${site}/hinglish/blog/${hinglishBlogSlugs[slug]}`]] : []),
    ...(arabicBlogSlugs[slug] ? [['ar', `${site}/ar/blog/${arabicBlogSlugs[slug]}`]] : []),
    ...translations.map(({ data }) => [data.locale, `${site}${data.routePath}`]),
  ]);
  const canonical = `${site}/blog/${slug}`;
  const robots = {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  };
  if (publishedEntry) {
    const { data } = publishedEntry;
    return {
      title: `${publishedEntry.title} | KikPin Blog`,
      description: data.metaDescription || data.description || data.excerpt,
      robots,
      alternates: { canonical, ...(Object.keys(languages).length ? { languages: { en: canonical, ...languages, 'x-default': canonical } } : {}) },
      openGraph: {
        title: publishedEntry.title,
        description: data.metaDescription || data.description || data.excerpt,
        type: 'article',
        url: canonical,
        siteName: 'KikPin',
        images: data.image
          ? [{ url: `${site}${data.image}`, width: 1200, height: 675, alt: data.coverAlt || publishedEntry.title }]
          : [{ url: `${site}/icons/icon-512.png`, width: 512, height: 512, alt: 'KikPin' }],
        publishedTime: data.date,
        modifiedTime: data.modifiedDate || data.date,
      },
      twitter: {
        card: 'summary_large_image',
        title: publishedEntry.title,
        description: data.metaDescription || data.description || data.excerpt,
        images: [data.image ? `${site}${data.image}` : `${site}/icons/icon-512.png`],
      },
    };
  }

  return {
    title: `${guide.title} | KikPin Blog`,
    description: guide.metaDescription || guide.excerpt,
    robots,
    alternates: { canonical, ...(Object.keys(languages).length ? { languages: { en: canonical, ...languages, 'x-default': canonical } } : {}) },
    openGraph: { title: guide.title, description: guide.metaDescription || guide.excerpt, type: 'article', url: canonical, siteName: 'KikPin', images: [{ url: `${site}/images/blog/${slug}.svg`, width: 1200, height: 675, alt: guide.coverAlt }], publishedTime: guide.datePublished, modifiedTime: guide.dateModified || guide.datePublished },
    twitter: { card: 'summary_large_image', title: guide.title, description: guide.metaDescription || guide.excerpt, images: [`${site}/images/blog/${slug}.svg`] },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const entry = await cms.getEntry('blog', slug);
  if (entry?.data.status === 'published' && entry.data.locale === 'en') {
    const canonicalUrl = `${site}/blog/${slug}`;
    return <InfoPageShell eyebrow={entry.data.category} locale="en" showIntro={false}><CmsBlogArticle entry={entry} canonicalUrl={canonicalUrl} /></InfoPageShell>;
  }

  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();
  return <InfoPageShell eyebrow={guide.category} title={guide.title} description={guide.intro} showIntro={false}><BlogArticle slug={slug} /></InfoPageShell>;
}
