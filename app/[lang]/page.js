import { notFound } from 'next/navigation';
import LocalizedHome from '../../src/LocalizedHome';
import { cms } from '../../lib/cms';
import { languages, locales, getLocaleCopy } from '../../lib/i18n.js';
import { getReadingTime } from '../../lib/blog-reading-time.js';

const siteUrl = 'https://kikpin.me';
const hreflangs = Object.fromEntries([
  ...languages.map(({ code, href }) => [code, `${siteUrl}${href}`]),
  ['x-default', `${siteUrl}/`],
]);

export function generateStaticParams() {
  return locales.filter((locale) => locale !== 'en').map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const copy = getLocaleCopy(lang);
  if (!copy || lang === 'en') return {};
  const isSpanish = lang === 'es';
  const isRussian = lang === 'ru';
  return {
    title: copy.title,
    description: copy.description,
    ...(isRussian ? {
      robots: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
        },
      },
    } : {}),
    alternates: { canonical: `${siteUrl}/${lang}`, languages: hreflangs },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: `${siteUrl}/${lang}`,
      siteName: 'KikPin',
      type: 'website',
      ...(isRussian ? { locale: 'ru_RU' } : {}),
      ...(isSpanish || isRussian ? { images: [{ url: `${siteUrl}/icon.png`, width: 96, height: 96, alt: 'KikPin' }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
      ...(isSpanish || isRussian ? { images: [`${siteUrl}/icon.png`] } : {}),
    },
  };
}

export default async function LocalizedHomePage({ params }) {
  const { lang } = await params;
  if (!locales.includes(lang) || lang === 'en') notFound();
  const entries = await cms.getEntries('blog');
  const localizedGuides = entries
    .filter(({ data }) => data.status === 'published' && data.locale === lang && data.routePath)
    .map(({ slug, title, body, data }) => ({ slug, title, category: data.category, readTime: getReadingTime(body, data.locale), excerpt: data.excerpt, date: data.date, coverAlt: data.coverAlt, image: data.image, routePath: data.routePath }));
  return <LocalizedHome locale={lang} localizedGuides={localizedGuides} />;
}
