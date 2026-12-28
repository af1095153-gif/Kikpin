'use client';

import { useMemo, useState } from 'react';
import { Check, Code2, Copy, Eye, EyeOff, Maximize2 } from 'lucide-react';
import { copyToClipboard } from './clipboard';

export const PIN_SIZE_PRESETS = [
  {
    id: 'standard',
    label: 'Standard Pin',
    width: 1000,
    height: 1500,
    ratio: '2:3',
    category: 'Image',
    formats: 'JPG or PNG',
    maxSize: '20 MB (desktop) / 32 MB (app)',
    safeMargins: { top: 0, right: 0, bottom: 0, left: 0 },
    notes: 'Gold-standard vertical feed format. Displays without aggressive feed cropping.',
  },
  {
    id: 'square',
    label: 'Square Pin',
    width: 1000,
    height: 1000,
    ratio: '1:1',
    category: 'Image / Carousel',
    formats: 'JPG or PNG',
    maxSize: '20 MB per slide',
    safeMargins: { top: 0, right: 0, bottom: 0, left: 0 },
    notes: 'Ideal for product photography and clean multi-slide carousel decks.',
  },
  {
    id: 'long',
    label: 'Long Pin (Infographic)',
    width: 1000,
    height: 2100,
    ratio: '1:2.1',
    category: 'Image',
    formats: 'JPG or PNG',
    maxSize: '20 MB',
    safeMargins: { top: 0, right: 0, bottom: 600, left: 0 },
    notes: 'Maximum recommended vertical height. Anything taller than 1:2.1 crops in the home feed.',
  },
  {
    id: 'video-vertical',
    label: 'Video Pin (9:16)',
    width: 1080,
    height: 1920,
    ratio: '9:16',
    category: 'Video',
    formats: 'MP4, MOV, or M4V (H.264 / H.265)',
    maxSize: '2 GB · 4 sec – 15 min',
    safeMargins: { top: 270, right: 195, bottom: 440, left: 65 },
    notes: 'Full-screen vertical video. Keep text/logos clear of top bar, right icons, and bottom caption.',
  },
  {
    id: 'idea-pin',
    label: 'Idea Pin',
    width: 1080,
    height: 1920,
    ratio: '9:16',
    category: 'Idea / Multi-Page',
    formats: 'MP4/MOV or JPG/PNG',
    maxSize: '20 MB img · 100 MB video (up to 60s)',
    safeMargins: { top: 270, right: 195, bottom: 790, left: 65 },
    notes: 'Organic Idea Pins place title, creator info, and description up to 790 px from the bottom.',
  },
  {
    id: 'video-standard',
    label: 'Standard Video Pin (2:3)',
    width: 1000,
    height: 1500,
    ratio: '2:3',
    category: 'Video',
    formats: 'MP4, MOV, or M4V (H.264)',
    maxSize: '2 GB · 4 sec – 15 min',
    safeMargins: { top: 100, right: 100, bottom: 160, left: 60 },
    notes: 'Compact feed-native video Pin that avoids tall full-screen UI overlap.',
  },
  {
    id: 'profile-photo',
    label: 'Profile Photo',
    width: 400,
    height: 400,
    ratio: '1:1',
    category: 'Profile',
    formats: 'JPG or PNG',
    maxSize: '10 MB (displayed as circle)',
    safeMargins: { top: 40, right: 40, bottom: 40, left: 40 },
    isCircle: true,
    notes: 'Keep logos or faces centered inside the circle crop. Minimum 165×165 px; 400×400+ stays crisp.',
  },
  {
    id: 'board-cover',
    label: 'Board Cover',
    width: 600,
    height: 600,
    ratio: '1:1',
    category: 'Profile',
    formats: 'JPG or PNG',
    maxSize: '20 MB',
    safeMargins: { top: 30, right: 30, bottom: 30, left: 30 },
    notes: 'Clean square cover image for organizing themed Pinterest boards.',
  },
  {
    id: 'profile-cover',
    label: 'Profile Cover Banner',
    width: 1600,
    height: 900,
    ratio: '16:9',
    category: 'Profile',
    formats: 'JPG or PNG',
    maxSize: '20 MB (min 800×450 px)',
    safeMargins: { top: 60, right: 60, bottom: 60, left: 60 },
    notes: 'Landscape banner displayed across the top of your Pinterest profile page.',
  },
];

