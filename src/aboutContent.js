import { aboutCopyEs, aboutCopyPt } from './aboutContentEsPt.js';
import { aboutCopyRu, aboutCopyFr } from './aboutContentRuFr.js';
import { aboutCopyDe, aboutCopyHi } from './aboutContentDeHi.js';
import { aboutCopyHinglish, aboutCopyAr } from './aboutContentHinglishAr.js';

export const SITE_URL = 'https://kikpin.me';
export const EDGE_URL = 'https://microsoftedge.microsoft.com/addons/detail/kikpin-pinterest-video-/kpgnbgodaeeapgnahngpaoijkonoboae';
export const FIREFOX_URL = 'https://addons.mozilla.org/addon/kikpin-pinterest-downloader/';
export const WORDPRESS_PLUGIN_URL = 'https://wordpress.org/plugins/kikpin-creator-tools/';
export const YOUTUBE_URL = 'https://www.youtube.com/@xthetic_lavender6608';
export const GITHUB_URL = 'https://github.com/af1095153-gif';
export const TRUSTPILOT_URL = 'https://www.trustpilot.com/review/kikpin.me';
export const SOURCEFORGE_URL = 'https://sourceforge.net/projects/kikpin-me/';
export const INDIEHACKERS_URL = 'https://www.indiehackers.com/kikpin';
export const TINYLAUNCH_URL = 'https://www.tinylaunch.com/launch/43638-kikpin';

export const ABOUT_LOCALES = ['es', 'pt', 'ru', 'fr', 'de', 'hi', 'hi-Latn', 'ar'];
export const ABOUT_PATHS = {
  en: '/about',
  es: '/es/about',
  pt: '/pt/about',
  ru: '/ru/about',
  fr: '/fr/about',
  de: '/de/about',
  hi: '/hi/about',
  'hi-Latn': '/hinglish/about',
  ar: '/ar/about',
};
export const ABOUT_HREFLANGS = Object.fromEntries([
  ...Object.entries(ABOUT_PATHS).map(([code, path]) => [code, `${SITE_URL}${path}`]),
  ['x-default', `${SITE_URL}/about`],
]);
export const LISTINGS = [
  ['Trustpilot', TRUSTPILOT_URL],
  ['LaunchBuff', 'https://launchbuff.com/products/kikpin-7vt64k'],
  ['BuiltByIndies', 'https://builtbyindies.com/products/kikpin'],
  ['SaaSHub', 'https://www.saashub.com/kikpin'],
  ['Crunchbase', 'https://www.crunchbase.com/organization/kikpin'],
  ['SourceForge', SOURCEFORGE_URL],
  ['Indie Hackers', INDIEHACKERS_URL],
  ['Tiny Launch', TINYLAUNCH_URL],
];

