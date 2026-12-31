import { cms } from '../../lib/cms';
import { AUDIO_HREFLANGS, BATCH1_ALL_SITEMAP_ENTRIES, EXPANDER_HREFLANGS } from '../../src/lib/batch1Meta';

const site = 'https://kikpin.me';
const lastModified = '2026-11-27';
const languages = {
  en: site,
  ru: `${site}/ru`,
  hi: `${site}/hi`,
  es: `${site}/es`,
  pt: `${site}/pt`,
  fr: `${site}/fr`,
  de: `${site}/de`,
  ar: `${site}/ar`,
  'hi-Latn': `${site}/hinglish`,
};
const paths = [
  ['', 'daily', 1, '2026-12-22'],
  ['/ru', 'weekly', 0.9, '2026-12-22'],
  ['/hi', 'weekly', 0.9, '2026-12-22'],
  ['/es', 'weekly', 0.9, '2026-12-22'],
  ['/pt', 'weekly', 0.9, '2026-12-22'],
  ['/fr', 'weekly', 0.9, '2026-12-22'],
  ['/de', 'weekly', 0.9, '2026-12-22'],
  ['/ar', 'weekly', 0.9, '2026-12-22'],
  ['/hinglish', 'weekly', 0.9, '2026-12-24'],
  ['/hinglish/blog', 'weekly', 0.8, '2026-12-24'],
  ['/hinglish/guides', 'weekly', 0.8, '2026-12-24'],
  ['/hinglish/blog/kya-pinterest-video-download-karna-safe-legal-hai', 'monthly', 0.7, '2026-12-24'],
  ['/hinglish/blog/iphone-camera-roll-android-gallery-pinterest-video-save', 'monthly', 0.7, '2026-12-24'],
  ['/hinglish/blog/pinterest-video-idea-pins-audio-ke-sath-download', 'monthly', 0.7, '2026-12-24'],
  ['/hinglish/blog/pinterest-video-download-nahi-ho-raha-fix-guide', 'monthly', 0.7, '2026-12-24'],
  ['/hinglish/blog/pinterest-video-quality-720p-1080p-4k-formats', 'monthly', 0.7, '2026-12-24'],
  ['/hinglish/blog/bina-account-bina-login-pinterest-content-offline-save', 'monthly', 0.7, '2026-12-24'],
  ['/hinglish/blog/safe-pinterest-downloader-extension-kaise-chune', 'monthly', 0.7, '2026-12-24'],
  ['/ar/blog', 'weekly', 0.8, '2026-12-24'],
  ['/ar/guides', 'weekly', 0.8, '2026-12-24'],
  ['/ar/blog/is-it-legal-safe-to-download-pinterest-videos', 'monthly', 0.7, '2026-12-24'],
  ['/ar/blog/save-pinterest-videos-to-iphone-camera-roll-android-gallery', 'monthly', 0.7, '2026-12-24'],
  ['/ar/blog/how-to-download-pinterest-videos-idea-pins-with-audio', 'monthly', 0.7, '2026-12-24'],
  ['/ar/blog/troubleshooting-pinterest-downloads', 'monthly', 0.7, '2026-12-24'],
  ['/ar/blog/pinterest-video-quality-720p-1080p-4k', 'monthly', 0.7, '2026-12-24'],
  ['/pinterest-video-downloader', 'weekly', 0.9],
  ['/pinterest-image-downloader', 'weekly', 0.8, '2026-12-22'],
  ['/ar/pinterest-video-downloader', 'weekly', 0.9, '2026-12-22'],
  ['/ar/pinterest-image-downloader', 'weekly', 0.8, '2026-12-22'],
  ['/ar/pinterest-gif-downloader', 'weekly', 0.8, '2026-12-22'],
  ['/ar/pinterest-idea-pin-downloader', 'weekly', 0.8, '2026-12-22'],
  ['/ar/pinterest-story-downloader', 'weekly', 0.8, '2026-12-22'],
  ['/ar/pinterest-carousel-downloader', 'weekly', 0.8, '2026-12-22'],
  ['/ar/pinterest-thumbnail-downloader', 'weekly', 0.7, '2026-12-22'],
  ['/ar/pin-it-link-expander', 'weekly', 0.7, '2026-12-28'],
  ['/pinterest-gif-downloader', 'weekly', 0.8],
  ['/pinterest-idea-pin-downloader', 'weekly', 0.8],
  ['/pinterest-story-downloader', 'weekly', 0.8],
  ['/pinterest-carousel-downloader', 'weekly', 0.8],
  ['/pinterest-thumbnail-downloader', 'weekly', 0.7, '2026-12-28'],
  ['/pin-it-link-expander', 'weekly', 0.7, '2026-12-28'],
  ['/supported-urls', 'monthly', 0.7],
  ['/extension', 'weekly', 0.8],
  ['/about', 'monthly', 0.4, '2026-12-27'],
  ['/es/about', 'monthly', 0.4, '2026-12-27'],
  ['/pt/about', 'monthly', 0.4, '2026-12-27'],
  ['/ru/about', 'monthly', 0.4, '2026-12-27'],
  ['/fr/about', 'monthly', 0.4, '2026-12-27'],
  ['/de/about', 'monthly', 0.4, '2026-12-27'],
  ['/hi/about', 'monthly', 0.4, '2026-12-27'],
  ['/ar/about', 'monthly', 0.4, '2026-12-27'],
  ['/hinglish/about', 'monthly', 0.4, '2026-12-27'],
  ['/privacy', 'monthly', 0.4],
  ['/terms', 'yearly', 0.3],
  ['/pricing', 'monthly', 0.5],
  ['/blog', 'weekly', 0.8],
  ['/guides', 'weekly', 0.7, '2026-12-27'],
  ['/compare', 'monthly', 0.7],
  ['/why-kikpin', 'monthly', 0.6],
  ['/changelog', 'monthly', 0.5, '2026-12-25'],
  ['/glossary', 'monthly', 0.6],
  ['/contact', 'monthly', 0.4],
  ['/how-to-download-pinterest-videos', 'monthly', 0.6, '2026-12-26'],
  ['/blog/how-to-download-pinterest-videos-idea-pins-with-audio', 'monthly', 0.7, '2026-12-20'],
  ['/blog/save-pinterest-content-offline-without-account', 'monthly', 0.7, '2026-12-20'],
  ['/blog/troubleshooting-pinterest-downloads', 'monthly', 0.7, '2026-12-22'],
  ['/blog/pinterest-video-quality-720p-1080p-4k', 'monthly', 0.7],
  ['/blog/understanding-pinterest-file-formats', 'monthly', 0.7, '2026-12-22'],
  ['/blog/save-pinterest-carousels-stories-gifs-hd', 'monthly', 0.7, '2026-12-22'],
  ['/blog/privacy-first-pinterest-downloader-extension', 'monthly', 0.7, '2026-12-20'],
  ['/blog/save-pinterest-videos-to-iphone-camera-roll-android-gallery', 'monthly', 0.7, '2026-12-22'],
  ['/blog/is-it-legal-safe-to-download-pinterest-videos', 'monthly', 0.8, '2026-12-20'],
];
const toolPaths = [
  ['/tools', 'weekly', 0.8, '2026-11-27'],
  ['/tools/pinterest-size-guide', 'weekly', 0.8, '2026-12-28'],
  ['/tools/pinterest-text-generator', 'weekly', 0.7, '2026-12-24'],
  ['/tools/pinterest-font-generator', 'weekly', 0.7, '2026-11-27'],
  ['/tools/pinterest-image-resizer', 'weekly', 0.7, '2026-11-27'],
  ['/tools/pinterest-color-palette-generator', 'weekly', 0.7, '2026-11-27'],
  ['/tools/pinterest-character-counter', 'weekly', 0.7, '2026-12-28'],
  ['/tools/pinterest-safe-zone-checker', 'weekly', 0.7, '2026-12-20'],
  ['/tools/pinterest-webp-to-jpg', 'weekly', 0.7, '2026-12-28'],
];

