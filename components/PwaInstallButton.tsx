'use client';

import { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const DISMISS_KEY = 'kikpin_pwa_install_dismissed_v1';

const COPY: Record<string, { install: string; iosTip: string; dismiss: string }> = {
  en: { install: 'Install KikPin App', iosTip: 'Tap Share → Add to Home Screen', dismiss: 'Dismiss install prompt' },
  ru: { install: 'Установить KikPin', iosTip: 'Нажмите «Поделиться» → «На экран „Домой“»', dismiss: 'Скрыть подсказку' },
  es: { install: 'Instalar KikPin', iosTip: 'Toca Compartir → Añadir a pantalla de inicio', dismiss: 'Cerrar aviso' },
  pt: { install: 'Instalar KikPin', iosTip: 'Toque em Compartilhar → Adicionar à Tela de Início', dismiss: 'Fechar aviso' },
  fr: { install: 'Installer KikPin', iosTip: 'Touchez Partager → Sur l’écran d’accueil', dismiss: 'Fermer' },
  de: { install: 'KikPin installieren', iosTip: 'Tippe auf Teilen → Zum Home-Bildschirm', dismiss: 'Schließen' },
  hi: { install: 'KikPin इंस्टॉल करें', iosTip: 'Share → Add to Home Screen टैप करें', dismiss: 'बंद करें' },
  ar: { install: 'تثبيت KikPin', iosTip: 'اضغط مشاركة ← إضافة إلى الشاشة الرئيسية', dismiss: 'إغلاق' },
  'hi-Latn': { install: 'Install KikPin App', iosTip: 'Share → Add to Home Screen tap karein', dismiss: 'Band karein' },
};

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return true;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone)
  );
}

function isIosSafari(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent || '';
  const isIos = /iPad|iPhone|iPod/.test(ua) || (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
  const isOtherBrowser = /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  const isSafari = /Safari/i.test(ua) && !isOtherBrowser;
  return isIos && isSafari;
}

export default function PwaInstallButton({ locale }: { locale?: string }) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosTip, setShowIosTip] = useState(false);
  const [dismissed, setDismissed] = useState(true);
  const [isEmbed, setIsEmbed] = useState(false);
  const [detectedLocale, setDetectedLocale] = useState(locale || 'en');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname.startsWith('/embed')) {
      setIsEmbed(true);
      return;
    }
    if (!locale) {
      const seg = window.location.pathname.split('/')[1] || '';
      const map: Record<string, string> = { ru: 'ru', hi: 'hi', es: 'es', pt: 'pt', fr: 'fr', de: 'de', ar: 'ar', hinglish: 'hi-Latn' };
      setDetectedLocale(map[seg] || 'en');
    }
    if (isStandaloneMode()) return;
    try {
      if (window.sessionStorage.getItem(DISMISS_KEY) === '1') return;
    } catch {
      // Ignore storage access errors.
    }

    setDismissed(false);

    if (isIosSafari()) {
      setShowIosTip(true);
    }

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setShowIosTip(false);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setShowIosTip(false);
      setDismissed(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [locale]);

  if (isEmbed || dismissed || (!deferredPrompt && !showIosTip)) {
    return null;
  }

  const copy = COPY[locale || detectedLocale] || COPY.en;

  const handleDismiss = () => {
    setDismissed(true);
    setDeferredPrompt(null);
    setShowIosTip(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors.
    }
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        handleDismiss();
      } else {
        setDeferredPrompt(null);
      }
    } catch {
      setDeferredPrompt(null);
    }
  };

  return (
    <div
      data-testid="pwa-install-banner"
      className="fixed bottom-5 left-5 z-40 flex max-w-[calc(100vw-6rem)] items-center gap-2 rounded-full border border-white/15 bg-[#141418]/95 px-3 py-2 text-xs text-zinc-100 shadow-lg shadow-black/50 backdrop-blur-md"
      role="region"
      aria-label={copy.install}
    >
      {deferredPrompt ? (
        <button
          type="button"
          onClick={handleInstallClick}
          className="inline-flex min-h-8 items-center gap-2 whitespace-nowrap font-semibold text-white hover:text-[#FF7182] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] cursor-pointer"
        >
          <Download aria-hidden="true" className="size-3.5 shrink-0 text-[#FF7182]" />
          <span>{copy.install}</span>
        </button>
      ) : (
        <span className="inline-flex min-h-8 items-center gap-2 text-zinc-200">
          <Share aria-hidden="true" className="size-3.5 shrink-0 text-[#FF7182]" />
          <span>{copy.iosTip}</span>
        </span>
      )}
      <button
        type="button"
        onClick={handleDismiss}
        aria-label={copy.dismiss}
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] cursor-pointer"
      >
        <X aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  );
}
