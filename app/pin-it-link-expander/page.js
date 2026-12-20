import { PinItLinkExpander } from '../../src/components/PinItLinkExpander';
import { InfoPageShell } from '../../src/components/InfoPageShell';

export const metadata = {
  title: 'pin.it Link Expander — Pinterest URL Unshortener | KikPin',
  description: 'Expand a public pin.it short link into its canonical Pinterest Pin URL, identify the Pin ID, copy the cleaned link, and open it in the downloader.',
  alternates: { canonical: 'https://kikpin.me/pin-it-link-expander' },
};

export default function PinItLinkExpanderPage() {
  return <InfoPageShell eyebrow="Pinterest URL utility" title="pin.it Link Expander & Pinterest URL Unshortener" description="Resolve a public pin.it short share link to the clean Pinterest Pin URL, copy it, or send it directly to the media downloader."><PinItLinkExpander /><section className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h2 className="text-lg font-bold text-white">What works and what does not</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">This uses KikPin’s public-Pin resolver. It cannot reveal private boards or deleted Pins, and it may require a public source file to be available before returning the canonical URL.</p></section></InfoPageShell>;
}
