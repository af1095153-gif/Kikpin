import type { Metadata } from 'next';
import { AboutPage } from '../../../src/components/AboutPage';
import { ABOUT_HREFLANGS, aboutCopy } from '../../../src/aboutContent';

const copy = aboutCopy.en;

export const metadata: Metadata = {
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
    canonical: 'https://kikpin.me/about',
    languages: ABOUT_HREFLANGS,
  },
  openGraph: {
    title: copy.title,
    description: copy.description,
    url: 'https://kikpin.me/about',
    siteName: 'KikPin',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://kikpin.me/icon.png', width: 96, height: 96, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: copy.title,
    description: copy.description,
    images: ['https://kikpin.me/icon.png'],
  },
};

export default function AboutRoute() {
  return <AboutPage locale="en" />;
}
