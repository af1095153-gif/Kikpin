'use client';

import { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { ImageUploader } from './ImageUploader';
import { createSampleImageFile } from './sampleImage';

const ratios = [
  { id: 'standard', label: 'Standard 2:3 — 1000×1500', width: 1000, height: 1500 },
  { id: 'tall', label: 'Tall Pin 1:2.1 — 1000×2100', width: 1000, height: 2100 },
  { id: 'full', label: 'Full-Screen Vertical / Idea Pin 9:16 — 1080×1920', width: 1080, height: 1920 },
];

function drawLabel(context, text, x, y, background = 'rgba(11, 11, 14, 0.82)', color = '#FFFFFF') {
  context.save();
  context.font = 'bold 28px sans-serif';
  const metrics = context.measureText(text);
  const paddingX = 14;
  const height = 44;
  const boxWidth = metrics.width + paddingX * 2;
  const boxX = Math.min(Math.max(8, x), context.canvas.width - boxWidth - 8);
  const boxY = Math.min(Math.max(8, y - 32), context.canvas.height - height - 8);
  context.fillStyle = background;
  context.beginPath();
  context.roundRect(boxX, boxY, boxWidth, height, 10);
  context.fill();
  context.fillStyle = color;
  context.fillText(text, boxX + paddingX, boxY + 31);
  context.restore();
}

function drawSafeZone(canvas, image, ratio, toggles) {
  const width = ratio.width;
  const height = ratio.height;
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is not available in this browser.');

  context.fillStyle = '#141418';
  context.fillRect(0, 0, width, height);
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const imageWidth = image.naturalWidth * scale;
  const imageHeight = image.naturalHeight * scale;
  context.drawImage(image, (width - imageWidth) / 2, (height - imageHeight) / 2, imageWidth, imageHeight);

  const unit = width / 1080;
  const top = 270 * unit;
  const left = 65 * unit;
  const right = 195 * unit;
  const bottomAd = 440 * unit;
  const bottomOrganic = 790 * unit;

  if (toggles.showSafeMargins) {
    context.save();
    context.fillStyle = 'rgba(230, 0, 35, 0.24)';
    context.fillRect(0, 0, width, top);
    context.fillRect(0, 0, left, height);
    context.fillRect(width - right, 0, right, height);
    context.fillRect(0, height - bottomOrganic, width, bottomOrganic);

    context.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(left, top);
    context.lineTo(left, height - bottomOrganic);
    context.lineTo(width - right, height - bottomOrganic);
    context.lineTo(width - right, top);
    context.closePath();
    context.stroke();

    context.setLineDash([18, 12]);
    context.strokeStyle = '#FCA5A5';
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(left, height - bottomAd);
    context.lineTo(width - right, height - bottomAd);
    context.stroke();

    context.setLineDash([12, 10]);
    context.strokeStyle = '#FDE68A';
    context.beginPath();
    context.moveTo(left, height - bottomOrganic);
    context.lineTo(width - right, height - bottomOrganic);
    context.stroke();
    context.setLineDash([]);

    drawLabel(context, `Top ${Math.round(top)} px`, left + 16, top - 8, 'rgba(230, 0, 35, 0.9)');
    drawLabel(context, `Left ${Math.round(left)} px`, 12, height / 2, 'rgba(230, 0, 35, 0.9)');
    drawLabel(context, `Right ${Math.round(right)} px`, width - Math.min(250, right + 150), top + 56, 'rgba(230, 0, 35, 0.9)');
    drawLabel(context, `Idea ads limit · bottom ${Math.round(bottomAd)} px`, left + 16, height - bottomAd - 10, 'rgba(180, 83, 9, 0.92)');
    drawLabel(context, `Organic UI reference · bottom ${Math.round(bottomOrganic)} px`, left + 16, height - bottomOrganic + 56, 'rgba(113, 63, 18, 0.92)', '#FEF3C7');
    context.restore();
  }

  if (toggles.showFeedCrop) {
    const cutoff = Math.min(height, width * 1.5);
    context.save();
    if (cutoff < height - 1) {
      context.fillStyle = 'rgba(11, 11, 14, 0.36)';
      context.fillRect(0, cutoff, width, height - cutoff);
    }
    context.strokeStyle = '#FF4D6D';
    context.lineWidth = 5;
    context.setLineDash([22, 14]);
    context.beginPath();
    context.moveTo(0, Math.min(cutoff, height - 3));
    context.lineTo(width, Math.min(cutoff, height - 3));
    context.stroke();
    context.setLineDash([]);
    drawLabel(
      context,
      cutoff < height - 1 ? '2:3 feed crop line' : 'Full 2:3 Pin visible in feed',
      28,
      cutoff < height - 1 ? cutoff - 14 : 92,
      'rgba(230, 0, 35, 0.9)',
    );
    context.restore();
  }

  if (toggles.showTitle) {
    context.save();
    const gradient = context.createLinearGradient(0, height - bottomOrganic, 0, height);
    gradient.addColorStop(0, 'rgba(11, 11, 14, 0)');
    gradient.addColorStop(0.45, 'rgba(11, 11, 14, 0.72)');
    gradient.addColorStop(1, 'rgba(11, 11, 14, 0.9)');
    context.fillStyle = gradient;
    context.fillRect(0, height - bottomOrganic, width, bottomOrganic);
    context.fillStyle = '#FFFFFF';
    context.font = 'bold 34px sans-serif';
    context.fillText('Pin title overlay', left + 16, height - 104);
    context.font = '24px sans-serif';
    context.fillStyle = 'rgba(255, 255, 255, 0.78)';
    context.fillText('Description and profile row sit here', left + 16, height - 64);
    context.restore();
  }

  if (toggles.showIcons) {
    context.save();
    context.fillStyle = '#E60023';
    context.beginPath();
    context.roundRect(width - right + 16, top + 24, 150, 62, 28);
    context.fill();
    context.fillStyle = '#FFFFFF';
    context.font = 'bold 28px sans-serif';
    context.fillText('Save', width - right + 52, top + 65);

    context.fillStyle = 'rgba(11, 11, 14, 0.78)';
    context.beginPath();
    context.arc(width - right + 42, height - 170, 30, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.arc(width - right + 42, height - 92, 30, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.arc(left + 44, top + 42, 30, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  return { width, height };
}

function triggerPngDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}

export function SafeZoneChecker() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [ratioId, setRatioId] = useState('tall');
  const [showFeedCrop, setShowFeedCrop] = useState(true);
  const [showSafeMargins, setShowSafeMargins] = useState(true);
  const [showSave, setShowSave] = useState(true);
  const [showTitle, setShowTitle] = useState(true);
  const [zoom, setZoom] = useState(100);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const canvasRef = useRef(null);
  const imageRef = useRef(null);

  const ratio = ratios.find((item) => item.id === ratioId) || ratios[0];
  const toggles = { showFeedCrop, showSafeMargins, showIcons: showSave, showTitle };

  useEffect(() => {
    if (!file) {
      setPreviewUrl('');
      imageRef.current = null;
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    if (!previewUrl) return undefined;
    let cancelled = false;
    const image = new window.Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      if (cancelled) return;
      imageRef.current = image;
      const canvas = canvasRef.current;
      if (!canvas) return;
      try {
        drawSafeZone(canvas, image, ratio, toggles);
        setError('');
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : 'Could not draw the preview.');
      }
    };
    image.onerror = () => {
      if (!cancelled) setError('This image could not be opened in your browser.');
    };
    image.src = previewUrl;
    return () => { cancelled = true; image.onload = null; image.onerror = null; };
  }, [previewUrl, ratioId, showFeedCrop, showSafeMargins, showSave, showTitle]);

  async function trySampleImage() {
    setError('');
    setMessage('');
    try {
      const sample = await createSampleImageFile();
      setFile(sample);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not create the sample image.');
    }
  }

  async function downloadAnnotated() {
    const image = imageRef.current;
    if (!image || !file || busy) return;
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const exportCanvas = document.createElement('canvas');
      const dimensions = drawSafeZone(exportCanvas, image, ratio, toggles);
      const blob = await new Promise((resolve, reject) => exportCanvas.toBlob((result) => result ? resolve(result) : reject(new Error('Could not create the annotated PNG.')), 'image/png'));
      const baseName = file.name.replace(/\.[^.]+$/, '').replace(/[^a-z0-9-_]+/gi, '-').replace(/^-+|-+$/g, '') || 'pinterest-pin';
      const filename = `KikPin.me-${baseName}-safe-zone-${dimensions.width}x${dimensions.height}.png`;
      triggerPngDownload(blob, filename);
      setMessage(`Downloaded annotated preview at ${dimensions.width} × ${dimensions.height} px as PNG.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not download the annotated preview.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-label="Pinterest Pin safe zone checker" className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <ImageUploader id="safe-zone-image" file={file} onFile={(nextFile) => { setFile(nextFile); setError(''); setMessage(''); }} onSample={trySampleImage} sampleLabel="Try sample image" />

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-white">Pin format</legend>
        <div className="mt-3 grid gap-2">
          {ratios.map((item) => (
            <label key={item.id} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 text-sm ${ratioId === item.id ? 'border-[#E60023] bg-[#E60023]/10 text-white' : 'border-white/10 bg-[#141418] text-zinc-300'}`}>
              <input type="radio" name="safe-zone-ratio" value={item.id} checked={ratioId === item.id} onChange={() => setRatioId(item.id)} className="accent-[#E60023]" />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-white">Preview overlays</legend>
        <div className="mt-3 flex flex-wrap gap-3 text-sm text-zinc-300">
          <label className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3">
            <input type="checkbox" checked={showFeedCrop} onChange={(event) => setShowFeedCrop(event.target.checked)} className="accent-[#E60023]" />
            Feed Crop Line
          </label>
          <label className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3">
            <input type="checkbox" checked={showSafeMargins} onChange={(event) => setShowSafeMargins(event.target.checked)} className="accent-[#E60023]" />
            Top/Right/Bottom App UI Safe Margins
          </label>
          <label className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3">
            <input type="checkbox" checked={showSave} onChange={(event) => setShowSave(event.target.checked)} className="accent-[#E60023]" />
            Save button & corner icons
          </label>
          <label className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3">
            <input type="checkbox" checked={showTitle} onChange={(event) => setShowTitle(event.target.checked)} className="accent-[#E60023]" />
            Title area
          </label>
        </div>
      </fieldset>

      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-[#141418] p-3">
        <label className="flex min-w-[220px] flex-1 items-center gap-3 text-xs font-semibold text-zinc-300">
          Zoom · {zoom}%
          <input aria-label="Preview zoom" type="range" min="50" max="200" step="5" value={zoom} onChange={(event) => setZoom(Number(event.target.value))} className="w-full accent-[#E60023]" />
        </label>
        <button type="button" onClick={() => setZoom(100)} className="min-h-10 rounded-lg border border-white/15 px-3 text-xs font-semibold text-zinc-200 hover:border-white/30 hover:text-white">Fit</button>
        <span className="text-xs text-zinc-500">{ratio.width} × {ratio.height} px</span>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1fr)_240px] md:items-start">
        <div className="max-h-[78vh] overflow-auto rounded-xl border border-white/10 bg-[#0B0B0E] p-3">
          {previewUrl ? (
            <div className="flex min-w-fit justify-center">
              <canvas ref={canvasRef} aria-label={`Safe zone preview for ${ratio.label}`} data-ratio={ratioId} className="block h-auto max-w-none rounded-lg" style={{ width: `${(360 * zoom) / 100}px` }} />
            </div>
          ) : (
            <div className="mx-auto flex w-full max-w-[360px] items-center justify-center p-6 text-center text-sm text-zinc-500" style={{ aspectRatio: `${ratio.width} / ${ratio.height}` }}>Upload a Pin image or press Try sample image to preview the feed crop and interface overlays.</div>
          )}
        </div>
        <div className="rounded-xl border border-white/10 bg-[#141418] p-4 text-sm leading-relaxed text-zinc-400">
          <p className="font-semibold text-white">Safe zone guide</p>
          <p className="mt-2">The dashed line marks the 2:3 feed crop inside the taller Pin canvas. Keep essential text and faces inside the clear area.</p>
          <p className="mt-3 text-xs text-zinc-400">9:16 safe margins: top 270 px, left 65 px, right 195 px, bottom 440 px for Idea ads, and up to 790 px for organic Pin overlays.</p>
          <p className="mt-3 text-xs text-zinc-500">This is a planning preview; Pinterest layouts can vary by placement and device.</p>
        </div>
      </div>

      <button type="button" onClick={downloadAnnotated} disabled={!file || busy} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#CC001F] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111114]">
        <Download aria-hidden="true" className="size-4" />
        {busy ? 'Preparing PNG…' : 'Download Annotated Preview PNG'}
      </button>
      {message && <p role="status" className="mt-3 text-sm text-emerald-300">{message}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
      {!file && <p className="mt-4 text-xs text-zinc-500">The image and annotated PNG export are processed locally with Canvas and are never uploaded.</p>}
    </section>
  );
}
