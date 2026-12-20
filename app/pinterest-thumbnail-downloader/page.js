import { PinterestThumbnailDownloader } from '../../src/components/PinterestThumbnailDownloader';
import { InfoPageShell } from '../../src/components/InfoPageShell';

export const metadata = {
  title: 'Pinterest Thumbnail Downloader — Video Cover Image JPG | KikPin',
  description: 'Preview and download the cover image exposed by a public Pinterest video Pin as a JPG. Free, in-browser preview with no login.',
  alternates: { canonical: 'https://kikpin.me/pinterest-thumbnail-downloader' },
};

export default function PinterestThumbnailDownloaderPage() {
  return <InfoPageShell eyebrow="Pinterest video cover tool" title="Pinterest Thumbnail & Cover Image Downloader" description="Extract the highest-resolution poster image Pinterest exposes for a public video Pin, preview it, and save a JPG copy."><PinterestThumbnailDownloader /><section className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h2 className="text-lg font-bold text-white">What works and what does not</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">Works when Pinterest provides a public Pin thumbnail. Private, deleted, or restricted Pins and Pins without a visible poster image cannot be processed. The JPG is converted locally in your browser.</p></section></InfoPageShell>;
}
