import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getSeoPage, seoPages } from './seoPages';
import { getLocaleCopy, languages, locales, translations } from '../lib/i18n.js';
import { GET as getSitemap } from '../app/sitemap.xml/route.js';
import { pinDownloadFaqs } from './pinDownloadFaqs.js';

const expectedPages = [
  {
    route: '/pinterest-video-downloader',
    title: 'Pinterest Video Downloader – HD MP4, No Watermark | KikPin',
    description:
      'Download Pinterest videos, Reels & Idea Pins online from a link in original HD MP4 with no watermark or fake 4K upscaling. Free, ad-free, no login.',
    h1: 'Pinterest Video Downloader – HD MP4, No Watermark',
  },
  {
    route: '/pinterest-image-downloader',
    title: 'Pinterest Image Downloader – Original Photo Size | KikPin',
    description:
      'Free Pinterest photo and image downloader. Save Pinterest pictures and carousels in original full-resolution JPG or PNG online—no login or watermarks.',
    h1: 'Pinterest Image & Photo Downloader',
  },
  {
    route: '/pinterest-gif-downloader',
    title: 'Pinterest GIF Downloader – Save Original GIF or MP4 | KikPin',
    description:
      'Download animated GIFs from Pinterest online in original quality as .GIF or MP4. Free, instant, no login, and no watermark—works on phones and PC.',
    h1: 'Pinterest GIF Downloader',
  },
  {
    route: '/idea-pin-downloader',
    title: 'Pinterest Idea Pin Downloader — Save Idea Pins & Reels With Audio | KikPin',
    description:
      'Download Pinterest Idea Pins and Reels in HD with original audio intact. Free, no watermark, and no login required on KikPin.me.',
    h1: 'Pinterest Idea Pin Downloader (With Audio)',
  },
];

const requiredSitemap = [
  ['https://kikpin.me', '1.0'],
  ['https://kikpin.me/pinterest-video-downloader', '0.9'],
  ['https://kikpin.me/pinterest-image-downloader', '0.8'],
  ['https://kikpin.me/pinterest-gif-downloader', '0.8'],
  ['https://kikpin.me/pinterest-idea-pin-downloader', '0.8'],
  ['https://kikpin.me/extension', '0.8'],
  ['https://kikpin.me/pinterest-thumbnail-downloader', '0.7'],
  ['https://kikpin.me/pin-it-link-expander', '0.7'],
  ['https://kikpin.me/tools/pinterest-safe-zone-checker', '0.7'],
  ['https://kikpin.me/tools/pinterest-webp-to-jpg', '0.7'],
  ['https://kikpin.me/about', '0.4'],
  ['https://kikpin.me/privacy', '0.4'],
  ['https://kikpin.me/terms', '0.3'], 
  ['https://kikpin.me/pricing', '0.5'],
] as const;

test('all media SEO pages expose the requested metadata and FAQ/how-to content', () => {
  for (const expected of expectedPages) {
    const page = getSeoPage(expected.route);
    assert.ok(page);
    assert.equal(page.title, expected.title);
    assert.equal(page.description, expected.description);
    assert.equal(page.h1, expected.h1);
    assert.equal(page.steps.length, 3);
    assert.ok(page.faqs.length >= 3);
  }

  const guide = getSeoPage('/how-to-download-pinterest-videos');
  assert.ok(guide);
  assert.equal(guide.h1, 'How to Download Pinterest Videos on Any Device');
  assert.match(guide.lead, /original source quality/);
  assert.equal(guide.faqs.length, 4);
});

