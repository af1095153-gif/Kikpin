import { PinItLinkExpander } from '../../src/components/PinItLinkExpander';
import { ToolPageFrame } from '../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'pin.it Link Expander — Pinterest URL Unshortener | KikPin',
  description: 'Expand a public pin.it short link into its canonical Pinterest Pin URL, identify the Pin ID, copy the cleaned link, and open it in the downloader.',
  alternates: { canonical: 'https://kikpin.me/pin-it-link-expander', languages: { en: 'https://kikpin.me/pin-it-link-expander', ar: 'https://kikpin.me/ar/pin-it-link-expander', 'x-default': 'https://kikpin.me/pin-it-link-expander' } },
};

const faqs = [
  ['What does the link expander return?', 'It resolves a public pin.it share link to the corresponding Pinterest Pin URL so you can copy it or open the downloader.'],
  ['Can it expand private or deleted Pins?', 'No. The tool uses the existing public-Pin resolver and cannot reveal private boards, deleted Pins, or content restricted by Pinterest.'],
  ['Why did a short link fail?', 'Check that the copied URL begins with pin.it and still opens publicly in Pinterest. Expired, malformed, or inaccessible links cannot be resolved.'],
];

export default function PinItLinkExpanderPage() {
  return <ToolPageFrame eyebrow="Pinterest URL utility" title="pin.it Link Expander & Pinterest URL Unshortener" description="Resolve a public pin.it share link to its clean Pinterest Pin URL, copy it, or send it to the downloader." howTo="Paste a pin.it short link into the field, choose Expand, review the resolved Pinterest URL, then copy it or open it in KikPin’s downloader." faqs={faqs}><PinItLinkExpander /><section className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h2 className="text-lg font-bold text-white">What works and what does not</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">This uses KikPin’s public-Pin resolver. It cannot reveal private boards or deleted Pins, and it may require a public source file to be available before returning the canonical URL.</p></section></ToolPageFrame>;
}
