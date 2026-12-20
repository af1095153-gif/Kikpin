'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';

function convertImage(file, format, quality) {
  return new Promise((resolve, reject) => {
    const sourceUrl = URL.createObjectURL(file);
    const image = new window.Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas is not available in this browser.');
        if (format === 'jpg') {
          context.fillStyle = '#ffffff';
          context.fillRect(0, 0, canvas.width, canvas.height);
        }
        context.drawImage(image, 0, 0);
        canvas.toBlob((blob) => {
          URL.revokeObjectURL(sourceUrl);
          if (!blob) reject(new Error(`Could not export ${file.name}.`));
          else resolve(blob);
        }, format === 'jpg' ? 'image/jpeg' : 'image/png', format === 'jpg' ? quality : undefined);
      } catch (error) {
        URL.revokeObjectURL(sourceUrl);
        reject(error);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(sourceUrl);
      reject(new Error(`${file.name} could not be opened.`));
    };
    image.src = sourceUrl;
  });
}

export function WebpConverter() {
  const [files, setFiles] = useState([]);
  const [format, setFormat] = useState('jpg');
  const [quality, setQuality] = useState(0.92);
  const [working, setWorking] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  async function convertAndDownload(file) {
    setWorking(true);
    setNotice('');
    setError('');
    try {
      const blob = await convertImage(file, format, quality);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `${file.name.replace(/\.[^.]+$/, '')}.${format}`;
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNotice(`Downloaded ${anchor.download}.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Conversion failed.');
    } finally {
      setWorking(false);
    }
  }

  async function convertBatch() {
    if (!files.length || working) return;
    setWorking(true);
    setError('');
    setNotice(`Converting ${files.length} images locally…`);
    for (const file of files) {
      try {
        const blob = await convertImage(file, format, quality);
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `${file.name.replace(/\.[^.]+$/, '')}.${format}`;
        anchor.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : `Could not convert ${file.name}.`);
      }
    }
    setNotice(`Finished converting ${files.length} selected files.`);
    setWorking(false);
  }

  return (
    <section aria-label="Pinterest WebP to JPG and PNG converter" className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <label className="grid gap-2 text-sm font-semibold text-white">Choose WebP images<input type="file" accept="image/webp,.webp" multiple onChange={(event) => { setFiles(Array.from(event.target.files || [])); setNotice(''); setError(''); }} className="min-h-12 rounded-lg border border-white/10 bg-[#0B0B0E] px-3 py-2 text-xs text-zinc-300 file:mr-3 file:rounded-md file:border-0 file:bg-[#1C1C22] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white" /></label>
      {files.length > 0 && <ul className="mt-4 grid gap-2">{files.map((file) => <li key={`${file.name}-${file.size}`} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0B0B0E] px-3 py-2"><span className="max-w-full truncate text-xs text-zinc-300">{file.name}</span><button type="button" onClick={() => convertAndDownload(file)} disabled={working} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs font-semibold text-white hover:border-white/25 disabled:opacity-50"><Download aria-hidden="true" className="size-3.5" />Convert</button></li>)}</ul>}
      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_1.5fr]">
        <label className="grid gap-2 text-sm font-semibold text-white">Output format<select value={format} onChange={(event) => setFormat(event.target.value)} className="min-h-11 rounded-lg border border-white/10 bg-[#0B0B0E] px-3 text-sm font-normal text-zinc-200"><option value="jpg">JPG</option><option value="png">PNG</option></select></label>
        {format === 'jpg' && <label className="grid gap-2 text-sm font-semibold text-white">JPG quality <span className="flex items-center gap-3"><input aria-label="JPG quality" type="range" min="0.5" max="1" step="0.05" value={quality} onChange={(event) => setQuality(Number(event.target.value))} className="w-full accent-[#E60023]" /><span className="w-10 text-right text-xs text-zinc-400">{Math.round(quality * 100)}%</span></span></label>}
      </div>
      <button type="button" onClick={convertBatch} disabled={!files.length || working} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#CC001F] disabled:opacity-40"><Download aria-hidden="true" className="size-4" />{working ? 'Converting…' : 'Convert and Download All'}</button>
      {notice && <p role="status" className="mt-3 text-sm text-emerald-300">{notice}</p>}{error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
      <p className="mt-4 text-xs text-zinc-500">Files are decoded and converted locally with HTML5 Canvas. Nothing is uploaded to a server.</p>
    </section>
  );
}
