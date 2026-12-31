'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { BrowserExtensionSection } from './components/BrowserExtensionSection';
import { UrlExtractorBar } from './components/UrlExtractorBar';
import { MediaResultCard } from './components/MediaResultCard';
import {
  DeviceGuidesSection,
  FaqSection,
  HowToSection,
  LatestUpdatesSection,
  RecentHistorySection,
  SupportedFormatsSection,
  WhoUsesKikPinSection,
} from './components/InfoSections';
import { SustainabilitySection, TrustSignalsSection, WhyKikPinSection } from './components/HomepageTrustSections';
import { SampleResultPreview } from './components/SampleResultPreview';
import type { ExtractionStatus, HistoryItem, PinMediaResult } from './types/pinterest';
import {
  clearStoredHistory,
  loadHistory,
  mergeHistoryItem,
  saveHistory,
  validatePinUrlInput,
} from './utils/pinterestClient';
import { getSeoPage } from './seoPages';
import { getLocaleCopy } from '../lib/i18n.js';
import SeoLandingSection from './components/SeoLandingSection';
import { SiteFooter } from './components/ToolLinks';
import { LatestBlog, TrustpilotBadge } from './components/BlogContent';

function getFriendlyExtractionError(payload: { code?: string; error?: string }, status: number, locale = 'en') {
  if (locale === 'ar') {
    if (payload.code === 'UPSTREAM_RATE_LIMIT' || status === 429) return 'قيّد Pinterest الطلبات مؤقتًا. انتظر قليلًا ثم أعد المحاولة.';
    if (payload.code === 'PRIVATE_OR_RESTRICTED_PIN' || payload.code === 'PIN_NOT_FOUND') return 'هذا Pin خاص أو محذوف أو غير متاح. يعالج KikPin المنشورات العامة فقط.';
    if (payload.code === 'INVALID_URL' || payload.code === 'UNSUPPORTED_HOST') return 'أدخل رابط Pin عامًّا صالحًا من Pinterest أو pin.it.';
    if (payload.code === 'UPSTREAM_FETCH_ERROR' || status >= 500) return 'تعذّر الوصول إلى Pinterest الآن. انتظر قليلًا ثم أعد المحاولة.';
    return 'تعذّر استخراج الوسائط من هذا الرابط. تحقق من أن Pin عام ثم أعد المحاولة.';
  }
  if (payload.code === 'UPSTREAM_RATE_LIMIT' || status === 429) {
    return 'Pinterest temporarily limited requests. Wait a moment and retry.';
  }
  if (payload.code === 'PRIVATE_OR_RESTRICTED_PIN' || payload.code === 'PIN_NOT_FOUND') {
    return 'This Pin is private, deleted, or unavailable. KikPin can only process public Pins.';
  }
  if (payload.code === 'INVALID_URL' || payload.code === 'UNSUPPORTED_HOST') {
    return 'Enter a valid public Pinterest Pin URL or pin.it link.';
  }
  if (payload.code === 'UPSTREAM_FETCH_ERROR' || status >= 500) {
    return 'Pinterest could not be reached right now. Please wait a moment and retry.';
  }
  return payload.error || `Failed to extract Pin media (HTTP ${status}).`;
}

