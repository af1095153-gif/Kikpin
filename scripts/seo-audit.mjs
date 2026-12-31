#!/usr/bin/env node
/**
 * Automated Technical SEO & Localization Audit for KikPin (kikpin.me).
 *
 * Checks every route across all 9 locales (en, es, pt, ru, fr, de, hi, hinglish, ar):
 *  - Missing or duplicate <title>, <meta name="description">, canonical, og:url, or hreflang tags
 *  - Untranslated English UI strings leaking into non-English pages
 *  - Duplicate heading text (h1/h2/h3) rendered in the DOM
 *  - Broken internal links
 *  - App routes missing from /sitemap.xml
 *
 * Usage:
 *   node scripts/seo-audit.mjs                         (auto-starts local Next.js prod server)
 *   node scripts/seo-audit.mjs --url http://127.0.0.1:3000
 */

import { spawn } from 'node:child_process';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import net from 'node:net';

const SITE_ORIGIN = 'https://kikpin.me';
const APP_DIR = join(process.cwd(), 'app');

const EXCLUDED_APP_ROUTES = new Set([
  '/offline',
  '/privacy-policy', // redirects 308 to /privacy
  '/idea-pin-downloader', // redirects 308 to /pinterest-idea-pin-downloader
  '/ar/guides', // consolidated via 308 to /ar/blog
  '/hinglish/guides', // consolidated via 308 to /hinglish/blog
  '/contact', // utility page kept HTTP 200, excluded from sitemap.xml
  '/changelog', // utility page kept HTTP 200, excluded from sitemap.xml
]);

// High-signal English UI strings that should NOT leak untranslated into non-English pages
// (excluding intentional brand names, technical terms, and English blog titles marked (EN)).
const ENGLISH_LEAK_PATTERNS = {
  common: [
    /\bReview us on Trustpilot\b/i,
    /\bContact KikPin support\b/i,
    /\bContact support\b/i,
    /\bOpen Downloader\b/i,
    /\bExtract Media\b/i,
    /\bDownload HD to Device\b/i,
    /\bOpen Raw Media Link\b/i,
    /\bTry a sample:\b/i,
    /\bSample Video Pin\b/i,
    /\bSample HD Image\b/i,
    /\bSample Recipe Pin\b/i,
    /\bFrequently asked questions\b/i,
    /\bLatest from the Blog\b/i,
    /\bExplore KikPin pages\b/i,
    /\bVerified and listed on\b/i,
    /\bopens in a new tab\b/i,
    /\bPrimary navigation\b/i,
    /\bChoose language\b/i,
    /\bPaste Link\b/i,
    /\bAll guides\b/i,
    /\bWhy I made KikPin\b/i,
    /\bDownload on your device\b/i,
    /\bSupported Pinterest formats\b/i,
    /\bNo pop-ups\b/i,
    /\bClick to copy\b/i,
    /\bLoading…\b/,
  ],
};

// Locales where English phrases above are expected NOT to appear (hinglish intentionally mixes English/Hindi).
const STRICT_NON_ENGLISH_LOCALES = new Set(['es', 'pt', 'ru', 'fr', 'de', 'hi', 'ar']);

function parseArgs() {
  const args = process.argv.slice(2);
  let url = process.env.SEO_AUDIT_URL || '';
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--url' && args[i + 1]) {
      url = args[i + 1];
      i += 1;
    } else if (args[i].startsWith('--url=')) {
      url = args[i].slice('--url='.length);
    }
  }
  return { url: url ? url.replace(/\/+$/, '') : '' };
}

function findFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      server.close(() => resolve(addr.port));
    });
  });
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function stripTags(html) {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function extractAttr(tag, attrName) {
  const re = new RegExp(`\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>` + '`' + `]+))`, 'i');
  const match = tag.match(re);
  if (!match) return null;
  return decodeEntities(match[1] ?? match[2] ?? match[3] ?? '');
}

function parseHtmlSeo(html) {
  const headMatch = html.match(/<head[\s\S]*?>([\s\S]*?)<\/head>/i);
  const head = headMatch ? headMatch[1] : html;

  const titleMatch = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1]).replace(/\s+/g, ' ').trim() : null;

  let description = null;
  let ogUrl = null;
  let robots = null;
  const metaTags = head.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of metaTags) {
    const name = (extractAttr(tag, 'name') || '').toLowerCase();
    const property = (extractAttr(tag, 'property') || '').toLowerCase();
    const content = extractAttr(tag, 'content');
    if (name === 'description' && content != null) description = content.trim();
    if (property === 'og:url' && content != null) ogUrl = content.trim();
    if (name === 'robots' && content != null) robots = content.trim();
  }

  let canonical = null;
  const hreflangs = [];
  const linkTags = head.match(/<link\b[^>]*>/gi) || [];
  for (const tag of linkTags) {
    const rel = (extractAttr(tag, 'rel') || '').toLowerCase();
    const href = extractAttr(tag, 'href');
    const hreflang = extractAttr(tag, 'hreflang');
    if (rel === 'canonical' && href) canonical = href.trim();
    if (rel === 'alternate' && hreflang && href) hreflangs.push({ hreflang, href: href.trim() });
  }

  const htmlTagMatch = html.match(/<html\b[^>]*>/i);
  const htmlLang = htmlTagMatch ? extractAttr(htmlTagMatch[0], 'lang') : null;
  const htmlDir = htmlTagMatch ? extractAttr(htmlTagMatch[0], 'dir') : null;

  // Extract visible headings (h1, h2, h3) from body excluding scripts/styles/hidden sr-only
  const bodyMatch = html.match(/<body[\s\S]*?>([\s\S]*?)<\/body>/i);
  const bodyRaw = (bodyMatch ? bodyMatch[1] : html)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ');

  const headings = [];
  const headingRe = /<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let hm;
  while ((hm = headingRe.exec(bodyRaw)) !== null) {
    const tag = hm[1].toLowerCase();
    const text = stripTags(hm[2]);
    if (text) headings.push({ tag, text });
  }

  // Extract internal links from body
  const internalLinks = new Set();
  const aRe = /<a\b[^>]*>/gi;
  let am;
  while ((am = aRe.exec(bodyRaw)) !== null) {
    const href = extractAttr(am[0], 'href');
    if (!href) continue;
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) continue;
    if (href.startsWith('/')) {
      const clean = href.split('#')[0].split('?')[0];
      if (clean && !clean.startsWith('/_next/') && !clean.startsWith('/api/')) internalLinks.add(clean);
    } else if (href.startsWith(SITE_ORIGIN)) {
      const clean = href.slice(SITE_ORIGIN.length).split('#')[0].split('?')[0] || '/';
      if (!clean.startsWith('/_next/') && !clean.startsWith('/api/')) internalLinks.add(clean);
    }
  }

  // Extract text content (including aria-label and title attributes for UI leak checks)
  const attrTexts = [];
  const attrRe = /\b(?:aria-label|title|placeholder)\s*=\s*"([^"]*)"/gi;
  let atm;
  while ((atm = attrRe.exec(bodyRaw)) !== null) {
    attrTexts.push(decodeEntities(atm[1]));
  }
  const visibleText = stripTags(bodyRaw);

  const hasSsrRtlWrapper = /<div[^>]*\bdir="rtl"/i.test(bodyRaw);
  const hasPrePaintRtlSync = /d\.dir=l==='ar'\?'rtl':'ltr'/.test(html);

  return {
    title,
    description,
    canonical,
    ogUrl,
    robots,
    hreflangs,
    htmlLang,
    htmlDir,
    hasSsrRtlWrapper,
    hasPrePaintRtlSync,
    headings,
    internalLinks: [...internalLinks],
    visibleText,
    attrText: attrTexts.join(' | '),
  };
}

function discoverStaticAppRoutes(dir = APP_DIR) {
  const routes = [];
  if (!existsSync(dir)) return routes;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      if (entry === 'api' || entry.startsWith('_')) continue;
      if (entry.includes('[') && entry.includes(']')) continue;
      routes.push(...discoverStaticAppRoutes(full));
    } else if (/^page\.(js|jsx|ts|tsx)$/.test(entry)) {
      const relDir = relative(APP_DIR, dir)
        .split(sep)
        .filter((seg) => seg && !(seg.startsWith('(') && seg.endsWith(')')))
        .join('/');
      const route = relDir ? `/${relDir}` : '/';
      if (route.startsWith('/embed')) continue;
      if (EXCLUDED_APP_ROUTES.has(route)) continue;
      routes.push(route);
    }
  }
  return routes.sort();
}

function detectLocaleFromPath(path) {
  if (path === '/hinglish' || path.startsWith('/hinglish/')) return 'hi-Latn';
  const seg = path.split('/').filter(Boolean)[0];
  if (['es', 'pt', 'ru', 'fr', 'de', 'hi', 'ar'].includes(seg)) return seg;
  return 'en';
}

async function waitForServer(baseUrl, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${baseUrl}/robots.txt`, { redirect: 'manual' });
      if (res.status < 500) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Server at ${baseUrl} did not become ready within ${timeoutMs}ms`);
}

