'use client';

import { useEffect, useRef, useState } from 'react';
import { Download, Image as ImageIcon } from 'lucide-react';
import { ImageUploader } from './ImageUploader';
import { createSampleImageFile } from './sampleImage';

const MIN_DIMENSION = 50;
const MAX_DIMENSION = 4096;

const presets = [
  { id: 'standard', name: 'Standard Pin', width: 1000, height: 1500, ratio: '2:3' },
  { id: 'square', name: 'Square Pin', width: 1000, height: 1000, ratio: '1:1' },
  { id: 'long', name: 'Long Pin', width: 1000, height: 2100, ratio: '10:21' },
  { id: 'story', name: 'Idea / Story Pin', width: 1080, height: 1920, ratio: '9:16' },
  { id: 'profile', name: 'Profile Photo', width: 400, height: 400, ratio: '1:1' },
  { id: 'cover', name: 'Board Cover', width: 600, height: 600, ratio: '1:1' },
  { id: 'banner', name: 'Profile Cover', width: 1600, height: 900, ratio: '16:9' },
  { id: 'custom', name: 'Custom', width: 1000, height: 1500, ratio: 'Custom' },
];

const formats = {
  jpg: { mime: 'image/jpeg', extension: 'jpg' },
  webp: { mime: 'image/webp', extension: 'webp' },
  png: { mime: 'image/png', extension: 'png' },
};

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('This image could not be opened in your browser.'));
    image.src = source;
  });
}

function canvasBlob(canvas, mime, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Could not encode this image. Try a different format.'));
    }, mime, quality);
  });
}

function clampDimension(raw, fallback) {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) return fallback;
  return Math.min(MAX_DIMENSION, Math.max(MIN_DIMENSION, Math.round(parsed)));
}

function paintResizedImage(context, width, height, image, options) {
  const { mode, focalX, focalY, paddingMode, paddingColor, format } = options;
  context.clearRect(0, 0, width, height);

  if (format === 'jpg') {
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
  }

  if (mode === 'crop') {
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const sourceWidth = width / scale;
    const sourceHeight = height / scale;
    const sourceX = (image.naturalWidth - sourceWidth) * (focalX / 100);
    const sourceY = (image.naturalHeight - sourceHeight) * (focalY / 100);
    context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, width, height);
    return;
  }

  if (mode === 'stretch') {
    context.drawImage(image, 0, 0, width, height);
    return;
  }

  if (paddingMode === 'solid') {
    context.fillStyle = paddingColor;
    context.fillRect(0, 0, width, height);
  } else {
    const backgroundScale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const backgroundWidth = image.naturalWidth * backgroundScale;
    const backgroundHeight = image.naturalHeight * backgroundScale;
    context.save();
    context.filter = 'blur(24px)';
    context.drawImage(
      image,
      (width - backgroundWidth) / 2,
      (height - backgroundHeight) / 2,
      backgroundWidth,
      backgroundHeight,
    );
    context.restore();
  }

  const fitScale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const fitWidth = image.naturalWidth * fitScale;
  const fitHeight = image.naturalHeight * fitScale;
  context.drawImage(image, (width - fitWidth) / 2, (height - fitHeight) / 2, fitWidth, fitHeight);
}

function triggerDownload(blob, filename) {
  const downloadUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = downloadUrl;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 30000);
}

