import test from 'node:test';
import assert from 'node:assert/strict';
import {
  attachMediaMetadata,
  estimateHlsFromManifest,
  formatBytes,
  inferFormatFromMedia,
  parseContentRangeTotal,
  probeMediaUrl,
} from './mediaProbe.js';

test('formatBytes formats real and estimated sizes honestly without 0 B or NaN', () => {
  assert.equal(formatBytes(null), null);
  assert.equal(formatBytes(0), null);
  assert.equal(formatBytes(NaN), null);
  assert.equal(formatBytes(680 * 1024), '680 KB');
  assert.equal(formatBytes(4.2 * 1024 * 1024), '4.2 MB');
  assert.equal(formatBytes(3.8 * 1024 * 1024, true), '~3.8 MB');
});

test('inferFormatFromMedia detects MP4, JPG, PNG, GIF, and WEBP', () => {
  assert.equal(inferFormatFromMedia('https://v1.pinimg.com/videos/mc/720p/a.mp4', '', 'video'), 'MP4');
  assert.equal(inferFormatFromMedia('https://i.pinimg.com/originals/a.gif', 'image/gif', 'image'), 'GIF');
  assert.equal(inferFormatFromMedia('https://i.pinimg.com/originals/a.png', '', 'image'), 'PNG');
  assert.equal(inferFormatFromMedia('https://i.pinimg.com/originals/a.webp', '', 'image'), 'WEBP');
  assert.equal(inferFormatFromMedia('https://i.pinimg.com/originals/a.jpg', 'image/jpeg', 'image'), 'JPG');
});

test('parseContentRangeTotal parses valid Content-Range totals', () => {
  assert.equal(parseContentRangeTotal('bytes 0-0/4404019'), 4404019);
  assert.equal(parseContentRangeTotal('bytes 0-0/*'), null);
  assert.equal(parseContentRangeTotal(''), null);
});

test('probeMediaUrl reads HEAD Content-Length and falls back to 1-byte Range GET', async () => {
  const headOnly = await probeMediaUrl('https://v1.pinimg.com/videos/mc/720p/sample.mp4', {
    fallbackType: 'video',
    fetchImpl: async () => new Response(null, {
      status: 200,
      headers: { 'content-length': '2097152', 'content-type': 'video/mp4' },
    }),
  });
  assert.equal(headOnly.fileSizeBytes, 2097152);
  assert.equal(headOnly.fileSizeFormatted, '2.0 MB');
  assert.equal(headOnly.isEstimatedSize, false);
  assert.equal(headOnly.format, 'MP4');

  const calls: string[] = [];
  const rangeFallback = await probeMediaUrl('https://v1.pinimg.com/videos/mc/720p/no-head-len.mp4', {
    fallbackType: 'video',
    fetchImpl: async (_url, init) => {
      calls.push(init?.method || 'GET');
      if (init?.method === 'HEAD') return new Response(null, { status: 200 });
      return new Response('x', {
        status: 206,
        headers: { 'content-range': 'bytes 0-0/3145728', 'content-type': 'video/mp4' },
      });
    },
  });
  assert.deepEqual(calls, ['HEAD', 'GET']);
  assert.equal(rangeFallback.fileSizeBytes, 3145728);
  assert.equal(rangeFallback.fileSizeFormatted, '3.0 MB');
  assert.equal(rangeFallback.isEstimatedSize, false);
});

test('estimateHlsFromManifest estimates bytes and detects audio track hints', () => {
  const m3u8 = [
    '#EXTM3U',
    '#EXT-X-MEDIA:TYPE=AUDIO,GROUP-ID="audio",NAME="main"',
    '#EXT-X-STREAM-INF:BANDWIDTH=1600000,CODECS="avc1.4d401f,mp4a.40.2"',
    '720p.m3u8',
  ].join('\n');
  const est = estimateHlsFromManifest(m3u8, 10);
  assert.equal(est.bytes, 2000000);
  assert.equal(est.hasAudio, true);
  assert.equal(est.durationSeconds, 10);

  const blocked = estimateHlsFromManifest('#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=800000,CODECS="avc1.4d401f"\n', null);
  assert.equal(blocked.bytes, null);
  assert.equal(blocked.hasAudio, false);
});

test('probeMediaUrl enforces *.pinimg.com SSRF guard', async () => {
  let called = false;
  const result = await probeMediaUrl('https://evil.example.com/file.mp4', {
    fallbackType: 'video',
    fetchImpl: async () => {
      called = true;
      return new Response(null, { status: 200 });
    },
  });
  assert.equal(called, false);
  assert.equal(result.fileSizeBytes, null);
  assert.equal(result.fileSizeFormatted, null);
});

test('attachMediaMetadata enriches payload backward-compatibly', async () => {
  const enriched = await attachMediaMetadata(
    {
      type: 'video',
      pinType: 'Video Pin',
      title: 'Test',
      author: null,
      mediaUrl: 'https://v1.pinimg.com/videos/mc/720p/test.mp4',
      thumbnailUrl: 'https://i.pinimg.com/originals/test.jpg',
      resolution: '720x1280',
      sourceUrl: 'https://www.pinterest.com/pin/123/',
      layer: 'pws-data',
      slides: [],
    },
    {
      fetchImpl: async () => new Response(null, {
        status: 200,
        headers: { 'content-length': '524288', 'content-type': 'video/mp4' },
      }),
    },
  );
  assert.equal(enriched.title, 'Test');
  assert.equal(enriched.fileSizeFormatted, '512 KB');
  assert.equal(enriched.format, 'MP4');
  assert.equal(enriched.hasAudio, 'unknown');
});
