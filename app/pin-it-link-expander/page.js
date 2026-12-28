import { PinItLinkExpander } from '../../src/components/PinItLinkExpander';
import { ToolPageFrame } from '../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'pin.it Link Expander — Pinterest URL Unshortener | KikPin',
  description: 'Expand a public pin.it short link into its canonical Pinterest Pin URL, identify the Pin ID, copy the cleaned link, and open it in the downloader.',
  alternates: { canonical: 'https://kikpin.me/pin-it-link-expander', languages: { en: 'https://kikpin.me/pin-it-link-expander', ar: 'https://kikpin.me/ar/pin-it-link-expander', 'x-default': 'https://kikpin.me/pin-it-link-expander' } },
  openGraph: { url: 'https://kikpin.me/pin-it-link-expander', type: 'website', siteName: 'KikPin' },
};

const faqs = [
  [
    'What is a pin.it link, and is it safe to open?',
    "pin.it is Pinterest's official URL shortener generated when you tap Share > Copy link in the Pinterest mobile app. A genuine pin.it link always redirects to pinterest.com (or a regional domain like uk.pinterest.com), though you should always check the destination before visiting external third-party websites linked inside a Pin.",
  ],
  [
    'Why is my pin.it short link not working or saying "not found" when expanded?',
    'Common reasons include a deleted or private/secret-board Pin, an incomplete copy, a look-alike domain (such as pin-it.co), or a link pointing to an entire profile or board instead of a single Pin. Paste the link here to inspect its clean canonical URL and numeric Pin ID.',
  ],
  [
    'Can I paste a full WhatsApp or share message containing a pin.it link into the expander?',
    'Yes. KikPin automatically extracts the pin.it URL from pasted mobile share text, resolves the full pinterest.com/pin/ address and Pin ID, and lets you send it straight to the Video or Image Downloader.',
  ],
];

export default function PinItLinkExpanderPage() {
  return <ToolPageFrame eyebrow="Pinterest URL utility" title="pin.it Link Expander & Pinterest URL Unshortener" description="Resolve a public pin.it share link to its clean Pinterest Pin URL, copy it, or send it to the downloader." howTo="Paste a pin.it short link or a full share message, choose Expand Link, review the resolved Pinterest URL and numeric Pin ID, then copy it or open it in KikPin’s video downloader." faqs={faqs}><PinItLinkExpander /><section className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h2 className="text-lg font-bold text-white">What works and what does not</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">This resolves public Pinterest links to a canonical Pin URL and numeric ID. It cannot reveal private boards or deleted Pins, and profile or board links are reported instead of being treated as a single Pin.</p></section></ToolPageFrame>;
}