function gcd(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    [x, y] = [y, x % y];
  }
  return x || 1;
}

function describeRatio(width, height) {
  const safeW = Math.max(1, Math.round(Number(width) || 1000));
  const safeH = Math.max(1, Math.round(Number(height) || 1500));
  const divisor = gcd(safeW, safeH);
  const rw = safeW / divisor;
  const rh = safeH / divisor;
  const decimalHeight = safeH / safeW;
  const exact = rw <= 30 && rh <= 30 ? `${rw}:${rh}` : `1:${decimalHeight.toFixed(2)}`;

  let feedStatus = 'ok';
  let feedLabel = 'Displays cleanly in the home feed';
  let recommendation = 'Sharp, feed-friendly proportions for standard Pinterest delivery.';

  if (decimalHeight > 2.105) {
    feedStatus = 'warn';
    feedLabel = `Tall crop warning (${decimalHeight.toFixed(2)}:1 exceeds 1:2.1)`;
    recommendation = 'Pinterest crops tall Pins past 1:2.1 (e.g. 1000×2100 px) in the feed. Put your headline in the top 2:3 area.';
  } else if (decimalHeight > 1.51) {
    feedStatus = 'info';
    feedLabel = `Extended vertical (${exact}) — taller than 2:3`;
    recommendation = 'Works great for infographics and 9:16 video; keep critical text above the 2:3 feed line.';
  } else if (safeW < 600) {
    feedStatus = 'warn';
    feedLabel = 'Low resolution width (< 600 px)';
    recommendation = 'Export at least 1000 px wide (or 1080 px for 9:16 video) to avoid compression blur.';
  } else if (decimalHeight < 0.5) {
    feedStatus = 'warn';
    feedLabel = 'Very wide landscape ratio';
    recommendation = 'Wide banners work for profile covers (16:9), but vertical 2:3 Pins get much more screen space in feeds.';
  }

  const cropLinePercent = decimalHeight > 1.5 ? (1.5 / decimalHeight) * 100 : null;
  const megapixelCount = ((safeW * safeH) / 1_000_000).toFixed(2);
  const recommended2x3Height = Math.round((safeW * 3) / 2);

  return {
    safeW,
    safeH,
    exact,
    decimalHeight,
    feedStatus,
    feedLabel,
    recommendation,
    cropLinePercent,
    megapixelCount,
    recommended2x3Height,
  };
}

const EMBED_URL = 'https://kikpin.me/embed/pinterest-size-calculator';
const EMBED_SNIPPET = `<iframe src="${EMBED_URL}" title="2027 Pinterest Size & Aspect Ratio Calculator" width="100%" height="580" style="border:0;border-radius:16px;overflow:hidden;max-width:760px;" loading="lazy"></iframe>\n<p style="font-size:12px;margin-top:6px;">Powered by <a href="https://kikpin.me/tools/pinterest-size-guide" target="_blank" rel="noopener">KikPin Pinterest Tools</a></p>`;

