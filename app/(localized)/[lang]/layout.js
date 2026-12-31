import RootDocument, { sharedMetadata, sharedViewport } from '../../../src/components/RootDocument';
import { locales } from '../../../lib/i18n.js';

export const revalidate = 86400;
export const metadata = sharedMetadata;
export const viewport = sharedViewport;

export function generateStaticParams() {
  return locales.filter((locale) => locale !== 'en').map((lang) => ({ lang }));
}

export default async function LocalizedRootLayout({ children, params }) {
  const { lang } = await params;
  const safeLang = locales.includes(lang) ? lang : 'en';
  const dir = safeLang === 'ar' ? 'rtl' : 'ltr';
  return (
    <RootDocument lang={safeLang} dir={dir}>
      {children}
    </RootDocument>
  );
}
