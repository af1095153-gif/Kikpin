'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Link2 } from 'lucide-react';
import { copyToClipboard } from './creator-tools/clipboard';
import { validatePinUrlInput } from '../utils/pinterestClient';

const labels = {
  en: {
    section: 'pin.it link expander',
    input: 'Pinterest or pin.it link',
    placeholder: 'https://pin.it/... or pinterest.com/pin/...',
    button: 'Expand Link',
    busy: 'Resolving…',
    help: 'Resolves public Pinterest links through KikPin without media extraction. You can paste a full share message; the pin.it link is extracted automatically.',
    id: 'Resolved Pin ID',
    cleanUrl: 'Clean Pinterest URL',
    copied: 'Copied!',
    copy: 'Copy Full URL',
    open: 'Open in Video Downloader',
    invalid: 'Enter a Pinterest or pin.it link.',
    notPinterest: 'Only Pinterest links (pinterest.com or pin.it) are supported.',
    failed: 'Could not resolve this public Pin.',
    notAPin: 'This link points to a profile, board, or Pinterest home page, not a single Pin. Paste a link to one public Pin.',
    notFound: 'This Pin could not be found. It may be deleted, private, or the pin.it link may be expired.',
    privatePin: 'This Pin is private or restricted. Only public Pins can be expanded.',
    missingId: 'The resolved Pinterest page did not contain a valid numeric Pin ID.',
    rateLimit: 'Pinterest temporarily limited requests. Wait a moment, then try again.',
    upstream: 'Pinterest could not be reached right now. Check the link and try again.',
    timeout: 'Pinterest took too long to respond. Check the link and try again.',
    copyError: 'Clipboard access is unavailable. Select the URL and copy it manually.',
    expansionError: 'Link expansion failed.',
  },
  ar: {
    section: 'موسّع رابط pin.it',
    input: 'رابط Pinterest أو pin.it',
    placeholder: 'https://pin.it/...',
    button: 'توسيع الرابط',
    busy: 'جارٍ التحقق…',
    help: 'يتبع الرابط العام عبر KikPin من دون استخراج الوسائط. يمكنك لصق نص مشاركة كامل؛ يُستخرج رابط pin.it تلقائيًا.',
    id: 'معرّف Pin الناتج',
    cleanUrl: 'رابط Pinterest المنظّف',
    copied: 'Copied!',
    copy: 'نسخ الرابط الكامل',
    open: 'فتح في أداة تنزيل الفيديو',
    invalid: 'أدخل رابط Pinterest أو pin.it صالحًا.',
    notPinterest: 'تُدعم روابط Pinterest فقط (pinterest.com أو pin.it).',
    failed: 'تعذّر الوصول إلى Pin عام.',
    notAPin: 'يشير هذا الرابط إلى صفحة ملف شخصي أو لوحة أو الصفحة الرئيسية، وليس إلى Pin واحد. ألصق رابط Pin عام.',
    notFound: 'تعذّر العثور على هذا Pin. قد يكون محذوفًا أو خاصًا أو ربما انتهت صلاحية رابط pin.it.',
    privatePin: 'هذا Pin خاص أو مقيّد. يمكن توسيع Pins العامة فقط.',
    missingId: 'لا يتضمن رابط Pinterest الناتج معرّف Pin رقميًا صالحًا.',
    rateLimit: 'قيّد Pinterest الطلبات مؤقتًا. انتظر قليلًا ثم حاول مرة أخرى.',
    upstream: 'تعذّر الوصول إلى Pinterest الآن. تحقق من الرابط وحاول مرة أخرى.',
    timeout: 'استغرق Pinterest وقتًا طويلًا للرد. تحقق من الرابط وحاول مرة أخرى.',
    copyError: 'تعذّر الوصول إلى الحافظة. حدّد الرابط وانسخه يدويًا.',
    expansionError: 'تعذّر توسيع الرابط.',
  },
};

