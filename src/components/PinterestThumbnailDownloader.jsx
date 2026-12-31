'use client';

import { useState } from 'react';
import { ClipboardPaste, Download, Image as ImageIcon } from 'lucide-react';
import { buildDownloadProxyUrl, validatePinUrlInput } from '../utils/pinterestClient';

const labels = {
  en: {
    section: 'Pinterest thumbnail downloader',
    input: 'Pinterest Pin link',
    placeholder: 'pinterest.com/pin/... or pin.it/...',
    paste: 'Paste',
    button: 'Find Pin Cover',
    busy: 'Finding cover…',
    help: 'Only public Pins that expose a poster or thumbnail can be processed. You can paste a full share message; KikPin extracts the link.',
    extractError: 'Could not find public Pin media.',
    noThumbnail: 'Pinterest did not provide a cover image for this Pin.',
    fetchError: 'Could not retrieve the Pin cover image.',
    noCanvas: 'Canvas is not available in this browser.',
    encodeError: 'Could not encode the cover as JPG.',
    notice: 'Cover JPG downloaded.',
    genericError: 'The cover image could not be downloaded.',
    downloadButton: 'Download Cover JPG',
    clipboardUnavailable: 'Clipboard paste is not available in this browser. Tap the field and paste the link manually.',
    clipboardEmpty: 'Your clipboard is empty. Copy a Pinterest link first, then press Paste.',
    pastedInvalid: 'Pasted text does not contain a Pinterest Pin link. Check the link and try again.',
    timeout: 'Pinterest took too long to respond. Check the link and try again.',
    pinNotFound: 'This Pin was deleted or made private, so no public cover image is available.',
    privatePin: 'This Pin is private or restricted. Only public Pins can be processed.',
    notPinterest: 'This is not a Pinterest link. Enter a public pinterest.com/pin/... or pin.it/... link.',
    rateLimit: 'Pinterest temporarily limited requests. Wait a moment, then try again.',
    upstream: 'Pinterest could not be reached right now. Check the link and try again.',
  },
  ar: {
    section: 'منزّل الصور المصغرة من Pinterest',
    input: 'رابط Pin على Pinterest',
    placeholder: 'https://pin.it/...',
    paste: 'لصق',
    button: 'العثور على غلاف Pin',
    busy: 'جارٍ العثور على الغلاف…',
    help: 'يمكن معالجة Pins العامة التي يتيح Pinterest لها صورة غلاف أو معاينة فقط. يمكنك لصق نص المشاركة كاملًا؛ يستخرج KikPin الرابط تلقائيًا.',
    extractError: 'تعذّر العثور على وسائط Pin عامة.',
    noThumbnail: 'لم يوفّر Pinterest صورة غلاف لهذا Pin.',
    fetchError: 'تعذّر جلب صورة الغلاف.',
    noCanvas: 'ميزة Canvas غير متاحة في هذا المتصفح.',
    encodeError: 'تعذّر تحويل الغلاف إلى JPG.',
    notice: 'تم تنزيل غلاف JPG.',
    genericError: 'تعذّر تنزيل صورة الغلاف.',
    downloadButton: 'تنزيل الغلاف بصيغة JPG',
    clipboardUnavailable: 'لصق من الحافظة غير متاح في هذا المتصفح. اضغط داخل الحقل وألصق الرابط يدويًا.',
    clipboardEmpty: 'الحافظة فارغة. انسخ رابط Pinterest أولًا ثم اضغط لصق.',
    pastedInvalid: 'النص الملصوق لا يحتوي على رابط Pin من Pinterest. تحقق من الرابط وحاول مرة أخرى.',
    timeout: 'استغرق Pinterest وقتًا طويلًا للرد. تحقق من الرابط وحاول مرة أخرى.',
    pinNotFound: 'تم حذف هذا Pin أو أصبح خاصًا، لذلك لا تتوفر صورة غلاف عامة.',
    privatePin: 'هذا Pin خاص أو مقيّد. يمكن معالجة Pins العامة فقط.',
    notPinterest: 'هذا ليس رابط Pinterest. أدخل رابط pinterest.com/pin/... أو pin.it/... عامًا.',
    rateLimit: 'قيّد Pinterest الطلبات مؤقتًا. انتظر قليلًا ثم حاول مرة أخرى.',
    upstream: 'تعذّر الوصول إلى Pinterest الآن. تحقق من الرابط وحاول مرة أخرى.',
  },
  hi: {
    section: 'Pinterest थंबनेल डाउनलोडर',
    input: 'Pinterest पिन लिंक',
    placeholder: 'https://pin.it/... या pinterest.com/pin/...',
    paste: 'पेस्ट करें',
    button: 'कवर इमेज खोजें',
    busy: 'कवर खोजा जा रहा है…',
    help: 'केवल पब्लिक Pinterest वीडियो या Idea Pin जिनमें कवर इमेज उपलब्ध हो, वे यहाँ से निकाले जा सकते हैं। आप पूरा शेयर मैसेज भी पेस्ट कर सकते हैं।',
    extractError: 'पब्लिक Pin मीडिया नहीं मिला।',
    noThumbnail: 'Pinterest ने इस Pin के लिए कवर इमेज उपलब्ध नहीं कराई है।',
    fetchError: 'कवर इमेज लोड नहीं हो सकी।',
    noCanvas: 'इस ब्राउज़र में Canvas उपलब्ध नहीं है।',
    encodeError: 'कवर इमेज JPG में सेव नहीं हो सकी।',
    notice: 'कवर JPG डाउनलोड हो गई।',
    genericError: 'कवर इमेज डाउनलोड नहीं हो सकी।',
    downloadButton: 'कवर JPG डाउनलोड करें',
    clipboardUnavailable: 'इस ब्राउज़र में क्लिपबोर्ड पेस्ट उपलब्ध नहीं है। बॉक्स में टैप करके लिंक मैन्युअली पेस्ट करें।',
    clipboardEmpty: 'आपका क्लिपबोर्ड खाली है। पहले Pinterest लिंक कॉपी करें, फिर पेस्ट दबाएँ।',
    pastedInvalid: 'पेस्ट किए गए टेक्स्ट में सही Pinterest पिन लिंक नहीं मिला।',
    timeout: 'Pinterest ने जवाब देने में बहुत समय लिया। कृपया दोबारा प्रयास करें।',
    pinNotFound: 'यह पिन हटा दिया गया है या प्राइवेट है, इसलिए कवर इमेज उपलब्ध नहीं है।',
    privatePin: 'यह पिन प्राइवेट या सीमित है। केवल पब्लिक पिन ही प्रोसेस हो सकते हैं।',
    notPinterest: 'यह Pinterest लिंक नहीं है। सही pinterest.com/pin/... या pin.it/... लिंक डालें।',
    rateLimit: 'Pinterest ने अस्थायी रूप से अनुरोध सीमित किए हैं। थोड़ी देर बाद कोशिश करें।',
    upstream: 'अभी Pinterest से संपर्क नहीं हो सका। कृपया दोबारा प्रयास करें।',
  },
};

