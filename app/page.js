import LocalizedHome from '../src/LocalizedHome';

const site = 'https://kikpin.me';
const languages = { en: `${site}/`, ru: `${site}/ru`, hi: `${site}/hi`, es: `${site}/es`, pt: `${site}/pt`, fr: `${site}/fr`, de: `${site}/de`, 'x-default': `${site}/` };

export const metadata = {
  title: 'KikPin — Pinterest Downloader for HD Videos, Images & GIFs',
  description: 'Download public Pinterest videos, Idea Pins with audio, carousels, GIFs, and original images in the best source quality available. Free, no login, and no pop-up ads.',
  alternates: { canonical: `${site}/`, languages },
};

export default function HomePage() {
  return <LocalizedHome locale="en" />;
}
