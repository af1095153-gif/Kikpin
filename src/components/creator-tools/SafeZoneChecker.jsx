'use client';

import { useEffect, useRef, useState } from 'react';
import { ImageUploader } from './ImageUploader';

const canvasWidth = 600;
const canvasHeight = 1260;

export function SafeZoneChecker() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [showSave, setShowSave] = useState(true);
  const [showTitle, setShowTitle] = useState(true);
  const [showIcons, setShowIcons] = useState(true);
  const [error, setError] = useState('');
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!file) { setPreviewUrl(''); return undefined; }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !previewUrl) return undefined;
    const image = new window.Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      const context = canvas.getContext('2d');
      if (!context) { setError('Canvas is not available in this browser.'); return; }
      const scale = Math.max(canvasWidth / image.naturalWidth, canvasHeight / image.naturalHeight);
      const imageWidth = image.naturalWidth * scale;
      const imageHeight = image.naturalHeight * scale;
      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.drawImage(image, (canvasWidth - imageWidth) / 2, (canvasHeight - imageHeight) / 2, imageWidth, imageHeight);
      const cutoff = canvasHeight * (1.5 / 2.1);
      context.save();
      context.setLineDash([12, 10]);
      context.lineWidth = 5;
      context.strokeStyle = '#E60023';
      context.beginPath();
      context.moveTo(0, cutoff);
      context.lineTo(canvasWidth, cutoff);
      context.stroke();
      context.setLineDash([]);
      context.fillStyle = 'rgba(11, 11, 14, 0.76)';
      context.fillRect(0, cutoff + 3, canvasWidth, canvasHeight - cutoff - 3);
      context.fillStyle = '#FFFFFF';
      context.font = 'bold 24px sans-serif';
      context.fillText('May be cropped in feed', 28, cutoff + 48);
      context.restore();
      if (showSave) {
        context.fillStyle = '#E60023';
        context.beginPath();
        context.roundRect(canvasWidth - 168, 32, 136, 58, 24);
        context.fill();
        context.fillStyle = '#FFFFFF';
        context.font = 'bold 22px sans-serif';
        context.fillText('Save', canvasWidth - 126, 70);
      }
      if (showTitle) {
        context.fillStyle = 'rgba(11, 11, 14, 0.84)';
        context.fillRect(20, cutoff - 118, canvasWidth - 40, 92);
        context.fillStyle = '#FFFFFF';
        context.font = 'bold 20px sans-serif';
        context.fillText('Pin title overlay', 42, cutoff - 62);
      }
      if (showIcons) {
        context.fillStyle = 'rgba(11, 11, 14, 0.8)';
        context.beginPath();
        context.arc(48, 48, 24, 0, Math.PI * 2);
        context.fill();
        context.beginPath();
        context.arc(canvasWidth - 48, canvasHeight - 48, 24, 0, Math.PI * 2);
        context.fill();
      }
      setError('');
    };
    image.onerror = () => setError('This image could not be opened in your browser.');
    image.src = previewUrl;
    return () => { image.onload = null; image.onerror = null; };
  }, [previewUrl, showIcons, showSave, showTitle]);

  return (
    <section aria-label="Pinterest Pin safe zone checker" className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <ImageUploader id="safe-zone-image" file={file} onFile={(nextFile) => { setFile(nextFile); setError(''); }} />
      <fieldset className="mt-5"><legend className="text-sm font-semibold text-white">Preview overlays</legend><div className="mt-3 flex flex-wrap gap-3 text-sm text-zinc-300">{[[showSave, setShowSave, 'Save button'], [showTitle, setShowTitle, 'Title area'], [showIcons, setShowIcons, 'Corner icons']].map(([checked, setChecked, label]) => <label key={label} className="flex min-h-10 items-center gap-2 rounded-lg border border-white/10 px-3"><input type="checkbox" checked={checked} onChange={(event) => setChecked(event.target.checked)} className="accent-[#E60023]" />{label}</label>)}</div></fieldset>
      <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_220px] md:items-start">
        <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-xl border border-white/10 bg-[#0B0B0E]">{previewUrl ? <canvas ref={canvasRef} width={canvasWidth} height={canvasHeight} aria-label="Pin crop and UI overlay preview" className="block h-auto w-full" /> : <div className="flex aspect-[10/21] items-center justify-center p-6 text-center text-sm text-zinc-500">Upload a Pin image to preview the feed crop and interface overlays.</div>}</div>
        <div className="rounded-xl border border-white/10 bg-[#141418] p-4 text-sm leading-relaxed text-zinc-400"><p className="font-semibold text-white">Feed crop guide</p><p className="mt-2">The dashed line marks the approximate 2:3 feed cutoff inside a tall 1:2.1 canvas. Keep essential text and faces above it.</p><p className="mt-3 text-xs text-zinc-500">This is a planning preview; Pinterest layouts can vary by placement and device.</p></div>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
      {!file && <p className="mt-4 text-xs text-zinc-500">The image is drawn locally with Canvas and is never uploaded.</p>}
    </section>
  );
}
