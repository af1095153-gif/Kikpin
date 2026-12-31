import type { Metadata } from 'next';
import App from '../../../src/App';

const title = 'Pinterest Video Downloader – HD MP4, No Watermark | KikPin';
const description =
  'Download Pinterest videos, Reels & Idea Pins online from a link in original HD MP4 with no watermark or fake 4K upscaling. Free, ad-free, no login.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://kikpin.me/pinterest-video-downloader',
    languages: {
      en: 'https://kikpin.me/pinterest-video-downloader',
      ar: 'https://kikpin.me/ar/pinterest-video-downloader',
      'x-default': 'https://kikpin.me/pinterest-video-downloader',
    },
  },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://kikpin.me/pinterest-video-downloader',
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

export default function PinterestVideoDownloaderPage() {
  return <App pathname="/pinterest-video-downloader" />;
}