export const aboutCopyEn = {
  inLanguage: 'en',
  ogLocale: 'en_US',
  title: 'About KikPin – Free, Ad-Free Pinterest Downloader & Tools',
  description: 'Meet founder Ahmad Faraz and learn how KikPin delivers ad-free, original HD Pinterest downloads, client-side MP3 audio, 10 zero-upload browser tools, and an official WordPress.org plugin.',
  founderName: 'Ahmad Faraz',
  founderRole: 'Founder & Developer',
  homeHref: '/',
  homeLabel: 'Home',
  breadcrumbLabel: 'About KikPin',
  h1: 'About KikPin',
  intro: 'KikPin (kikpin.me) is an independent, privacy-first web platform available in 9 languages (including native Arabic RTL) built to make saving public Pinterest media and preparing Pinterest graphics fast, honest, and completely free of pop-up ads or forced logins.',
  who: {
    title: 'Who Runs KikPin',
    before: 'KikPin is independently designed, engineered, and maintained by ',
    after: ', a web developer and creator focused on lightweight, zero-bloat browser utilities. Unlike anonymous downloader networks that spin up dozens of ad-stuffed clone sites, KikPin is built openly with a real developer behind it, direct user support (support@kikpin.me), and publicly verifiable browser extensions, an official WordPress.org plugin, and developer profiles. Every feature is chosen and tested by the same person who answers support email, so feedback goes straight to the person who can fix it.',
  },
  why: {
    title: 'Why We Built KikPin (Honest Quality, Zero Pop-Ups)',
    body: 'Most Pinterest downloaders suffer from the same frustrations: aggressive redirect tabs, deceptive “Download” ad buttons, and fake “4K Ultra HD” claims slapped onto standard 720p or 1080p videos. KikPin was created as a clean, transparent alternative. There is no ad network, no sponsored download button, and no upsell.',
    bullets: [
      'Honest Original Quality: We extract the highest original HD MP4 video, full-resolution JPG/PNG image, Idea Pin with native audio (when present), client-side MP3/M4A audio extraction, carousel ZIP downloads, or original GIF directly from Pinterest’s source—never fake upscaling and never added watermarks.',
      'Zero Login & Ad-Free Experience: Paste any public pinterest.com or pin.it URL and download cleanly on Android, iPhone, Windows, or Mac across 9 languages (including full Arabic RTL) without creating an account.',
      'Fast Mobile Performance: Engineered on Next.js 16 and React 19 with Vercel Edge caching and minimal scripts so pages load instantly even on mobile data.',
    ],
    note: 'KikPin shows only files that Pinterest actually serves for a public Pin, so the resolution you preview is the resolution you save.',
  },
  works: {
    title: 'How KikPin Works: Zero-Upload Privacy Architecture',
    body: 'Alongside our media downloader, KikPin provides 10 free Pinterest creator utilities at /tools—including the Pinterest Image Resizer (1000×1500 presets), 2027 Interactive Size Guide & Calculator, Mobile Safe Zone Checker, batch WebP-to-JPG Converter, Color Palette Extractor, Character Counter, Font Generator, Alt-Text Generator, pin.it Link Expander, and Thumbnail Downloader. Every creator tool (and MP3/M4A audio extraction) runs 100% locally inside your browser using HTML5 Canvas and client-side processing. Your designs and photos never touch or get uploaded to an external server, guaranteeing instant processing and complete file privacy. The same rule applies to the downloader: it returns a direct file for your browser to save, without storing a personal cloud copy of your downloads.',
  },
  profiles: {
    title: 'Official Browser Extensions & Verified Profiles',
    body: 'To verify KikPin’s authenticity, install our official extensions or WordPress plugin, watch video tutorials, or follow product updates, connect with our official listings and founder channels:',
    extTitle: 'Official Browser Add-ons & WordPress Plugin',
    extText: 'Reviewed Manifest V3 browser extensions (activeTab, zero browsing-history tracking) on Mozilla Firefox Add-ons and Microsoft Edge Add-ons, plus our reviewed WordPress.org plugin (v1.0.0):',
    extDetails: 'KikPin extension details',
    edge: 'Microsoft Edge Add-ons',
    firefox: 'Mozilla Firefox Add-ons',
    wordpress: 'KikPin Creator Tools (Official WordPress.org Plugin, v1.0.0)',
    wordpressNote: 'Official WordPress.org-reviewed plugin (v1.0.0) that lets WordPress site owners embed 4 zero-upload, 100% browser-based HTML5 Canvas creator tools (Image Resizer, Color Palette Generator, Font Generator, and Character Counter) via shortcodes—with zero external tracking or server uploads.',
    channelsTitle: 'Founder & Tutorial Channels',
    youtube: 'YouTube: KikPin Tutorials & Shorts (@xthetic_lavender6608)',
    github: 'GitHub: github.com/af1095153-gif',
    listingsTitle: 'Public Listings',
    listingsNote: 'Each listing below is managed by KikPin or its founder, and the public directories are third-party pages where KikPin is listed.',
  },
  copyright: {
    title: 'Copyright & Responsible Use',
    body: 'KikPin only accesses publicly available Pinterest links and does not host, archive, or re-distribute copyrighted media on our servers. All media remains the intellectual property of its original creators. KikPin is intended strictly for personal offline reference, design inspiration, and legitimate creator workflows—always credit and respect original creators’ rights before republishing any content. If you believe a saved file infringes your rights, email us with the Pin link and details, and we will review the request promptly.',
  },
  contact: {
    title: 'Contact & Support',
    body: 'Found a broken Pin format, have a tool suggestion, or need to reach us regarding copyright or feedback? Email Ahmad Faraz directly at support@kikpin.me. You can also review our privacy policy, terms of use, browser extension, free creator tools, and the step-by-step Pinterest video download guide. We aim to reply to support and copyright messages within two business days.',
    links: [
      ['Privacy Policy', '/privacy'],
      ['Terms of Use', '/terms'],
      ['Creator Tools', '/tools'],
      ['Browser Extension', '/extension'],
      ['How to Download Pinterest Videos', '/how-to-download-pinterest-videos'],
    ],
  },
};

export const aboutCopy = {
  en: aboutCopyEn,
  es: aboutCopyEs,
  pt: aboutCopyPt,
  ru: aboutCopyRu,
  fr: aboutCopyFr,
  de: aboutCopyDe,
  hi: aboutCopyHi,
  'hi-Latn': aboutCopyHinglish,
  ar: aboutCopyAr,
};
