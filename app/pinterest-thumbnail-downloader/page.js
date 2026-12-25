import { PinterestThumbnailDownloader } from '../../src/components/PinterestThumbnailDownloader';
import { ToolPageFrame } from '../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'Pinterest Thumbnail Downloader — Video Cover Image JPG | KikPin',
  description: 'Preview and download the cover image exposed by a public Pinterest video Pin as a JPG. Free, in-browser preview with no login.',
  alternates: { canonical: 'https://kikpin.me/pinterest-thumbnail-downloader', languages: { en: 'https://kikpin.me/pinterest-thumbnail-downloader', ar: 'https://kikpin.me/ar/pinterest-thumbnail-downloader', 'x-default': 'https://kikpin.me/pinterest-thumbnail-downloader' } },
};

const faqs = [
  [
    'How do I download the cover image or thumbnail from a Pinterest video Pin in HD JPG?',
    "Copy the public Pinterest video Pin URL (either pinterest.com/pin/... or a mobile pin.it/... link), paste it into KikPin's Thumbnail Downloader, and download the original high-resolution JPG poster frame Pinterest serves—cleaner and sharper than taking a mobile screenshot.",
  ],
  [
    'Can I download a thumbnail from a private board, deleted Pin, or non-video image Pin?',
    "No—only public Pins that Pinterest makes accessible can be processed. For standard image Pins, use KikPin's Image Downloader to save the full original image.",
  ],
  [
    'Does saving a Pinterest video thumbnail notify the original creator?',
    'No. Pinterest does not send notifications when someone views or downloads a public Pin thumbnail or video; always respect creator copyright for personal vs. commercial use.',
  ],
];

export default function PinterestThumbnailDownloaderPage() {
  return <ToolPageFrame eyebrow="Pinterest video cover tool" title="Pinterest Thumbnail & Cover Image Downloader" description="Preview the cover image Pinterest exposes for a public video Pin and save a JPG copy." howTo="Paste a public Pinterest or pin.it video link, select Find Pin Cover, preview the real cover image, then save the JPG to your device." faqs={faqs}><PinterestThumbnailDownloader /><section className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h2 className="text-lg font-bold text-white">What works and what does not</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">Works when Pinterest provides a public Pin thumbnail. Private, deleted, or restricted Pins and Pins without a visible poster image cannot be processed. The JPG is converted locally in your browser.</p></section></ToolPageFrame>;
}