function xmlEscape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

export async function GET() {
  const cmsEntries = (await cms.getEntries('blog')).filter(({ data }) => data.status === 'published');
  const existingPaths = new Set([...paths, ...toolPaths, ...BATCH1_ALL_SITEMAP_ENTRIES].map(([path]) => path));
  const cmsPaths = cmsEntries
    .map(({ slug, data }) => [data.routePath || `/blog/${slug}`, 'monthly', 0.7, data.modifiedDate || data.date || lastModified])
    .filter(([path]) => !existingPaths.has(path));
  const groups = new Map();
  for (const { data } of cmsEntries) {
    if (!data.translationOf || !data.routePath) continue;
    const group = groups.get(data.translationOf) || { en: `${site}/blog/${data.translationOf}` };
    group[data.locale] = `${site}${data.routePath}`;
    groups.set(data.translationOf, group);
  }
  const alternateGroupsByUrl = new Map();
  function registerAlternateGroup(group) {
    const merged = {};
    for (const href of Object.values(group)) {
      const existing = alternateGroupsByUrl.get(href);
      if (existing) Object.assign(merged, existing);
    }
    Object.assign(merged, group);
    if (merged.en) merged['x-default'] = merged.en;
    for (const href of Object.values(merged)) alternateGroupsByUrl.set(href, merged);
  }
  for (const group of groups.values()) {
    group['x-default'] = group.en;
    registerAlternateGroup(group);
  }
  const corePairs = [
    ['/pinterest-video-downloader', '/ar/pinterest-video-downloader'],
    ['/pinterest-idea-pin-downloader', '/ar/pinterest-idea-pin-downloader'],
    ['/pinterest-story-downloader', '/ar/pinterest-story-downloader'],
    ['/pinterest-carousel-downloader', '/ar/pinterest-carousel-downloader'],
  ];
  for (const [englishPath, arabicPath] of corePairs) {
    registerAlternateGroup({ en: `${site}${englishPath}`, ar: `${site}${arabicPath}`, 'x-default': `${site}${englishPath}` });
  }
  registerAlternateGroup(AUDIO_HREFLANGS);
  registerAlternateGroup(EXPANDER_HREFLANGS);
  registerAlternateGroup({
    en: `${site}/pinterest-thumbnail-downloader`,
    hi: `${site}/hi/pinterest-thumbnail-downloader`,
    ar: `${site}/ar/pinterest-thumbnail-downloader`,
    'x-default': `${site}/pinterest-thumbnail-downloader`,
  });
  registerAlternateGroup({
    en: `${site}/pinterest-gif-downloader`,
    hi: `${site}/hi/pinterest-gif-downloader`,
    'hi-Latn': `${site}/hinglish/pinterest-gif-downloader`,
    ar: `${site}/ar/pinterest-gif-downloader`,
    'x-default': `${site}/pinterest-gif-downloader`,
  });
  registerAlternateGroup({
    en: `${site}/pinterest-image-downloader`,
    'hi-Latn': `${site}/hinglish/pinterest-image-downloader`,
    ar: `${site}/ar/pinterest-image-downloader`,
    'x-default': `${site}/pinterest-image-downloader`,
  });
  registerAlternateGroup({
    en: `${site}/tools/pinterest-font-generator`,
    ru: `${site}/ru/tools/pinterest-font-generator`,
    ar: `${site}/ar/tools/pinterest-font-generator`,
    'x-default': `${site}/tools/pinterest-font-generator`,
  });
  registerAlternateGroup({
    en: `${site}/tools/pinterest-size-guide`,
    pt: `${site}/pt/tools/pinterest-size-guide`,
    'x-default': `${site}/tools/pinterest-size-guide`,
  });
  registerAlternateGroup({
    en: `${site}/tools/pinterest-color-palette-generator`,
    fr: `${site}/fr/tools/pinterest-color-palette-generator`,
    'x-default': `${site}/tools/pinterest-color-palette-generator`,
  });
  const hinglishHubPairs = [
    ['/blog', '/hinglish/blog'],
    ['/how-to-download-pinterest-videos', '/hinglish/guides'],
    ['/blog/is-it-legal-safe-to-download-pinterest-videos', '/hinglish/blog/kya-pinterest-video-download-karna-safe-legal-hai'],
    ['/blog/save-pinterest-videos-to-iphone-camera-roll-android-gallery', '/hinglish/blog/iphone-camera-roll-android-gallery-pinterest-video-save'],
    ['/blog/how-to-download-pinterest-videos-idea-pins-with-audio', '/hinglish/blog/pinterest-video-idea-pins-audio-ke-sath-download'],
    ['/blog/troubleshooting-pinterest-downloads', '/hinglish/blog/pinterest-video-download-nahi-ho-raha-fix-guide'],
    ['/blog/pinterest-video-quality-720p-1080p-4k', '/hinglish/blog/pinterest-video-quality-720p-1080p-4k-formats'],
    ['/blog/save-pinterest-content-offline-without-account', '/hinglish/blog/bina-account-bina-login-pinterest-content-offline-save'],
    ['/blog/privacy-first-pinterest-downloader-extension', '/hinglish/blog/safe-pinterest-downloader-extension-kaise-chune'],
  ];
  for (const [englishPath, hinglishPath] of hinglishHubPairs) {
    registerAlternateGroup({ en: `${site}${englishPath}`, 'hi-Latn': `${site}${hinglishPath}`, 'x-default': `${site}${englishPath}` });
  }
  const arabicPairs = [
    ['/blog', '/hinglish/blog', '/ar/blog'],
    ['/how-to-download-pinterest-videos', '/hinglish/guides', '/ar/guides'],
    ['/blog/is-it-legal-safe-to-download-pinterest-videos', '/hinglish/blog/kya-pinterest-video-download-karna-safe-legal-hai', '/ar/blog/is-it-legal-safe-to-download-pinterest-videos'],
    ['/blog/save-pinterest-videos-to-iphone-camera-roll-android-gallery', '/hinglish/blog/iphone-camera-roll-android-gallery-pinterest-video-save', '/ar/blog/save-pinterest-videos-to-iphone-camera-roll-android-gallery'],
    ['/blog/how-to-download-pinterest-videos-idea-pins-with-audio', '/hinglish/blog/pinterest-video-idea-pins-audio-ke-sath-download', '/ar/blog/how-to-download-pinterest-videos-idea-pins-with-audio'],
    ['/blog/troubleshooting-pinterest-downloads', '/hinglish/blog/pinterest-video-download-nahi-ho-raha-fix-guide', '/ar/blog/troubleshooting-pinterest-downloads'],
    ['/blog/pinterest-video-quality-720p-1080p-4k', '/hinglish/blog/pinterest-video-quality-720p-1080p-4k-formats', '/ar/blog/pinterest-video-quality-720p-1080p-4k'],
  ];
  for (const [englishPath, hinglishPath, arabicPath] of arabicPairs) {
    registerAlternateGroup({ en: `${site}${englishPath}`, ar: `${site}${arabicPath}`, 'hi-Latn': `${site}${hinglishPath}`, 'x-default': `${site}${englishPath}` });
  }
  const aboutUrls = {
    en: `${site}/about`,
    es: `${site}/es/about`,
    pt: `${site}/pt/about`,
    ru: `${site}/ru/about`,
    fr: `${site}/fr/about`,
    de: `${site}/de/about`,
    hi: `${site}/hi/about`,
    ar: `${site}/ar/about`,
    'hi-Latn': `${site}/hinglish/about`,
  };
  registerAlternateGroup({ ...aboutUrls, 'x-default': `${site}/about` });
  const entries = [...paths, ...toolPaths, ...BATCH1_ALL_SITEMAP_ENTRIES, ...cmsPaths].map(([path, changeFrequency, priority, pageLastModified = lastModified]) => {
    const url = `${site}${path}`;
    const mergedGroup = alternateGroupsByUrl.get(url);
    const alternateLinks = path === '' || Object.values(languages).includes(url)
      ? Object.entries({ ...languages, 'x-default': site })
          .map(([language, href]) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${xmlEscape(href)}" />`)
          .join('\n')
      : mergedGroup
        ? Object.entries(mergedGroup)
            .map(([language, href]) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${xmlEscape(href)}" />`)
            .join('\n')
        : '';

    return [
      '  <url>',
      `    <loc>${xmlEscape(url)}</loc>`,
      `    <lastmod>${pageLastModified}</lastmod>`,
      `    <changefreq>${changeFrequency}</changefreq>`,
      `    <priority>${Number(priority).toFixed(1)}</priority>`,
      alternateLinks,
      '  </url>',
    ].filter(Boolean).join('\n');
  }).join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    entries,
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
