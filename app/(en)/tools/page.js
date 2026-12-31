import { ToolsHub } from '../../../src/components/creator-tools/ToolsHub';

export const metadata = {
  title: 'Free Pinterest Creator Tools | KikPin',
  description: 'Free, browser-based Pinterest creator tools from KikPin: Pin text generator, font generator, image resizer, color palette, character counter, safe-zone checker, and WebP converter. No login or uploads.',
  alternates: { canonical: 'https://kikpin.me/tools' },
  openGraph: { title: 'Free Pinterest Creator Tools | KikPin', description: 'Free, browser-based Pinterest creator tools from KikPin: Pin text generator, font generator, image resizer, color palette, character counter, safe-zone checker, and WebP converter. No login or uploads.', url: 'https://kikpin.me/tools', type: 'website', siteName: 'KikPin', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'Free Pinterest Creator Tools | KikPin', description: 'Free, browser-based Pinterest creator tools from KikPin: Pin text generator, font generator, image resizer, color palette, character counter, safe-zone checker, and WebP converter. No login or uploads.', images: ['https://kikpin.me/icons/icon-512.png'] },
};

export default function ToolsPage() {
  return <ToolsHub />;
}
