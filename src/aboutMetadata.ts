import type { Metadata } from 'next';
import { SITE_URL, ABOUT_PATHS, ABOUT_HREFLANGS, aboutCopy } from './aboutContent';

const OG_IMAGE = { url: `${SITE_URL}/icons/icon-512.png`, width: 512, height: 512, alt: 'KikPin' };

export function aboutMetadata(locale = 'en'): Metadata {
  const copy = aboutCopy[locale] || aboutCopy.en;
  const url = `${SITE_URL}${ABOUT_PATHS[locale] || ABOUT_PATHS.en}`;
  return {
    title: copy.title,
    description: copy.description,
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
    alternates: {
      canonical: url,
      languages: ABOUT_HREFLANGS,
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url,
      siteName: 'KikPin',
      type: 'website',
      locale: copy.ogLocale,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
      images: [`${SITE_URL}/icons/icon-512.png`],
    },
  };
}