function resolveErrorMessage(payload, status, copy) {
  const code = payload?.code;
  if (code === 'PIN_NOT_FOUND') return copy.notFound;
  if (code === 'PRIVATE_OR_RESTRICTED_PIN') return copy.privatePin;
  if (code === 'NOT_A_PIN') return copy.notAPin;
  if (code === 'MISSING_PIN_ID') return copy.missingId;
  if (code === 'INVALID_URL' || code === 'UNSUPPORTED_HOST' || code === 'INVALID_PROTOCOL') return copy.notPinterest;
  if (code === 'UPSTREAM_RATE_LIMIT' || status === 429) return copy.rateLimit;
  if (code === 'UPSTREAM_TIMEOUT') return copy.timeout;
  if (code === 'UPSTREAM_FETCH_ERROR' || status >= 500) return copy.upstream;
  return payload?.error || copy.failed;
}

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
    if (!validation.valid || !validation.normalized) {
      const validationMessage = validation.error?.includes('Only Pinterest') ? copy.notPinterest : validation.error || copy.invalid;
      setError(validationMessage);
      return;
    }
    setInput(validation.normalized);
    setBusy(true);
    setError('');
    setResolvedUrl('');
    setPinId('');
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(`/api/expand?url=${encodeURIComponent(validation.normalized)}`, { signal: controller.signal });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(resolveErrorMessage(payload, response.status, copy));
      const cleanUrl = payload.canonicalUrl || payload.sourceUrl;
      if (!cleanUrl) throw new Error(copy.missingId);
      const match = String(cleanUrl).match(/\/pin\/(?:[\w-]+--)?(\d+)/i);
      const resolvedId = payload.pinId || (match ? match[1] : '');
      if (!resolvedId) throw new Error(copy.missingId);
      setResolvedUrl(cleanUrl);
      setPinId(String(resolvedId));
    } catch (caught) {
      if (caught?.name === 'AbortError') setError(copy.timeout);
      else if (caught instanceof TypeError) setError(copy.upstream);
      else setError(caught instanceof Error ? caught.message : copy.expansionError);
    } finally {
      window.clearTimeout(timeoutId);
      setBusy(false);
    }
  }

  async function copyResolvedUrl() {
    try {
      await copyToClipboard(resolvedUrl);
      setCopied(true);
      setError('');
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setError(copy.copyError);
    }
  }

  return (
    <section aria-label={copy.section} className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <form onSubmit={resolveLink} className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="sr-only" htmlFor="short-pin-link">{copy.input}</label>
        <input id="short-pin-link" dir={isArabic ? 'ltr' : undefined} value={input} onChange={(event) => { setInput(event.target.value); setError(''); }} placeholder={copy.placeholder} className="min-h-12 rounded-xl border border-white/10 bg-[#0B0B0E] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
        <button type="submit" disabled={busy} className="min-h-12 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#CC001F] disabled:opacity-50">{busy ? copy.busy : copy.button}</button>
      </form>
      <p className="mt-2 text-xs text-zinc-500">{copy.help}</p>
      {resolvedUrl && (
        <div className="mt-5 rounded-xl border border-white/10 bg-[#0B0B0E] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{copy.id}</p>
              <p className="mt-1 font-mono text-sm text-white">{pinId}</p>
            </div>
            <Link2 aria-hidden="true" className="size-4 text-zinc-500" />
          </div>
          <label htmlFor="resolved-pin-url" className="mt-4 block text-xs font-semibold text-zinc-400">{copy.cleanUrl}</label>
          <input id="resolved-pin-url" dir="ltr" readOnly value={resolvedUrl} className="mt-2 min-h-11 w-full rounded-lg border border-white/10 bg-[#141418] px-3 font-mono text-xs text-zinc-200" />
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={copyResolvedUrl} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs font-semibold text-white hover:border-white/25">
              {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
              {copied ? copy.copied : copy.copy}
            </button>
            <a href={`${isArabic ? '/ar/pinterest-video-downloader' : '/pinterest-video-downloader'}?url=${encodeURIComponent(resolvedUrl)}`} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#E60023] px-3 text-xs font-semibold text-white hover:bg-[#CC001F]">
              {copy.open} <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
    </section>
  );
}
