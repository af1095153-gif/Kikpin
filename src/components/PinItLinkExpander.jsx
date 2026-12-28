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
    copied: 'تم النسخ!',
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
  es: {
    section: 'Expansor de enlaces pin.it',
    input: 'Enlace de Pinterest o pin.it',
    placeholder: 'https://pin.it/... o pinterest.com/pin/...',
    button: 'Expandir enlace',
    busy: 'Resolviendo…',
    help: 'Resuelve enlaces públicos de Pinterest a través de KikPin sin extraer archivos. Puedes pegar un mensaje completo; el enlace pin.it se detecta automáticamente.',
    id: 'ID del Pin',
    cleanUrl: 'URL limpia de Pinterest',
    copied: '¡Copiado!',
    copy: 'Copiar URL completa',
    open: 'Abrir en el descargador',
    invalid: 'Introduce un enlace de Pinterest o pin.it.',
    notPinterest: 'Solo se admiten enlaces de Pinterest (pinterest.com o pin.it).',
    failed: 'No se pudo resolver este Pin público.',
    notAPin: 'Este enlace apunta a un perfil, tablero o página de inicio, no a un único Pin.',
    notFound: 'No se encontró este Pin. Puede estar eliminado, privado o haber caducado el enlace pin.it.',
    privatePin: 'Este Pin es privado o está restringido. Solo se expanden Pines públicos.',
    missingId: 'La página resuelta no contiene un ID numérico de Pin válido.',
    rateLimit: 'Pinterest limitó temporalmente las solicitudes. Espera un momento e inténtalo de nuevo.',
    upstream: 'No se pudo conectar con Pinterest en este momento. Inténtalo de nuevo.',
    timeout: 'Pinterest tardó demasiado en responder. Inténtalo de nuevo.',
    copyError: 'Portapapeles no disponible. Selecciona la URL y cópiala manualmente.',
    expansionError: 'Error al expandir el enlace.',
  },
  ru: {
    section: 'Расширитель ссылок pin.it',
    input: 'Ссылка Pinterest или pin.it',
    placeholder: 'https://pin.it/... или ru.pinterest.com/pin/...',
    button: 'Раскрыть ссылку',
    busy: 'Проверяем…',
    help: 'Раскрывает публичные ссылки pin.it через KikPin без скачивания файлов. Можно вставить весь текст сообщения — ссылка извлечётся автоматически.',
    id: 'ID пина',
    cleanUrl: 'Полный URL Pinterest',
    copied: 'Скопировано!',
    copy: 'Скопировать URL',
    open: 'Открыть в загрузчике',
    invalid: 'Введите ссылку Pinterest или pin.it.',
    notPinterest: 'Поддерживаются только ссылки Pinterest (pinterest.com, ru.pinterest.com или pin.it).',
    failed: 'Не удалось раскрыть этот публичный пин.',
    notAPin: 'Ссылка ведёт на профиль, доску или главную страницу, а не на отдельный пин.',
    notFound: 'Пин не найден: возможно, он удалён, закрыт или срок действия pin.it истёк.',
    privatePin: 'Этот пин приватный или ограничен. Раскрываются только публичные пины.',
    missingId: 'В ответе Pinterest не найден числовой ID пина.',
    rateLimit: 'Pinterest временно ограничил запросы. Подождите немного и повторите.',
    upstream: 'Не удалось подключиться к Pinterest. Проверьте ссылку и попробуйте снова.',
    timeout: 'Pinterest слишком долго отвечает. Попробуйте ещё раз.',
    copyError: 'Доступ к буферу ограничен. Выделите и скопируйте ссылку вручную.',
    expansionError: 'Не удалось раскрыть ссылку.',
  },
  pt: {
    section: 'Expansor de link pin.it',
    input: 'Link do Pinterest ou pin.it',
    placeholder: 'https://pin.it/... ou br.pinterest.com/pin/...',
    button: 'Expandir link',
    busy: 'Resolvendo…',
    help: 'Resolve links públicos do Pinterest sem baixar arquivos. Você pode colar a mensagem inteira compartilhada; o link pin.it é extraído automaticamente.',
    id: 'ID do Pin',
    cleanUrl: 'URL limpa do Pinterest',
    copied: 'Copiado!',
    copy: 'Copiar URL completa',
    open: 'Abrir no baixador',
    invalid: 'Insira um link do Pinterest ou pin.it.',
    notPinterest: 'Apenas links do Pinterest (pinterest.com ou pin.it) são aceitos.',
    failed: 'Não foi possível resolver este Pin público.',
    notAPin: 'Este link leva a um perfil, pasta ou página inicial, não a um único Pin.',
    notFound: 'Pin não encontrado. Pode ter sido excluído, tornado privado ou o link pin.it expirou.',
    privatePin: 'Este Pin é privado ou restrito. Apenas Pins públicos podem ser expandidos.',
    missingId: 'A página resolvida não contém um ID numérico válido.',
    rateLimit: 'O Pinterest limitou as requisições temporariamente. Tente novamente em instantes.',
    upstream: 'Não foi possível acessar o Pinterest agora. Tente novamente.',
    timeout: 'O Pinterest demorou muito para responder. Tente novamente.',
    copyError: 'Área de transferência indisponível. Selecione e copie manualmente.',
    expansionError: 'Falha ao expandir o link.',
  },
  fr: {
    section: 'Développeur de lien pin.it',
    input: 'Lien Pinterest ou pin.it',
    placeholder: 'https://pin.it/... ou fr.pinterest.com/pin/...',
    button: 'Développer le lien',
    busy: 'Résolution…',
    help: 'Résout les liens publics Pinterest sans extraire les fichiers. Vous pouvez coller le message de partage complet ; le lien pin.it est détecté automatiquement.',
    id: 'ID du Pin',
    cleanUrl: 'URL Pinterest complète',
    copied: 'Copié !',
    copy: 'Copier l’URL complète',
    open: 'Ouvrir dans le téléchargeur',
    invalid: 'Saisissez un lien Pinterest ou pin.it.',
    notPinterest: 'Seuls les liens Pinterest (pinterest.com ou pin.it) sont pris en charge.',
    failed: 'Impossible de résoudre ce Pin public.',
    notAPin: 'Ce lien mène vers un profil, un tableau ou l’accueil, et non vers un Pin unique.',
    notFound: 'Pin introuvable. Il est peut-être supprimé, privé ou le lien pin.it a expiré.',
    privatePin: 'Ce Pin est privé ou restreint. Seuls les Pins publics peuvent être résolus.',
    missingId: 'La page résolue ne contient pas d’ID numérique de Pin valide.',
    rateLimit: 'Pinterest a temporairement limité les requêtes. Réessayez dans un instant.',
    upstream: 'Impossible de joindre Pinterest pour le moment. Réessayez.',
    timeout: 'Pinterest a mis trop de temps à répondre. Réessayez.',
    copyError: 'Presse-papiers indisponible. Sélectionnez et copiez l’URL manuellement.',
    expansionError: 'Échec de la résolution du lien.',
  },
  de: {
    section: 'pin.it-Link-Expander',
    input: 'Pinterest- oder pin.it-Link',
    placeholder: 'https://pin.it/... oder de.pinterest.com/pin/...',
    button: 'Link auflösen',
    busy: 'Wird aufgelöst…',
    help: 'Löst öffentliche Pinterest-Kurzlinks ohne Medien-Download auf. Du kannst eine komplette Teilen-Nachricht einfügen; der pin.it-Link wird automatisch erkannt.',
    id: 'Pin-ID',
    cleanUrl: 'Bereinigte Pinterest-URL',
    copied: 'Kopiert!',
    copy: 'Vollständige URL kopieren',
    open: 'Im Downloader öffnen',
    invalid: 'Gib einen Pinterest- oder pin.it-Link ein.',
    notPinterest: 'Es werden nur Pinterest-Links (pinterest.com oder pin.it) unterstützt.',
    failed: 'Dieser öffentliche Pin konnte nicht aufgelöst werden.',
    notAPin: 'Dieser Link zeigt auf ein Profil, eine Pinnwand oder die Startseite – nicht auf einen einzelnen Pin.',
    notFound: 'Pin nicht gefunden. Er wurde möglicherweise gelöscht, auf privat gestellt oder der pin.it-Link ist abgelaufen.',
    privatePin: 'Dieser Pin ist privat oder eingeschränkt. Nur öffentliche Pins sind abrufbar.',
    missingId: 'Die aufgelöste Seite enthält keine gültige numerische Pin-ID.',
    rateLimit: 'Pinterest hat Anfragen vorübergehend begrenzt. Bitte warte kurz und versuche es erneut.',
    upstream: 'Pinterest konnte gerade nicht erreicht werden. Bitte erneut versuchen.',
    timeout: 'Pinterest hat zu lange gebraucht. Bitte erneut versuchen.',
    copyError: 'Zwischenablage nicht verfügbar. URL bitte manuell kopieren.',
    expansionError: 'Link-Auflösung fehlgeschlagen.',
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
            <a href={`${isArabic ? '/ar/pinterest-video-downloader' : locale === 'en' ? '/pinterest-video-downloader' : `/${locale}`}?url=${encodeURIComponent(resolvedUrl)}`} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#E60023] px-3 text-xs font-semibold text-white hover:bg-[#CC001F]">
              {copy.open} <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
    </section>
  );
}