async function main() {
  const { url: providedUrl } = parseArgs();
  let baseUrl = providedUrl;
  let serverProc = null;

  if (!baseUrl) {
    if (!existsSync(join(process.cwd(), '.next', 'BUILD_ID'))) {
      console.error('ERROR: .next/BUILD_ID not found. Run `npm run build` first or pass --url <baseUrl>.');
      process.exit(1);
    }
    const port = await findFreePort();
    baseUrl = `http://127.0.0.1:${port}`;
    const nextBin = join(process.cwd(), 'node_modules', 'next', 'dist', 'bin', 'next');
    serverProc = spawn(
      process.execPath,
      [nextBin, 'start', '-p', String(port), '-H', '127.0.0.1'],
      { cwd: process.cwd(), stdio: ['ignore', 'pipe', 'pipe'] },
    );
    try {
      await waitForServer(baseUrl);
    } catch (err) {
      serverProc.kill('SIGKILL');
      console.error(err.message);
      process.exit(1);
    }
  }

  const errors = [];
  const warnings = [];

  try {
    // 1. Fetch sitemap.xml
    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    if (!sitemapRes.ok) {
      errors.push(`[sitemap] /sitemap.xml returned HTTP ${sitemapRes.status}`);
    }
    const sitemapXml = await sitemapRes.text();
    const urlBlocks = [...sitemapXml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
    const sitemapPaths = [];
    const seenLocs = new Set();

    for (const block of urlBlocks) {
      const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
      if (!loc) continue;
      if (seenLocs.has(loc)) {
        errors.push(`[sitemap] Duplicate <loc>: ${loc}`);
        continue;
      }
      seenLocs.add(loc);
      const path = loc.startsWith(SITE_ORIGIN) ? (loc.slice(SITE_ORIGIN.length) || '/') : loc;
      sitemapPaths.push(path);
    }

    // 2. Compare discovered static app routes against sitemap.xml
    const staticRoutes = discoverStaticAppRoutes();
    const sitemapSet = new Set(sitemapPaths);
    for (const route of staticRoutes) {
      if (!sitemapSet.has(route)) {
        errors.push(`[sitemap] Static app route missing from sitemap.xml: ${route}`);
      }
    }

    // 3. Audit every route in sitemap.xml
    const titles = new Map();
    const descriptions = new Map();
    const canonicals = new Map();
    const allInternalLinks = new Map(); // link -> Set(sourcePaths)
    const statusCache = new Map();

    console.log(`Auditing ${sitemapPaths.length} sitemap routes against ${baseUrl}...`);

    for (const path of sitemapPaths) {
      const res = await fetch(`${baseUrl}${path}`, { redirect: 'manual' });
      statusCache.set(path, res.status);

      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get('location') || '';
        errors.push(`[status] Sitemap route ${path} redirects (${res.status}) -> ${loc}`);
        continue;
      }
      if (res.status !== 200) {
        errors.push(`[status] Sitemap route ${path} returned HTTP ${res.status}`);
        continue;
      }

      const html = await res.text();
      const seo = parseHtmlSeo(html);
      const locale = detectLocaleFromPath(path);

      // Required tags
      if (!seo.title) errors.push(`[title] Missing <title> on ${path}`);
      else {
        const arr = titles.get(seo.title) || [];
        arr.push(path);
        titles.set(seo.title, arr);
      }

      if (!seo.description) errors.push(`[description] Missing <meta name="description"> on ${path}`);
      else {
        const arr = descriptions.get(seo.description) || [];
        arr.push(path);
        descriptions.set(seo.description, arr);
      }

      const expectedCanonical = `${SITE_ORIGIN}${path === '/' ? '/' : path}`;
      if (!seo.canonical) {
        errors.push(`[canonical] Missing <link rel="canonical"> on ${path}`);
      } else {
        const normalizedActual = seo.canonical === SITE_ORIGIN ? `${SITE_ORIGIN}/` : seo.canonical;
        if (normalizedActual !== expectedCanonical) {
          errors.push(`[canonical] Mismatch on ${path}: got "${seo.canonical}", expected "${expectedCanonical}"`);
        }
        const arr = canonicals.get(seo.canonical) || [];
        arr.push(path);
        canonicals.set(seo.canonical, arr);
      }

      if (!seo.ogUrl) {
        errors.push(`[og:url] Missing <meta property="og:url"> on ${path}`);
      } else {
        const normalizedOg = seo.ogUrl === SITE_ORIGIN ? `${SITE_ORIGIN}/` : seo.ogUrl;
        if (normalizedOg !== expectedCanonical) {
          errors.push(`[og:url] Mismatch on ${path}: got "${seo.ogUrl}", expected "${expectedCanonical}"`);
        }
      }

      // Check hreflang for localized pages (homepages + localized about/blog/guides/ar core)
      const needsHreflang =
        path === '/' ||
        /^\/(?:es|pt|ru|fr|de|hi|ar|hinglish)(?:\/|$)/.test(path);
      if (needsHreflang) {
        if (seo.hreflangs.length === 0) {
          warnings.push(`[hreflang] No hreflang <link rel="alternate"> tags on ${path}`);
        } else {
          const langs = seo.hreflangs.map((h) => h.hreflang);
          if (!langs.includes('x-default')) {
            errors.push(`[hreflang] Missing x-default on ${path}`);
          }
          if (!langs.includes(locale)) {
            errors.push(`[hreflang] Missing self hreflang="${locale}" on ${path}`);
          }
          const dupLangs = langs.filter((l, i) => langs.indexOf(l) !== i);
          if (dupLangs.length) {
            errors.push(`[hreflang] Duplicate hreflang(s) [${[...new Set(dupLangs)].join(', ')}] on ${path}`);
          }
        }
      }

      // Check exact SSR <html lang> and dir="rtl" on /ar
      if (seo.htmlLang !== locale) {
        errors.push(`[html-lang] Expected <html lang="${locale}"> on ${path}, got "${seo.htmlLang}"`);
      }
      if (locale === 'ar' && seo.htmlDir !== 'rtl') {
        errors.push(`[rtl] Expected <html dir="rtl"> on ${path}, got "${seo.htmlDir}"`);
      }

      // Check duplicate heading text rendered in DOM (h1/h2/h3)
      const h1s = seo.headings.filter((h) => h.tag === 'h1');
      if (h1s.length === 0) {
        errors.push(`[headings] Missing <h1> on ${path}`);
      } else if (h1s.length > 1) {
        errors.push(`[headings] Multiple <h1> (${h1s.length}) on ${path}`);
      }

      const headingCounts = new Map();
      for (const h of seo.headings) {
        const key = h.text.toLowerCase();
        headingCounts.set(key, (headingCounts.get(key) || 0) + 1);
      }
      for (const [key, count] of headingCounts.entries()) {
        if (count > 1) {
          errors.push(`[dup-heading] Duplicate heading (${count}x) on ${path}: "${key}"`);
        }
      }

      // Check untranslated English string leaks on strict non-English locales
      if (STRICT_NON_ENGLISH_LOCALES.has(locale)) {
        const combined = `${seo.visibleText} || ${seo.attrText}`;
        for (const pattern of ENGLISH_LEAK_PATTERNS.common) {
          const match = combined.match(pattern);
          if (match) {
            errors.push(`[i18n-leak] Untranslated English string on ${path} (${locale}): "${match[0]}"`);
          }
        }
      }

      // Collect internal links
      for (const link of seo.internalLinks) {
        const sources = allInternalLinks.get(link) || new Set();
        sources.add(path);
        allInternalLinks.set(link, sources);
      }
    }

    // 4. Duplicate titles, descriptions, canonicals
    for (const [title, paths] of titles.entries()) {
      if (paths.length > 1) {
        errors.push(`[dup-title] Duplicate <title> "${title}" on: ${paths.join(', ')}`);
      }
    }
    for (const [desc, paths] of descriptions.entries()) {
      if (paths.length > 1) {
        errors.push(`[dup-desc] Duplicate <meta name="description"> "${desc.slice(0, 70)}..." on: ${paths.join(', ')}`);
      }
    }
    for (const [canon, paths] of canonicals.entries()) {
      if (paths.length > 1) {
        errors.push(`[dup-canonical] Duplicate canonical "${canon}" on: ${paths.join(', ')}`);
      }
    }

    // 5. Verify all internal links resolve cleanly (200 or safe redirect to 200)
    for (const [link, sources] of allInternalLinks.entries()) {
      if (statusCache.has(link) && statusCache.get(link) === 200) continue;
      // Ignore static files in public/
      if (/\.(?:svg|png|jpg|jpeg|webp|gif|ico|json|txt|xml|webmanifest)$/i.test(link)) continue;
      const res = await fetch(`${baseUrl}${link}`, { redirect: 'follow' });
      statusCache.set(link, res.status);
      if (res.status !== 200) {
        errors.push(`[broken-link] Internal link "${link}" returned HTTP ${res.status} (linked from: ${[...sources].slice(0, 3).join(', ')})`);
      }
    }

    // Summary
    console.log('\n=== SEO Audit Summary ===');
    console.log(`Routes audited: ${sitemapPaths.length}`);
    console.log(`Unique internal links checked: ${allInternalLinks.size}`);
    console.log(`Errors: ${errors.length}`);
    console.log(`Warnings: ${warnings.length}`);

    if (warnings.length) {
      console.log('\nWarnings:');
      for (const w of warnings) console.log(`  WARN  ${w}`);
    }
    if (errors.length) {
      console.log('\nErrors:');
      for (const e of errors) console.log(`  ERROR ${e}`);
      process.exitCode = 1;
    } else {
      console.log('\nAll SEO audit checks passed!');
    }
  } finally {
    if (serverProc) {
      serverProc.kill('SIGTERM');
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
