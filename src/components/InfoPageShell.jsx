'use client';

import { Header } from './Header';
import { SiteFooter } from './ToolLinks';

export function InfoPageShell({ eyebrow, title, description, children, showIntro = true, locale = 'en' }) {
  const isHinglish = locale === 'hi-Latn';
  const isArabic = locale === 'ar';
  const actionLabel = isArabic ? 'فتح أداة التنزيل' : isHinglish ? 'Downloader Kholein' : 'Open Downloader';
  const downloaderHref = locale === 'ar' ? '/ar/#downloader' : isHinglish ? '/hinglish#downloader' : '/#downloader';
  return (
    <div lang={isArabic ? 'ar' : isHinglish ? 'hi-Latn' : undefined} dir={isArabic ? 'rtl' : isHinglish ? 'ltr' : undefined} className="min-h-screen bg-[#0B0B0E] text-[#F4F4F6]">
      <Header locale={locale} actionLabel={actionLabel} onPasteAction={() => { window.location.href = downloaderHref; }} />
      <main className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14">{showIntro && <header className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF7182]">{eyebrow}</p><h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h1><p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-400">{description}</p></header>}<div className={`${showIntro ? 'mt-10' : ''} max-w-none space-y-8`}>{children}</div></main>
      <SiteFooter locale={locale} />
    </div>
  );
}
