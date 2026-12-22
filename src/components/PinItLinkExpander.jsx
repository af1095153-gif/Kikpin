'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Link2 } from 'lucide-react';
import { copyToClipboard } from './creator-tools/clipboard';
import { validatePinUrlInput } from '../utils/pinterestClient';

const labels = {
  en: { section: 'pin.it link expander', input: 'Pinterest or pin.it link', placeholder: 'https://pin.it/... or pinterest.com/pin/...', button: 'Expand Link', busy: 'Resolving…', help: 'Resolves public Pinterest links through the existing Pin extractor. Private or unavailable Pins cannot be expanded here.', id: 'Resolved Pin ID', cleanUrl: 'Clean Pinterest URL', copied: 'Copied', copy: 'Copy Full URL', open: 'Open in Downloader', invalid: 'Enter a Pinterest or pin.it link.', failed: 'Could not resolve this public Pin.', notPinterest: 'The resolved address is not a Pinterest Pin.', missingId: 'The resolved Pinterest page did not contain a Pin ID.', copyError: 'Clipboard access is unavailable. Select the URL and copy it manually.', expansionError: 'Link expansion failed.' },
  ar: { section: 'موسّع رابط pin.it', input: 'رابط Pinterest أو pin.it', placeholder: 'https://pin.it/...', button: 'توسيع الرابط', busy: 'جارٍ التحقق…', help: 'يتبع الرابط العام عبر مستخرج Pin الحالي. لا يمكنه كشف Pins الخاصة أو غير المتاحة.', id: 'معرّف Pin الناتج', cleanUrl: 'رابط Pinterest المنظّف', copied: 'تم النسخ', copy: 'نسخ الرابط الكامل', open: 'فتح في أداة التنزيل', invalid: 'أدخل رابط Pinterest أو pin.it صالحًا.', failed: 'تعذّر الوصول إلى Pin عام.', notPinterest: 'العنوان الناتج ليس صفحة Pin على Pinterest.', missingId: 'لا يتضمن رابط Pinterest الناتج معرّف Pin.', copyError: 'تعذّر الوصول إلى الحافظة. حدّد الرابط وانسخه يدويًا.', expansionError: 'تعذّر توسيع الرابط.' },
};

export function PinItLinkExpander({ locale = 'en' }) {
  const copy = labels[locale] || labels.en;
  const isArabic = locale === 'ar';
  const [input, setInput] = useState('');
  const [resolvedUrl, setResolvedUrl] = useState('');
  const [pinId, setPinId] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  async function resolveLink(event) {
    event.preventDefault();
    const validation = validatePinUrlInput(input);
    if (!validation.valid || !validation.normalized) { setError(isArabic ? copy.invalid : validation.error || copy.invalid); return; }
    setBusy(true);
    setError('');
    setResolvedUrl('');
    setPinId('');
    try {
      const response = await fetch(`/api/extract?url=${encodeURIComponent(validation.normalized)}`);
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(isArabic ? copy.failed : payload.error || copy.failed);
      const canonical = new URL(payload.sourceUrl);
      if (!/(^|\.)pinterest\.[a-z]{2,}(\.[a-z]{2,})?$/i.test(canonical.hostname)) throw new Error(copy.notPinterest);
      canonical.search = '';
      canonical.hash = '';
      const cleanUrl = canonical.toString().replace(/\/$/, '/');
      const match = cleanUrl.match(/\/pin\/(?:[\w-]+--)?(\d+)/i);
      if (!match) throw new Error(copy.missingId);
      setResolvedUrl(cleanUrl);
      setPinId(match[1]);
    } catch (caught) {
      setError(isArabic ? copy.expansionError : caught instanceof Error ? caught.message : copy.expansionError);
    } finally {
      setBusy(false);
    }
  }

  async function copyResolvedUrl() {
    try { await copyToClipboard(resolvedUrl); setCopied(true); window.setTimeout(() => setCopied(false), 1500); }
    catch { setError(copy.copyError); }
  }

  return (
    <section aria-label={copy.section} className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <form onSubmit={resolveLink} className="grid gap-3 sm:grid-cols-[1fr_auto]"><label className="sr-only" htmlFor="short-pin-link">{copy.input}</label><input id="short-pin-link" dir={isArabic ? 'ltr' : undefined} value={input} onChange={(event) => setInput(event.target.value)} placeholder={copy.placeholder} className="min-h-12 rounded-xl border border-white/10 bg-[#0B0B0E] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" /><button type="submit" disabled={busy} className="min-h-12 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#CC001F] disabled:opacity-50">{busy ? copy.busy : copy.button}</button></form>
      <p className="mt-2 text-xs text-zinc-500">{copy.help}</p>
      {resolvedUrl && <div className="mt-5 rounded-xl border border-white/10 bg-[#0B0B0E] p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{copy.id}</p><p className="mt-1 font-mono text-sm text-white">{pinId}</p></div><Link2 aria-hidden="true" className="size-4 text-zinc-500" /></div><label htmlFor="resolved-pin-url" className="mt-4 block text-xs font-semibold text-zinc-400">{copy.cleanUrl}</label><input id="resolved-pin-url" dir="ltr" readOnly value={resolvedUrl} className="mt-2 min-h-11 w-full rounded-lg border border-white/10 bg-[#141418] px-3 font-mono text-xs text-zinc-200" /><div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={copyResolvedUrl} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs font-semibold text-white hover:border-white/25">{copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}{copied ? copy.copied : copy.copy}</button><a href={`${isArabic ? '/ar/pinterest-video-downloader' : '/'}?url=${encodeURIComponent(resolvedUrl)}`} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#E60023] px-3 text-xs font-semibold text-white hover:bg-[#CC001F]">{copy.open} <ArrowUpRight aria-hidden="true" className="size-4" /></a></div></div>}
      {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
    </section>
  );
}