const sizeCalcCopy = {
  en: {
    aria: 'Interactive Pinterest size and aspect ratio calculator',
    eyebrowEmbed: '2027 Pinterest Size Calculator',
    eyebrow: 'Choose a 2027 preset or enter custom pixels',
    hideSafe: 'Hide safe zones',
    showSafe: 'Show safe zones',
    width: 'Width (px)',
    height: 'Height (px)',
    ratio: 'Aspect Ratio',
    resolution: 'Resolution',
    ideal2x3: 'Ideal 2:3 Height',
    formatLabel: 'Format:',
    limitLabel: 'Limit:',
    areaLabel: 'Area:',
    copySpecs: 'Copy specs',
    copied: 'Copied!',
    safeLegend: 'Red = UI overlap · Green dashed = safe area',
    safeHidden: 'Safe-zone overlay hidden',
    feedCut: '2:3 feed cut',
    embedFoot: '2027 Pinterest Dimensions Calculator',
    poweredBy: 'Powered by KikPin Pinterest Tools',
    tableTitle: '2027 Pinterest Image, Video & Idea Pin Specs',
    tableSub: 'Quick reference for every Pinterest placement so your Pins stay sharp and uncropped on mobile and desktop.',
    tableCaption: '2027 Pinterest dimensions, aspect ratios, file formats, and limits',
    cols: ['Format', 'Dimensions (px)', 'Ratio', 'File Type', 'Size / Duration'],
    embedTag: 'Free Blog Widget',
    embedTitle: 'Embed This Calculator on Your Blog (Free)',
    embedSub: 'Copy and paste this responsive iframe onto WordPress, Webflow, Notion, Ghost, or any HTML page. Zero tracking, instant load, and automatically kept up to date for 2027 specs.',
    embedBtn: 'Copy Embed Code',
    embedCopied: 'Copied Embed Code!',
    embedPreview: 'Preview the standalone embed:',
    presets: {},
  },
  pt: {
    aria: 'Calculadora interativa de tamanhos e proporções do Pinterest',
    eyebrowEmbed: 'Calculadora de Tamanhos Pinterest 2027',
    eyebrow: 'Escolha um formato de 2027 ou digite os pixels',
    hideSafe: 'Ocultar áreas seguras',
    showSafe: 'Mostrar áreas seguras',
    width: 'Largura (px)',
    height: 'Altura (px)',
    ratio: 'Proporção',
    resolution: 'Resolução',
    ideal2x3: 'Altura ideal 2:3',
    formatLabel: 'Formato:',
    limitLabel: 'Limite:',
    areaLabel: 'Área:',
    copySpecs: 'Copiar medidas',
    copied: 'Copiado!',
    safeLegend: 'Vermelho = interface do app · Verde = área segura',
    safeHidden: 'Sobreposição de área segura oculta',
    feedCut: 'Corte do feed 2:3',
    embedFoot: 'Calculadora de Medidas Pinterest 2027',
    poweredBy: 'Por KikPin Pinterest Tools',
    tableTitle: 'Medidas de Imagem, Vídeo e Capa de Pasta do Pinterest (2027)',
    tableSub: 'Referência rápida de todos os formatos do Pinterest para manter Pins e capas de pasta nítidos no celular e no computador.',
    tableCaption: 'Tamanhos, proporções, formatos e limites do Pinterest em 2027',
    cols: ['Formato', 'Dimensões (px)', 'Proporção', 'Tipo', 'Limite / Duração'],
    embedTag: 'Widget Grátis para Blog',
    embedTitle: 'Incorpore Esta Calculadora no Seu Blog (Grátis)',
    embedSub: 'Copie e cole este iframe responsivo no WordPress, Webflow, Notion ou HTML. Sem rastreamento, carregamento rápido e sempre atualizado para 2027.',
    embedBtn: 'Copiar Código Embed',
    embedCopied: 'Código Copiado!',
    embedPreview: 'Visualizar widget isolado:',
    presets: {
      standard: { label: 'Pin Padrão', notes: 'Formato vertical recomendado para o feed. Exibe sem cortes agressivos.' },
      square: { label: 'Pin Quadrado', notes: 'Ideal para fotos de produto e carrosséis limpos.' },
      long: { label: 'Pin Longo (Infográfico)', notes: 'Altura vertical máxima recomendada. Acima de 1:2.1 o feed corta o rodapé.' },
      'video-vertical': { label: 'Pin de Vídeo (9:16)', notes: 'Vídeo vertical em tela cheia. Mantenha textos fora da barra superior e botões laterais.' },
      'idea-pin': { label: 'Idea Pin / Story', notes: 'Idea Pins orgânicos exibem título e descrição até 790 px da borda inferior.' },
      'video-standard': { label: 'Vídeo Padrão (2:3)', notes: 'Vídeo compacto nativo do feed que evita sobreposição excessiva da interface.' },
      'profile-photo': { label: 'Foto de Perfil', notes: 'Centralize logos ou rostos no recorte circular. Mínimo 165×165 px; 400×400+ fica nítido.' },
      'board-cover': { label: 'Capa de Pasta', notes: 'Imagem quadrada limpa para organizar capas de pastas temáticas no Pinterest (600×600 px).' },
      'profile-cover': { label: 'Capa de Perfil (Banner)', notes: 'Banner horizontal exibido no topo da página de perfil do Pinterest.' },
    },
  },
};

