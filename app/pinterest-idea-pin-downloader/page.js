import App from '../../src/App';

export const metadata = {
  title: 'Pinterest Idea Pin Downloader — Download with Original Audio | KikPin',
  description: 'Download public Pinterest Idea Pins with original audio when included in the source video. Preview clips and slides; no account or watermark.',
  alternates: { canonical: 'https://kikpin.me/pinterest-idea-pin-downloader', languages: { en: 'https://kikpin.me/pinterest-idea-pin-downloader', ar: 'https://kikpin.me/ar/pinterest-idea-pin-downloader', 'x-default': 'https://kikpin.me/pinterest-idea-pin-downloader' } },
  openGraph: { url: 'https://kikpin.me/pinterest-idea-pin-downloader', type: 'website', siteName: 'KikPin' },
};

export default function PinterestIdeaPinDownloaderPage() {
  return <App pathname="/pinterest-idea-pin-downloader" />;
}
