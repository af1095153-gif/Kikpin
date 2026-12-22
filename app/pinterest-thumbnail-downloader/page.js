import { PinterestThumbnailDownloader } from '../../src/components/PinterestThumbnailDownloader';
import { ToolPageFrame } from '../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'Pinterest Thumbnail Downloader — Video Cover Image JPG | KikPin',
  description: 'Preview and download the cover image exposed by a public Pinterest video Pin as a JPG. Free, in-browser preview with no login.',
  alternates: { canonical: 'https://kikpin.me/pinterest-thumbnail-downloader', languages: { en: 'https://kikpin.me/pinterest-thumbnail-downloader', ar: 'https://kikpin.me/ar/pinterest-thumbnail-downloader', 'x-default': 'https://kikpin.me/pinterest-thumbnail-downloader' } },
};

const faqs = [
  ['Which Pins work with the thumbnail downloader?', 'It can save a cover image when Pinterest exposes a poster for a public video Pin. Private, deleted, restricted, or poster-less Pins are unavailable.'],
  ['Is the JPG conversion uploaded?', 'No. The source thumbnail is fetched through the existing public Pin resolver, then the JPG conversion is performed locally in your browser.'],
  ['Why is a thumbnail missing?', 'Some Pins do not expose a separate poster image. Try a different public video Pin or use the image downloader if the Pin provides a full image source.'],
  ['Can I download the cover without a play button?', 'KikPin saves the poster image Pinterest exposes, not a screenshot of the video player, so player controls are not captured. If a play icon is part of the source poster itself, it cannot be removed without changing the source image.'],
];

export default function PinterestThumbnailDownloaderPage() {
  return <ToolPageFrame eyebrow="Pinterest video cover tool" title="Pinterest Thumbnail & Cover Image Downloader" description="Preview the cover image Pinterest exposes for a public video Pin and save a JPG copy." howTo="Paste a public Pinterest or pin.it video link, select the available cover image, preview it, then save the JPG to your device." faqs={faqs}><PinterestThumbnailDownloader /><section className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h2 className="text-lg font-bold text-white">What works and what does not</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">Works when Pinterest provides a public Pin thumbnail. Private, deleted, or restricted Pins and Pins without a visible poster image cannot be processed. The JPG is converted locally in your browser.</p></section></ToolPageFrame>;
}
