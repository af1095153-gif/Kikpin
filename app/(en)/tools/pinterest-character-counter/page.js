import { CharacterCounter } from '../../../../src/components/creator-tools/CharacterCounter';
import { ToolPageFrame } from '../../../../src/components/creator-tools/ToolPageFrame';

const canonicalUrl = 'https://kikpin.me/tools/pinterest-character-counter';
const title = 'Pinterest Character Counter — 2027 UI & API Limits Guide';
const description =
  'Live Pinterest character counter for Pin titles (100), descriptions (500 UI / 800 API), alt text (500), bio (500), display name (65), and board names (50).';

export const metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    type: 'website',
    siteName: 'KikPin',
    locale: 'en_US',
    images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['https://kikpin.me/icons/icon-512.png'],
  },
};

const faqs = [
  [
    'What are the exact Pinterest character limits in 2027 (UI vs. API)?',
    'Pin titles allow up to 100 characters (~35–40 visible in mobile feeds). Pin descriptions allow 500 characters in Pinterest’s standard web/mobile UI editor and up to 800 characters via the Pinterest API and approved scheduling tools. Alt text allows 500 characters, Profile Bio (About) allows 500 characters (outdated guides still cite 160), Display Name allows 65 characters, and Board Name allows 50 characters.',
  ],
  [
    'Why do some guides say Pinterest Pin descriptions allow 500 characters while others say 800?',
    'Both numbers are real depending on where you publish: creating a Pin manually inside the Pinterest web/app uploader typically caps descriptions at 500 characters, whereas the Pinterest v5 API (used by Tailwind and similar schedulers) accepts up to 800 characters. Aim for 200–480 strong characters if you publish directly on Pinterest.',
  ],
  [
    'Is the Pinterest Profile Bio (About) limit 160 or 500 characters?',
    'It is 500 characters in 2027. Many legacy character-counter tools still show an outdated 160-character bio cap from earlier versions of Pinterest.',
  ],
  [
    'How many characters of a Pinterest Pin title actually show in mobile feeds before cutting off?',
    "Although you can write up to 100 characters, Pinterest feeds often display only the first 35 to 40 characters on mobile screens. Front-load your primary keyword and hook inside that first 40-character window using KikPin's cutoff preview.",
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'KikPin', item: 'https://kikpin.me/' },
        { '@type': 'ListItem', position: 2, name: 'Creator Tools', item: 'https://kikpin.me/tools' },
        { '@type': 'ListItem', position: 3, name: 'Pinterest Character Counter', item: canonicalUrl },
      ],
    },
    {
      '@type': 'WebApplication',
      name: 'Pinterest Character Counter (2027 Limits)',
      url: canonicalUrl,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
    },
  ],
};

export default function PinterestCharacterCounterPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <ToolPageFrame
        eyebrow="Free Pinterest creator tool · Updated for 2027"
        title="Pinterest Character Counter & 2027 Limits (UI vs. API)"
        description="Write Pinterest-ready titles, descriptions, alt text, bios, display names, and board names with live character counts, mobile feed cutoff previews, and accurate 2027 UI-vs-API limits."
        howTo="Type or paste into any of the six fields. Character and word counts update on every keystroke; keep Pin descriptions under 500 characters for the Pinterest web/app UI or up to 800 characters when posting via API schedulers."
        faqs={faqs}
      >
        <CharacterCounter />

        <section aria-labelledby="limits-2027-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
          <h2 id="limits-2027-heading" className="text-xl font-bold text-white">2027 Pinterest Character Limits Reference (UI vs. API)</h2>
          <p className="mt-2 max-w-3xl text-sm text-zinc-400">
            Many competing counters still list an outdated 160-character bio cap or overlook the 500 UI vs. 800 API description difference. Use this verified 2027 table before publishing.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full min-w-[600px] text-left text-sm">
              <caption className="sr-only">2027 Pinterest character limits for UI editor and API</caption>
              <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-zinc-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Field</th>
                  <th scope="col" className="px-4 py-3">Pinterest UI Limit</th>
                  <th scope="col" className="px-4 py-3">API / Scheduler Limit</th>
                  <th scope="col" className="px-4 py-3">Visible in Feed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-zinc-300">
                <tr><th scope="row" className="px-4 py-3 font-semibold text-white">Pin Title</th><td className="px-4 py-3 font-mono text-xs">100 chars</td><td className="px-4 py-3 font-mono text-xs">100 chars</td><td className="px-4 py-3 text-zinc-400">~35–40 chars (mobile)</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-semibold text-white">Pin Description</th><td className="px-4 py-3 font-mono text-xs">500 chars</td><td className="px-4 py-3 font-mono text-xs text-emerald-300">800 chars (API v5)</td><td className="px-4 py-3 text-zinc-400">~50 chars preview</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-semibold text-white">Alt Text</th><td className="px-4 py-3 font-mono text-xs">500 chars</td><td className="px-4 py-3 font-mono text-xs">500 chars</td><td className="px-4 py-3 text-zinc-400">Screen readers / SEO</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-semibold text-white">Profile Bio (About)</th><td className="px-4 py-3 font-mono text-xs text-emerald-300">500 chars</td><td className="px-4 py-3 font-mono text-xs">500 chars</td><td className="px-4 py-3 text-zinc-400">Profile header</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-semibold text-white">Display Name</th><td className="px-4 py-3 font-mono text-xs">65 chars</td><td className="px-4 py-3 font-mono text-xs">65 chars</td><td className="px-4 py-3 text-zinc-400">Profile &amp; attribution</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-semibold text-white">Board Name</th><td className="px-4 py-3 font-mono text-xs">50 chars</td><td className="px-4 py-3 font-mono text-xs">50 chars</td><td className="px-4 py-3 text-zinc-400">Board cards &amp; URL</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </ToolPageFrame>
    </>
  );
}

