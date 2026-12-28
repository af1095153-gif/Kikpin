/**
 * Lazy client-side audio extractor powered by Mediabunny + @mediabunny/mp3-encoder.
 *
 * IMPORTANT: Both packages MUST remain dynamically imported strictly inside
 * `extractAudioFromVideo` so 0 KB is added to the initial page JS bundle.
 */

export const MAX_AUDIO_SOURCE_BYTES = 50 * 1024 * 1024; // 50 MB safety cap for low-RAM devices

export type AudioExtractStage = 'loading' | 'extracting' | 'done';
export type AudioExtractFormat = 'mp3' | 'm4a';

export interface ExtractAudioOptions {
  mediaUrl: string;
  sourceUrl?: string;
  format?: AudioExtractFormat;
  knownSizeBytes?: number | null;
  onStage?: (stage: AudioExtractStage) => void;
}

export type ExtractAudioResult =
  | {
      ok: true;
      filename: string;
      format: AudioExtractFormat;
      sizeBytes: number;
      sizeFormatted: string;
    }
  | {
      ok: false;
      reason: 'no_audio' | 'too_large' | 'failed';
      message?: string;
    };

function extractPinIdFromSource(sourceUrl?: string): string {
  const match = String(sourceUrl || '').match(/\/pin\/(?:[\w-]+--)?(\d+)/i);
  return match ? match[1] : String(Date.now());
}

function formatSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 10000);
}

export async function extractAudioFromVideo({
  mediaUrl,
  sourceUrl,
  format = 'mp3',
  knownSizeBytes = null,
  onStage,
}: ExtractAudioOptions): Promise<ExtractAudioResult> {
  if (knownSizeBytes && knownSizeBytes > MAX_AUDIO_SOURCE_BYTES) {
    return { ok: false, reason: 'too_large' };
  }

  onStage?.('loading');

  let input: import('mediabunny').Input | null = null;
  try {
    // 1) Dynamically load Mediabunny strictly on demand (0 KB on initial load)
    const mb = await import('mediabunny');

    // 2) Fetch video through KikPin's CORS-safe proxy route
    const proxyUrl = `/api/download?url=${encodeURIComponent(mediaUrl)}&type=video`;
    const response = await fetch(proxyUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const headerLen = Number(response.headers.get('content-length'));
    if (Number.isFinite(headerLen) && headerLen > MAX_AUDIO_SOURCE_BYTES) {
      try { await response.body?.cancel(); } catch { /* ignore */ }
      return { ok: false, reason: 'too_large' };
    }

    const videoBlob = await response.blob();
    if (videoBlob.size > MAX_AUDIO_SOURCE_BYTES) {
      return { ok: false, reason: 'too_large' };
    }

    // 3) Inspect tracks cleanly before encoding
    input = new mb.Input({
      source: new mb.BlobSource(videoBlob),
      formats: mb.ALL_FORMATS,
    });

    const audioTrack = await input.getPrimaryAudioTrack();
    if (!audioTrack) {
      return { ok: false, reason: 'no_audio' };
    }

    onStage?.('extracting');

    const pinId = extractPinIdFromSource(sourceUrl);
    const target = new mb.BufferTarget();
    let outputFormat: import('mediabunny').OutputFormat;
    let outputMime: string;
    let resolvedFormat: AudioExtractFormat = format;

    if (format === 'mp3') {
      const canNativeMp3 = await mb.canEncodeAudio('mp3');
      if (!canNativeMp3) {
        const { registerMp3Encoder } = await import('@mediabunny/mp3-encoder');
        registerMp3Encoder();
      }
      outputFormat = new mb.Mp3OutputFormat();
      outputMime = 'audio/mpeg';
    } else {
      outputFormat = new mb.Mp4OutputFormat({ fastStart: 'in-memory' });
      outputMime = 'audio/mp4';
    }

    const output = new mb.Output({ format: outputFormat, target });

    const conversion = await mb.Conversion.init({
      input,
      output,
      video: { discard: true },
    });

    if (!conversion.isValid) {
      // If MP3 conversion isn't possible for an unusual codec, surface honest error
      return { ok: false, reason: 'failed' };
    }

    await conversion.execute();

    const buffer = target.buffer;
    if (!buffer || buffer.byteLength === 0) {
      return { ok: false, reason: 'failed' };
    }

    const outBlob = new Blob([buffer], { type: outputMime });
    const filename = `kikpin-audio-${pinId}.${resolvedFormat}`;
    triggerBlobDownload(outBlob, filename);
    onStage?.('done');

    return {
      ok: true,
      filename,
      format: resolvedFormat,
      sizeBytes: outBlob.size,
      sizeFormatted: formatSize(outBlob.size),
    };
  } catch (error) {
    return {
      ok: false,
      reason: 'failed',
      message: error instanceof Error ? error.message : undefined,
    };
  } finally {
    try { input?.dispose(); } catch { /* ignore */ }
  }
}
