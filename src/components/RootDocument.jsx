import DeferredStartupBar from './DeferredStartupBar';
import PwaRegister from '../../components/PwaRegister';
import PwaInstallButton from '../../components/PwaInstallButton';
import '../index.css';

const siteDescription = 'Download public Pinterest videos, Idea Pins with audio, carousels, GIFs, and original images in the best source quality available. Free, no login, and no pop-up ads.';

export const sharedMetadata = {
  metadataBase: new URL('https://kikpin.me'),
  applicationName: 'KikPin',
  title: 'KikPin — Free Pinterest Video Downloader (HD MP4 & GIF)',
  description: siteDescription,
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
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '96x96' },
      { url: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon.ico', type: 'image/x-icon' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    siteName: 'KikPin',
    images: [{ url: '/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/icons/icon-512.png'],
  },
  appleWebApp: { capable: true, title: 'KikPin', statusBarStyle: 'default' },
};

export const sharedViewport = { themeColor: '#0B0B0E', colorScheme: 'dark' };

const sameAs = [
  'https://microsoftedge.microsoft.com/addons/detail/kikpin-pinterest-video-/kpgnbgodaeeapgnahngpaoijkonoboae',
  'https://addons.mozilla.org/addon/kikpin-pinterest-downloader/',
  'https://wordpress.org/plugins/kikpin-creator-tools/',
  'https://www.crunchbase.com/organization/kikpin',
  'https://www.saashub.com/kikpin',
  'https://www.trustpilot.com/review/kikpin.me',
  'https://www.tinylaunch.com/launch/43638-kikpin',
  'https://sourceforge.net/u/kikpin/profile/',
];
const structuredDescription = 'Free Pinterest video, Idea Pin, GIF, carousel, and image downloader that preserves the source quality Pinterest provides, with no added watermark.';
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://kikpin.me/#organization',
      name: 'KikPin',
      alternateName: ['KikPin.me', 'kikpin', 'Kik Pin'],
      url: 'https://kikpin.me/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://kikpin.me/icons/icon-512.png',
        width: 512,
        height: 512,
      },
      image: 'https://kikpin.me/icons/icon-512.png',
      description: structuredDescription,
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'support@kikpin.me',
        contactType: 'customer support',
      },
      sameAs,
    },
    {
      '@type': 'WebSite',
      '@id': 'https://kikpin.me/#website',
      name: 'KikPin',
      alternateName: ['KikPin.me', 'kikpin', 'Kik Pin'],
      url: 'https://kikpin.me/',
      dateModified: '2027-01-01',
      publisher: { '@id': 'https://kikpin.me/#organization' },
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://kikpin.me/#webapp',
      name: 'KikPin',
      url: 'https://kikpin.me/',
      image: 'https://kikpin.me/icons/icon-512.png',
      description: structuredDescription,
      sameAs,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript. Works in all modern browsers.',
      dateModified: '2027-01-01',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': 'https://kikpin.me/#organization' },
      isPartOf: { '@id': 'https://kikpin.me/#website' },
    },
  ],
};

export default function RootDocument({ lang = 'en', dir = 'ltr', children }) {
  return (
    <html lang={lang} dir={dir} suppressHydrationWarning className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body className="bg-[#0B0B0E] text-[#F4F4F6] antialiased selection:bg-[#E60023]/30 selection:text-white">
        {children}
        <PwaRegister />
        <PwaInstallButton />
        <DeferredStartupBar />
      </body>
    </html>
  );
}
