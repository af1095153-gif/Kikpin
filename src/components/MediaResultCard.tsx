import { useState } from 'react';
import {
  AlertCircle,
  Archive,
  Check,
  Download,
  ExternalLink,
  Film,
  Image as ImageIcon,
  Layers,
  Loader2,
  Music,
  RefreshCw,
} from 'lucide-react';
import type { ExtractionStatus, PinMediaResult } from '../types/pinterest';
import { buildDownloadProxyUrl, formatShortHost } from '../utils/pinterestClient';
import { formatDurationSeconds, getAudioLabels } from '../../lib/audioLabels.js';

interface MediaResultCardProps {
  status: ExtractionStatus;
  result: PinMediaResult | null;
  errorMessage: string | null;
  onRetry: () => void;
  onReset: () => void;
  locale?: string;
}

const labels = {
  en: { section: 'Extracted media preview', loading: 'Extracting Pinterest media', loadPreview: 'Preview blocked by browser; direct download still works.', slides: 'Idea Pin Slides', slide: 'Slide', errorTitle: 'Could not extract media from this link', errorFallback: 'Please check that the Pin is public and try again.', retry: 'Retry', dismiss: 'Dismiss', sourceQuality: 'Source quality', containerFormat: 'Container Format', detectedQuality: 'Detected Quality', preparing: 'Preparing File', started: 'Download Started', download: 'Download HD to Device', downloadCover: 'Download Cover JPG', openRaw: 'Open Raw Media Link', downloadFailed: 'Download could not start automatically. Use "Open Raw Media Link" instead.', coverFetchFailed: 'Could not fetch the cover image.', coverPrepareFailed: 'Your browser could not prepare the JPG.', coverEncodeFailed: 'Could not convert the cover to JPG.', coverDownloadFailed: 'Cover JPG download failed.', proxy: 'Files stream directly from Pinterest CDN through our SSRF-protected proxy with attachment headers.', zipAll: 'Download All as ZIP', packing: 'Packing', zipDone: 'ZIP ready', zipPartial: 'Packed {ok}/{total} slides. Save remaining items directly.', zipFailed: 'Could not build ZIP due to source restrictions. Save each slide directly.' },
  ar: { section: 'معاينة الوسائط المستخرجة', loading: 'جارٍ استخراج وسائط Pinterest', loadPreview: 'تعذّرت معاينة الملف في المتصفح؛ لا يزال التنزيل المباشر متاحًا.', slides: 'شرائح Idea Pin', slide: 'الشريحة', errorTitle: 'تعذّر استخراج الوسائط من هذا الرابط', errorFallback: 'تحقق من أن Pin عام ثم أعد المحاولة.', retry: 'إعادة المحاولة', dismiss: 'إغلاق', sourceQuality: 'جودة المصدر', containerFormat: 'صيغة الملف', detectedQuality: 'الجودة المكتشفة', preparing: 'جارٍ تجهيز الملف', started: 'بدأ التنزيل', download: 'تنزيل HD إلى الجهاز', downloadCover: 'تنزيل الغلاف بصيغة JPG', openRaw: 'فتح رابط الوسائط المباشر', downloadFailed: 'تعذّر بدء التنزيل تلقائيًا. استخدم «فتح رابط الوسائط المباشر».', coverFetchFailed: 'تعذّر جلب صورة الغلاف.', coverPrepareFailed: 'تعذّر تجهيز JPG في المتصفح.', coverEncodeFailed: 'تعذّر تحويل الغلاف إلى JPG.', coverDownloadFailed: 'تعذّر تنزيل الغلاف بصيغة JPG.', proxy: 'تُنقل الملفات مباشرة من شبكة Pinterest عبر وسيط محمي قبل إرسالها إلى جهازك.', zipAll: 'تنزيل الكل كـ ZIP', packing: 'جارٍ التجميع', zipDone: 'ملف ZIP جاهز', zipPartial: 'تم تجميع {ok}/{total} عناصر. احفظ العناصر المتبقية بشكل منفرد.', zipFailed: 'تعذّر إنشاء ملف ZIP. احفظ كل عنصر مباشرة.' },
};

