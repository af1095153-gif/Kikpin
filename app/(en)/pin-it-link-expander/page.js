import { PinItLinkExpander } from '../../../src/components/PinItLinkExpander';
import { ToolPageFrame } from '../../../src/components/creator-tools/ToolPageFrame';

const canonicalUrl = 'https://kikpin.me/pin-it-link-expander';
const title = 'pin.it Link Not Working? Free Expander & Redirect Check';
const description =
  'Fix broken or blocked pin.it short links instantly. Expand any Pinterest short URL to reveal its real pinterest.com destination safely without opening it.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: canonicalUrl,
    languages: {
      en: canonicalUrl,
      es: 'https://kikpin.me/es/pin-it-link-expander',
      ru: 'https://kikpin.me/ru/pin-it-link-expander',
      pt: 'https://kikpin.me/pt/pin-it-link-expander',
      fr: 'https://kikpin.me/fr/pin-it-link-expander',
      de: 'https://kikpin.me/de/pin-it-link-expander',
      ar: 'https://kikpin.me/ar/pin-it-link-expander',
      'x-default': canonicalUrl,
    },
  },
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
    'Why is my pin.it short link not working or refusing to open?',
    'Most broken pin.it links fail for one of four reasons: the Pin was deleted or moved to a private/secret board, the Pinterest mobile app hijacked the redirect loop, a regional ISP blocked short redirects, or the copied share message got truncated. Expanding the link above reveals the clean pinterest.com/pin/<id> URL without opening it first.',
  ],
  [
    'What is a pin.it link, and is it safe to open?',
    "pin.it is Pinterest's official URL shortener generated when you tap Share > Copy link in the Pinterest mobile app. A genuine pin.it link always redirects to pinterest.com (or a regional subdomain like uk.pinterest.com or ru.pinterest.com). Always watch out for look-alike domains such as pin-it.co.",
  ],
  [
    'Can I paste a full WhatsApp or share message containing a pin.it link into the expander?',
    'Yes. KikPin automatically extracts the pin.it URL from pasted mobile share text, resolves the full pinterest.com/pin/ address and numeric Pin ID, and lets you send it straight to the Video, Audio, or Image Downloader.',
  ],
  [
    'Does expanding a pin.it link work for regional Pinterest domains?',
    'Yes. Whether the short link resolves to www.pinterest.com, uk.pinterest.com, in.pinterest.com, es.pinterest.com, br.pinterest.com, de.pinterest.com, fr.pinterest.com, or ru.pinterest.com, KikPin normalizes it into a clean canonical Pin URL and numeric Pin ID.',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'KikPin', item: 'https://kikpin.me/' },
        { '@type': 'ListItem', position: 2, name: 'pin.it Link Expander', item: canonicalUrl },
      ],
    },
    {
      '@type': 'WebApplication',
      name: 'pin.it Link Expander & Redirect Checker',
      url: canonicalUrl,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
    },
  ],
};

export default function PinItLinkExpanderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <ToolPageFrame
        eyebrow="Pinterest URL utility · Safe redirect check"
        title="Fix pin.it Links Not Working — Instant Link Expander"
        description="Resolve broken, looped, or suspicious pin.it short links into their real pinterest.com Pin URL and numeric ID safely—without triggering app redirects or opening unknown pages."
        howTo="Paste a pin.it short link (or an entire WhatsApp/SMS share message), click Expand Link, review the canonical Pinterest URL and Pin ID, then copy the clean link or open it directly in KikPin’s Video & Audio Downloader."
        faqs={faqs}
      >
        <PinItLinkExpander />

        <section aria-labelledby="fix-pinit-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
          <h2 id="fix-pinit-heading" className="text-xl font-bold text-white">3-Step Fix When a pin.it Link Won&apos;t Open</h2>
          <ol className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-300 md:grid-cols-3">
            <li className="rounded-xl border border-white/10 bg-black/20 p-4">
              <strong className="text-white">1. Check the exact domain &amp; copy.</strong> Make sure the link starts with <code className="font-mono text-zinc-200">https://pin.it/</code> with no missing trailing characters or extra punctuation from chat apps.
            </li>
            <li className="rounded-xl border border-white/10 bg-black/20 p-4">
              <strong className="text-white">2. Expand it above to bypass app loops.</strong> Mobile browsers sometimes bounce short links between the browser and the Pinterest app. Using the resolved <code className="font-mono text-zinc-200">pinterest.com/pin/…</code> URL opens directly without failing.
            </li>
            <li className="rounded-xl border border-white/10 bg-black/20 p-4">
              <strong className="text-white">3. Confirm the Pin is still public.</strong> If the expander reports &quot;not found&quot; or &quot;private&quot;, the creator deleted the Pin, switched the board to secret, or geo-restricted access in your region.
            </li>
          </ol>
        </section>

        <section aria-labelledby="pinit-limits-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
          <h2 id="pinit-limits-heading" className="text-lg font-bold text-white">Common Reasons pin.it Links Fail</h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full min-w-[540px] text-left text-sm">
              <caption className="sr-only">Common causes and fixes for broken pin.it short links</caption>
              <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-zinc-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Symptom</th>
                  <th scope="col" className="px-4 py-3">Likely Cause</th>
                  <th scope="col" className="px-4 py-3">Quick Fix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-zinc-300">
                <tr>
                  <th scope="row" className="px-4 py-3 font-semibold text-white">Blank page or app loop</th>
                  <td className="px-4 py-3 text-zinc-400">Android/iOS Universal Link interception</td>
                  <td className="px-4 py-3">Expand here and open the full URL in a browser tab</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-semibold text-white">&quot;Not found&quot; or 404</th>
                  <td className="px-4 py-3 text-zinc-400">Deleted Pin, secret board, or truncated share code</td>
                  <td className="px-4 py-3">Ask sender to re-copy link from a public Pin</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-semibold text-white">Blocked on Wi-Fi/ISP</th>
                  <td className="px-4 py-3 text-zinc-400">Shortener domain filtered on office/regional network</td>
                  <td className="px-4 py-3">Use the resolved pinterest.com/pin/ link directly</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-zinc-500">
            Need to save the Pin once expanded? Send it straight to our{' '}
            <a href="/pinterest-video-downloader" className="text-zinc-300 underline underline-offset-2 hover:text-white">Video Downloader</a>,{' '}
            <a href="/pinterest-audio-downloader" className="text-zinc-300 underline underline-offset-2 hover:text-white">Audio/MP3 Downloader</a>, or{' '}
            <a href="/pinterest-thumbnail-downloader" className="text-zinc-300 underline underline-offset-2 hover:text-white">Thumbnail Downloader</a>.
          </p>
        </section>
      </ToolPageFrame>
    </>
  );
}

