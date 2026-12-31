import { AUDIO_HREFLANGS, BATCH1_AUDIO_PAGES, OG_LOCALES } from '../data/batch1AudioPages.js';
import { BATCH1_EXPANDER_PAGES, EXPANDER_HREFLANGS } from '../data/batch1ExpanderPages.js';
import { BATCH1_SUB_DOWNLOADERS } from '../data/batch1SubDownloaders.js';
import { BATCH1_CREATOR_TOOLS } from '../data/batch1CreatorTools.js';

const SITE = 'https://kikpin.me';

export function buildBatch1Metadata(page, hreflangs = null) {
  const canonical = `${SITE}${page.path}`;
  const alternates = hreflangs ? { canonical, languages: hreflangs } : { canonical };
  return {
    title: page.title,
    description: page.description,
    alternates,
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonical,
      type: 'website',
      siteName: 'KikPin',
      locale: OG_LOCALES[page.locale] || 'en_US',
      images: [{ url: `${SITE}/icons/icon-512.png`, width: 512, height: 512, alt: 'KikPin' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [`${SITE}/icons/icon-512.png`],
    },
  };
}

export function getBatch1LangRoute(lang, pathname) {
  if (pathname === '/pinterest-audio-downloader' && BATCH1_AUDIO_PAGES[lang]) {
    return { type: 'downloader', page: BATCH1_AUDIO_PAGES[lang], hreflangs: AUDIO_HREFLANGS };
  }
  if (pathname === '/pin-it-link-expander' && BATCH1_EXPANDER_PAGES[lang]) {
    return { type: 'tool', page: BATCH1_EXPANDER_PAGES[lang], hreflangs: EXPANDER_HREFLANGS };
  }
  const fullPath = `/${lang}${pathname}`;
  const sub = BATCH1_SUB_DOWNLOADERS[fullPath];
  if (sub) {
    return { type: sub.kind === 'downloader' ? 'downloader' : 'tool', page: sub, hreflangs: sub.hreflangs };
  }
  const creator = BATCH1_CREATOR_TOOLS[fullPath];
  if (creator) {
    return { type: 'tool', page: creator, hreflangs: creator.hreflangs };
  }
  return null;
}

export const BATCH1_LANG_STATIC_PARAMS = [
  ...['ru', 'es', 'pt', 'fr', 'de', 'hi', 'ar'].map((lang) => ({ lang, slug: ['pinterest-audio-downloader'] })),
  ...['es', 'ru', 'pt', 'fr', 'de'].map((lang) => ({ lang, slug: ['pin-it-link-expander'] })),
  { lang: 'hi', slug: ['pinterest-thumbnail-downloader'] },
  { lang: 'hi', slug: ['pinterest-gif-downloader'] },
  { lang: 'ar', slug: ['tools', 'pinterest-font-generator'] },
  { lang: 'pt', slug: ['tools', 'pinterest-size-guide'] },
  { lang: 'ru', slug: ['tools', 'pinterest-font-generator'] },
  { lang: 'fr', slug: ['tools', 'pinterest-color-palette-generator'] },
];

export const BATCH1_ALL_SITEMAP_ENTRIES = [
  ...Object.values(BATCH1_AUDIO_PAGES).map((p) => [p.path, 'weekly', 0.8, '2026-12-28']),
  ...Object.values(BATCH1_EXPANDER_PAGES).map((p) => [p.path, 'weekly', 0.7, '2026-12-28']),
  ...Object.values(BATCH1_SUB_DOWNLOADERS).map((p) => [p.path, 'weekly', 0.8, '2026-12-28']),
  ...Object.values(BATCH1_CREATOR_TOOLS).map((p) => [p.path, 'weekly', 0.7, '2026-12-28']),
];

export { AUDIO_HREFLANGS, EXPANDER_HREFLANGS };