test('priority video, image, GIF, and carousel pages provide their required FAQs', () => {
  const videoPage = getSeoPage('/pinterest-video-downloader');
  assert.ok(videoPage);
  assert.equal(videoPage.faqs.length, pinDownloadFaqs.length + 1);
  for (const [question, answer] of pinDownloadFaqs) {
    const faq = videoPage.faqs.find((item) => item.question === question);
    assert.ok(faq, `Missing FAQ: ${question}`);
    assert.equal(faq.answer, answer);
  }
  for (const route of [
    '/pinterest-image-downloader',
    '/pinterest-gif-downloader',
    '/pinterest-carousel-downloader',
  ]) {
    const page = getSeoPage(route);
    assert.ok(page);
    assert.equal(page.faqs.length, 5);
  }
});

test('English, Spanish, and Hindi homepage FAQs cover localized search needs', () => {
  const english = getLocaleCopy('en');
  const spanish = getLocaleCopy('es');
  const hindi = getLocaleCopy('hi');

  assert.ok(english.faqs.some(([question]) => question.includes('KP Downloader')));
  assert.ok(english.faqs.some(([question]) => question.includes('phone gallery')));
  assert.ok(spanish.faqs.some(([question]) => question.includes('celular (Android y iPhone)')));
  assert.ok(spanish.title.includes('KikPin'));
  assert.equal(hindi.howToTitle, 'Pinterest से वीडियो कैसे डाउनलोड करें');
  assert.equal(hindi.howToSteps.length, 3);
  assert.ok(hindi.faqs.some(([question]) => question.includes('बिना वॉटरमार्क')));
  assert.ok(hindi.faqs.some(([question]) => question.includes('iPhone')));
});

test('homepage presents supported formats, device steps, and clear-use FAQs', () => {
  const homepage = readFileSync(new URL('./LocalizedHome.jsx', import.meta.url), 'utf8');
  const sections = readFileSync(new URL('./components/InfoSections.tsx', import.meta.url), 'utf8');
  const english = getLocaleCopy('en');
  assert.equal(english.h1, 'KikPin — Pinterest downloader for videos, images & GIFs');
  assert.match(sections, /How to download from Pinterest/);
  assert.match(sections, /Supported media and devices/);
  for (const question of [
    'How do I download Pinterest videos, images, and GIFs?',
    'Do I need a Pinterest account or login?',
    'Can private or deleted Pinterest pins be downloaded?',
    'Is KikPin affiliated with Pinterest?',
  ]) {
    assert.ok(sections.includes(question));
  }
  for (const pathname of [
    '/pinterest-video-downloader',
    '/extension',
    '/blog/is-it-legal-safe-to-download-pinterest-videos',
    '/tools',
  ]) {
    assert.ok(homepage.includes(pathname));
  }
});

