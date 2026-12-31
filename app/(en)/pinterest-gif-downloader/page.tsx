import type { Metadata } from 'next';
import App from '../../../src/App';

const title = 'Pinterest GIF Downloader – Save Original GIF or MP4 | KikPin';
const description =
  'Download animated GIFs from Pinterest online in original quality as .GIF or MP4. Free, instant, no login, and no watermark—works on phones and PC.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://kikpin.me/pinterest-gif-downloader',
    languages: {
      en: 'https://kikpin.me/pinterest-gif-downloader',
      hi: 'https://kikpin.me/hi/pinterest-gif-downloader',
      'hi-Latn': 'https://kikpin.me/hinglish/pinterest-gif-downloader',
      ar: 'https://kikpin.me/ar/pinterest-gif-downloader',
      'x-default': 'https://kikpin.me/pinterest-gif-downloader',
    },
  },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://kikpin.me/pinterest-gif-downloader',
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

export default function PinterestGifDownloaderPage() {
  return <App pathname="/pinterest-gif-downloader" />;
}
