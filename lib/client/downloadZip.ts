export interface ZipMediaItem {
  mediaUrl: string;
  type?: 'video' | 'image' | string;
  format?: string | null;
}

export interface ZipDownloadOutcome {
  ok: boolean;
  packedCount: number;
  failedCount: number;
  total: number;
  reason?: 'empty' | 'all_failed';
}

function inferExtension(item: ZipMediaItem): string {
  const fmt = (item.format || '').toLowerCase();
  if (fmt === 'mp4' || fmt === 'jpg' || fmt === 'png' || fmt === 'gif' || fmt === 'webp') {
    return fmt;
  }
  const lower = item.mediaUrl.toLowerCase();
  if (item.type === 'video' || lower.includes('.mp4')) return 'mp4';
  if (lower.includes('.png')) return 'png';
  if (lower.includes('.webp')) return 'webp';
  if (lower.includes('.gif')) return 'gif';
  return 'jpg';
}

/**
 * Fetches 3+ carousel/Idea Pin items through the SSRF-protected proxy and packs them
 * into a single client-side ZIP using lazily imported JSZip.
 */
export async function downloadSlidesAsZip(options: {
  items: ZipMediaItem[];
  zipName?: string;
  onProgress?: (current: number, total: number) => void;
}): Promise<ZipDownloadOutcome> {
  const validItems = options.items.filter((item) => Boolean(item?.mediaUrl));
  if (!validItems.length) {
    return { ok: false, packedCount: 0, failedCount: 0, total: 0, reason: 'empty' };
  }

  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  let packedCount = 0;
  let failedCount = 0;

  for (let i = 0; i < validItems.length; i++) {
    options.onProgress?.(i + 1, validItems.length);
    const item = validItems[i];
    const proxyUrl = `/api/download?url=${encodeURIComponent(item.mediaUrl)}&type=${encodeURIComponent(item.type || '')}`;
    try {
      const response = await fetch(proxyUrl);
      if (!response.ok) {
        failedCount += 1;
        continue;
      }
      const blob = await response.blob();
      if (!blob.size) {
        failedCount += 1;
        continue;
      }
      const ext = inferExtension(item);
      const padded = String(i + 1).padStart(2, '0');
      zip.file(`kikpin-slide-${padded}.${ext}`, blob);
      packedCount += 1;
    } catch {
      failedCount += 1;
    }
  }

  if (packedCount === 0) {
    return { ok: false, packedCount: 0, failedCount, total: validItems.length, reason: 'all_failed' };
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const objectUrl = URL.createObjectURL(zipBlob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = options.zipName || `kikpin-carousel-${Date.now()}.zip`;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 4000);

  return { ok: true, packedCount, failedCount, total: validItems.length };
}
