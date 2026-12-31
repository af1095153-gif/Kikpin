import type { Metadata } from 'next';
import App from '../../../src/App';

const title = 'Pinterest Image Downloader – Original Photo Size | KikPin';
const description =
  'Free Pinterest photo and image downloader. Save Pinterest pictures and carousels in original full-resolution JPG or PNG online—no login or watermarks.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://kikpin.me/pinterest-image-downloader',
    languages: {
      en: 'https://kikpin.me/pinterest-image-downloader',
      'hi-Latn': 'https://kikpin.me/hinglish/pinterest-image-downloader',
      ar: 'https://kikpin.me/ar/pinterest-image-downloader',
      'x-default': 'https://kikpin.me/pinterest-image-downloader',
    },
  },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://kikpin.me/pinterest-image-downloader',
    siteName: 'KikPin',
    images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['https://kikpin.me/icons/icon-512.png'],
  },
};

export default function PinterestImageDownloaderPage() {
  return <App pathname="/pinterest-image-downloader" />;
}
