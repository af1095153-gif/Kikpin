'use client';

import { memo } from 'react';
import { ChevronDown, ClipboardPaste, Globe2 } from 'lucide-react';
import { languages } from '../../lib/i18n.js';

export const Header = memo(function Header({ onPasteAction, actionLabel = 'Paste Link', locale = 'en' }) {
  function changeLanguage(event) {
    const code = event.target.value;
    const destination = languages.find((language) => language.code === code)?.href || (code === 'en' ? '/' : `/${code}`);
    if (locale === 'ar' && code !== 'ar') {
      document.cookie = `kikpin_locale_switch=1; Path=/; Max-Age=10; SameSite=Lax${window.location.protocol === 'https:' ? '; Secure' : ''}`;
    }
    window.location.href = destination;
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
    en: ['Video', 'Images', 'Audio', 'GIFs', 'Idea Pins', 'Tools', 'Extension', 'Blog', 'Compare'],
    es: ['Vídeos', 'Imágenes', 'Audio', 'GIF', 'Idea Pins', 'Herramientas', 'Extensión', 'Blog', 'Comparar'],
    pt: ['Vídeos', 'Imagens', 'Áudio', 'GIFs', 'Idea Pins', 'Ferramentas', 'Extensão', 'Blog', 'Comparar'],
    fr: ['Vidéos', 'Images', 'Audio', 'GIF', 'Idea Pins', 'Outils', 'Extension', 'Blog', 'Comparer'],
    de: ['Videos', 'Bilder', 'Audio', 'GIFs', 'Idea Pins', 'Tools', 'Erweiterung', 'Blog', 'Vergleich'],
    ru: ['Видео', 'Изображения', 'Аудио', 'GIF', 'Пины-идеи', 'Инструменты', 'Расширение', 'Блог', 'Сравнение'],
    hi: ['वीडियो', 'इमेज', 'ऑडियो', 'GIF', 'Idea Pins', 'टूल', 'एक्सटेंशन', 'ब्लॉग', 'तुलना'],
    ar: ['فيديو', 'صور', 'الصوت', 'GIF', 'شرائح Idea Pin', 'الأدوات', 'الإضافة', 'المدونة', 'مقارنة'],
    'hi-Latn': ['Video', 'Images', 'Audio', 'GIFs', 'Idea Pins', 'Tools', 'Extension', 'Blog', 'Compare'],
  };
  const audioHref = locale === 'en'
    ? '/pinterest-audio-downloader'
    : locale === 'hi-Latn'
      ? '/hinglish/pinterest-audio-downloader'
      : `/${locale}/pinterest-audio-downloader`;
  const navItems = [
    ['/pinterest-video-downloader', 'Video'], ['/pinterest-image-downloader', 'Images'],
    [audioHref, 'Audio'], ['/pinterest-gif-downloader', 'GIFs'], ['/pinterest-idea-pin-downloader', 'Idea Pins'],
    ['/tools', 'Tools'], ['/extension', 'Extension'], [locale === 'hi-Latn' ? '/hinglish/blog' : '/blog', 'Blog'], ['/compare', 'Compare'],
  ];
  const labels = navLabels[locale] || navLabels.en;
  const languageLabels = {
    en: 'Choose language', es: 'Elegir idioma', pt: 'Escolher idioma',
    fr: 'Choisir la langue', de: 'Sprache wählen', ru: 'Выбрать язык', hi: 'भाषा चुनें', ar: 'اختيار اللغة', 'hi-Latn': 'Bhasha chunein',
  };
  const languageLabel = languageLabels[locale] || languageLabels.en;

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0B0E]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-2 sm:px-6 lg:h-14 lg:flex-nowrap lg:justify-between lg:gap-4 lg:py-0">
        <a href={locale === 'ar' ? '/ar' : '/'} className="order-1 flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md text-lg font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
          <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-lg bg-[#E60023] text-sm font-extrabold">K</span>
          <span>KikPin</span>
        </a>
        <nav aria-label={({ en: 'Primary navigation', es: 'Navegación principal', pt: 'Navegação principal', fr: 'Navigation principale', de: 'Hauptnavigation', ru: 'Основная навигация', hi: 'मुख्य नेविगेशन', ar: 'التنقل الرئيسي', 'hi-Latn': 'Mukhya navigation' })[locale] || 'Primary navigation'} className="order-3 flex w-full gap-4 overflow-x-auto pb-1 text-xs font-medium text-zinc-400 lg:order-2 lg:w-auto lg:gap-5 lg:overflow-visible lg:pb-0 lg:text-sm">
          {(locale === 'ar' ? [0, 1, 2, 3, 4, 7] : navItems.map((_, index) => index)).map((index) => {
            const [href, fallbackLabel] = navItems[index];
            const finalHref = locale === 'ar' && index !== 2 ? `/ar${href}` : href;
            return <a key={finalHref} href={finalHref} className="shrink-0 whitespace-nowrap hover:text-white">{labels[index] || fallbackLabel}</a>;
          })}
        </nav>
        <div className="order-2 ml-auto flex shrink-0 items-center gap-2 lg:order-3 lg:ml-0">
          <label className="flex h-10 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-xs text-zinc-200 focus-within:ring-2 focus-within:ring-[#E60023]">
            <Globe2 aria-hidden="true" className="size-4 text-[#FF7182]" />
            <span className="sr-only">{languageLabel}</span>
            <select aria-label={languageLabel} value={locale} onChange={changeLanguage} className={`${locale === 'ar' ? 'max-w-[112px]' : locale === 'hi-Latn' ? 'max-w-[96px]' : 'max-w-[74px]'} appearance-none cursor-pointer bg-transparent pr-0.5 text-white outline-none`}>
              {languages.map((language) => <option key={language.code} value={language.code} className="bg-[#141418]">{language.code === 'ar' ? 'العربية' : language.code === 'hi-Latn' ? 'Hinglish' : language.code.toUpperCase()}</option>)}
            </select>
            <ChevronDown aria-hidden="true" className="size-3 text-zinc-500" />
          </label>
          <button type="button" onClick={handlePasteAction} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#E60023] px-3 sm:px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#CC001F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <ClipboardPaste aria-hidden="true" className="size-3.5" />
            <span>{actionLabel}</span>
          </button>
        </div>
      </div>
    </header>
  );
});