function friendlyError(payload, status, copy) {
  if (payload?.code === 'PIN_NOT_FOUND') return copy.pinNotFound;
  if (payload?.code === 'PRIVATE_OR_RESTRICTED_PIN') return copy.privatePin;
  if (payload?.code === 'UNSUPPORTED_HOST' || payload?.code === 'INVALID_URL' || payload?.code === 'INVALID_PROTOCOL') return copy.notPinterest;
  if (payload?.code === 'UPSTREAM_RATE_LIMIT' || status === 429) return copy.rateLimit;
  if (status >= 500 || payload?.code === 'UPSTREAM_FETCH_ERROR' || payload?.code === 'UPSTREAM_TIMEOUT') return copy.upstream;
  return payload?.error || copy.extractError;
}

function waitForImage(image) {
  return new Promise((resolve, reject) => {
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Could not load the Pin cover image.'));
  });
}

export function PinterestThumbnailDownloader({ locale = 'en' }) {
  const copy = labels[locale] || labels.en;
  const isArabic = locale === 'ar';
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function extractLink(rawInput) {
    const validation = validatePinUrlInput(rawInput);
    if (!validation.valid || !validation.normalized) {
      setError(validation.error ? (validation.error.includes('Only Pinterest') ? copy.notPinterest : validation.error) : copy.extractError);
      return;
    }
    setInput(validation.normalized);
    setBusy(true);
    setError('');
    setNotice('');
    setResult(null);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(`/api/extract?url=${encodeURIComponent(validation.normalized)}`, { signal: controller.signal });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(friendlyError(payload, response.status, copy));
      if (!payload.thumbnailUrl) throw new Error(copy.noThumbnail);
      setResult(payload);
    } catch (caught) {
      if (caught?.name === 'AbortError') setError(copy.timeout);
      else setError(caught instanceof Error ? caught.message : copy.genericError);
    } finally {
      window.clearTimeout(timeoutId);
      setBusy(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    void extractLink(input);
  }

  async function pasteFromClipboard() {
    setError('');
    setNotice('');
    if (typeof navigator === 'undefined' || !navigator.clipboard?.readText) {
      setError(copy.clipboardUnavailable);
      return;
    }
    try {
      const text = (await navigator.clipboard.readText() || '').trim();
      if (!text) {
        setError(copy.clipboardEmpty);
        return;
      }
      setInput(text);
      const check = validatePinUrlInput(text);
      if (!check.valid) {
        setError(copy.pastedInvalid);
        return;
      }
      await extractLink(text);
    } catch {
      setError(copy.clipboardUnavailable);
    }
  }

  async function downloadJpg() {
    if (!result?.thumbnailUrl || busy) return;
    setBusy(true);
    setError('');
    setNotice('');
    let bitmap = null;
    let fallbackImage = null;
    let objectUrl = '';
    try {
      const response = await fetch(buildDownloadProxyUrl(result.thumbnailUrl, 'image'));
      if (!response.ok) throw new Error(copy.fetchError);
      const blob = await response.blob();
      try {
        bitmap = await createImageBitmap(blob);
      } catch {
        objectUrl = URL.createObjectURL(blob);
        fallbackImage = new window.Image();
        fallbackImage.src = objectUrl;
        await waitForImage(fallbackImage);
      }
      const width = bitmap ? bitmap.width : fallbackImage.naturalWidth;
      const height = bitmap ? bitmap.height : fallbackImage.naturalHeight;
      if (!width || !height) throw new Error(copy.encodeError);
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d');
      if (!context) throw new Error(copy.noCanvas);
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap || fallbackImage, 0, 0, canvas.width, canvas.height);
      if (bitmap?.close) bitmap.close();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = '';
      const jpg = await new Promise((resolve, reject) => canvas.toBlob((encoded) => encoded ? resolve(encoded) : reject(new Error(copy.encodeError)), 'image/jpeg', 0.94));
      const downloadUrl = URL.createObjectURL(jpg);
      const anchor = document.createElement('a');
      anchor.href = downloadUrl;
      anchor.download = `KikPin-pinterest-cover-${Date.now()}.jpg`;
      anchor.rel = 'noopener';
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 30000);
      setNotice(copy.notice);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : copy.genericError);
    } finally {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      if (bitmap?.close) {
        try { bitmap.close(); } catch { /* already closed */ }
      }
      setBusy(false);
    }
  }

  const isHindi = locale === 'hi';
  return (
    <section aria-label={copy.section} className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <label className="sr-only" htmlFor="thumbnail-pin-url">{copy.input}</label>
        <input id="thumbnail-pin-url" dir={isArabic ? 'ltr' : undefined} value={input} onChange={(event) => { setInput(event.target.value); setError(''); }} placeholder={copy.placeholder} className="min-h-12 rounded-xl border border-white/10 bg-[#0B0B0E] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
        <button type="button" onClick={() => void pasteFromClipboard()} disabled={busy} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 px-4 text-sm font-semibold text-white hover:bg-white/[0.06] disabled:opacity-50">
          <ClipboardPaste aria-hidden="true" className="size-4" />
          {copy.paste}
        </button>
        <button type="submit" disabled={busy} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#CC001F] disabled:opacity-50">{busy ? copy.busy : copy.button}</button>
      </form>
      <p className="mt-2 text-xs text-zinc-500">{copy.help}</p>
      {result?.thumbnailUrl && (
        <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_240px] md:items-start">
          <div className="flex min-h-44 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/40 p-2">
            <img src={result.thumbnailUrl} alt={result.title ? (isHindi ? `${result.title} की कवर इमेज` : isArabic ? `صورة غلاف ${result.title}` : `Cover image for ${result.title}`) : isArabic ? 'صورة غلاف Pin على Pinterest' : isHindi ? 'Pinterest वीडियो कवर इमेज' : 'Cover image for Pinterest Pin'} width={result.width || 1000} height={result.height || 1500} loading="lazy" decoding="async" className="max-h-[360px] w-full rounded-lg object-contain" />
          </div>
          <div className="min-w-0 rounded-xl border border-white/10 bg-[#0B0B0E] p-4">
            <p className="break-words text-sm font-semibold text-white">{result.title || (isArabic ? 'غلاف Pin على Pinterest' : isHindi ? 'Pinterest पिन कवर' : 'Pinterest Pin cover')}</p>
            <p className="mt-1 text-xs text-zinc-500">{result.resolution || (isArabic ? 'صورة المصدر المصغّرة' : isHindi ? 'स्रोत थंबनेल' : 'Source thumbnail')}</p>
            <button type="button" onClick={downloadJpg} disabled={busy} className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#E60023] px-4 text-sm font-bold text-white hover:bg-[#CC001F] disabled:opacity-50">
              <ImageIcon aria-hidden="true" className="size-4" />
              <Download aria-hidden="true" className="size-4" />
              {copy.downloadButton}
            </button>
          </div>
        </div>
      )}
      {notice && <p role="status" className="mt-3 text-sm text-emerald-300">{notice}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
    </section>
  );
}