export function ImageResizer() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [preset, setPreset] = useState(presets[0].id);
  const [resizeMode, setResizeMode] = useState('crop');
  const [focalX, setFocalX] = useState(50);
  const [focalY, setFocalY] = useState(50);
  const [paddingMode, setPaddingMode] = useState('blurred');
  const [paddingColor, setPaddingColor] = useState('#ffffff');
  const [customWidth, setCustomWidth] = useState('1000');
  const [customHeight, setCustomHeight] = useState('1500');
  const [lockAspectRatio, setLockAspectRatio] = useState(false);
  const [sourceAspect, setSourceAspect] = useState(2 / 3);
  const [batchFiles, setBatchFiles] = useState([]);
  const [format, setFormat] = useState('jpg');
  const [quality, setQuality] = useState(0.9);
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const previewCanvasRef = useRef(null);

  const selectedPreset = presets.find((item) => item.id === preset) || presets[0];
  const outputWidth = selectedPreset.id === 'custom' ? clampDimension(customWidth, 1000) : selectedPreset.width;
  const outputHeight = selectedPreset.id === 'custom' ? clampDimension(customHeight, 1500) : selectedPreset.height;

  useEffect(() => {
    if (!file) {
      setPreviewUrl('');
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    if (!previewUrl) return undefined;
    let cancelled = false;
    loadImage(previewUrl)
      .then((image) => {
        if (cancelled) return;
        const aspect = image.naturalWidth && image.naturalHeight ? image.naturalWidth / image.naturalHeight : 2 / 3;
        setSourceAspect(aspect);
        const canvas = previewCanvasRef.current;
        if (!canvas) return;
        const scale = Math.min(1, 720 / Math.max(outputWidth, outputHeight));
        const previewWidth = Math.max(1, Math.round(outputWidth * scale));
        const previewHeight = Math.max(1, Math.round(outputHeight * scale));
        canvas.width = previewWidth;
        canvas.height = previewHeight;
        const context = canvas.getContext('2d');
        if (!context) {
          setError('Canvas is not available in this browser.');
          return;
        }
        paintResizedImage(context, previewWidth, previewHeight, image, {
          mode: resizeMode,
          focalX,
          focalY,
          paddingMode,
          paddingColor,
          format,
        });
        setError('');
      })
      .catch((caught) => {
        if (!cancelled) setError(caught instanceof Error ? caught.message : 'This image could not be opened in your browser.');
      });
    return () => { cancelled = true; };
  }, [previewUrl, outputWidth, outputHeight, resizeMode, focalX, focalY, paddingMode, paddingColor, format]);

  function changeWidth(rawValue) {
    setCustomWidth(rawValue);
    const nextWidth = Number(rawValue);
    if (lockAspectRatio && Number.isFinite(nextWidth) && nextWidth > 0 && sourceAspect > 0) {
      setCustomHeight(String(Math.max(1, Math.round(nextWidth / sourceAspect))));
    }
  }

  function changeHeight(rawValue) {
    setCustomHeight(rawValue);
    const nextHeight = Number(rawValue);
    if (lockAspectRatio && Number.isFinite(nextHeight) && nextHeight > 0 && sourceAspect > 0) {
      setCustomWidth(String(Math.max(1, Math.round(nextHeight * sourceAspect))));
    }
  }

  function toggleAspectLock(checked) {
    setLockAspectRatio(checked);
    if (checked) {
      const currentWidth = Number(customWidth);
      if (Number.isFinite(currentWidth) && currentWidth > 0 && sourceAspect > 0) {
        setCustomHeight(String(Math.max(1, Math.round(currentWidth / sourceAspect))));
      }
    }
  }

  function selectPreset(nextPreset) {
    setPreset(nextPreset);
    setMessage('');
    setError('');
  }

  async function trySampleImage() {
    setMessage('');
    setError('');
    try {
      const sample = await createSampleImageFile();
      setFile(sample);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not create the sample image.');
    }
  }

  async function exportImage(sourceFile, sourceUrl) {
    const image = await loadImage(sourceUrl);
    const canvas = document.createElement('canvas');
    canvas.width = outputWidth;
    canvas.height = outputHeight;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas is not available in this browser.');
    paintResizedImage(context, outputWidth, outputHeight, image, {
      mode: resizeMode,
      focalX,
      focalY,
      paddingMode,
      paddingColor,
      format,
    });
    const output = formats[format];
    const blob = await canvasBlob(canvas, output.mime, format === 'png' ? undefined : quality);
    if (blob.type !== output.mime) throw new Error(`${format.toUpperCase()} export is not supported by this browser. Choose another format.`);
    const baseName = sourceFile.name.replace(/\.[^.]+$/, '').replace(/[^a-z0-9-_]+/gi, '-').replace(/^-+|-+$/g, '') || 'pinterest-image';
    const filename = `KikPin.me-${baseName}-${outputWidth}x${outputHeight}.${output.extension}`;
    triggerDownload(blob, filename);
    return { width: outputWidth, height: outputHeight, filename };
  }

  async function resizeAndDownload() {
    if (!file || !previewUrl || working) return;
    setWorking(true);
    setError('');
    setMessage('');
    try {
      const result = await exportImage(file, previewUrl);
      setMessage(`Downloaded ${selectedPreset.name} at ${result.width} × ${result.height} px as ${format.toUpperCase()}.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The image could not be resized. Please try another file.');
    } finally {
      setWorking(false);
    }
  }

  async function resizeBatchFile(batchFile) {
    if (working) return;
    setWorking(true);
    setError('');
    setMessage('');
    const url = URL.createObjectURL(batchFile);
    try {
      await exportImage(batchFile, url);
      setMessage(`Downloaded ${batchFile.name} at ${outputWidth} × ${outputHeight} px as ${format.toUpperCase()}.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : `Could not resize ${batchFile.name}.`);
    } finally {
      URL.revokeObjectURL(url);
      setWorking(false);
    }
  }

  async function resizeBatch() {
    if (!batchFiles.length || working) return;
    setWorking(true);
    setError('');
    setMessage(`Processing ${batchFiles.length} image${batchFiles.length === 1 ? '' : 's'} locally…`);
    let completed = 0;
    for (const batchFile of batchFiles) {
      const url = URL.createObjectURL(batchFile);
      try {
        await exportImage(batchFile, url);
        completed += 1;
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : `Could not resize ${batchFile.name}.`);
      } finally {
        URL.revokeObjectURL(url);
      }
      if (batchFiles.length > 1) await new Promise((resolve) => window.setTimeout(resolve, 250));
    }
    setWorking(false);
    setMessage(`Finished ${completed} of ${batchFiles.length} local resize download${batchFiles.length === 1 ? '' : 's'} at ${outputWidth} × ${outputHeight} px.`);
  }

  const modeDescription = resizeMode === 'crop'
    ? 'Cropped to fill the selected size'
    : resizeMode === 'stretch'
      ? 'Stretched to the exact selected size'
      : 'Fitted with padding, without cropping';

  return (
    <section aria-label="Pinterest image resizer" className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <ImageUploader
        file={file}
        onFile={(nextFile) => { setFile(nextFile); setMessage(''); setError(''); }}
        onSample={trySampleImage}
        sampleLabel="Try sample image"
        id="resizer-image"
      />
      <label className="mt-4 grid gap-2 text-sm font-semibold text-white">Batch upload images
        <input type="file" accept="image/*" multiple onChange={(event) => {
          setBatchFiles(Array.from(event.target.files || []).filter((item) => item.type.startsWith('image/')));
          event.target.value = '';
          setMessage('');
          setError('');
        }} className="min-h-11 rounded-lg border border-white/10 bg-[#0B0B0E] px-3 py-2 text-xs text-zinc-300 file:mr-3 file:rounded-md file:border-0 file:bg-[#1C1C22] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white" />
      </label>
      {batchFiles.length > 0 && <><div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0B0B0E] p-3"><p className="text-xs text-zinc-400">{batchFiles.length} image{batchFiles.length === 1 ? '' : 's'} selected. Each file downloads separately.</p><button type="button" onClick={resizeBatch} disabled={working} className="min-h-10 rounded-lg bg-[#E60023] px-3 text-xs font-semibold text-white hover:bg-[#CC001F] disabled:opacity-50">Resize batch</button></div><ul className="mt-2 grid gap-2">{batchFiles.map((batchFile, index) => <li key={`${batchFile.name}-${batchFile.size}-${index}`} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#141418] px-3 py-2"><span className="truncate text-xs text-zinc-400">{batchFile.name}</span><button type="button" onClick={() => resizeBatchFile(batchFile)} disabled={working} className="min-h-9 shrink-0 rounded-lg border border-white/10 px-3 text-xs font-semibold text-white hover:border-white/25 disabled:opacity-50">Resize</button></li>)}</ul></>}
      {previewUrl && file && <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl border border-white/[0.08] bg-[#0B0B0E] p-3"><img src={previewUrl} alt="Selected image preview" width="64" height="64" loading="lazy" decoding="async" className="size-16 rounded-lg object-cover" /><div className="min-w-0"><p className="truncate text-sm font-medium text-white">{file.name}</p><p className="mt-1 text-xs text-zinc-500">{Math.max(1, Math.round(file.size / 1024))} KB · {modeDescription}</p></div><button type="button" onClick={() => { setFile(null); setMessage(''); setError(''); }} className="ml-auto min-h-10 rounded-lg px-3 text-xs font-semibold text-zinc-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">Remove</button></div>}
      <fieldset className="mt-6"><legend className="text-sm font-semibold text-white">Choose a Pinterest size</legend><div className="mt-3 grid gap-2 sm:grid-cols-2">{presets.map((item) => <label key={item.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-colors ${preset === item.id ? 'border-[#E60023]/70 bg-[#E60023]/[0.08]' : 'border-white/10 bg-[#141418] hover:border-white/20'}`}><input type="radio" name="pin-preset" value={item.id} checked={preset === item.id} onChange={() => selectPreset(item.id)} className="accent-[#E60023]" /><span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-white">{item.name}</span><span className="mt-0.5 block text-xs text-zinc-500">{item.id === 'custom' ? 'Set your own dimensions' : `${item.width} × ${item.height} · ${item.ratio}`}</span></span></label>)}</div></fieldset>
      {preset === 'custom' && <div className="mt-4 rounded-xl border border-white/10 bg-[#141418] p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-2 text-xs font-semibold text-zinc-300">Width (px)
            <input type="number" inputMode="numeric" min={MIN_DIMENSION} max={MAX_DIMENSION} step="1" value={customWidth} onChange={(event) => changeWidth(event.target.value)} className="min-h-10 rounded-lg border border-white/10 bg-[#0B0B0E] px-3 text-sm text-white focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
          </label>
          <label className="grid gap-2 text-xs font-semibold text-zinc-300">Height (px)
            <input type="number" inputMode="numeric" min={MIN_DIMENSION} max={MAX_DIMENSION} step="1" value={customHeight} onChange={(event) => changeHeight(event.target.value)} className="min-h-10 rounded-lg border border-white/10 bg-[#0B0B0E] px-3 text-sm text-white focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
          </label>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-xs font-semibold text-zinc-300">
            <input type="checkbox" checked={lockAspectRatio} onChange={(event) => toggleAspectLock(event.target.checked)} className="size-4 accent-[#E60023]" />
            Lock Aspect Ratio
          </label>
          <p className="text-xs text-zinc-500">Use {MIN_DIMENSION}–{MAX_DIMENSION} px. Export clamps safely to this range.</p>
        </div>
      </div>}
      <fieldset className="mt-5"><legend className="text-sm font-semibold text-white">Resize mode</legend><div className="mt-3 flex flex-wrap gap-2"><label className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-semibold ${resizeMode === 'crop' ? 'border-[#E60023] bg-[#E60023]/10 text-white' : 'border-white/10 text-zinc-300'}`}><input type="radio" name="resize-mode" value="crop" checked={resizeMode === 'crop'} onChange={() => setResizeMode('crop')} className="accent-[#E60023]" />Crop to Fill</label><label className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-semibold ${resizeMode === 'fit' ? 'border-[#E60023] bg-[#E60023]/10 text-white' : 'border-white/10 text-zinc-300'}`}><input type="radio" name="resize-mode" value="fit" checked={resizeMode === 'fit'} onChange={() => setResizeMode('fit')} className="accent-[#E60023]" />Fit with Padding</label><label className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-semibold ${resizeMode === 'stretch' ? 'border-[#E60023] bg-[#E60023]/10 text-white' : 'border-white/10 text-zinc-300'}`}><input type="radio" name="resize-mode" value="stretch" checked={resizeMode === 'stretch'} onChange={() => setResizeMode('stretch')} className="accent-[#E60023]" />Stretch</label></div></fieldset>
      {resizeMode === 'crop' && <fieldset className="mt-4 grid gap-3 sm:grid-cols-2"><legend className="text-xs font-semibold text-zinc-300">Focal point</legend><label className="grid gap-2 text-xs text-zinc-400">Horizontal position · {focalX}%<input aria-label="Focal point horizontal position" type="range" min="0" max="100" value={focalX} onChange={(event) => setFocalX(Number(event.target.value))} className="accent-[#E60023]" /></label><label className="grid gap-2 text-xs text-zinc-400">Vertical position · {focalY}%<input aria-label="Focal point vertical position" type="range" min="0" max="100" value={focalY} onChange={(event) => setFocalY(Number(event.target.value))} className="accent-[#E60023]" /></label></fieldset>}
      {resizeMode === 'fit' && <div className="mt-4 flex flex-wrap items-end gap-3"><label className="grid gap-2 text-xs font-semibold text-zinc-300">Padding background<select value={paddingMode} onChange={(event) => setPaddingMode(event.target.value)} className="min-h-10 rounded-lg border border-white/10 bg-[#0B0B0E] px-3 text-sm text-white"><option value="blurred">Blurred Background</option><option value="solid">Solid Color</option></select></label>{paddingMode === 'solid' && <label className="grid gap-2 text-xs font-semibold text-zinc-300">Padding color<input aria-label="Solid padding color" type="color" value={paddingColor} onChange={(event) => setPaddingColor(event.target.value)} className="h-10 w-16 rounded border border-white/10 bg-transparent" /></label>}</div>}
      <div className={`mt-5 grid gap-4 ${format === 'png' ? 'grid-cols-1' : 'sm:grid-cols-[1fr_1.5fr]'}`}>
        <label className="grid gap-2 text-sm font-semibold text-white">File format<select value={format} onChange={(event) => { setFormat(event.target.value); setMessage(''); setError(''); }} className="min-h-11 rounded-lg border border-white/10 bg-[#0B0B0E] px-3 text-sm font-normal text-zinc-200 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30">{Object.keys(formats).map((type) => <option key={type} value={type}>{type.toUpperCase()}</option>)}</select></label>
        {format !== 'png' && <label className="grid gap-2 text-sm font-semibold text-white">Quality <span className="flex items-center gap-3"><input aria-label="Image quality" type="range" min="0.5" max="1" step="0.05" value={quality} onChange={(event) => setQuality(Number(event.target.value))} className="w-full accent-[#E60023]" /><span className="w-10 text-right text-xs text-zinc-400">{Math.round(quality * 100)}%</span></span></label>}
      </div>
      <div className="mt-5 rounded-xl border border-white/10 bg-[#0B0B0E] p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-white">Live Canvas preview</p>
          <p className="rounded-full border border-white/10 bg-[#141418] px-3 py-1 text-xs font-semibold text-zinc-200" aria-live="polite">Output: {outputWidth} × {outputHeight} px</p>
        </div>
        {previewUrl ? (
          <div className="mt-3 flex max-h-[430px] items-center justify-center overflow-hidden rounded-lg bg-[#141418] p-2">
            <canvas ref={previewCanvasRef} aria-label={`Resized preview at ${outputWidth} by ${outputHeight} pixels`} data-output-width={outputWidth} data-output-height={outputHeight} className="block h-auto max-h-[410px] w-auto max-w-full rounded" />
          </div>
        ) : (
          <div className="mt-3 flex min-h-36 items-center justify-center rounded-lg border border-dashed border-white/10 bg-[#141418] p-5 text-center text-xs leading-relaxed text-zinc-500">Upload a photo or press Try sample image to see the live Canvas preview and exact output dimensions.</div>
        )}
        <p className="mt-3 text-xs text-zinc-500">Preview and download use {outputWidth} × {outputHeight} px. Your image never leaves this browser.</p>
      </div>
      <button type="button" onClick={resizeAndDownload} disabled={!file || working} className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white transition-colors hover:bg-[#CC001F] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111114]"><Download aria-hidden="true" className="size-4" />{working ? 'Resizing…' : `Resize & Download ${outputWidth} × ${outputHeight} ${format.toUpperCase()}`}</button>
      {!file && <p className="mt-3 flex items-center gap-2 text-xs text-zinc-500"><ImageIcon aria-hidden="true" className="size-3.5" />Your image stays on this device and is processed in your browser.</p>}
      {message && <p role="status" className="mt-3 text-sm text-emerald-300">{message}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
    </section>
  );
}
