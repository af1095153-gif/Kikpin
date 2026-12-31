import { InfoPageShell } from '../../../src/components/InfoPageShell';
import { GuidesHub } from '../../../src/components/GuidesHub';

export const metadata = {
  title: 'Pinterest Download Guides — Publish Dates & Verified Updates | KikPin',
  description: 'Browse KikPin guides for saving public Pinterest videos, images, GIFs, and Idea Pins. See original publish dates and verified update badges.',
  alternates: { canonical: 'https://kikpin.me/guides' },
  openGraph: {
    title: 'Pinterest Download Guides — Publish Dates & Verified Updates | KikPin',
    description: 'Browse KikPin guides for saving public Pinterest videos, images, GIFs, and Idea Pins. See original publish dates and verified update badges.',
    url: 'https://kikpin.me/guides',
    type: 'website',
    siteName: 'KikPin',
    images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pinterest Download Guides — Publish Dates & Verified Updates | KikPin',
    description: 'Browse KikPin guides for saving public Pinterest videos, images, GIFs, and Idea Pins. See original publish dates and verified update badges.',
    images: ['https://kikpin.me/icons/icon-512.png'],
  },
};

export default function GuidesPage() {
  return (
    <InfoPageShell
      eyebrow="KikPin guides"
      title="Pinterest Download Step-by-Step Guides"
      description="Practical guides for saving public Pinterest media, with clear publish dates and update badges only where a guide was genuinely reviewed or updated."
    >
      <GuidesHub />
    </InfoPageShell>
  );
}
