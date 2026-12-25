'use client';

import { useRef, useState } from 'react';
import { Download, Upload, X } from 'lucide-react';

function isWebpFile(file) {
  return Boolean(file) && (file.type === 'image/webp' || /\.webp$/i.test(file.name || ''));
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function baseName(file) {
  return file.name.replace(/\.[^.]+$/, '').replace(/[^a-z0-9-_]+/gi, '-').replace(/^-+|-+$/g, '') || 'pinterest-image';
}

function convertImage(file, format, quality) {
  return new Promise((resolve, reject) => {
    const sourceUrl = URL.createObjectURL(file);
    const image = new window.Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth || image.width;
        canvas.height = image.naturalHeight || image.height;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas is not available in this browser.');
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';
        if (format === 'jpg') {
          context.fillStyle = '#ffffff';
          context.fillRect(0, 0, canvas.width, canvas.height);
        }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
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
      reject(new Error(`${file.name} could not be opened. Make sure it is a valid WebP image.`));
    };
    image.src = sourceUrl;
  });
}

function triggerDownload(blob, filename) {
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

export function WebpConverter() {
  const [entries, setEntries] = useState([]);
  const [format, setFormat] = useState('jpg');
  const [quality, setQuality] = useState(0.9);
  const [results, setResults] = useState({});
  const [working, setWorking] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  function addFiles(fileList) {
    const incoming = Array.from(fileList || []).filter(isWebpFile);
    if (!incoming.length) {
      setError('Choose one or more valid .webp files. Other file types are not converted here.');
      return;
    }
    setEntries((previous) => {
      const seen = new Set(previous.map((entry) => entry.key));
      const next = [...previous];
      for (const file of incoming) {
        const baseKey = `${file.name}-${file.size}-${file.lastModified}`;
        let key = baseKey;
        let counter = 1;
        while (seen.has(key)) {
          key = `${baseKey}-${counter}`;
          counter += 1;
        }
        seen.add(key);
        next.push({ key, file });
      }
      return next;
    });
    setError('');
    setNotice('');
  }

  function handleInputChange(event) {
    addFiles(event.target.files);
    event.target.value = '';
  }

  function removeEntry(key) {
    setEntries((previous) => previous.filter((entry) => entry.key !== key));
    setResults((previous) => {
      if (!(key in previous)) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }

  function changeFormat(nextFormat) {
    setFormat(nextFormat);
    setResults({});
    setNotice('');
    setError('');
  }

  function changeQuality(nextQuality) {
    setQuality(nextQuality);
    setResults({});
    setNotice('');
    setError('');
  }

  async function downloadOne(entry) {
    if (working) return;
    setWorking(true);
    setError('');
    setNotice('');
    try {
      const blob = await convertImage(entry.file, format, quality);
      const filename = `${baseName(entry.file)}.${format}`;
      triggerDownload(blob, filename);
      setResults((previous) => ({ ...previous, [entry.key]: { size: blob.size, name: filename } }));
      setNotice(`Downloaded ${filename} (${formatBytes(blob.size)}).`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : `Could not convert ${entry.file.name}.`);
    } finally {
      setWorking(false);
    }
  }

  async function downloadAll() {
    if (!entries.length || working) return;
    setWorking(true);
    setError('');
    setNotice(`Converting ${entries.length} image${entries.length === 1 ? '' : 's'} locally…`);
    let succeeded = 0;
    let failed = 0;
    const nextResults = { ...results };
    for (let index = 0; index < entries.length; index += 1) {
      const entry = entries[index];
      try {
        const blob = await convertImage(entry.file, format, quality);
        const filename = `${baseName(entry.file)}.${format}`;
        triggerDownload(blob, filename);
        nextResults[entry.key] = { size: blob.size, name: filename };
        setResults({ ...nextResults });
        succeeded += 1;
      } catch (caught) {
        failed += 1;
        setError(caught instanceof Error ? caught.message : `Could not convert ${entry.file.name}.`);
      }
      if (index < entries.length - 1) {
        await new Promise((resolve) => window.setTimeout(resolve, 300));
      }
    }
    setWorking(false);
    setNotice(failed > 0
      ? `Converted ${succeeded} of ${entries.length} files. ${failed} failed.`
      : `Downloaded ${succeeded} ${format.toUpperCase()} file${succeeded === 1 ? '' : 's'}.`);
  }

  return (
    <section aria-label="Pinterest WebP to JPG and PNG converter" className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <div
        onDragEnter={(event) => { event.preventDefault(); setDragging(true); }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false); }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          addFiles(event.dataTransfer.files);
        }}
      >
        <input ref={inputRef} id="webp-input" type="file" accept="image/webp,.webp" multiple className="sr-only" onChange={handleInputChange} />
        <label htmlFor="webp-input" className={`flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-7 text-center transition-colors focus-within:ring-2 focus-within:ring-[#E60023] ${dragging ? 'border-[#E60023] bg-[#E60023]/10' : 'border-white/20 bg-[#141418] hover:border-white/40'}`}>
          <Upload aria-hidden="true" className="size-7 text-[#FF7182]" />
          <span className="mt-3 text-sm font-semibold text-white">Choose one or more WebP images</span>
          <span className="mt-1 text-xs text-zinc-500">Or drop .webp files here. Batch conversion runs locally in your browser.</span>
        </label>
      </div>

      {entries.length > 0 && (
        <ul className="mt-4 grid gap-2">
          {entries.map((entry) => {
            const result = results[entry.key];
            return (
              <li key={entry.key} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0B0B0E] px-3 py-3">
                <div className="min-w-0 flex-1">
                  <p className="max-w-full truncate text-xs font-medium text-zinc-200">{entry.file.name}</p>
                  <p className="mt-1 text-[11px] text-zinc-500">
                    Original: {formatBytes(entry.file.size)} · Converted: {result ? `${formatBytes(result.size)} (${result.name})` : 'not converted yet'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => downloadOne(entry)} disabled={working} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#E60023] px-3 text-xs font-semibold text-white hover:bg-[#CC001F] disabled:opacity-50">
                    <Download aria-hidden="true" className="size-3.5" />
                    Download {format.toUpperCase()}
                  </button>
                  <button type="button" onClick={() => removeEntry(entry.key)} disabled={working} aria-label={`Remove ${entry.file.name}`} className="inline-flex size-10 items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:border-white/25 hover:text-white disabled:opacity-50">
                    <X aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="text-sm font-semibold text-white">Output format</p>
          <div className="mt-2 inline-flex rounded-lg border border-white/10 bg-[#0B0B0E] p-1" role="group" aria-label="Output format">
            {['jpg', 'png'].map((type) => (
              <button key={type} type="button" aria-pressed={format === type} onClick={() => changeFormat(type)} className={`min-h-9 rounded-md px-4 text-xs font-bold transition-colors ${format === type ? 'bg-[#E60023] text-white' : 'text-zinc-400 hover:text-white'}`}>
                {type.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        {format === 'jpg' && (
          <label className="grid gap-2 text-sm font-semibold text-white">JPG quality (60%–100%)
            <span className="flex items-center gap-3">
              <input aria-label="JPG quality" type="range" min="0.6" max="1" step="0.05" value={quality} onChange={(event) => changeQuality(Number(event.target.value))} className="w-full accent-[#E60023]" />
              <span className="w-10 text-right text-xs text-zinc-400">{Math.round(quality * 100)}%</span>
            </span>
          </label>
        )}
      </div>

      <button type="button" onClick={downloadAll} disabled={!entries.length || working} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#CC001F] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111114]">
        <Download aria-hidden="true" className="size-4" />
        {working ? 'Converting…' : `Download All${entries.length ? ` (${entries.length})` : ''}`}
      </button>

      {notice && <p role="status" className="mt-3 text-sm text-emerald-300">{notice}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
      <p className="mt-4 text-xs text-zinc-500">Files are decoded and converted locally with HTML5 Canvas. Transparent WebP areas become white in JPG output. Nothing is uploaded to a server.</p>
    </section>
  );
}