test('root and primary downloader metadata have route-specific SEO signals', () => {
  const homepage = readFileSync(new URL('../app/(en)/page.js', import.meta.url), 'utf8');
  const downloader = readFileSync(new URL('../app/(en)/pinterest-video-downloader/page.tsx', import.meta.url), 'utf8');
  assert.match(homepage, /title: 'KikPin — Free Pinterest Video Downloader \(HD MP4 & GIF\)'/);
  assert.match(homepage, /keywords: \[/);
  assert.match(homepage, /canonical: `\$\{site\}\/`/);
  assert.match(downloader, /canonical: 'https:\/\/kikpin\.me\/pinterest-video-downloader'/);
  assert.match(downloader, /url: 'https:\/\/kikpin\.me\/pinterest-video-downloader'/);
  assert.match(downloader, /twitter:\s*\{[\s\S]*?card: 'summary_large_image'/);
  assert.match(downloader, /const title = 'Pinterest Video Downloader – HD MP4, No Watermark \| KikPin'/);
});

test('Next route metadata includes exact titles, descriptions, and canonical URLs', () => {
  const staticRoutes = ['/about', '/privacy-policy', '/terms', '/pricing'];
  const routeFiles = [
    ...expectedPages.map(({ route }) => `../app/(en)${route}/page.tsx`),
    '../app/(en)/extension/page.tsx',
    ...staticRoutes.map((route) => `../app/(en)${route}/page.tsx`),
  ];
  const extensionMetadata = {
    title: 'KikPin Browser Extension — 1-Click Pinterest Video Downloader | KikPin',
    description:
      'Install the free, privacy-first KikPin Manifest V3 browser extension for Microsoft Edge and Firefox to download Pinterest videos in 1 click.',
  };

  for (const routeFile of routeFiles) {
    const source = readFileSync(new URL(routeFile, import.meta.url), 'utf8');
    assert.match(source, /export const metadata/);
    assert.match(source, /alternates:\s*\{\s*canonical:/);
  }
  const extension = readFileSync(new URL('../app/(en)/extension/page.tsx', import.meta.url), 'utf8');
  assert.ok(extension.includes(extensionMetadata.title));
  assert.ok(extension.includes(extensionMetadata.description));

  for (const expected of expectedPages) {
    const source = readFileSync(new URL(`../app/(en)${expected.route}/page.tsx`, import.meta.url), 'utf8');
    assert.ok(source.includes(expected.title));
    assert.ok(source.includes(expected.description));
    assert.ok(source.includes(`https://kikpin.me${expected.route}`));
  }
});

test('About and Terms pages explain product limits, permissions, and independent status', () => {
  const about = readFileSync(new URL('../app/(en)/about/page.tsx', import.meta.url), 'utf8');
  const aboutContent = readFileSync(new URL('./aboutContent.js', import.meta.url), 'utf8');
  const aboutPage = readFileSync(new URL('./components/AboutPage.jsx', import.meta.url), 'utf8');
  const trustPages = readFileSync(new URL('./components/TrustPages.tsx', import.meta.url), 'utf8');
  assert.ok(about.includes('<AboutPage'));
  for (const topic of ['Who Runs KikPin', 'Why We Built KikPin', 'Zero-Upload Privacy Architecture', 'Official Browser Extensions & Verified Profiles', 'Copyright & Responsible Use', 'Contact & Support']) {
    assert.ok(aboutContent.includes(topic), `Missing About section: ${topic}`);
  }
  for (const schemaType of ["'AboutPage'", "'BreadcrumbList'", "'Organization'", "'Person'"]) {
    assert.ok(aboutPage.includes(schemaType), `Missing schema type: ${schemaType}`);
  }
  for (const topic of ['Use public links responsibly', 'You are responsible for permissions', 'Third-party platforms and availability', 'Independent service', 'Questions and notices']) {
    assert.ok(trustPages.includes(topic));
  }
});

test('sitemap responds with valid XML, canonical URLs, and language alternates', async () => {
  const response = await getSitemap();
  const xml = await response.text();
  assert.equal(response.headers.get('content-type'), 'application/xml; charset=utf-8');
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'));
  assert.ok(xml.includes('<xhtml:link rel="alternate" hreflang="ru" href="https://kikpin.me/ru" />'));
  assert.ok(!xml.includes('<loc>https://kikpin.me/idea-pin-downloader</loc>'));
  assert.ok(!xml.includes('<loc>https://kikpin.me/privacy-policy</loc>'));
  assert.ok(xml.includes('<loc>https://kikpin.me/privacy</loc>'));
  for (const [url, priority] of requiredSitemap) {
    assert.ok(xml.includes(`<loc>${url}</loc>`));
    assert.ok(xml.includes(`<priority>${priority}</priority>`));
  }
});

test('all four media routes reuse the downloader and SEO tool links', () => {
  const app = readFileSync(new URL('./App.tsx', import.meta.url), 'utf8');
  const links = readFileSync(new URL('./components/ToolLinks.jsx', import.meta.url), 'utf8');
  assert.match(app, /UrlExtractorBar/);
  assert.match(app, /MediaResultCard/);
  assert.match(app, /SeoLandingSection page=\{seoPage\}/);
  for (const label of [
    'Pinterest Video Downloader',
    'Pinterest Image Downloader',
    'Pinterest GIF Downloader',
    'Idea Pin Downloader',
    'Browser Extension',
  ]) {
    assert.ok(links.includes(label));
  }
});

test('extension page highlights the Edge install and the verified privacy model', () => {
  const extensionSection = readFileSync(new URL('./components/BrowserExtensionSection.jsx', import.meta.url), 'utf8');
  const app = readFileSync(new URL('./App.tsx', import.meta.url), 'utf8');
  const manifest = readFileSync(new URL('../browser-extension/manifest.json', import.meta.url), 'utf8');
  assert.match(extensionSection, /Add to Microsoft Edge/);
  assert.match(extensionSection, /target="_blank"/);
  assert.match(extensionSection, /rel="noopener noreferrer"/);
  assert.match(app, /Manifest V3/);
  assert.match(app, /activeTab only/);
  assert.match(app, /Zero remote code/);
  assert.match(app, /Zero background data collection/);
  assert.match(app, /only the selected Pin URL is passed to KikPin/);
  assert.match(manifest, /"permissions":\s*\["activeTab"\]/);
});

test('llms.txt links to the homepage, all five tools, and the preserved guide', () => {
  const llms = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
  assert.match(llms, /^# KikPin/m);
  for (const [url] of requiredSitemap) assert.ok(llms.includes(url));
  assert.ok(llms.includes('https://kikpin.me/how-to-download-pinterest-videos'));
});

test('homepage trust strip uses the supplied Trustpilot URL and a verified Edge listing', () => {
  const homepage = readFileSync(new URL('./LocalizedHome.jsx', import.meta.url), 'utf8');
  assert.ok(homepage.includes('https://www.trustpilot.com/review/kikpin.me'));
  assert.ok(homepage.includes('trustpilotUrl'));
  assert.ok(homepage.includes('href={listing.href}'));
  assert.ok(homepage.includes('href={edgeUrl}'));
  assert.ok(!homepage.includes('saashubUrl'));
  assert.ok(!homepage.includes('[PASTE YOUR PRODUCT HUNT URL]'));
});

test('Next layout preserves the KikPin typography and theme metadata', () => {
  const layout = readFileSync(new URL('./components/RootDocument.jsx', import.meta.url), 'utf8');
  assert.match(layout, /fonts\.googleapis\.com/);
  assert.match(layout, /DM\+Sans/);
  assert.match(layout, /DM\+Sans/);
  assert.doesNotMatch(layout, /Plus\+Jakarta\+Sans|JetBrains\+Mono/);
  assert.match(layout, /themeColor:\s*'#0B0B0E'/);
  assert.match(layout, /metadataBase:\s*new URL\('https:\/\/kikpin\.me'\)/);
});

test('Arabic locale is unique, complete for the homepage, and sets RTL document direction', () => {
  assert.equal(locales.filter((locale) => locale === 'ar').length, 1);
  assert.equal(languages.filter(({ code }) => code === 'ar').length, 1);
  const arabic = getLocaleCopy('ar');
  assert.ok(arabic);
  for (const key of Object.keys(translations.en)) assert.ok(key in arabic, `Missing Arabic homepage key: ${key}`);
  assert.match(arabic.title, /[\u0600-\u06FF]/);
  assert.match(arabic.faqs[0][0], /[\u0600-\u06FF]/);
  const rootDoc = readFileSync(new URL('./components/RootDocument.jsx', import.meta.url), 'utf8');
  const arLayout = readFileSync(new URL('../app/(ar)/ar/layout.js', import.meta.url), 'utf8');
  const localizedLayout = readFileSync(new URL('../app/(localized)/[lang]/layout.js', import.meta.url), 'utf8');
  const localizedHome = readFileSync(new URL('./LocalizedHome.jsx', import.meta.url), 'utf8');
  assert.doesNotMatch(rootDoc, /next\/headers/);
  assert.match(arLayout, /export const revalidate = 86400/);
  assert.match(arLayout, /lang="ar" dir="rtl"/);
  assert.match(localizedLayout, /export const revalidate = 86400/);
  assert.match(localizedLayout, /safeLang === 'ar' \? 'rtl' : 'ltr'/);
  assert.match(localizedHome, /lang=\{locale\} dir=\{locale === 'ar' \? 'rtl' : 'ltr'\}/);
});

test('Arabic core downloader pages have localized titles, copy, and route metadata', () => {
  const routes = [
    '/pinterest-video-downloader', '/pinterest-image-downloader', '/pinterest-gif-downloader',
    '/pinterest-idea-pin-downloader', '/pinterest-story-downloader', '/pinterest-carousel-downloader',
  ];
  for (const route of routes) {
    const page = getSeoPage(route, 'ar');
    assert.ok(page, `Missing Arabic SEO page: ${route}`);
    assert.match(page.title, /[\u0600-\u06FF]/);
    assert.match(page.description, /[\u0600-\u06FF]/);
    assert.ok(page.faqs.length > 0, `Missing Arabic FAQs: ${route}`);
    assert.ok(page.steps.every((step) => /[\u0600-\u06FF]/.test(step.description)), `Missing Arabic steps: ${route}`);
  }
});

test('Arabic core sitemap URLs are unique and paired bidirectionally with English', async () => {
  const xml = await (await getSitemap()).text();
  const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  const locations = blocks.map((block) => block.match(/<loc>([^<]+)<\/loc>/)?.[1]).filter(Boolean);
  assert.equal(new Set(locations).size, locations.length);
  const pairs = [
    ['/pinterest-video-downloader', '/ar/pinterest-video-downloader'],
    ['/pinterest-image-downloader', '/ar/pinterest-image-downloader'],
    ['/pinterest-gif-downloader', '/ar/pinterest-gif-downloader'],
    ['/pinterest-idea-pin-downloader', '/ar/pinterest-idea-pin-downloader'],
    ['/pinterest-story-downloader', '/ar/pinterest-story-downloader'],
    ['/pinterest-carousel-downloader', '/ar/pinterest-carousel-downloader'],
    ['/pinterest-thumbnail-downloader', '/ar/pinterest-thumbnail-downloader'],
    ['/pin-it-link-expander', '/ar/pin-it-link-expander'],
  ];
  for (const [englishPath, arabicPath] of pairs) {
    for (const path of [englishPath, arabicPath]) {
      const block = blocks.find((entry) => entry.includes(`<loc>https://kikpin.me${path}</loc>`));
      assert.ok(block, `Missing sitemap entry ${path}`);
      const alternates = [...block.matchAll(/hreflang="([^"]+)"/g)].map((match) => match[1]);
      assert.equal(alternates.filter((language) => language === 'en').length, 1, `Expected one English alternate for ${path}`);
      assert.equal(alternates.filter((language) => language === 'ar').length, 1, `Expected one Arabic alternate for ${path}`);
      assert.equal(alternates.filter((language) => language === 'x-default').length, 1, `Expected one x-default alternate for ${path}`);
    }
  }
});


test('six scoped SEO fixes keep unique metadata, schema, and Spanish sections', () => {
  const layout = readFileSync(new URL('./components/RootDocument.jsx', import.meta.url), 'utf8');
  const homepage = readFileSync(new URL('../app/(en)/page.js', import.meta.url), 'utf8');
  const localized = readFileSync(new URL('./LocalizedHome.jsx', import.meta.url), 'utf8');
  const priority = readFileSync(new URL('./components/PriorityToolContent.jsx', import.meta.url), 'utf8');
  const pages = readFileSync(new URL('./seoPages.js', import.meta.url), 'utf8');
  const thumbnail = readFileSync(new URL('../app/(en)/pinterest-thumbnail-downloader/page.js', import.meta.url), 'utf8');
  const sitemap = readFileSync(new URL('../app/sitemap.xml/route.js', import.meta.url), 'utf8');
  const i18n = readFileSync(new URL('../lib/i18n.js', import.meta.url), 'utf8');
  assert.ok(!layout.includes("alternates: { canonical: '/' }"));
  assert.ok(!/openGraph:\s*\{[^}]*url:\s*'https:\/\/kikpin\.me\/?'/.test(layout));
  assert.ok(!/openGraph:\s*\{[^}]*title:/.test(layout));
  assert.ok(layout.includes("alternateName: ['KikPin.me', 'kikpin', 'Kik Pin']"));
  assert.ok(homepage.includes("'x-default':"));
  assert.ok(homepage.includes('en:'));
  assert.ok(homepage.includes('openGraph:'));
  for (const heading of ['Cómo Descargar Videos desde la App de Pinterest (Android y iPhone)', 'Descargar Videos de Pinterest Sin Marca de Agua (Calidad HD Original)', 'Descargas de Pinterest Online Gratis: Videos, Fotos, Reels y GIFs', 'Problemas Comunes al Descargar en Pinterest y Cómo Solucionarlos', 'Preguntas Frecuentes sobre Descargar en Pinterest']) assert.ok(localized.includes(heading));
  for (const heading of ['How to Download Pinterest Videos on Any Device', 'How to Download Videos From the Pinterest App (Android — Save to Gallery)', 'How to Download Pinterest Videos on iPhone &amp; iPad (iOS)', 'How to Download Pinterest Videos on PC &amp; Mac', 'Watch: 30-Second Video Walkthrough', 'How to Download Pinterest Idea Pins With Audio', 'Frequently Asked Questions']) assert.ok(pages.includes(heading) || priority.includes(heading));
  for (const heading of ['Where Downloaded Pinterest Videos Go on Android', 'Faster One-Click Saving With Official Firefox &amp; Edge Extensions', 'Common Issues &amp; Fixes When Downloading Pinterest Videos', 'Pin Link Says Private or Unavailable', 'Downloaded MP4 Plays Without Sound']) assert.ok(priority.includes(heading));
  for (const heading of ['Original Full-Resolution JPG &amp; PNG vs. Blurry Screenshots', 'Looking for a Video Cover Image Instead?', 'Original HD Quality (No Fake 2K/4K Upscaling)', 'Common Issues &amp; Quick Fixes', 'Common Issues &amp; Fixes']) assert.ok(priority.includes(heading));
  assert.ok(priority.includes("const YOUTUBE_WALKTHROUGH_ID = '';"));
  assert.ok(priority.includes("'@type': 'HowTo'"));
  assert.ok(priority.includes("'@type': 'BreadcrumbList'"));
  assert.ok(priority.includes("'@type': 'FAQPage'"));
  assert.ok(priority.includes('Pinterest thumbnail downloader'));
  assert.ok(i18n.includes('KikPin (kikpin.me)'));
  for (const heading of ['Pinterest Thumbnail Downloader – Save Video Cover Images', 'How to Download a Pinterest Video Thumbnail or Cover Image', 'Original Thumbnail Resolution &amp; Format (JPG / PNG vs. Screenshots)', 'Pinterest Thumbnail Downloader vs. Pinterest Image Downloader', 'Frequently Asked Questions']) assert.ok(thumbnail.includes(heading));
  assert.ok(thumbnail.includes("'@type': 'BreadcrumbList'"));
  assert.ok(thumbnail.includes("'@type': 'HowTo'"));
  assert.ok(thumbnail.includes("'@type': 'FAQPage'"));
  assert.ok(thumbnail.includes('Pinterest Video Thumbnail Downloader – Full HD Cover Free'));
  assert.ok(!thumbnail.includes('FAQStructuredData'));
  assert.ok(sitemap.includes("['/how-to-download-pinterest-videos', 'monthly', 0.6, '2026-12-26']"));
});
