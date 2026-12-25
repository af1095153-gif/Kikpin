import type { Metadata } from 'next';
import App from '../../src/App';

const title = 'How to Download Pinterest Videos (Phone, PC & App) | KikPin';
const description =
  'Learn how to download videos from the Pinterest app on Android, iPhone, and PC in HD MP4 with no watermark. Includes quick steps, tool box, and video.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://kikpin.me/how-to-download-pinterest-videos',
    languages: {
      en: 'https://kikpin.me/how-to-download-pinterest-videos',
      ar: 'https://kikpin.me/ar/guides',
      'hi-Latn': 'https://kikpin.me/hinglish/guides',
      'x-default': 'https://kikpin.me/how-to-download-pinterest-videos',
    },
  },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://kikpin.me/how-to-download-pinterest-videos',
    siteName: 'KikPin',
    images: [{ url: 'https://kikpin.me/icon.png', width: 96, height: 96, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['https://kikpin.me/icon.png'],
  },
};

export default function PinterestVideoGuidePage() {
  return <App pathname="/how-to-download-pinterest-videos" />;
}
