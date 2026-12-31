'use client';

import { useState } from 'react';
import { Archive, ArrowRight, Check, Clipboard, Download, Image as ImageIcon, Loader2, Music, X } from 'lucide-react';
import { formatDurationSeconds, getAudioLabels } from '../../lib/audioLabels.js';
import { validatePinUrlInput } from '../utils/pinterestClient';

const PANEL_EXTRA_LABELS = {
  en: { clear: 'Clear', extracted: 'Extracted media', slide: 'Slide', clipFallback: 'Copy access is restricted. Tap the field and paste manually (Ctrl+V / Cmd+V).', coverDownload: 'Download Cover JPG', coverError: 'Could not download the cover image.', zipAll: 'Download All as ZIP', packing: 'Packing', zipDone: 'ZIP ready', zipPartial: 'Packed {ok}/{total} items. Some slides could not be fetched—save remaining items individually.', zipFailed: 'Could not build ZIP due to source restrictions. Save each item directly below.' },
  ru: { clear: 'Очистить', extracted: 'Извлечённые медиа', slide: 'Слайд', clipFallback: 'Доступ к буферу ограничен. Нажмите в поле и вставьте ссылку вручную (Ctrl+V / Cmd+V).', coverDownload: 'Скачать обложку JPG', coverError: 'Не удалось скачать обложку.', zipAll: 'Скачать всё в ZIP', packing: 'Упаковка', zipDone: 'ZIP готов', zipPartial: 'Упаковано {ok}/{total}. Остальные слайды сохраните отдельно.', zipFailed: 'Не удалось собрать ZIP. Сохраните файлы по отдельности ниже.' },
  es: { clear: 'Limpiar', extracted: 'Contenido extraído', slide: 'Diapositiva', clipFallback: 'Portapapeles restringido. Toca el campo y pega el enlace manualmente.', coverDownload: 'Descargar portada JPG', coverError: 'No se pudo descargar la portada.', zipAll: 'Descargar todo en ZIP', packing: 'Empaquetando', zipDone: 'ZIP listo', zipPartial: 'Empaquetados {ok}/{total}. Guarda los demás elementos por separado.', zipFailed: 'No se pudo crear el ZIP. Descarga cada archivo directamente abajo.' },
  pt: { clear: 'Limpar', extracted: 'Mídia extraída', slide: 'Slide', clipFallback: 'Área de transferência restrita. Toque no campo e cole manualmente.', coverDownload: 'Baixar capa JPG', coverError: 'Não foi possível baixar a capa.', zipAll: 'Baixar tudo em ZIP', packing: 'Compactando', zipDone: 'ZIP pronto', zipPartial: 'Compactados {ok}/{total}. Salve os demais itens separadamente.', zipFailed: 'Não foi possível criar o ZIP. Baixe cada arquivo diretamente abaixo.' },
  fr: { clear: 'Effacer', extracted: 'Médias extraits', slide: 'Diapositive', clipFallback: 'Presse-papiers restreint. Touchez le champ et collez manuellement.', coverDownload: 'Télécharger la couverture JPG', coverError: 'Impossible de télécharger la couverture.', zipAll: 'Tout télécharger en ZIP', packing: 'Archivage', zipDone: 'ZIP prêt', zipPartial: '{ok}/{total} fichiers ajoutés. Enregistrez les autres séparément.', zipFailed: 'Impossible de créer le ZIP. Téléchargez chaque fichier ci-dessous.' },
  de: { clear: 'Löschen', extracted: 'Extrahierte Medien', slide: 'Folie', clipFallback: 'Zwischenablage gesperrt. Tippe ins Feld und füge den Link manuell ein.', coverDownload: 'Cover JPG herunterladen', coverError: 'Cover konnte nicht geladen werden.', zipAll: 'Alle als ZIP laden', packing: 'Packe', zipDone: 'ZIP bereit', zipPartial: '{ok}/{total} Dateien gepackt. Speichere die übrigen einzeln.', zipFailed: 'ZIP konnte nicht erstellt werden. Lade jede Datei einzeln herunter.' },
  hi: { clear: 'साफ़ करें', extracted: 'निकाला गया मीडिया', slide: 'स्लाइड', clipFallback: 'क्लिपबोर्ड एक्सेस सीमित है। बॉक्स में टैप करके लिंक मैन्युअली पेस्ट करें।', coverDownload: 'कवर JPG डाउनलोड करें', coverError: 'कवर इमेज डाउनलोड नहीं हो पाई।', zipAll: 'सभी ZIP में डाउनलोड करें', packing: 'पैक हो रहा है', zipDone: 'ZIP तैयार', zipPartial: '{ok}/{total} फ़ाइलें पैक हुईं। बाकी अलग से सेव करें।', zipFailed: 'ZIP नहीं बन सकी। नीचे से हर फ़ाइल अलग डाउनलोड करें।' },
  'hi-Latn': { clear: 'Clear', extracted: 'Nikale gaye media', slide: 'Slide', clipFallback: 'Clipboard access blocked hai. Box me tap karke link manually paste karein.', coverDownload: 'Download Cover JPG', coverError: 'Cover image download nahi ho payi.', zipAll: 'Download All as ZIP', packing: 'Packing', zipDone: 'ZIP ready', zipPartial: '{ok}/{total} slides pack hue. Baaki alag se download karein.', zipFailed: 'ZIP ban nahi payi. Har slide neeche se direct save karein.' },
  ar: { clear: 'مسح', extracted: 'الوسائط المستخرجة', slide: 'الشريحة', clipFallback: 'الوصول إلى الحافظة مقيّد. اضغط داخل الحقل والصق الرابط يدويًا.', coverDownload: 'تنزيل الغلاف JPG', coverError: 'تعذّر تنزيل صورة الغلاف.', zipAll: 'تنزيل الكل كـ ZIP', packing: 'جارٍ التجميع', zipDone: 'ملف ZIP جاهز', zipPartial: 'تم تجميع {ok}/{total} عناصر. احفظ العناصر المتبقية بشكل منفرد.', zipFailed: 'تعذّر إنشاء ملف ZIP. احفظ كل عنصر مباشرة بالأسفل.' },
};

