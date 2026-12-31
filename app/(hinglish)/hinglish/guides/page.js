import { HinglishGuidesHub } from '../../../../src/HinglishHubs';

const site = 'https://kikpin.me';
const title = 'Pinterest Se Video Kaise Download Kare — Hinglish Guides | KikPin';
const description = 'Pinterest se video kaise download kare — Android, iPhone aur PC ke liye step-by-step Hinglish guides. Original source quality (720p ya 1080p, fake 4K nahi), Idea Pin audio, HD photos, GIF aur carousel save karne ka poora tareeka.';

export const metadata = {
  title,
  description,
  keywords: ['pinterest se video kaise download kare', 'pinterest video download guides hinglish', 'Pinterest Hinglish guides', 'KikPin Hinglish'],
  alternates: {
    canonical: `${site}/hinglish/guides`,
    languages: {
      en: `${site}/how-to-download-pinterest-videos`,
      ar: `${site}/ar/guides`,
      'hi-Latn': `${site}/hinglish/guides`,
      'x-default': `${site}/how-to-download-pinterest-videos`,
    },
  },
  openGraph: {
    title,
    description,
    url: `${site}/hinglish/guides`,
    siteName: 'KikPin',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function HinglishGuidesPage() {
  return <HinglishGuidesHub />;
}
