import type { Metadata } from 'next';
import App from '../../src/App';

export const metadata: Metadata = {
  title: 'Pinterest Image Downloader — Save Full-Resolution HD Photos | KikPin',
  description:
    'Download the largest public Pinterest image or carousel source KikPin can resolve in its available JPG, PNG, or WebP format, without additional re-encoding by KikPin.',
  alternates: { canonical: 'https://kikpin.me/pinterest-image-downloader', languages: { en: 'https://kikpin.me/pinterest-image-downloader', ar: 'https://kikpin.me/ar/pinterest-image-downloader', 'x-default': 'https://kikpin.me/pinterest-image-downloader' } },
};

export default function PinterestImageDownloaderPage() {
  return <App pathname="/pinterest-image-downloader" />;
}