export function MediaResultCard({
  status,
  result,
  errorMessage,
  onRetry,
  onReset,
  locale = 'en',
}: MediaResultCardProps) {
  const copy = locale === 'ar' ? labels.ar : labels.en;
  const audioCopy = getAudioLabels(locale);
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(0);
  const [selectedVariantUrl, setSelectedVariantUrl] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [imageLoadFailed, setImageLoadFailed] = useState(false);
  const [audioBusy, setAudioBusy] = useState(false);
  const [audioStageText, setAudioStageText] = useState<string>('');
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const [audioDisabled, setAudioDisabled] = useState(false);
  const [audioSavedSize, setAudioSavedSize] = useState<string | null>(null);
  const [zipBusy, setZipBusy] = useState(false);
  const [zipStatus, setZipStatus] = useState<string>('');

  if (status === 'idle') {
    return null;
  }

  if (status === 'loading') {
    return (
      <section
        aria-label={copy.loading}
        aria-busy="true"
        data-testid="extraction-loading-skeleton"
        className="mt-8 rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7"
      >
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] w-full animate-pulse rounded-xl bg-white/6" />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-5 pt-1">
            <div className="h-4 w-48 animate-pulse rounded bg-white/8" />
            <div className="space-y-2.5">
              <div className="h-8 w-4/5 animate-pulse rounded bg-white/8" />
              <div className="h-8 w-2/3 animate-pulse rounded bg-white/8" />
            </div>
            <div className="h-4 w-32 animate-pulse rounded bg-white/6" />
            <div className="border-t border-white/8 pt-5 grid grid-cols-2 gap-4">
              <div className="h-12 animate-pulse rounded bg-white/6" />
              <div className="h-12 animate-pulse rounded bg-white/6" />
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="h-12 flex-1 animate-pulse rounded-xl bg-[#E60023]/30" />
              <div className="h-12 flex-1 animate-pulse rounded-xl bg-white/8" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (status === 'error' || !result) {
    return (
      <section
        role="alert"
        data-testid="extraction-error-card"
        className="mt-8 rounded-2xl border border-[#E60023]/40 bg-[#181214] p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF3B53]" aria-hidden="true" />
            <div>
              <h2 className="text-base font-semibold text-white">{copy.errorTitle}</h2>
              <p className="mt-1 text-sm text-zinc-300">
                {errorMessage || copy.errorFallback}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.retry}</span>
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-[42px] items-center rounded-xl px-3.5 py-2 text-xs font-medium text-zinc-300 whitespace-nowrap transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] cursor-pointer"
            >
              {copy.dismiss}
            </button>
          </div>
        </div>
      </section>
    );
  }

  const slides = result.slides && result.slides.length > 0 ? result.slides : null;
  const safeIndex = slides ? Math.min(selectedSlideIndex, slides.length - 1) : 0;
  const activeSlide = slides ? slides[safeIndex] : null;

  const sourceVariants = result.variants || [];
  const selectedVariant = sourceVariants.find((variant) => variant.url === (selectedVariantUrl || result.mediaUrl));
  const activeType = activeSlide ? activeSlide.type : result.type;
  const activeMediaUrl = activeSlide ? activeSlide.mediaUrl : selectedVariant?.url || result.mediaUrl;
  const activeThumbUrl = activeSlide ? activeSlide.thumbnailUrl : result.thumbnailUrl;
  const activeResolution = activeSlide ? activeSlide.resolution : selectedVariant?.resolution || result.resolution;
  const activeFormat = activeSlide?.format || result.format || (activeType === 'video' ? 'MP4' : null);
  const activeSizeBytes = activeSlide ? activeSlide.fileSizeBytes : result.fileSizeBytes;
  const activeSizeFormatted = activeSlide ? activeSlide.fileSizeFormatted : result.fileSizeFormatted;
  const activeDuration = formatDurationSeconds(activeSlide ? activeSlide.durationSeconds : result.durationSeconds);
  const activeHasAudio = activeSlide ? activeSlide.hasAudio : result.hasAudio;
  const knownNoAudio = activeHasAudio === false;
  const previewPills = [activeFormat, activeResolution, activeSizeFormatted, activeDuration].filter(Boolean) as string[];

  const proxyUrl = buildDownloadProxyUrl(activeMediaUrl, activeType);

  const handleExtractAudio = async (format: 'mp3' | 'm4a' = 'mp3') => {
    setAudioBusy(true);
    setAudioNotice(null);
    setAudioSavedSize(null);
    setAudioStageText(audioCopy.loading);
    try {
      const { extractAudioFromVideo } = await import('../../lib/client/extractAudio');
      const outcome = await extractAudioFromVideo({
        mediaUrl: activeMediaUrl,
        sourceUrl: result.sourceUrl,
        format,
        knownSizeBytes: activeSizeBytes ?? null,
        onStage: (stage) => {
          setAudioStageText(
            stage === 'loading' ? audioCopy.loading : stage === 'extracting' ? audioCopy.extracting : audioCopy.done,
          );
        },
      });
      if (outcome.ok) {
        setAudioSavedSize(outcome.sizeFormatted);
        setAudioStageText(`${audioCopy.done} (${outcome.sizeFormatted})`);
      } else if (outcome.ok === false && outcome.reason === 'no_audio') {
        setAudioDisabled(true);
        setAudioNotice(audioCopy.noAudio);
        setAudioStageText('');
      } else if (outcome.ok === false && outcome.reason === 'too_large') {
        setAudioNotice(audioCopy.tooLarge);
        setAudioStageText('');
      } else {
        setAudioNotice(audioCopy.failed);
        setAudioStageText('');
      }
    } catch {
      setAudioNotice(audioCopy.failed);
      setAudioStageText('');
    } finally {
      setAudioBusy(false);
    }
  };

  const handleDownloadToDevice = async () => {
    setDownloading(true);
    setDownloadError(null);
    setDownloadSuccess(false);

    const ext =
      activeType === 'video'
        ? 'mp4'
        : activeMediaUrl.toLowerCase().includes('.png')
          ? 'png'
          : activeMediaUrl.toLowerCase().includes('.webp')
            ? 'webp'
            : 'jpg';
    const filename = `KikPin.me-pinterest-${activeType === 'video' ? 'video' : 'media'}-${Date.now()}.${ext}`;

    try {
      const response = await fetch(proxyUrl);
      if (!response.ok) {
        throw new Error(locale === 'ar' ? 'تعذّر استلام الملف من المصدر.' : `Proxy responded with ${response.status}`);
      }
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = filename;
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      setTimeout(() => URL.revokeObjectURL(objectUrl), 4000);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3500);
    } catch {
      // Fallback for sandboxed iframe environments
      try {
        window.open(proxyUrl, '_blank', 'noopener,noreferrer');
        setDownloadSuccess(true);
        setTimeout(() => setDownloadSuccess(false), 3500);
      } catch {
        setDownloadError(copy.downloadFailed);
      }
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadCoverJpg = async () => {
    if (!activeThumbUrl) return;
    setDownloading(true);
    setDownloadError(null);
    try {
      const response = await fetch(buildDownloadProxyUrl(activeThumbUrl, 'image'));
      if (!response.ok) throw new Error(copy.coverFetchFailed);
      const bitmap = await createImageBitmap(await response.blob());
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const context = canvas.getContext('2d');
      if (!context) throw new Error(copy.coverPrepareFailed);
      context.drawImage(bitmap, 0, 0);
      bitmap.close();
      const jpgBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error(copy.coverEncodeFailed)), 'image/jpeg', 0.94);
      });
      const objectUrl = URL.createObjectURL(jpgBlob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = `KikPin-cover-${Date.now()}.jpg`;
      anchor.click();
      URL.revokeObjectURL(objectUrl);
    } catch (error) {
      setDownloadError(error instanceof Error ? error.message : copy.coverDownloadFailed);
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadZip = async () => {
    if (!slides || slides.length < 3 || zipBusy) return;
    setZipBusy(true);
    setZipStatus(`${copy.packing} 1/${slides.length}...`);
    setDownloadError(null);
    try {
      const { downloadSlidesAsZip } = await import('../../lib/client/downloadZip');
      const outcome = await downloadSlidesAsZip({
        items: slides.map((slide) => ({
          mediaUrl: slide.mediaUrl,
          type: slide.type,
          format: slide.format,
        })),
        zipName: `kikpin-slides-${Date.now()}.zip`,
        onProgress: (current, total) => {
          setZipStatus(`${copy.packing} ${current}/${total}...`);
        },
      });
      if (!outcome.ok) {
        setZipStatus('');
        setDownloadError(copy.zipFailed);
      } else if (outcome.failedCount > 0) {
        setZipStatus(copy.zipPartial.replace('{ok}', String(outcome.packedCount)).replace('{total}', String(outcome.total)));
      } else {
        setZipStatus(`${copy.zipDone} (${outcome.packedCount}/${outcome.total})`);
      }
    } catch {
      setZipStatus('');
      setDownloadError(copy.zipFailed);
    } finally {
      setZipBusy(false);
    }
  };

  return (
    <section
      aria-label={copy.section}
      data-testid="extraction-result-card"
      className="mt-8 rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7"
    >
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-start">
        {/* Left: HTML5 Video or Image Preview */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#08080A]">
            {activeType === 'video' ? (
              <video
                key={activeMediaUrl}
                src={activeMediaUrl}
                poster={activeThumbUrl || undefined}
                controls
                playsInline
                preload="metadata"
                width="640"
                height="800"
                className="max-h-[520px] w-full bg-black object-contain"
              />
            ) : !imageLoadFailed ? (
              <img
                key={activeMediaUrl}
                src={activeMediaUrl}
                alt={result.title}
                width="736"
                height="736"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageLoadFailed(true)}
                className="max-h-[520px] w-full object-contain bg-[#08080A]"
              />
            ) : (
              <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#1A1A20] to-[#0E0E12] p-6 text-center">
                <ImageIcon className="h-10 w-10 text-zinc-500" aria-hidden="true" />
                <p className="text-sm font-medium text-zinc-300">{result.title}</p>
                <p className="text-xs text-zinc-500">{copy.loadPreview}</p>
              </div>
            )}
          </div>

          {/* Multi-slide selector for Idea Pins */}
          {slides && slides.length > 1 && (
            <div className="mt-3">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                <Layers className="h-3.5 w-3.5 text-[#E60023]" aria-hidden="true" />
                <span className="tabular-nums" dir="auto">{copy.slides} ({slides.length})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {slides.map((slide, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={`${slide.mediaUrl}-${idx}`}
                      type="button"
                      onClick={() => {
                        setSelectedSlideIndex(idx);
                        setImageLoadFailed(false);
                        setAudioDisabled(false);
                        setAudioNotice(null);
                        setAudioStageText('');
                        setAudioSavedSize(null);
                      }}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] ${
                        isActive
                          ? 'border-[#E60023] bg-[#E60023]/15 text-white'
                          : 'border-white/10 bg-[#1B1B21] text-zinc-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {slide.type === 'video' ? (
                        <Film className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <ImageIcon className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span className="tabular-nums">{copy.slide} {idx + 1}</span>
                    </button>
                  );
                })}
              </div>
              {slides.length >= 3 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid="download-all-zip-button"
                    disabled={zipBusy}
                    onClick={() => void handleDownloadZip()}
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-[#E60023]/40 bg-[#E60023]/15 px-4 text-xs font-semibold text-white transition-colors hover:bg-[#E60023]/25 disabled:opacity-60 cursor-pointer"
                  >
                    {zipBusy ? <Loader2 className="size-3.5 animate-spin" aria-hidden="true" /> : <Archive className="size-3.5 text-[#FF7182]" aria-hidden="true" />}
                    <span>{zipBusy ? zipStatus : `${copy.zipAll} (${slides.length})`}</span>
                  </button>
                  {zipStatus && !zipBusy && <p role="status" className="text-xs text-emerald-300">{zipStatus}</p>}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Metadata, Resolution Indicator, and Download Actions */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div>
            {/* Unboxed metadata row with typographic separators (Zero-Pill Discipline) */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-400">
              <span className="text-[#FF4D64] font-semibold">{result.pinType}</span>
              {activeResolution && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-zinc-200" data-testid="detected-resolution">
                    {activeResolution}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{formatShortHost(result.sourceUrl)}</span>
              {result.author && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{locale === 'ar' ? `بواسطة ${result.author}` : `By ${result.author}`}</span>
                </>
              )}
            </div>

            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              {result.title}
            </h2>

            {!activeSlide && sourceVariants.length > 1 && (
              <fieldset className="mt-4">
                <legend className="text-xs font-semibold text-zinc-400">{copy.sourceQuality}</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {sourceVariants.map((variant) => (
                    <button
                      key={variant.url}
                      type="button"
                      aria-pressed={activeMediaUrl === variant.url}
                      onClick={() => setSelectedVariantUrl(variant.url)}
                      className={`min-h-10 rounded-lg border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] ${activeMediaUrl === variant.url ? 'border-[#E60023] bg-[#E60023]/15 text-white' : 'border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/25'}`}
                    >
                      {locale === 'ar' ? 'المصدر ·' : 'Source ·'} {variant.resolution}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {/* Clean hairline specs row */}
            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4 text-sm">
              <div>
                <dt className="text-xs text-zinc-500">{copy.containerFormat}</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-zinc-200">
                  {activeType === 'video' ? 'MP4 (H.264)' : locale === 'ar' ? 'الصورة الأصلية' : 'Original Image'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">{copy.detectedQuality}</dt>
                <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-zinc-200">
                  {activeResolution}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-3">
            {previewPills.length > 0 && (
              <div
                data-testid="media-preview-pills"
                className="flex flex-wrap items-center gap-1.5 text-xs font-mono tabular-nums text-zinc-200"
              >
                {previewPills.map((pill, pillIdx) => (
                  <span key={`${pill}-${pillIdx}`} className="inline-flex items-center gap-1.5">
                    {pillIdx > 0 && <span aria-hidden="true" className="text-zinc-600">•</span>}
                    <span className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5">{pill}</span>
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleDownloadToDevice}
                disabled={downloading}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#E60023] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#CC001F] active:scale-[0.98] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                {downloading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{copy.preparing}</span>
                  </>
                ) : downloadSuccess ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.started}</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.download}</span>
                  </>
                )}
              </button>

              {activeType === 'video' && activeThumbUrl && (
                <button
                  type="button"
                  onClick={handleDownloadCoverJpg}
                  disabled={downloading}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-zinc-100 whitespace-nowrap transition-colors hover:bg-white/10 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] cursor-pointer"
                >
                  <ImageIcon className="size-4" aria-hidden="true" />
                  <span>{copy.downloadCover}</span>
                </button>
              )}

              <a
                href={activeMediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-100 whitespace-nowrap transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{copy.openRaw}</span>
              </a>
            </div>

            {activeType === 'video' && (
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  data-testid="extract-mp3-button"
                  disabled={audioBusy || audioDisabled || knownNoAudio}
                  onClick={() => void handleExtractAudio('mp3')}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-100 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] cursor-pointer"
                >
                  {audioBusy ? (
                    <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                  ) : audioSavedSize ? (
                    <Check className="size-3.5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Music className="size-3.5 text-[#FF7182]" aria-hidden="true" />
                  )}
                  <span>{audioBusy ? audioStageText : audioCopy.extractMp3}</span>
                </button>
                {!audioDisabled && !knownNoAudio && (
                  <button
                    type="button"
                    data-testid="extract-m4a-button"
                    disabled={audioBusy}
                    onClick={() => void handleExtractAudio('m4a')}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white disabled:opacity-50 cursor-pointer"
                  >
                    {audioCopy.extractM4a}
                  </button>
                )}
              </div>
            )}

            {audioStageText && !audioBusy && (
              <p role="status" className="text-xs text-emerald-300">
                {audioStageText}
              </p>
            )}
            {(audioNotice || knownNoAudio) && (
              <p role="status" className="text-xs text-amber-300">
                {audioNotice || audioCopy.noAudio}
              </p>
            )}

            {downloadError && (
              <p role="alert" className="text-xs text-amber-300">
                {downloadError}
              </p>
            )}

            <p className="text-xs text-zinc-500">
{copy.proxy}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
