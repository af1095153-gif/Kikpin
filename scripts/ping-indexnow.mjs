#!/usr/bin/env node
/**
 * IndexNow Batch Submitter for KikPin (https://kikpin.me).
 *
 * Reads all <loc> URLs from sitemap.xml and submits them in a single JSON POST batch
 * to https://api.indexnow.org/indexnow (notifying Bing, Yandex, Seznam, Naver, etc.).
 *
 * Usage:
 *   npm run indexnow
 *   node scripts/ping-indexnow.mjs --dry-run
 *   node scripts/ping-indexnow.mjs --sitemap http://127.0.0.1:3000/sitemap.xml --dry-run
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DEFAULT_HOST = 'kikpin.me';
const DEFAULT_SITEMAP = `https://${DEFAULT_HOST}/sitemap.xml`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

function parseArgs() {
  const args = process.argv.slice(2);
  let sitemapUrl = process.env.INDEXNOW_SITEMAP || DEFAULT_SITEMAP;
  let dryRun = false;
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--dry-run') dryRun = true;
    else if (args[i] === '--sitemap' && args[i + 1]) {
      sitemapUrl = args[i + 1];
      i += 1;
    }
  }
  return { sitemapUrl, dryRun };
}

function resolveIndexNowKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  const publicDir = join(process.cwd(), 'public');
  const candidates = readdirSync(publicDir).filter((file) => /^[0-9a-f]{32}\.txt$/i.test(file));
  if (candidates.length === 0) {
    throw new Error('No 32-char hex IndexNow key file found in public/. Create public/<KEY>.txt first.');
  }
  const keyFile = candidates[0];
  const fileKey = readFileSync(join(publicDir, keyFile), 'utf8').trim();
  const expectedKey = keyFile.replace(/\.txt$/i, '');
  if (fileKey !== expectedKey) {
    throw new Error(`IndexNow key file public/${keyFile} contents do not match filename.`);
  }
  return expectedKey;
}

async function fetchSitemapXml(source) {
  if (/^https?:\/\//i.test(source)) {
    const res = await fetch(source, { headers: { Accept: 'application/xml, text/xml' } });
    if (!res.ok) throw new Error(`Failed to fetch sitemap ${source}: HTTP ${res.status}`);
    return res.text();
  }
  return readFileSync(source, 'utf8');
}

async function main() {
  const { sitemapUrl, dryRun } = parseArgs();
  const key = resolveIndexNowKey();
  const xml = await fetchSitemapXml(sitemapUrl);

  const urlList = [...new Set(
    [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
      .map((match) => match[1].trim())
      .filter((loc) => loc.startsWith(`https://${DEFAULT_HOST}`)),
  )];

  if (urlList.length === 0) {
    throw new Error(`No ${DEFAULT_HOST} URLs found in sitemap: ${sitemapUrl}`);
  }

  const payload = {
    host: DEFAULT_HOST,
    key,
    keyLocation: `https://${DEFAULT_HOST}/${key}.txt`,
    urlList,
  };

  if (dryRun) {
    console.log(`[dry-run] Would POST ${urlList.length} URLs to ${INDEXNOW_ENDPOINT}`);
    console.log(JSON.stringify({ ...payload, urlList: urlList.slice(0, 5), totalUrls: urlList.length }, null, 2));
    return;
  }

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (response.status === 200 || response.status === 202) {
    console.log(`IndexNow accepted ${urlList.length} URLs (HTTP ${response.status}).`);
    return;
  }

  const body = await response.text().catch(() => '');
  console.error(`IndexNow returned HTTP ${response.status}: ${body}`);
  process.exit(1);
}

main().catch((err) => {
  console.error(`ERROR: ${err.message}`);
  process.exit(1);
});
