import type { Metadata } from 'next';
import { cms } from '../../../lib/cms';
import { GlossaryPage } from '../../../src/components/TrustPages';

export const metadata: Metadata = { title: 'Pinterest Media Glossary | KikPin', description: 'Clear definitions for Pinterest media formats, browser permissions, source quality, and KikPin creator tools, with links to relevant pages.', alternates: { canonical: 'https://kikpin.me/glossary' }, openGraph: { title: 'Pinterest Media Glossary | KikPin', description: 'Clear definitions for Pinterest media formats, browser permissions, source quality, and KikPin creator tools, with links to relevant pages.', url: 'https://kikpin.me/glossary', type: 'website', siteName: 'KikPin', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'Pinterest Media Glossary | KikPin', description: 'Clear definitions for Pinterest media formats, browser permissions, source quality, and KikPin creator tools, with links to relevant pages.', images: ['https://kikpin.me/icons/icon-512.png'] } };

export default async function Page() {
  const entries = await cms.getEntries('glossary');
  const terms = entries.filter(({ data }) => data.status === 'published').sort((a, b) => a.title.localeCompare(b.title));
  return <GlossaryPage terms={terms} />;
}