export function DownloaderPanel({ copy, locale = 'en', audioCallout = null }) {
  const isArabic = locale === 'ar';
  const isHinglish = locale === 'hi-Latn';
  const isRussian = locale === 'ru';
  const audioCopy = getAudioLabels(locale);
  const extraCopy = PANEL_EXTRA_LABELS[locale] || PANEL_EXTRA_LABELS.en;
  const coverLabel = copy.coverDownload || extraCopy.coverDownload;
  const coverErr = copy.coverError || extraCopy.coverError;
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [result, setResult] = useState(null);
  const [coverBusy, setCoverBusy] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);
  const [zipStatus, setZipStatus] = useState('');
  const [audioState, setAudioState] = useState({}); // key -> { busy, status, message, disabled, sizeFormatted }
  const media = result?.slides?.length ? result.slides : result ? [result] : [];

  async function downloadCoverJpg(thumbnailUrl) {
    if (!thumbnailUrl) return;
    setCoverBusy(true);
    setNotice('');
    try {
      const response = await fetch(`/api/download?url=${encodeURIComponent(thumbnailUrl)}&type=image`);
      if (!response.ok) throw new Error(coverErr);
      const bitmap = await createImageBitmap(await response.blob());
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const context = canvas.getContext('2d');
      if (!context) throw new Error(coverErr);
      context.drawImage(bitmap, 0, 0);
      bitmap.close();
      const jpgBlob = await new Promise((resolve, reject) => {
        canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error(coverErr)), 'image/jpeg', 0.94);
      });
      const objectUrl = URL.createObjectURL(jpgBlob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = `KikPin-cover-${Date.now()}.jpg`;
      anchor.click();
      URL.revokeObjectURL(objectUrl);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : coverErr);
    } finally {
      setCoverBusy(false);
    }
  }

  async function handleDownloadZip() {
    if (media.length < 3 || zipBusy) return;
    setZipBusy(true);
    setZipStatus(`${extraCopy.packing} 1/${media.length}...`);
    setNotice('');
    try {
      // Dynamic import strictly on click so JSZip adds 0 KB to initial bundle
      const { downloadSlidesAsZip } = await import('../../lib/client/downloadZip');
      const outcome = await downloadSlidesAsZip({
        items: media.map((item) => ({
          mediaUrl: item.mediaUrl,
          type: item.type || result?.type,
          format: item.format,
        })),
        zipName: `kikpin-slides-${Date.now()}.zip`,
        onProgress: (current, total) => {
          setZipStatus(`${extraCopy.packing} ${current}/${total}...`);
        },
      });
      if (!outcome.ok) {
        setZipStatus('');
        setNotice(extraCopy.zipFailed);
      } else if (outcome.failedCount > 0) {
        setZipStatus(extraCopy.zipPartial.replace('{ok}', String(outcome.packedCount)).replace('{total}', String(outcome.total)));
      } else {
        setZipStatus(`${extraCopy.zipDone} (${outcome.packedCount}/${outcome.total})`);
      }
    } catch {
      setZipStatus('');
      setNotice(extraCopy.zipFailed);
    } finally {
      setZipBusy(false);
    }
  }

  async function handleExtractAudio(item, index, format = 'mp3') {
    const key = `${item.mediaUrl || index}`;
    setAudioState((prev) => ({
      ...prev,
      [key]: { busy: true, status: audioCopy.loading, message: '', disabled: false, sizeFormatted: null },
    }));
    try {
      // Dynamic import strictly on click so 0 KB is added to the initial JS bundle
      const { extractAudioFromVideo } = await import('../../lib/client/extractAudio');
      const outcome = await extractAudioFromVideo({
        mediaUrl: item.mediaUrl,
        sourceUrl: result?.sourceUrl,
        format,
        knownSizeBytes: item.fileSizeBytes ?? result?.fileSizeBytes ?? null,
        onStage: (stage) => {
          setAudioState((prev) => ({
            ...prev,
            [key]: {
              ...prev[key],
              busy: stage !== 'done',
              status: stage === 'loading' ? audioCopy.loading : stage === 'extracting' ? audioCopy.extracting : audioCopy.done,
            },
          }));
        },
      });
      if (outcome.ok) {
        setAudioState((prev) => ({
          ...prev,
          [key]: { busy: false, status: `${audioCopy.done} (${outcome.sizeFormatted})`, message: '', disabled: false, sizeFormatted: outcome.sizeFormatted },
        }));
      } else if (outcome.reason === 'no_audio') {
        setAudioState((prev) => ({
          ...prev,
          [key]: { busy: false, status: '', message: audioCopy.noAudio, disabled: true, sizeFormatted: null },
        }));
      } else if (outcome.reason === 'too_large') {
        setAudioState((prev) => ({
          ...prev,
          [key]: { busy: false, status: '', message: audioCopy.tooLarge, disabled: false, sizeFormatted: null },
        }));
      } else {
        setAudioState((prev) => ({
          ...prev,
          [key]: { busy: false, status: '', message: audioCopy.failed, disabled: false, sizeFormatted: null },
        }));
      }
    } catch {
      setAudioState((prev) => ({
        ...prev,
        [key]: { busy: false, status: '', message: audioCopy.failed, disabled: false, sizeFormatted: null },
      }));
    }
  }

  async function extract(value = url) {
    const rawTarget = (value || '').trim();
    if (!rawTarget) {
      setNotice(copy.error);
      return;
    }
    const validation = validatePinUrlInput(rawTarget);
    if (!validation.valid || !validation.normalized) {
      setNotice(isArabic || isHinglish ? copy.error : validation.error || copy.error);
      return;
    }
    const target = validation.normalized;
    setUrl(target);
    setBusy(true);
    setNotice('');
    setResult(null);
    setAudioState({});
    setZipStatus('');
    try {
      const response = await fetch(`/api/extract?url=${encodeURIComponent(target)}`);
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(isArabic || isHinglish ? copy.error : payload.error || copy.error);
      setResult(payload);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : copy.error);
    } finally {
      setBusy(false);
    }
  }

  async function paste() {
    const inputEl = document.getElementById('localized-pin-url');
    if (!navigator.clipboard || typeof navigator.clipboard.readText !== 'function') {
      setNotice(extraCopy.clipFallback);
      inputEl?.focus();
      return;
    }
    try {
      const text = await navigator.clipboard.readText();
      if (text.trim()) {
        setUrl(text.trim());
        void extract(text);
      } else {
        setNotice(copy.error);
        inputEl?.focus();
      }
    } catch {
      setNotice(extraCopy.clipFallback);
      inputEl?.focus();
    }
  }

  function renderPreviewPills(item) {
    const formatLabel = item.format || result?.format || (item.type === 'video' ? 'MP4' : null);
    const resolutionLabel = item.resolution || result?.resolution || null;
    const sizeLabel = item.fileSizeFormatted ?? (result?.slides?.length ? null : result?.fileSizeFormatted) ?? null;
    const durationLabel = formatDurationSeconds(item.durationSeconds ?? result?.durationSeconds);
    const pills = [formatLabel, resolutionLabel, sizeLabel, durationLabel].filter(Boolean);
    if (!pills.length) return null;
    return (
      <div
        data-testid="media-preview-pills"
        className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono tabular-nums text-zinc-200"
      >
        {pills.map((pill, pillIdx) => (
          <span key={`${pill}-${pillIdx}`} className="inline-flex items-center gap-1.5">
            {pillIdx > 0 && <span aria-hidden="true" className="text-zinc-600">•</span>}
            <span className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5">{pill}</span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <section id="downloader" aria-labelledby="localized-hero-heading" className="max-w-4xl">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF7182]">{copy.eyebrow}</p>
      <h1 id="localized-hero-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-white text-balance sm:text-5xl">{copy.h1}</h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">{copy.subtitle}</p>
      {audioCallout && (
        <div className="mt-5 inline-flex max-w-3xl items-center gap-2.5 rounded-xl border border-[#E60023]/30 bg-[#E60023]/10 px-4 py-2.5 text-xs font-medium text-rose-100 sm:text-sm">
          <Music aria-hidden="true" className="size-4 shrink-0 text-[#FF7182]" />
          <span>{audioCallout}</span>
        </div>
      )}
      <form className="mt-8 rounded-2xl border border-white/10 bg-[#141418] p-2.5 sm:flex sm:items-center sm:gap-2" onSubmit={(event) => { event.preventDefault(); void extract(); }}>
        <label htmlFor="localized-pin-url" className="sr-only">{copy.placeholder}</label>
        <div className="relative flex flex-1 items-center">
          <input id="localized-pin-url" type="text" dir={isArabic ? 'ltr' : undefined} inputMode="url" autoComplete="off" spellCheck={false} value={url} onChange={(event) => setUrl(event.target.value)} placeholder={copy.placeholder} className="min-h-12 w-full rounded-xl bg-transparent px-4 pr-10 font-mono text-sm text-white placeholder:text-zinc-500 focus:outline-none" />
          {url && (
            <button type="button" onClick={() => { setUrl(''); setNotice(''); }} aria-label={extraCopy.clear} className="absolute right-1.5 flex size-9 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer">
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
        <div className="mt-2 flex gap-2 sm:mt-0">
          <button type="button" onClick={paste} disabled={busy} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-zinc-200 hover:bg-white/10 disabled:opacity-50 sm:flex-none cursor-pointer"><Clipboard aria-hidden="true" className="size-4" />{copy.paste}</button>
          <button type="submit" disabled={busy} className="inline-flex min-h-12 flex-[1.4] items-center justify-center gap-2 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#c9001f] disabled:opacity-60 sm:flex-none cursor-pointer">{busy ? copy.loading : copy.extract}<ArrowRight aria-hidden="true" className="size-4" /></button>
        </div>
      </form>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500"><span>{copy.sample}</span><button type="button" disabled={busy} onClick={() => void extract('https://www.pinterest.com/pin/368450813289448972/')} className="rounded-full border border-white/10 px-3 py-1.5 text-zinc-300 hover:border-white/25 hover:text-white cursor-pointer">{copy.sampleVideo}</button><button type="button" disabled={busy} onClick={() => void extract('https://www.pinterest.com/pin/368450813289143069/')} className="rounded-full border border-white/10 px-3 py-1.5 text-zinc-300 hover:border-white/25 hover:text-white cursor-pointer">{copy.sampleImage}</button></div>
      {notice && <p role="alert" className="mt-3 text-sm text-amber-300">{notice}</p>}
      {busy && <p role="status" className="mt-5 rounded-xl border border-white/10 bg-[#141418] p-4 text-sm text-zinc-300">{copy.loading}</p>}
      {result && (
        <section aria-label={extraCopy.extracted} className="mt-6 rounded-2xl border border-white/10 bg-[#141418] p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#FF7182]">
                {result.pinType || 'Pinterest'}
                {result.resolution ? ` · ${result.resolution}` : ''}
              </p>
              <h2 className="mt-2 text-xl font-bold text-white">{result.title || extraCopy.extracted}</h2>
            </div>
            {media.length >= 3 && (
              <div className="flex flex-col items-end gap-1.5">
                <button
                  type="button"
                  data-testid="download-all-zip-button"
                  disabled={zipBusy}
                  onClick={() => void handleDownloadZip()}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#E60023]/40 bg-[#E60023]/15 px-4 text-xs font-semibold text-white transition-colors hover:bg-[#E60023]/25 disabled:opacity-60 cursor-pointer"
                >
                  {zipBusy ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : <Archive aria-hidden="true" className="size-4 text-[#FF7182]" />}
                  <span>{zipBusy ? zipStatus : `${extraCopy.zipAll} (${media.length})`}</span>
                </button>
                {zipStatus && !zipBusy && <p role="status" className="text-xs text-emerald-300">{zipStatus}</p>}
              </div>
            )}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {media.map((item, index) => {
              const itemKey = `${item.mediaUrl || index}`;
              const aState = audioState[itemKey] || {};
              const isVideoItem = (item.type || result.type) === 'video';
              const knownNoAudio = item.hasAudio === false || (media.length === 1 && result.hasAudio === false);
              return (
                <article key={itemKey} className="overflow-hidden rounded-xl border border-white/10 bg-black/20">
                  <div className="flex aspect-video items-center justify-center bg-black">
                    {isVideoItem ? (
                      <video controls playsInline preload="metadata" poster={item.thumbnailUrl || undefined} src={item.mediaUrl} className="max-h-[420px] w-full" />
                    ) : (
                      <img src={item.thumbnailUrl || item.mediaUrl} alt={result.title || (isArabic ? `وسائط Pinterest ${index + 1}` : isRussian ? `Медиа Pinterest ${index + 1}` : `Pinterest media ${index + 1}`)} width="736" height="736" loading="lazy" decoding="async" className="max-h-[420px] w-full object-contain" />
                    )}
                  </div>
                  <div className="space-y-3 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {renderPreviewPills(item)}
                      {media.length > 1 && <span className="text-xs text-zinc-400">{isArabic ? `الشريحة ${index + 1}` : isRussian ? `Слайд ${index + 1}` : `${extraCopy.slide} ${index + 1}`}</span>}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a href={`/api/download?url=${encodeURIComponent(item.mediaUrl)}&type=${encodeURIComponent(item.type || result.type || '')}`} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#E60023] px-3 text-sm font-semibold text-white hover:bg-[#c9001f]">
                        <Download aria-hidden="true" className="size-4" />
                        {copy.download}
                      </a>
                      {isVideoItem && item.thumbnailUrl && (
                        <button type="button" data-testid="download-cover-jpg-button" onClick={() => void downloadCoverJpg(item.thumbnailUrl)} disabled={coverBusy} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3 text-xs font-semibold text-zinc-100 hover:bg-white/10 disabled:opacity-50 cursor-pointer">
                          <ImageIcon aria-hidden="true" className="size-3.5" />
                          <span>{coverLabel}</span>
                        </button>
                      )}
                      {isVideoItem && (
                        <>
                          <button
                            type="button"
                            data-testid="extract-mp3-button"
                            disabled={aState.busy || aState.disabled || knownNoAudio}
                            onClick={() => void handleExtractAudio(item, index, 'mp3')}
                            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3 text-xs font-semibold text-zinc-100 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                          >
                            {aState.busy ? <Loader2 aria-hidden="true" className="size-3.5 animate-spin" /> : aState.sizeFormatted ? <Check aria-hidden="true" className="size-3.5 text-emerald-400" /> : <Music aria-hidden="true" className="size-3.5 text-[#FF7182]" />}
                            <span>{aState.busy ? aState.status : audioCopy.extractMp3}</span>
                          </button>
                          {!aState.disabled && !knownNoAudio && (
                            <button
                              type="button"
                              data-testid="extract-m4a-button"
                              disabled={aState.busy}
                              onClick={() => void handleExtractAudio(item, index, 'm4a')}
                              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/10 px-2.5 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white disabled:opacity-50 cursor-pointer"
                            >
                              <span>{audioCopy.extractM4a}</span>
                            </button>
                          )}
                        </>
                      )}
                    </div>
                    {aState.status && !aState.busy && <p role="status" className="text-xs text-emerald-300">{aState.status}</p>}
                    {(aState.message || knownNoAudio) && <p role="status" className="text-xs text-amber-300">{aState.message || audioCopy.noAudio}</p>}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </section>
  );
}
