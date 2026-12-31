import type { Metadata } from 'next';
import App from '../../../src/App';

export const metadata: Metadata = {
  title: 'KikPin Browser Extension — 1-Click Pinterest Video Downloader | KikPin',
  description:
    'Install the free, privacy-first KikPin Manifest V3 browser extension for Microsoft Edge and Firefox to download Pinterest videos in 1 click.',
  alternates: { canonical: 'https://kikpin.me/extension' },
  openGraph: { title: 'KikPin Browser Extension — 1-Click Pinterest Video Downloader | KikPin', description: 'Install the free, privacy-first KikPin Manifest V3 browser extension for Microsoft Edge and Firefox to download Pinterest videos in 1 click.', url: 'https://kikpin.me/extension', type: 'website', siteName: 'KikPin', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'KikPin Browser Extension — 1-Click Pinterest Video Downloader | KikPin', description: 'Install the free, privacy-first KikPin Manifest V3 browser extension for Microsoft Edge and Firefox to download Pinterest videos in 1 click.', images: ['https://kikpin.me/icons/icon-512.png'] },
};

export default function ExtensionPage() {
  return <App pathname="/extension" />;
}
