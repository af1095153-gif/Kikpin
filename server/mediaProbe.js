import { DESKTOP_HEADERS, isAllowedPinimgUrl } from './pinterestCore.js';

const PROBE_TIMEOUT_MS = 2500;
const MAX_SLIDE_PROBES = 8;

export function formatBytes(bytes, isEstimated = false) {
  if (!Number.isFinite(bytes) || bytes <= 0) return null;
  const prefix = isEstimated ? '~' : '';
  if (bytes < 1024) return `${prefix}${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${prefix}${Math.round(bytes / 1024)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${prefix}${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${prefix}${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function inferFormatFromMedia(mediaUrl, contentType = '', fallbackType = 'image') {
  const cleanUrl = String(mediaUrl || '').toLowerCase().split('?')[0];
  const ct = String(contentType || '').toLowerCase();

  if (ct.includes('video/mp4') || cleanUrl.endsWith('.mp4') || cleanUrl.endsWith('.m4v') || fallbackType === 'video') {
    return 'MP4';
  }
  if (ct.includes('image/gif') || cleanUrl.endsWith('.gif')) return 'GIF';
  if (ct.includes('image/png') || cleanUrl.endsWith('.png')) return 'PNG';
  if (ct.includes('image/webp') || cleanUrl.endsWith('.webp')) return 'WEBP';
  return 'JPG';
}

export function parseContentRangeTotal(header) {
  if (!header || typeof header !== 'string') return null;
  const match = header.match(/bytes\s+\d+-\d+\/(\d+)/i);
  if (!match) return null;
  const total = Number(match[1]);
  return Number.isFinite(total) && total > 0 ? total : null;
}

export function estimateHlsFromManifest(manifestText, durationSeconds = null) {
  if (!manifestText || typeof manifestText !== 'string') {
    return { bytes: null, hasAudio: 'unknown', durationSeconds };
  }

  let hasAudio = 'unknown';
  if (/TYPE=AUDIO/i.test(manifestText)) {
    hasAudio = true;
  } else if (/CODECS="[^"]*mp4a/i.test(manifestText) || /CODECS="[^"]*ac-3/i.test(manifestText)) {
    hasAudio = true;
  } else if (/CODECS="avc1[^"]*"/i.test(manifestText) && !/mp4a/i.test(manifestText)) {
    hasAudio = false;
  }

  let resolvedDuration = Number.isFinite(durationSeconds) && durationSeconds > 0 ? durationSeconds : null;
  if (!resolvedDuration) {
    let totalExtInf = 0;
    const extRe = /#EXTINF:([0-9.]+)/gi;
    let m;
    while ((m = extRe.exec(manifestText)) !== null) {
      totalExtInf += Number(m[1]) || 0;
    }
    if (totalExtInf > 0) resolvedDuration = Math.round(totalExtInf);
  }

  const bandwidthMatches = [...manifestText.matchAll(/BANDWIDTH=(\d+)/gi)].map((m) => Number(m[1])).filter((n) => n > 0);
  const maxBandwidth = bandwidthMatches.length ? Math.max(...bandwidthMatches) : null;

  const bytes =
    maxBandwidth && resolvedDuration && resolvedDuration > 0
      ? Math.round((maxBandwidth * resolvedDuration) / 8)
      : null;

  return { bytes, hasAudio, durationSeconds: resolvedDuration };
}

export async function probeMediaUrl(
  mediaUrl,
  {
    fetchImpl = fetch,
    timeoutMs = PROBE_TIMEOUT_MS,
    fallbackType = 'image',
    durationSeconds = null,
  } = {},
) {
  const defaultFormat = inferFormatFromMedia(mediaUrl, '', fallbackType);
  const fallback = {
    fileSizeBytes: null,
    fileSizeFormatted: null,
    isEstimatedSize: false,
    format: defaultFormat,
    durationSeconds: Number.isFinite(durationSeconds) && durationSeconds > 0 ? durationSeconds : null,
    hasAudio: 'unknown',
  };

  if (!isAllowedPinimgUrl(mediaUrl)) {
    return fallback;
  }

  const probeHeaders = {
    'User-Agent': DESKTOP_HEADERS['User-Agent'],
    Referer: 'https://www.pinterest.com/',
  };

  const isHls = /\.m3u8(\?.*)?$/i.test(mediaUrl);
  if (isHls) {
    try {
      const res = await fetchImpl(mediaUrl, {
        method: 'GET',
        headers: probeHeaders,
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!res.ok) return fallback;
      const manifest = await res.text();
      const { bytes, hasAudio, durationSeconds: parsedDuration } = estimateHlsFromManifest(manifest, durationSeconds);
      return {
        fileSizeBytes: bytes,
        fileSizeFormatted: formatBytes(bytes, true),
        isEstimatedSize: bytes !== null,
        format: 'MP4',
        durationSeconds: parsedDuration,
        hasAudio,
      };
    } catch {
      return fallback;
    }
  }

  let contentType = '';
  let contentLength = null;

  // 1) Lightweight HEAD probe
  try {
    const headRes = await fetchImpl(mediaUrl, {
      method: 'HEAD',
      headers: probeHeaders,
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (headRes.ok) {
      contentType = headRes.headers?.get?.('content-type') || '';
      const rawLength = Number(headRes.headers?.get?.('content-length'));
      if (Number.isFinite(rawLength) && rawLength > 0) {
        contentLength = rawLength;
      }
    }
  } catch {
    // Fall through to 1-byte Range fallback
  }

  // 2) Fallback: 1-byte Range GET when HEAD omits Content-Length
  if (!contentLength) {
    try {
      const rangeRes = await fetchImpl(mediaUrl, {
        method: 'GET',
        headers: { ...probeHeaders, Range: 'bytes=0-0' },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (rangeRes.status === 206 || rangeRes.ok) {
        if (!contentType) contentType = rangeRes.headers?.get?.('content-type') || '';
        const rangeTotal = parseContentRangeTotal(rangeRes.headers?.get?.('content-range'));
        if (rangeTotal) {
          contentLength = rangeTotal;
        } else if (rangeRes.status === 200) {
          const rawLength = Number(rangeRes.headers?.get?.('content-length'));
          if (Number.isFinite(rawLength) && rawLength > 0) contentLength = rawLength;
        }
      }
      try { await rangeRes.body?.cancel?.(); } catch { /* ignore */ }
    } catch {
      // Leave null honestly
    }
  }

  return {
    fileSizeBytes: contentLength,
    fileSizeFormatted: formatBytes(contentLength, false),
    isEstimatedSize: false,
    format: inferFormatFromMedia(mediaUrl, contentType, fallbackType),
    durationSeconds: Number.isFinite(durationSeconds) && durationSeconds > 0 ? durationSeconds : null,
    hasAudio: 'unknown',
  };
}

/**
 * Enriches an extracted Pin media payload with verified file-size, format, duration,
 * and audio-hint metadata using parallel bounded-timeout probes.
 * Backward-compatible: preserves all existing fields untouched.
 */
export async function attachMediaMetadata(media, options = {}) {
  if (!media || typeof media !== 'object') return media;

  const primaryUrl = media.mediaUrl;
  const slides = Array.isArray(media.slides) ? media.slides : [];
  const slideUrls = slides.slice(0, MAX_SLIDE_PROBES);

  const [primarySettled, ...slideSettled] = await Promise.allSettled([
    probeMediaUrl(primaryUrl, { ...options, fallbackType: media.type || 'image', durationSeconds: media.durationSeconds ?? null }),
    ...slideUrls.map((slide) =>
      slide?.mediaUrl === primaryUrl
        ? probeMediaUrl(primaryUrl, { ...options, fallbackType: slide.type || media.type || 'image', durationSeconds: slide.durationSeconds ?? null })
        : probeMediaUrl(slide?.mediaUrl, { ...options, fallbackType: slide?.type || 'image', durationSeconds: slide?.durationSeconds ?? null }),
    ),
  ]);

  const primaryMeta = primarySettled.status === 'fulfilled'
    ? primarySettled.value
    : {
        fileSizeBytes: null,
        fileSizeFormatted: null,
        isEstimatedSize: false,
        format: inferFormatFromMedia(primaryUrl, '', media.type || 'image'),
        durationSeconds: media.durationSeconds ?? null,
        hasAudio: 'unknown',
      };

  const enrichedSlides = slides.map((slide, index) => {
    const settled = slideSettled[index];
    if (!settled || settled.status !== 'fulfilled') return slide;
    return {
      ...slide,
      fileSizeBytes: settled.value.fileSizeBytes,
      fileSizeFormatted: settled.value.fileSizeFormatted,
      isEstimatedSize: settled.value.isEstimatedSize,
      format: settled.value.format,
      durationSeconds: settled.value.durationSeconds,
      hasAudio: settled.value.hasAudio,
    };
  });

  return {
    ...media,
    fileSizeBytes: primaryMeta.fileSizeBytes,
    fileSizeFormatted: primaryMeta.fileSizeFormatted,
    isEstimatedSize: primaryMeta.isEstimatedSize,
    format: primaryMeta.format,
    durationSeconds: primaryMeta.durationSeconds,
    hasAudio: media.hasAudio ?? primaryMeta.hasAudio,
    slides: enrichedSlides,
  };
}
