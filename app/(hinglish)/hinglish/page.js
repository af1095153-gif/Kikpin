import HinglishHome from '../../../src/HinglishHome';
import { languages } from '../../../lib/i18n.js';

const site = 'https://kikpin.me';
const title = 'Pinterest Video Download Kaise Kare — Free HD, Bina Watermark | KikPin';
const description = 'Pinterest se video, Idea Pins (audio ke sath), HD photo, GIF aur carousel free me download karein. Bina app, bina login aur bina watermark ke phone gallery me save karein + 8 free Pinterest creator tools.';
const hreflangs = Object.fromEntries([
  ...languages.map(({ code, href }) => [code, `${site}${href}`]),
  ['x-default', `${site}/`],
]);

export const metadata = {
  title,
  description,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: { canonical: `${site}/hinglish`, languages: hreflangs },
  openGraph: {
    title,
    description,
    url: `${site}/hinglish`,
    siteName: 'KikPin',
    type: 'website',
    images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['https://kikpin.me/icons/icon-512.png'],
  },
};

export default function HinglishHomePage() {
  return <HinglishHome />;
}
