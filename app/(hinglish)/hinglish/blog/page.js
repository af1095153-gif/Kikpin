import { HinglishBlogHub } from '../../../../src/HinglishHubs';

const site = 'https://kikpin.me';
const title = 'Pinterest Video Download Guides Hinglish — Tips aur Fixes | KikPin';
const description = 'Pinterest se video kaise download kare, Idea Pin audio, HD photo, GIF aur mobile gallery save karne ke aasan Hinglish guides. Public Pin links ke practical tips, fixes aur free creator tools — bina app, bina login aur bina watermark ke.';

export const metadata = {
  title,
  description,
  keywords: ['pinterest video download guides hinglish', 'pinterest se video kaise download kare', 'Pinterest Hinglish blog', 'KikPin Hinglish'],
  alternates: {
    canonical: `${site}/hinglish/blog`,
    languages: {
      en: `${site}/blog`,
      ar: `${site}/ar/blog`,
      'hi-Latn': `${site}/hinglish/blog`,
      'x-default': `${site}/blog`,
    },
  },
  openGraph: {
    title,
    description,
    url: `${site}/hinglish/blog`,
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

export default function HinglishBlogPage() {
  return <HinglishBlogHub />;
}
