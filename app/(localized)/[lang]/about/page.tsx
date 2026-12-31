import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AboutPage } from '../../../../src/components/AboutPage';
import { aboutMetadata } from '../../../../src/aboutMetadata.ts';
import { ABOUT_LOCALES, aboutCopy } from '../../../../src/aboutContent';

export function generateStaticParams() {
  return ABOUT_LOCALES.filter((lang) => lang !== 'hi-Latn').map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!aboutCopy[lang] || lang === 'hi-Latn') return {};
  return aboutMetadata(lang);
}

export default async function LocalizedAboutRoute({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!aboutCopy[lang] || lang === 'hi-Latn') notFound();
  return <AboutPage locale={lang} />;
}