export default function App({ pathname = '/', locale = 'en' }: { pathname?: string; locale?: string }) {
  const copy = getLocaleCopy(locale) || getLocaleCopy('en')!;
  const seoPage = getSeoPage(pathname, locale);
  const [urlInput, setUrlInput] = useState('');
  const [status, setStatus] = useState<ExtractionStatus>('idle');
  const [result, setResult] = useState<PinMediaResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [clipboardNotice, setClipboardNotice] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const activeRequestIdRef = useRef(0);
  const queryUrlHandledRef = useRef(false);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const runExtraction = useCallback(async (urlOverride?: string) => {
    const rawTarget = typeof urlOverride === 'string' ? urlOverride : urlInput;
    if (typeof urlOverride === 'string') {
      setUrlInput(urlOverride);
    }
    setClipboardNotice(null);

    const validation = validatePinUrlInput(rawTarget);
    if (!validation.valid || !validation.normalized) {
      setStatus('error');
      setResult(null);
      setErrorMessage(locale === 'ar' ? copy.error : validation.error || 'Please enter a valid Pinterest URL.');
      return;
    }

    const requestId = ++activeRequestIdRef.current;
    setStatus('loading');
    setErrorMessage(null);

    try {
      const response = await fetch(
        `/api/extract?url=${encodeURIComponent(validation.normalized)}`,
      );
      const payload = await response.json().catch(() => ({}));

      if (requestId !== activeRequestIdRef.current) return;

      if (!response.ok) {
        setStatus('error');
        setResult(null);
        setErrorMessage(getFriendlyExtractionError(payload || {}, response.status, locale));
        return;
      }

      const extracted = payload as PinMediaResult;
      setResult(extracted);
      setStatus('success');

      setHistory((prev) => {
        const next = mergeHistoryItem(prev, extracted);
        saveHistory(next);
        return next;
      });
    } catch {
      if (requestId !== activeRequestIdRef.current) return;
      setStatus('error');
      setResult(null);
      setErrorMessage(locale === 'ar' ? 'حدث خطأ في الشبكة أثناء الاتصال بخدمة الاستخراج. أعد المحاولة.' : 'Network error while contacting the extractor. Please try again.');
    }
  }, [urlInput]);

  useEffect(() => {
    if (queryUrlHandledRef.current) return;
    queryUrlHandledRef.current = true;

    const queryUrl = new URLSearchParams(window.location.search).get('url');
    const initialUrl = queryUrl?.trim();
    if (initialUrl) void runExtraction(initialUrl);
  }, [pathname, runExtraction]);

  const handlePasteFromClipboard = useCallback(async () => {
    setClipboardNotice(null);
    const inputEl = document.getElementById('pin-url-input') as HTMLInputElement | null;

    if (!navigator.clipboard || typeof navigator.clipboard.readText !== 'function') {
      setClipboardNotice(locale === 'ar' ? 'الوصول إلى الحافظة مقيّد هنا. اضغط داخل الحقل ثم استخدم Ctrl+V أو Cmd+V.' : 'Clipboard access is restricted here. Focus the input and press Ctrl+V or Cmd+V.');
      inputEl?.focus();
      return;
    }

    try {
      const text = await navigator.clipboard.readText();
      const trimmed = (text || '').trim();
      if (!trimmed) {
        setClipboardNotice(locale === 'ar' ? 'الحافظة فارغة. انسخ رابط Pinterest أولًا ثم اضغط لصق.' : 'Your clipboard is empty. Copy a Pinterest link first, then click Paste.');
        inputEl?.focus();
        return;
      }

      setUrlInput(trimmed);
      const check = validatePinUrlInput(trimmed);
      if (check.valid) {
        await runExtraction(trimmed);
      } else {
        setClipboardNotice(locale === 'ar' ? 'تم لصق النص. تحقق من أنه رابط pinterest.com أو pin.it.' : 'Pasted clipboard text. Make sure it is a pinterest.com or pin.it link.');
        inputEl?.focus();
      }
    } catch {
      setClipboardNotice(locale === 'ar' ? 'منع المتصفح قراءة الحافظة. اضغط داخل الحقل ثم استخدم Ctrl+V أو Cmd+V.' : 'Browser blocked clipboard read. Click inside the box and press Ctrl+V or Cmd+V.');
      inputEl?.focus();
    }
  }, [runExtraction]);

  const handleClear = useCallback(() => {
    activeRequestIdRef.current += 1;
    setUrlInput('');
    setClipboardNotice(null);
    setStatus('idle');
    setResult(null);
    setErrorMessage(null);
  }, []);

  const handleSelectHistoryItem = useCallback((item: HistoryItem) => {
    setUrlInput(item.sourceUrl);
    setResult(item);
    setErrorMessage(null);
    setStatus('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearHistory = useCallback(() => {
    clearStoredHistory();
    setHistory([]);
  }, []);

  return (
    <div lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#0B0B0E] text-[#F4F4F6]">
      <Header {...{
        onPasteAction:
          pathname === '/extension'
            ? () => {
                window.location.href = `${locale === 'ar' ? '/ar' : ''}/pinterest-video-downloader#downloader`;
              }
            : handlePasteFromClipboard,
        actionLabel: locale === 'ar' ? copy.paste : pathname === '/extension' ? 'Open Downloader' : undefined,
        locale,
      }} />

      <main className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
        {pathname === '/extension' ? (
          <>
            <section className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF7182]">KikPin for your browser</p>
              <h1 className="mt-2.5 text-3xl font-extrabold tracking-[-0.015em] text-white sm:text-5xl text-balance">KikPin Browser Extension</h1>
              <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-zinc-400">
                Download public Pinterest videos with the free KikPin extension. Choose the official Microsoft Edge or Firefox add-on below.
              </p>
            </section>

            <BrowserExtensionSection />

            <section aria-labelledby="extension-steps-heading" className="mt-10 border-t border-white/10 pt-10">
              <div className="max-w-2xl">
                <h2 id="extension-steps-heading" className="text-xl font-bold text-white sm:text-2xl">Send a Pin to KikPin in three steps</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">The extension reads only the active tab after you choose the action. You stay in control of the link sent to KikPin.</p>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-[1fr_1fr]">
                <ol className="grid gap-3 sm:grid-cols-3 md:grid-cols-1">
                  {[
                    ['Open a public Pin', 'Navigate to a public Pinterest Pin in your browser.'],
                    ['Open the KikPin popup', 'The add-on detects the current Pinterest Pin in the active tab.'],
                    ['Tap Download in HD', 'KikPin opens in a new tab with that Pin link ready to extract.'],
                  ].map(([title, description]) => <li key={title} className="rounded-xl border border-white/10 bg-[#141418] p-4"><h3 className="text-sm font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p></li>)}
                </ol>
                <div aria-label="Extension preview" className="rounded-xl border border-white/10 bg-[#111114] p-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3"><span className="text-sm font-bold text-white">KikPin</span><span className="text-xs text-zinc-500">Pinterest Pin detected</span></div>
                  <div className="mt-4 rounded-lg border border-white/10 bg-[#1A1A20] p-3"><p className="truncate text-xs text-zinc-400">pinterest.com/pin/…</p><div className="mt-3 flex min-h-10 items-center justify-center rounded-lg bg-[#E60023] px-3 text-sm font-semibold text-white">Download in HD</div></div>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-500">The preview is illustrative; the installed add-on supplies the one-click action.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="extension-privacy-heading" className="mt-10 border-t border-white/10 pt-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FF7182]">Privacy first</p>
                <h2 id="extension-privacy-heading" className="mt-2 text-xl font-bold text-white sm:text-2xl">A minimal-permission extension</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">KikPin is designed to do its job without broad browser access or collecting personal data.</p>
              </div>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  ['Manifest V3', 'Built on the current extension platform for Microsoft Edge and Firefox.'],
                  ['activeTab only', 'Uses the activeTab permission to access the current tab after you choose to use the extension.'],
                  ['Zero remote code', 'The extension runs its packaged code and does not load executable code remotely.'],
                  ['Zero background data collection', 'No browsing history, personal data, or analytics are collected. When you start a download, only the selected Pin URL is passed to KikPin to process your request.'],
                ].map(([title, description]) => (
                  <li key={title} className="rounded-2xl border border-white/10 bg-[#141418] p-5">
                    <h3 className="text-sm font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>
                  </li>
                ))}
              </ul>
            </section>

          </>
        ) : (
          <>
        {/* Hero Extractor Workspace */}
        <section id="downloader" className="max-w-4xl">
          <p className="text-xs font-semibold tracking-wide text-[#FF3B53]">
            {seoPage?.eyebrow || 'Video Pins · Idea Pins · Original Images'}
          </p>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-[-0.015em] text-white sm:text-5xl text-balance">
            {seoPage?.h1 || 'KikPin – Pinterest Video, Image & GIF Downloader'}
          </h1>
          <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-zinc-400">
            {seoPage?.lead || (
              <>
                Save public Pinterest videos, Idea Pins with source audio, GIFs, carousels, and HD images in the source quality Pinterest provides, such as 720p or 1080p, with higher resolutions only when available. No added watermark, pop-up ads, or account required.
              </>
            )}
          </p>

          {pathname === '/how-to-download-pinterest-videos' && locale === 'en' && (
            <div className="mt-5 max-w-3xl rounded-2xl border border-white/10 bg-[#141418] p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FF7182]">Key takeaways</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">To download videos from Pinterest on Android, iPhone, or PC: open the Pin, tap <strong className="text-white">Share → Copy Link</strong>, paste the URL into <strong className="text-white">KikPin</strong> below, and tap <strong className="text-white">Download HD MP4</strong>. Files save in original HD source quality (no fake 4K) with zero watermarks, zero login, and intact audio whenever the original Pin has sound.</p>
            </div>
          )}

          <div className="mt-7">
            <UrlExtractorBar
              urlInput={urlInput}
              status={status}
              clipboardNotice={clipboardNotice}
              onUrlChange={(val) => {
                setUrlInput(val);
                if (clipboardNotice) setClipboardNotice(null);
              }}
              onSubmit={runExtraction}
              onPasteClick={handlePasteFromClipboard}
              pathname={pathname}
              locale={locale}
              onClear={handleClear}
            />
          </div>
        </section>

        {!seoPage && status === 'idle' && <SampleResultPreview />}
        {!seoPage && status === 'idle' && <div className="mt-4"><TrustpilotBadge /></div>}

        {/* Loading, Error, or Extracted Media Workbench */}
        <MediaResultCard
          key={result ? `${result.sourceUrl}-${result.mediaUrl}` : status}
          status={status}
          locale={locale}
          result={result}
          errorMessage={errorMessage}
          onRetry={() => runExtraction()}
          onReset={handleClear}
        />

        {!seoPage && <WhyKikPinSection />}
        {!seoPage && <TrustSignalsSection />}
        {!seoPage && <SustainabilitySection />}
        {!seoPage && <BrowserExtensionSection />}

        {!seoPage && <LatestUpdatesSection />}
        {!seoPage && <DeviceGuidesSection />}

        {seoPage && <SeoLandingSection page={seoPage} />}

        {!seoPage && <HowToSection />}
        {!seoPage && <SupportedFormatsSection />}

        <RecentHistorySection
          items={history}
          locale={locale}
          onSelectHistoryItem={handleSelectHistoryItem}
          onClearHistory={handleClearHistory}
        />

        {!seoPage && <WhoUsesKikPinSection />}
        {!seoPage && <LatestBlog />}
        {!seoPage && <FaqSection />}

          </>
        )}
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
