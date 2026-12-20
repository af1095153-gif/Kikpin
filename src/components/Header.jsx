'use client';

import { memo } from 'react';
import { ChevronDown, ClipboardPaste, Globe2 } from 'lucide-react';
import { languages } from '../../lib/i18n.js';

export const Header = memo(function Header({ onPasteAction, actionLabel = 'Paste Link', locale = 'en' }) {
  function changeLanguage(event) {
    const code = event.target.value;
    window.location.href = code === 'en' ? '/' : `/${code}`;
  }

  async function handlePasteAction() {
    if (onPasteAction) { onPasteAction(); return; }
    const input = document.getElementById('localized-pin-url');
    if (!(input instanceof HTMLInputElement)) return;
    input.focus();
    try {
      const text = (await navigator.clipboard?.readText())?.trim();
      if (!text) return;
      const nativeSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(input, text);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    } catch {
      // The focused input remains available for manual paste when clipboard access is denied.
    }
  }

  const navLabels = {
    en: ['Video', 'Images', 'GIFs', 'Idea Pins', 'Tools', 'Extension', 'Blog', 'Compare'],
    es: ['Vídeos', 'Imágenes', 'GIF', 'Idea Pins', 'Herramientas', 'Extensión', 'Blog', 'Comparar'],
    pt: ['Vídeos', 'Imagens', 'GIFs', 'Idea Pins', 'Ferramentas', 'Extensão', 'Blog', 'Comparar'],
    fr: ['Vidéos', 'Images', 'GIF', 'Idea Pins', 'Outils', 'Extension', 'Blog', 'Comparer'],
    de: ['Videos', 'Bilder', 'GIFs', 'Idea Pins', 'Tools', 'Erweiterung', 'Blog', 'Vergleich'],
    ru: ['Видео', 'Изображения', 'GIF', 'Пины-идеи', 'Инструменты', 'Расширение', 'Блог', 'Сравнение'],
    hi: ['वीडियो', 'इमेज', 'GIF', 'Idea Pins', 'टूल', 'एक्सटेंशन', 'ब्लॉग', 'तुलना'],
  };
  const navItems = [
    ['/pinterest-video-downloader', 'Video'], ['/pinterest-image-downloader', 'Images'],
    ['/pinterest-gif-downloader', 'GIFs'], ['/pinterest-idea-pin-downloader', 'Idea Pins'],
    ['/tools', 'Tools'], ['/extension', 'Extension'], ['/blog', 'Blog'], ['/compare', 'Compare'],
  ];
  const labels = navLabels[locale] || navLabels.en;

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0B0E]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md text-lg font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
          <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-lg bg-[#E60023] text-sm font-extrabold">K</span>
          <span>KikPin</span>
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 text-sm font-medium text-zinc-400 lg:flex">
          {navItems.map(([href], index) => <a key={href} href={href} className="whitespace-nowrap hover:text-white">{labels[index]}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <label className="flex h-10 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-xs text-zinc-200 focus-within:ring-2 focus-within:ring-[#E60023]">
            <Globe2 aria-hidden="true" className="size-4 text-[#FF7182]" />
            <span className="sr-only">Choose language</span>
            <select aria-label="Choose language" value={locale} onChange={changeLanguage} className="max-w-[74px] cursor-pointer bg-transparent text-white outline-none">
              {languages.map((language) => <option key={language.code} value={language.code} className="bg-[#141418]">{language.code.toUpperCase()}</option>)}
            </select>
            <ChevronDown aria-hidden="true" className="size-3 text-zinc-500" />
          </label>
          <button type="button" onClick={handlePasteAction} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#E60023] px-3 sm:px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#CC001F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <ClipboardPaste aria-hidden="true" className="size-3.5" />
            <span>{actionLabel}</span>
          </button>
        </div>
      </div>
      <nav aria-label="Explore pages" className="mx-auto flex max-w-6xl gap-4 overflow-x-auto px-4 pb-2 text-xs font-medium text-zinc-400 lg:hidden sm:px-6">
        {navItems.map(([href], index) => <a key={href} href={href} className="shrink-0 whitespace-nowrap hover:text-white">{labels[index]}</a>)}
      </nav>
    </header>
  );
});
