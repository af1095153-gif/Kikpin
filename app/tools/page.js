import { ToolsHub } from '../../src/components/creator-tools/ToolsHub';

export const metadata = {
  title: 'Free Pinterest Creator Tools | KikPin',
  description: 'Free, browser-based Pinterest creator tools from KikPin: Pin text generator, font generator, image resizer, color palette, character counter, safe-zone checker, and WebP converter. No login or uploads.',
  alternates: { canonical: 'https://kikpin.me/tools' },
  openGraph: { url: 'https://kikpin.me/tools', type: 'website', siteName: 'KikPin' },
};

export default function ToolsPage() {
  return <ToolsHub />;
}
