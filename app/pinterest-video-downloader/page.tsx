import type { Metadata } from 'next';
import App from '../../src/App';

export const metadata: Metadata = {
  title: 'Pinterest Video Downloader — Save Available Source-Quality MP4 | KikPin',
  description:
    'Download public Pinterest videos as MP4 in the original source quality available from Pinterest. Works with pin.it links on Android, iPhone, and desktop—no app or added watermark.',
  alternates: { canonical: 'https://kikpin.me/pinterest-video-downloader', languages: { en: 'https://kikpin.me/pinterest-video-downloader', ar: 'https://kikpin.me/ar/pinterest-video-downloader', 'x-default': 'https://kikpin.me/pinterest-video-downloader' } },
  openGraph: {
    title: 'Pinterest Video Downloader — Save Available Source-Quality MP4 | KikPin',
    description:
      'Download public Pinterest videos as MP4 in the original source quality available from Pinterest. Works with pin.it links on Android, iPhone, and desktop—no app or added watermark.',
    type: 'website',
    url: 'https://kikpin.me/pinterest-video-downloader',
    siteName: 'KikPin',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pinterest Video Downloader — Save Available Source-Quality MP4 | KikPin',
    description:
      'Download public Pinterest videos as MP4 in the original source quality available from Pinterest. Works with pin.it links on Android, iPhone, and desktop—no app or added watermark.',
  },
};

export default function PinterestVideoDownloaderPage() {
  return <App pathname="/pinterest-video-downloader" />;
}
