'use client';

import { useState } from 'react';
import { Download, Image as ImageIcon } from 'lucide-react';
import { buildDownloadProxyUrl, validatePinUrlInput } from '../utils/pinterestClient';

const labels = {
  en: { section: 'Pinterest thumbnail downloader', input: 'Pinterest Pin link', placeholder: 'pinterest.com/pin/... or pin.it/...', button: 'Find Pin Cover', busy: 'Finding cover…', help: 'Only public Pins that expose a poster or thumbnail can be processed.', extractError: 'Could not find public Pin media.', noThumbnail: 'Pinterest did not provide a cover image for this Pin.', fetchError: 'Could not retrieve the Pin cover image.', noCanvas: 'Canvas is not available in this browser.', encodeError: 'Could not encode the cover as JPG.', notice: 'Cover JPG downloaded.', genericError: 'The cover image could not be downloaded.', downloadButton: 'Download Cover JPG' },
  ar: { section: 'منزّل الصور المصغرة من Pinterest', input: 'رابط Pin على Pinterest', placeholder: 'https://pin.it/...', button: 'العثور على غلاف Pin', busy: 'جارٍ العثور على الغلاف…', help: 'يمكن معالجة Pins العامة التي يتيح Pinterest لها صورة غلاف أو معاينة فقط.', extractError: 'تعذّر العثور على وسائط Pin عامة.', noThumbnail: 'لم يوفّر Pinterest صورة غلاف لهذا Pin.', fetchError: 'تعذّر جلب صورة الغلاف.', noCanvas: 'ميزة Canvas غير متاحة في هذا المتصفح.', encodeError: 'تعذّر تحويل الغلاف إلى JPG.', notice: 'تم تنزيل غلاف JPG.', genericError: 'تعذّر تنزيل صورة الغلاف.', downloadButton: 'تنزيل الغلاف بصيغة JPG' },
};

export function PinterestThumbnailDownloader({ locale = 'en' }) {
  const copy = labels[locale] || labels.en;
  const isArabic = locale === 'ar';
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function extract(event) {
    event.preventDefault();
    const validation = validatePinUrlInput(input);
    if (!validation.valid || !validation.normalized) { setError(isArabic ? copy.extractError : validation.error || 'Enter a public Pinterest Pin link.'); return; }
    setBusy(true);
    setError('');
    setNotice('');
    setResult(null);
    try {
      const response = await fetch(`/api/extract?url=${encodeURIComponent(validation.normalized)}`);
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(isArabic ? copy.extractError : payload.error || copy.extractError);
      if (!payload.thumbnailUrl) throw new Error(copy.noThumbnail);
      setResult(payload);
    } catch (caught) {
      setError(isArabic ? copy.extractError : caught instanceof Error ? caught.message : 'Thumbnail extraction failed.');
    } finally {
      setBusy(false);
    }
  }

  async function downloadJpg() {
    if (!result?.thumbnailUrl) return;
    setBusy(true);
    setError('');
    try {
      const response = await fetch(buildDownloadProxyUrl(result.thumbnailUrl, 'image'));
      if (!response.ok) throw new Error(copy.fetchError);
      const bitmap = await createImageBitmap(await response.blob());
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const context = canvas.getContext('2d');
      if (!context) throw new Error(copy.noCanvas);
      context.drawImage(bitmap, 0, 0);
      bitmap.close();
      const jpg = await new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error(copy.encodeError)), 'image/jpeg', 0.94));
      const objectUrl = URL.createObjectURL(jpg);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = `KikPin-cover-${Date.now()}.jpg`;
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      setNotice(copy.notice);
    } catch (caught) {
      setError(isArabic ? copy.genericError : caught instanceof Error ? caught.message : copy.genericError);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-label={copy.section} className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <form onSubmit={extract} className="grid gap-3 sm:grid-cols-[1fr_auto]"><label className="sr-only" htmlFor="thumbnail-pin-url">{copy.input}</label><input id="thumbnail-pin-url" dir={isArabic ? 'ltr' : undefined} value={input} onChange={(event) => setInput(event.target.value)} placeholder={copy.placeholder} className="min-h-12 rounded-xl border border-white/10 bg-[#0B0B0E] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" /><button type="submit" disabled={busy} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#CC001F] disabled:opacity-50">{busy ? copy.busy : copy.button}</button></form>
      <p className="mt-2 text-xs text-zinc-500">{copy.help}</p>
      {result?.thumbnailUrl && <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"><div className="flex min-w-0 items-center gap-3"><img src={result.thumbnailUrl} alt={result.title ? `Cover image for ${result.title}` : isArabic ? 'صورة غلاف Pin على Pinterest' : 'Cover image for Pinterest Pin'} className="size-20 rounded-lg border border-white/10 object-cover" /><div className="min-w-0"><p className="truncate text-sm font-semibold text-white">{result.title || (isArabic ? 'غلاف Pin على Pinterest' : 'Pinterest Pin cover')}</p><p className="mt-1 text-xs text-zinc-500">{result.resolution || (isArabic ? 'صورة المصدر المصغّرة' : 'Source thumbnail')}</p></div></div><button type="button" onClick={downloadJpg} disabled={busy} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/15 px-4 text-sm font-semibold text-white hover:bg-white/[0.06] disabled:opacity-50"><ImageIcon aria-hidden="true" className="size-4" /><Download aria-hidden="true" className="size-4" />{copy.downloadButton}</button></div>}
      {notice && <p role="status" className="mt-3 text-sm text-emerald-300">{notice}</p>}{error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
    </section>
  );
}
