import { notFound } from 'next/navigation';
import { cms } from '../../../../lib/cms';
import { CmsBlogArticle } from '../../../../src/components/CmsBlogArticle';
import { InfoPageShell } from '../../../../src/components/InfoPageShell';

const site = 'https://kikpin.me';
const supportedLocales = ['es', 'pt', 'ru', 'hi', 'ar'];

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
      images: entry.data.image ? [{ url: `${site}${entry.data.image}`, width: 1200, height: 675, alt: entry.data.coverAlt || entry.title }] : undefined,
      publishedTime: entry.data.date,
      modifiedTime: entry.data.modifiedDate || entry.data.date,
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