function localizeFeedMessage(metrics, isPt) {
  if (!isPt) return { label: metrics.feedLabel, rec: metrics.recommendation };
  if (metrics.decimalHeight > 2.105) {
    return {
      label: `Aviso de corte vertical (${metrics.decimalHeight.toFixed(2)}:1 excede 1:2.1)`,
      rec: 'O Pinterest corta Pins mais altos que 1:2.1 no feed. Coloque seu título nos 2:3 superiores.',
    };
  }
  if (metrics.decimalHeight > 1.51) {
    return {
      label: `Vertical estendido (${metrics.exact}) — mais alto que 2:3`,
      rec: 'Ótimo para infográficos e vídeos 9:16; mantenha o texto principal acima da linha 2:3.',
    };
  }
  if (metrics.safeW < 600) {
    return {
      label: 'Largura baixa (< 600 px)',
      rec: 'Exporte com pelo menos 1000 px de largura (ou 1080 px para vídeo 9:16) para evitar desfoque.',
    };
  }
  if (metrics.decimalHeight < 0.5) {
    return {
      label: 'Proporção horizontal muito larga',
      rec: 'Funciona bem como capa de perfil (16:9), mas Pins verticais 2:3 ganham mais espaço no feed.',
    };
  }
  return {
    label: 'Exibição limpa no feed inicial',
    rec: 'Proporção nítida e recomendada para exibição padrão no Pinterest.',
  };
}

