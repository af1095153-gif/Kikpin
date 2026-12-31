import App from '../../../src/App';

export const metadata = {
  title: 'Pinterest Story Downloader — Save Story Pins in HD Without Watermarks | KikPin',
  description: 'Download public Pinterest Story Pins in the quality Pinterest provides. Free, no added watermark, no pop-ups, and no login.',
  alternates: { canonical: 'https://kikpin.me/pinterest-story-downloader', languages: { en: 'https://kikpin.me/pinterest-story-downloader', ar: 'https://kikpin.me/ar/pinterest-story-downloader', 'x-default': 'https://kikpin.me/pinterest-story-downloader' } },
  openGraph: { title: 'Pinterest Story Downloader — Save Story Pins in HD Without Watermarks | KikPin', description: 'Download public Pinterest Story Pins in the quality Pinterest provides. Free, no added watermark, no pop-ups, and no login.', url: 'https://kikpin.me/pinterest-story-downloader', type: 'website', siteName: 'KikPin', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'Pinterest Story Downloader — Save Story Pins in HD Without Watermarks | KikPin', description: 'Download public Pinterest Story Pins in the quality Pinterest provides. Free, no added watermark, no pop-ups, and no login.', images: ['https://kikpin.me/icons/icon-512.png'] },
};

export default function PinterestStoryDownloaderPage() {
  return <App pathname="/pinterest-story-downloader" />;
}
