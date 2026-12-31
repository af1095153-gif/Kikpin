import App from '../../../src/App';

export const metadata = {
  title: 'Pinterest Carousel Downloader — Save Every Slide and Image | KikPin',
  description: 'Preview and download the available images and clips from a public multi-slide Pinterest carousel. No login or added watermark.',
  alternates: { canonical: 'https://kikpin.me/pinterest-carousel-downloader', languages: { en: 'https://kikpin.me/pinterest-carousel-downloader', ar: 'https://kikpin.me/ar/pinterest-carousel-downloader', 'x-default': 'https://kikpin.me/pinterest-carousel-downloader' } },
  openGraph: { title: 'Pinterest Carousel Downloader — Save Every Slide and Image | KikPin', description: 'Preview and download the available images and clips from a public multi-slide Pinterest carousel. No login or added watermark.', url: 'https://kikpin.me/pinterest-carousel-downloader', type: 'website', siteName: 'KikPin', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'Pinterest Carousel Downloader — Save Every Slide and Image | KikPin', description: 'Preview and download the available images and clips from a public multi-slide Pinterest carousel. No login or added watermark.', images: ['https://kikpin.me/icons/icon-512.png'] },
};

export default function PinterestCarouselDownloaderPage() {
  return <App pathname="/pinterest-carousel-downloader" />;
}