export function PinterestSizeCalculator({ embedded = false, locale = 'en' }) {
  const isPt = locale === 'pt';
  const ui = sizeCalcCopy[locale] || sizeCalcCopy.en;
  const [presetId, setPresetId] = useState('standard');
  const [widthInput, setWidthInput] = useState('1000');
  const [heightInput, setHeightInput] = useState('1500');
  const [showSafeZone, setShowSafeZone] = useState(true);
  const [embedCopied, setEmbedCopied] = useState(false);
  const [specsCopied, setSpecsCopied] = useState(false);

  const presetLabel = (preset) => ui.presets[preset.id]?.label || preset.label;
  const presetNotes = (preset) => ui.presets[preset.id]?.notes || preset.notes;

  const activePreset = useMemo(
    () => PIN_SIZE_PRESETS.find((item) => item.id === presetId) || null,
    [presetId],
  );

  const metrics = useMemo(
    () => describeRatio(widthInput, heightInput),
    [widthInput, heightInput],
  );
  const feedMsg = localizeFeedMessage(metrics, isPt);

  const selectPreset = (preset) => {
    setPresetId(preset.id);
    setWidthInput(String(preset.width));
    setHeightInput(String(preset.height));
  };

  const handleWidthChange = (val) => {
    setPresetId('custom');
    setWidthInput(val);
  };

  const handleHeightChange = (val) => {
    setPresetId('custom');
    setHeightInput(val);
  };

  const handleCopyEmbed = async () => {
    try {
      await copyToClipboard(EMBED_SNIPPET);
      setEmbedCopied(true);
      window.setTimeout(() => setEmbedCopied(false), 2500);
    } catch {
      setEmbedCopied(false);
    }
  };

  const handleCopySpecs = async () => {
    const label = activePreset ? presetLabel(activePreset) : isPt ? 'Tamanho Personalizado Pinterest' : 'Custom Pinterest Size';
    const summary = `${label}: ${metrics.safeW}×${metrics.safeH} px (${metrics.exact}) — ${feedMsg.label}`;
    try {
      await copyToClipboard(summary);
      setSpecsCopied(true);
      window.setTimeout(() => setSpecsCopied(false), 2200);
    } catch {
      setSpecsCopied(false);
    }
  };

  // Compute safe-zone percentages relative to active canvas
  const previewMargins = useMemo(() => {
    if (activePreset) {
      return {
        top: (activePreset.safeMargins.top / activePreset.height) * 100,
        right: (activePreset.safeMargins.right / activePreset.width) * 100,
        bottom: (activePreset.safeMargins.bottom / activePreset.height) * 100,
        left: (activePreset.safeMargins.left / activePreset.width) * 100,
        hasMargins:
          activePreset.safeMargins.top > 0 ||
          activePreset.safeMargins.right > 0 ||
          activePreset.safeMargins.bottom > 0 ||
          activePreset.safeMargins.left > 0,
      };
    }
    if (metrics.decimalHeight >= 1.7) {
      return {
        top: (270 / 1920) * 100,
        right: (195 / 1080) * 100,
        bottom: (440 / 1920) * 100,
        left: (65 / 1080) * 100,
        hasMargins: true,
      };
    }
    return { top: 0, right: 0, bottom: 0, left: 0, hasMargins: false };
  }, [activePreset, metrics.decimalHeight]);

  // Visual preview box constrained to sensible height so desktop + mobile stay balanced
  const previewAspect = Math.max(0.4, Math.min(2.2, metrics.safeW / metrics.safeH));

  return (
    <div className={embedded ? 'space-y-4' : 'space-y-8'}>
      <section
        aria-label={ui.aria}
        className={`rounded-2xl border border-white/10 bg-[#111114] ${embedded ? 'p-4 sm:p-5' : 'p-5 sm:p-7'}`}
      >
        {/* Preset Selector */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF7182]">
            {embedded ? ui.eyebrowEmbed : ui.eyebrow}
          </p>
          <button
            type="button"
            onClick={() => setShowSafeZone((prev) => !prev)}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
          >
            {showSafeZone ? <EyeOff className="size-3.5" aria-hidden="true" /> : <Eye className="size-3.5" aria-hidden="true" />}
            <span>{showSafeZone ? ui.hideSafe : ui.showSafe}</span>
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {PIN_SIZE_PRESETS.map((preset) => {
            const active = presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => selectPreset(preset)}
                className={`min-h-9 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#E60023] bg-[#E60023]/15 text-white'
                    : 'border-white/10 bg-[#18181D] text-zinc-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {presetLabel(preset)} <span className="ml-1 font-mono text-[11px] text-zinc-400">{preset.ratio}</span>
              </button>
            );
          })}
        </div>

        {/* Main 2-column Calculator + Visual Preview */}
        <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_240px] md:items-start">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <label className="grid gap-1.5 text-xs font-semibold text-zinc-300">
                {ui.width}
                <input
                  type="number"
                  inputMode="numeric"
                  min={50}
                  max={8000}
                  value={widthInput}
                  onChange={(e) => handleWidthChange(e.target.value)}
                  className="min-h-11 rounded-xl border border-white/12 bg-[#0B0B0E] px-3.5 font-mono text-sm text-white focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-zinc-300">
                {ui.height}
                <input
                  type="number"
                  inputMode="numeric"
                  min={50}
                  max={8000}
                  value={heightInput}
                  onChange={(e) => handleHeightChange(e.target.value)}
                  className="min-h-11 rounded-xl border border-white/12 bg-[#0B0B0E] px-3.5 font-mono text-sm text-white focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30"
                />
              </label>
            </div>

            {/* Live Computed Metrics */}
            <dl className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#0B0B0E] p-4 sm:grid-cols-3">
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">{ui.ratio}</dt>
                <dd data-testid="calc-aspect-ratio" className="mt-1 font-mono text-lg font-bold tabular-nums text-white">{metrics.exact}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">{ui.resolution}</dt>
                <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-zinc-100">{metrics.safeW}×{metrics.safeH} px</dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">{ui.ideal2x3}</dt>
                <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-zinc-100">{metrics.recommended2x3Height} px</dd>
              </div>
            </dl>

            {/* Feed Status Callout */}
            <div
              className={`rounded-xl border p-3.5 text-sm ${
                metrics.feedStatus === 'warn'
                  ? 'border-amber-400/35 bg-amber-400/10 text-amber-100'
                  : metrics.feedStatus === 'info'
                    ? 'border-sky-400/35 bg-sky-400/10 text-sky-100'
                    : 'border-emerald-400/35 bg-emerald-400/10 text-emerald-100'
              }`}
            >
              <p className="font-semibold">{feedMsg.label}</p>
              <p className="mt-1 text-xs opacity-90">{activePreset ? presetNotes(activePreset) : feedMsg.rec}</p>
            </div>

            {/* Active Specs Detail */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#141418] px-4 py-3 text-xs text-zinc-300">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span><strong className="text-white">{ui.formatLabel}</strong> {activePreset?.formats || (isPt ? 'JPG, PNG ou MP4' : 'JPG, PNG, or MP4')}</span>
                <span><strong className="text-white">{ui.limitLabel}</strong> {activePreset?.maxSize || (isPt ? '20 MB imagem / 2 GB vídeo' : '20 MB image / 2 GB video')}</span>
                <span><strong className="text-white">{ui.areaLabel}</strong> {metrics.megapixelCount} MP</span>
              </div>
              <button
                type="button"
                onClick={handleCopySpecs}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-white/12 px-2.5 font-semibold text-zinc-100 transition-colors hover:bg-white/10 cursor-pointer"
              >
                {specsCopied ? <Check className="size-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                <span>{specsCopied ? ui.copied : ui.copySpecs}</span>
              </button>
            </div>
          </div>

          {/* Visual Canvas & Safe Zone Preview */}
          <div className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-[#0B0B0E] p-4">
            <div
              className="relative flex w-full max-w-[200px] items-center justify-center overflow-hidden border border-white/20 bg-gradient-to-br from-[#231217] via-[#17171E] to-[#111114]"
              style={{
                aspectRatio: `${previewAspect}`,
                maxHeight: '290px',
                borderRadius: activePreset?.isCircle ? '9999px' : '12px',
              }}
              aria-label={`${metrics.safeW} × ${metrics.safeH} px (${metrics.exact})`}
            >
              {showSafeZone && previewMargins.hasMargins && !activePreset?.isCircle && (
                <>
                  {previewMargins.top > 0 && (
                    <div className="pointer-events-none absolute inset-x-0 top-0 bg-[#E60023]/25" style={{ height: `${previewMargins.top}%` }} />
                  )}
                  {previewMargins.bottom > 0 && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[#E60023]/25" style={{ height: `${previewMargins.bottom}%` }} />
                  )}
                  {previewMargins.left > 0 && (
                    <div className="pointer-events-none absolute inset-y-0 left-0 bg-[#E60023]/20" style={{ width: `${previewMargins.left}%` }} />
                  )}
                  {previewMargins.right > 0 && (
                    <div className="pointer-events-none absolute inset-y-0 right-0 bg-[#E60023]/25" style={{ width: `${previewMargins.right}%` }} />
                  )}
                  <div
                    className="pointer-events-none absolute border border-dashed border-emerald-300/80"
                    style={{
                      top: `${previewMargins.top}%`,
                      right: `${previewMargins.right}%`,
                      bottom: `${previewMargins.bottom}%`,
                      left: `${previewMargins.left}%`,
                    }}
                  />
                </>
              )}

              {showSafeZone && metrics.cropLinePercent && (
                <div
                  className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-amber-300"
                  style={{ top: `${metrics.cropLinePercent}%` }}
                >
                  <span className="absolute right-1 -top-4 rounded bg-amber-400/90 px-1 py-0.5 text-[9px] font-bold text-black">
                    {ui.feedCut}
                  </span>
                </div>
              )}

              <div className="relative z-10 text-center">
                <Maximize2 className="mx-auto size-4 text-white/70" aria-hidden="true" />
                <p className="mt-1 font-mono text-xs font-bold text-white">{metrics.exact}</p>
                <p className="font-mono text-[10px] text-zinc-300">{metrics.safeW}×{metrics.safeH}</p>
              </div>
            </div>
            <p className="text-center text-[11px] text-zinc-500">
              {showSafeZone ? ui.safeLegend : ui.safeHidden}
            </p>
          </div>
        </div>

        {/* Attribution footer inside embed widget */}
        {embedded && (
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
            <span>{ui.embedFoot}</span>
            <a
              href="https://kikpin.me/tools/pinterest-size-guide"
              target="_blank"
              rel="noopener"
              className="font-semibold text-[#FF7182] underline underline-offset-2 hover:text-white"
            >
              {ui.poweredBy}
            </a>
          </div>
        )}
      </section>

      {/* Non-embed: Complete Reference Table + Free Embed Snippet Box */}
      {!embedded && (
        <>
          <section aria-labelledby="specs-table-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
            <h2 id="specs-table-heading" className="text-xl font-bold text-white">{ui.tableTitle}</h2>
            <p className="mt-2 text-sm text-zinc-400">{ui.tableSub}</p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[680px] text-left text-sm">
                <caption className="sr-only">{ui.tableCaption}</caption>
                <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-zinc-400">
                  <tr>
                    {ui.cols.map((col) => (
                      <th key={col} scope="col" className="px-4 py-3">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-zinc-300">
                  {PIN_SIZE_PRESETS.map((preset) => (
                    <tr key={preset.id} className="hover:bg-white/[0.02]">
                      <th scope="row" className="px-4 py-3 font-medium text-white">{presetLabel(preset)}</th>
                      <td className="px-4 py-3 font-mono text-xs tabular-nums">{preset.width}×{preset.height}</td>
                      <td className="px-4 py-3 font-mono text-xs">{preset.ratio}</td>
                      <td className="px-4 py-3 text-xs">{preset.formats}</td>
                      <td className="px-4 py-3 text-xs text-zinc-400">{preset.maxSize}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="embed-calculator-heading" className="rounded-2xl border border-[#E60023]/30 bg-gradient-to-br from-[#1C1114] to-[#111114] p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF7182]">
                  <Code2 className="size-4" aria-hidden="true" /> {ui.embedTag}
                </p>
                <h2 id="embed-calculator-heading" className="mt-2 text-xl font-bold text-white">{ui.embedTitle}</h2>
                <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">{ui.embedSub}</p>
              </div>
              <button
                type="button"
                data-testid="copy-embed-button"
                onClick={handleCopyEmbed}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#E60023] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#CC001F] cursor-pointer"
              >
                {embedCopied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                <span>{embedCopied ? ui.embedCopied : ui.embedBtn}</span>
              </button>
            </div>
            <pre className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#0B0B0E] p-4 font-mono text-xs leading-relaxed text-zinc-300">
              <code>{EMBED_SNIPPET}</code>
            </pre>
            <p className="mt-3 text-xs text-zinc-500">
              {ui.embedPreview}{' '}
              <a href="/embed/pinterest-size-calculator" target="_blank" rel="noopener" className="text-zinc-300 underline underline-offset-2 hover:text-white">
                kikpin.me/embed/pinterest-size-calculator
              </a>
            </p>
          </section>
        </>
      )}
    </div>
  );
}
