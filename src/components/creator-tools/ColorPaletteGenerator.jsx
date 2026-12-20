'use client';

import { useEffect, useState } from 'react';
import { Check, Copy, Palette } from 'lucide-react';
import { ImageUploader } from './ImageUploader';
import { copyToClipboard } from './clipboard';

function extractDominantColors(image) {
  const canvas = document.createElement('canvas');
  const scale = Math.min(1, 64 / Math.max(image.naturalWidth, image.naturalHeight));
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Canvas is not available in this browser.');
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const buckets = new Map();
  for (let index = 0; index < data.length; index += 4) {
    const alpha = data[index + 3];
    if (alpha < 32) continue;
    const red = data[index]; const green = data[index + 1]; const blue = data[index + 2];
    const key = `${red >> 4}-${green >> 4}-${blue >> 4}`;
    const bucket = buckets.get(key) || { red: 0, green: 0, blue: 0, count: 0 };
    bucket.red += red; bucket.green += green; bucket.blue += blue; bucket.count += 1;
    buckets.set(key, bucket);
  }
  return [...buckets.values()].sort((first, second) => second.count - first.count).slice(0, 5).map((bucket) => {
    const red = Math.round(bucket.red / bucket.count); const green = Math.round(bucket.green / bucket.count); const blue = Math.round(bucket.blue / bucket.count);
    const hex = `#${[red, green, blue].map((channel) => channel.toString(16).padStart(2, '0')).join('')}`.toUpperCase();
    return { red, green, blue, hex, rgb: `rgb(${red}, ${green}, ${blue})` };
  });
}

export function ColorPaletteGenerator() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [colors, setColors] = useState([]);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');

  useEffect(() => {
    if (!file) { setPreviewUrl(''); setColors([]); return undefined; }
    const url = URL.createObjectURL(file);
    const image = new window.Image();
    image.onload = () => {
      try { setColors(extractDominantColors(image)); setError(''); }
      catch (caught) { setError(caught.message || 'Could not read image colors.'); }
    };
    image.onerror = () => setError('This image could not be opened in your browser.');
    image.src = url;
    setPreviewUrl(url);
    return () => { image.onload = null; image.onerror = null; URL.revokeObjectURL(url); };
  }, [file]);

  async function copyColor(color, format) {
    const value = format === 'hex' ? color.hex : color.rgb;
    try { await copyToClipboard(value); setCopied(`${color.hex}-${format}`); window.setTimeout(() => setCopied(''), 1600); }
    catch { setError('Clipboard access is unavailable. Select the color code and copy it manually.'); }
  }

  async function copyPalette(format) {
    if (!colors.length) return;
    const value = format === 'css'
      ? `:root {\n${colors.map((color, index) => `  --pinterest-color-${index + 1}: ${color.hex};`).join('\n')}\n}`
      : `module.exports = { theme: { extend: { colors: { pinterest: { ${colors.map((color, index) => `'color-${index + 1}': '${color.hex}'`).join(', ')} } } } }`;
    try { await copyToClipboard(value); setCopied(format); setError(''); window.setTimeout(() => setCopied(''), 1600); }
    catch { setError('Clipboard access is unavailable. Copy the generated values manually.'); }
  }

  async function downloadPaletteCard() {
    if (!colors.length) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const context = canvas.getContext('2d');
    if (!context) { setError('Canvas is not available in this browser.'); return; }
    context.fillStyle = '#111114';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#FFFFFF';
    context.font = 'bold 42px sans-serif';
    context.fillText('Pinterest color palette', 56, 82);
    const gap = 18;
    const swatchWidth = (canvas.width - 112 - gap * (colors.length - 1)) / colors.length;
    colors.forEach((color, index) => {
      const x = 56 + index * (swatchWidth + gap);
      context.fillStyle = color.hex;
      context.fillRect(x, 140, swatchWidth, 360);
      context.fillStyle = '#FFFFFF';
      context.font = 'bold 24px sans-serif';
      context.fillText(color.hex, x, 548);
    });
    canvas.toBlob((blob) => {
      if (!blob) { setError('Could not create the palette card.'); return; }
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'kikpin-pinterest-palette.png';
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  }

  return (
    <section aria-label="Pinterest image color palette generator" className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <ImageUploader file={file} onFile={(nextFile) => { setFile(nextFile); setError(''); setCopied(''); }} id="palette-image" />
      {previewUrl && <div className="mt-5 flex items-center gap-4 rounded-xl border border-white/[0.08] bg-[#0B0B0E] p-3"><img src={previewUrl} alt="Image used to extract a color palette" className="size-16 rounded-lg object-cover" /><div><p className="text-sm font-medium text-white">{file.name}</p><p className="mt-1 text-xs text-zinc-500">Five most common color groups, sampled in your browser.</p></div></div>}
      {colors.length > 0 && <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{colors.map((color, index) => <article key={color.hex} className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#141418]"><div className="h-24" style={{ backgroundColor: color.hex }} role="img" aria-label={`Color ${index + 1}: ${color.hex}`} /><div className="space-y-2 p-3"><p className="flex items-center gap-2 text-sm font-bold text-white"><Palette aria-hidden="true" className="size-3.5 text-[#FF7182]" />{color.hex}</p><button type="button" onClick={() => copyColor(color, 'hex')} className="flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 px-2 text-xs font-semibold text-zinc-300 hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">{copied === `${color.hex}-hex` ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}{copied === `${color.hex}-hex` ? 'Copied HEX' : 'Copy HEX'}</button><button type="button" onClick={() => copyColor(color, 'rgb')} className="flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 px-2 text-xs font-semibold text-zinc-300 hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">{copied === `${color.hex}-rgb` ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}{copied === `${color.hex}-rgb` ? 'Copied RGB' : color.rgb}</button></div></article>)}</div>}
      {colors.length > 0 && <div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={() => copyPalette('css')} className="min-h-10 rounded-lg border border-white/10 px-3 text-xs font-semibold text-zinc-200 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">{copied === 'css' ? 'Copied CSS variables' : 'Copy CSS Variables'}</button><button type="button" onClick={() => copyPalette('tailwind')} className="min-h-10 rounded-lg border border-white/10 px-3 text-xs font-semibold text-zinc-200 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">{copied === 'tailwind' ? 'Copied Tailwind colors' : 'Copy Tailwind Colors'}</button><button type="button" onClick={downloadPaletteCard} className="min-h-10 rounded-lg bg-[#E60023] px-3 text-xs font-semibold text-white hover:bg-[#CC001F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Download Palette Card (PNG)</button></div>}
      {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}
      {!file && <p className="mt-4 text-xs text-zinc-500">Your image is sampled locally and is never uploaded.</p>}
    </section>
  );
}
