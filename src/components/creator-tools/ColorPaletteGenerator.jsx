'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Palette } from 'lucide-react';
import { ImageUploader } from './ImageUploader';
import { copyToClipboard } from './clipboard';

function toHex(red, green, blue) {
  return `#${[red, green, blue].map((channel) => Math.min(255, Math.max(0, Math.round(channel))).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

function toColor(red, green, blue, count = 0) {
  const r = Math.min(255, Math.max(0, Math.round(red)));
  const g = Math.min(255, Math.max(0, Math.round(green)));
  const b = Math.min(255, Math.max(0, Math.round(blue)));
  return { red: r, green: g, blue: b, hex: toHex(r, g, b), rgb: `rgb(${r}, ${g}, ${b})`, count };
}

function colorDistance(first, second) {
  const red = first.red - second.red;
  const green = first.green - second.green;
  const blue = first.blue - second.blue;
  return Math.sqrt(red * red + green * green + blue * blue);
}

function mixColor(base, target, amount) {
  return {
    red: base.red + (target - base.red) * amount,
    green: base.green + (target - base.green) * amount,
    blue: base.blue + (target - base.blue) * amount,
  };
}

function clusterPixels(pixels, count) {
  if (!pixels.length) return [];
  let mean = { red: 0, green: 0, blue: 0 };
  for (const pixel of pixels) {
    mean.red += pixel.red;
    mean.green += pixel.green;
    mean.blue += pixel.blue;
  }
  mean = { red: mean.red / pixels.length, green: mean.green / pixels.length, blue: mean.blue / pixels.length };

  let first = pixels[0];
  let firstDistance = -1;
  for (const pixel of pixels) {
    const distance = colorDistance(pixel, mean);
    if (distance > firstDistance) {
      firstDistance = distance;
      first = pixel;
    }
  }
  const centroids = [{ red: first.red, green: first.green, blue: first.blue }];

  while (centroids.length < count) {
    let farthest = pixels[0];
    let farthestDistance = -1;
    for (const pixel of pixels) {
      let nearest = Number.POSITIVE_INFINITY;
      for (const centroid of centroids) {
        const distance = colorDistance(pixel, centroid);
        if (distance < nearest) nearest = distance;
      }
      if (nearest > farthestDistance) {
        farthestDistance = nearest;
        farthest = pixel;
      }
    }
    centroids.push({ red: farthest.red, green: farthest.green, blue: farthest.blue });
  }

  let assignments = new Array(pixels.length).fill(0);
  for (let iteration = 0; iteration < 10; iteration += 1) {
    const sums = Array.from({ length: count }, () => ({ red: 0, green: 0, blue: 0, total: 0 }));
    for (let index = 0; index < pixels.length; index += 1) {
      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      for (let centroidIndex = 0; centroidIndex < centroids.length; centroidIndex += 1) {
        const distance = colorDistance(pixels[index], centroids[centroidIndex]);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = centroidIndex;
        }
      }
      assignments[index] = bestIndex;
      const sum = sums[bestIndex];
      sum.red += pixels[index].red;
      sum.green += pixels[index].green;
      sum.blue += pixels[index].blue;
      sum.total += 1;
    }
    for (let centroidIndex = 0; centroidIndex < centroids.length; centroidIndex += 1) {
      const sum = sums[centroidIndex];
      if (sum.total > 0) {
        centroids[centroidIndex] = {
          red: sum.red / sum.total,
          green: sum.green / sum.total,
          blue: sum.blue / sum.total,
        };
      }
    }
  }

  const counts = new Array(count).fill(0);
  for (const assignment of assignments) counts[assignment] += 1;
  return centroids
    .map((centroid, index) => toColor(centroid.red, centroid.green, centroid.blue, counts[index]))
    .filter((color) => color.count > 0)
    .sort((firstColor, secondColor) => secondColor.count - firstColor.count);
}

function extractDominantColors(image) {
  const canvas = document.createElement('canvas');
  const scale = Math.min(1, 96 / Math.max(image.naturalWidth, image.naturalHeight));
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Canvas is not available in this browser.');
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = [];
  for (let index = 0; index < data.length; index += 4) {
    if (data[index + 3] < 32) continue;
    pixels.push({ red: data[index], green: data[index + 1], blue: data[index + 2] });
  }

  if (!pixels.length) {
    return ['#FFFFFF', '#D9D9D9', '#A6A6A6', '#737373', '#404040'].map((hex) => {
      const red = parseInt(hex.slice(1, 3), 16);
      const green = parseInt(hex.slice(3, 5), 16);
      const blue = parseInt(hex.slice(5, 7), 16);
      return toColor(red, green, blue);
    });
  }

  const clusters = clusterPixels(pixels, 5);
  const palette = [];
  for (const cluster of clusters) {
    if (palette.length >= 5) break;
    if (palette.every((existing) => colorDistance(existing, cluster) >= 32)) palette.push(cluster);
  }

  const core = palette.length ? palette.map((color) => ({ ...color })) : [toColor(128, 128, 128)];
  const target = { light: 255, dark: 0 };
  const variants = [
    [0.18, 'light'], [0.18, 'dark'],
    [0.3, 'light'], [0.3, 'dark'],
    [0.44, 'light'], [0.44, 'dark'],
    [0.58, 'light'], [0.58, 'dark'],
  ];
  let guard = 0;
  while (palette.length < 5 && guard < 120) {
    const base = core[guard % core.length];
    const [amount, direction] = variants[Math.floor(guard / core.length) % variants.length];
    const mixed = mixColor(base, target[direction], amount);
    const candidate = toColor(mixed.red, mixed.green, mixed.blue);
    if (palette.every((existing) => colorDistance(existing, candidate) >= 24)) {
      palette.push(candidate);
    }
    guard += 1;
  }

  while (palette.length < 5) {
    palette.push(toColor(255 - palette.length * 38, 255 - palette.length * 38, 255 - palette.length * 38));
  }

  return palette.slice(0, 5);
}

const paletteLabels = {
  en: {
    section: 'Pinterest image color palette generator',
    dropLabel: 'Drop an image here or choose a file',
    formatsLabel: 'PNG, JPG, WebP, and other browser-readable image formats',
    sampled: 'Five distinct dominant colors, sampled in your browser.',
    copyHex: 'Copy HEX',
    copyRgb: 'Copy RGB',
    copied: 'Copied!',
    copyAll: 'Copy All Palette',
    copyCss: 'Copy CSS Variables',
    copyTailwind: 'Copy Tailwind Colors',
    downloadPng: 'Download Palette Card (PNG)',
    canvasTitle: 'Pinterest color palette',
    privacyNote: 'Your image is sampled locally and is never uploaded.',
    colorAlt: 'Image used to extract a color palette',
    colorLabel: 'Color',
    readErr: 'Could not read image colors.',
    openErr: 'This image could not be opened in your browser.',
    clipErr: 'Clipboard access is unavailable. Select the color code and copy it manually.',
    canvasErr: 'Canvas is not available in this browser.',
    cardErr: 'Could not create the palette card.',
  },
  fr: {
    section: 'Nuancier couleur Pinterest',
    dropLabel: 'Déposez une image ici ou choisissez un fichier',
    formatsLabel: 'PNG, JPG, WebP et autres formats lisibles dans le navigateur',
    sampled: 'Cinq couleurs dominantes distinctes, extraites localement dans votre navigateur.',
    copyHex: 'Copier HEX',
    copyRgb: 'Copier RGB',
    copied: 'Copié !',
    copyAll: 'Copier la palette',
    copyCss: 'Copier les variables CSS',
    copyTailwind: 'Copier config Tailwind',
    downloadPng: 'Télécharger le nuancier (PNG)',
    canvasTitle: 'Nuancier couleur Pinterest',
    privacyNote: 'Votre image est analysée localement et n’est jamais envoyée vers un serveur.',
    colorAlt: 'Image utilisée pour extraire le nuancier de couleurs',
    colorLabel: 'Couleur',
    readErr: 'Impossible de lire les couleurs de l’image.',
    openErr: 'Cette image n’a pas pu être ouverte dans votre navigateur.',
    clipErr: 'Presse-papiers indisponible. Sélectionnez et copiez le code manuellement.',
    canvasErr: 'Canvas n’est pas disponible dans ce navigateur.',
    cardErr: 'Impossible de créer la carte du nuancier.',
  },
};

export function ColorPaletteGenerator({ locale = 'en' }) {
  const copy = paletteLabels[locale] || paletteLabels.en;
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [colors, setColors] = useState([]);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl('');
      setColors([]);
      return undefined;
    }
    const url = URL.createObjectURL(file);
    const image = new window.Image();
    image.onload = () => {
      try {
        setColors(extractDominantColors(image));
        setError('');
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : copy.readErr);
      }
    };
    image.onerror = () => setError(copy.openErr);
    image.src = url;
    setPreviewUrl(url);
    return () => {
      image.onload = null;
      image.onerror = null;
      URL.revokeObjectURL(url);
    };
  }, [file, copy.readErr, copy.openErr]);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  function showCopied(key) {
    setCopied(key);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(''), 1800);
  }

  async function copyColor(color, format) {
    const value = format === 'hex' ? color.hex : color.rgb;
    try {
      await copyToClipboard(value);
      setError('');
      showCopied(`${color.hex}-${format}`);
    } catch {
      setError(copy.clipErr);
    }
  }

  async function copyPalette(format) {
    if (!colors.length) return;
    const value = format === 'css'
      ? `:root {\n${colors.map((color, index) => `  --pinterest-color-${index + 1}: ${color.hex};`).join('\n')}\n}`
      : format === 'tailwind'
        ? `module.exports = { theme: { extend: { colors: { pinterest: { ${colors.map((color, index) => `'color-${index + 1}': '${color.hex}'`).join(', ')} } } } }`
        : colors.map((color) => color.hex).join(', ');
    try {
      await copyToClipboard(value);
      setError('');
      showCopied(format);
    } catch {
      setError(copy.clipErr);
    }
  }

  function downloadPaletteCard() {
    if (!colors.length) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const context = canvas.getContext('2d');
    if (!context) {
      setError(copy.canvasErr);
      return;
    }
    context.fillStyle = '#111114';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#FFFFFF';
    context.font = 'bold 42px sans-serif';
    context.fillText(copy.canvasTitle, 56, 82);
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
      if (!blob) {
        setError(copy.cardErr);
        return;
      }
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'kikpin-pinterest-palette.png';
      anchor.rel = 'noopener';
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    }, 'image/png');
  }

  return (
    <section aria-label={copy.section} className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <ImageUploader
        file={file}
        onFile={(nextFile) => { setFile(nextFile); setError(''); setCopied(''); }}
        id="palette-image"
        dropLabel={copy.dropLabel}
        formatsLabel={copy.formatsLabel}
      />
      {previewUrl && file && <div className="mt-5 flex items-center gap-4 rounded-xl border border-white/[0.08] bg-[#0B0B0E] p-3"><img src={previewUrl} alt={copy.colorAlt} width="64" height="64" loading="lazy" decoding="async" className="size-16 rounded-lg object-cover" /><div><p className="text-sm font-medium text-white">{file.name}</p><p className="mt-1 text-xs text-zinc-500">{copy.sampled}</p></div></div>}
      {colors.length > 0 && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {colors.map((color, index) => (
            <article key={`${color.hex}-${index}`} className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#141418]">
              <div className="h-24" style={{ backgroundColor: color.hex }} role="img" aria-label={`${copy.colorLabel} ${index + 1}: ${color.hex}`} />
              <div className="space-y-2 p-3">
                <p className="flex items-center gap-2 text-sm font-bold text-white"><Palette aria-hidden="true" className="size-3.5 text-[#FF7182]" />{color.hex}</p>
                <p className="font-mono text-[11px] text-zinc-400">{color.rgb}</p>
                <button type="button" onClick={() => copyColor(color, 'hex')} className="flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 px-2 text-xs font-semibold text-zinc-300 hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                  {copied === `${color.hex}-hex` ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
                  {copied === `${color.hex}-hex` ? copy.copied : copy.copyHex}
                </button>
                <button type="button" onClick={() => copyColor(color, 'rgb')} className="flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 px-2 text-xs font-semibold text-zinc-300 hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                  {copied === `${color.hex}-rgb` ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
                  {copied === `${color.hex}-rgb` ? copy.copied : copy.copyRgb}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      {colors.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => copyPalette('all')} className="min-h-10 rounded-lg bg-[#E60023] px-3 text-xs font-semibold text-white hover:bg-[#CC001F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            {copied === 'all' ? copy.copied : copy.copyAll}
          </button>
          <button type="button" onClick={() => copyPalette('css')} className="min-h-10 rounded-lg border border-white/10 px-3 text-xs font-semibold text-zinc-200 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
            {copied === 'css' ? copy.copied : copy.copyCss}
          </button>
          <button type="button" onClick={() => copyPalette('tailwind')} className="min-h-10 rounded-lg border border-white/10 px-3 text-xs font-semibold text-zinc-200 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
            {copied === 'tailwind' ? copy.copied : copy.copyTailwind}
          </button>
          <button type="button" onClick={downloadPaletteCard} className="min-h-10 rounded-lg border border-white/10 px-3 text-xs font-semibold text-zinc-200 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
            {copy.downloadPng}
          </button>
        </div>
      )}
      {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}
      {!file && <p className="mt-4 text-xs text-zinc-500">{copy.privacyNote}</p>}
    </section>
  );
}
