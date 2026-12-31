import { notFound } from 'next/navigation';
import { cms } from '../../../../../lib/cms';
import { CmsBlogArticle } from '../../../../../src/components/CmsBlogArticle';
import { InfoPageShell } from '../../../../../src/components/InfoPageShell';

const site = 'https://kikpin.me';
const supportedLocales = ['es', 'pt', 'ru', 'hi', 'ar'];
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

async function getLocalizedEntry(lang, slug) {
  const entries = await cms.getEntries('blog');
  const routePath = `/${lang}/blog/${slug}`;
  return entries.find(({ data }) => data.status === 'published' && data.locale === lang && data.routePath === routePath) || null;
}

export async function generateStaticParams() {
  const entries = await cms.getEntries('blog');
  return entries
    .filter(({ data }) => data.status === 'published' && supportedLocales.includes(data.locale) && data.routePath)
    .map(({ data }) => ({ lang: data.locale, slug: data.routePath.split('/').filter(Boolean).at(-1) }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const entry = await getLocalizedEntry(lang, slug);
  if (!entry) return {};
  const translationGroup = entry.data.translationOf;
  const entries = await cms.getEntries('blog');
  const languages = Object.fromEntries([
    ['en', `${site}/blog/${translationGroup}`],
    ...(hinglishBlogSlugs[translationGroup] ? [['hi-Latn', `${site}/hinglish/blog/${hinglishBlogSlugs[translationGroup]}`]] : []),
    ...(arabicBlogSlugs[translationGroup] ? [['ar', `${site}/ar/blog/${arabicBlogSlugs[translationGroup]}`]] : []),
    ...entries
      .filter(({ data }) => data.status === 'published' && data.translationOf === translationGroup && data.routePath)
      .map(({ data }) => [data.locale, `${site}${data.routePath}`]),
  ]);
  return {
    title: `${entry.title} | KikPin`,
    description: entry.data.metaDescription || entry.data.description || entry.data.excerpt,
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
    alternates: { canonical: `${site}${entry.data.routePath}`, languages: { ...languages, 'x-default': `${site}/blog/${translationGroup}` } },
    openGraph: {
      title: entry.title,
      description: entry.data.metaDescription || entry.data.description || entry.data.excerpt,
      type: 'article',
      url: `${site}${entry.data.routePath}`,
      siteName: 'KikPin',
      images: entry.data.image
        ? [{ url: `${site}${entry.data.image}`, width: 1200, height: 675, alt: entry.data.coverAlt || entry.title }]
        : [{ url: `${site}/icons/icon-512.png`, width: 512, height: 512, alt: 'KikPin' }],
      publishedTime: entry.data.date,
      modifiedTime: entry.data.modifiedDate || entry.data.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: entry.title,
      description: entry.data.metaDescription || entry.data.description || entry.data.excerpt,
      images: [entry.data.image ? `${site}${entry.data.image}` : `${site}/icons/icon-512.png`],
    },
  };
}

export default async function LocalizedBlogArticlePage({ params }) {
  const { lang, slug } = await params;
  const entry = await getLocalizedEntry(lang, slug);
  if (!entry) notFound();
  const canonicalUrl = `${site}${entry.data.routePath}`;
  return <InfoPageShell eyebrow={entry.data.category} locale={lang} showIntro={false}><CmsBlogArticle entry={entry} canonicalUrl={canonicalUrl} /></InfoPageShell>;
}
