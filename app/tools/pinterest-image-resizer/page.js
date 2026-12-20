import { ImageResizer } from '../../../src/components/creator-tools/ImageResizer';
import { ToolPageFrame } from '../../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'Pinterest Image Resizer — Free Pin Size Presets | KikPin',
  description: 'Resize and center-crop an image to Pinterest Standard, Square, Long Pin, or Story/Idea Pin dimensions. Export JPG, WebP, or PNG locally for free.',
  alternates: { canonical: 'https://kikpin.me/tools/pinterest-image-resizer' },
};

const faqs = [
  ['Which Pinterest image sizes are available?', 'Choose Standard Pin (1000 × 1500), Square Pin (1000 × 1000), Long Pin (1000 × 2100), Idea / Story Pin (1080 × 1920), Profile Photo (400 × 400), Board Cover (600 × 600), Profile Banner (1600 × 900), or Custom.'],
  ['How does Crop or Fit mode work?', 'Crop (Fill) lets you set a focal point and fills the selected dimensions. Fit Without Cropping preserves the full image with a blurred or solid-color background.'],
  ['Can I resize a batch?', 'Yes. Select multiple image files and run the batch action; each resized file downloads separately.'],
  ['How does the image fit a different aspect ratio?', 'Crop mode scales the image to cover and uses your focal point; Fit mode keeps the complete image and fills the remaining canvas.'],
  ['Are images uploaded to KikPin?', 'No. The image is decoded, resized, and exported using your browser’s Canvas API. The file remains on your device.'],
];

export default function PinterestImageResizerPage() {
  return <ToolPageFrame eyebrow="Free Pinterest creator tool" title="Pinterest Image Resizer" description="Make a Pin-ready image in a few clicks. Choose from eight exact Pinterest presets, use Crop or Fit mode, and download the result locally." howTo="Choose one image or a batch, pick a Pin size, select Crop (Fill) or Fit Without Cropping, then download JPG, WebP, or PNG files." faqs={faqs}><ImageResizer /><section aria-labelledby="pin-size-cheatsheet" className="mt-10 rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7"><h2 id="pin-size-cheatsheet" className="text-xl font-bold text-white">Pinterest Image Size Cheatsheet</h2><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm"><thead className="text-xs uppercase tracking-wide text-zinc-400"><tr><th className="px-3 py-3">Use</th><th className="px-3 py-3">Dimensions</th><th className="px-3 py-3">Ratio</th></tr></thead><tbody className="divide-y divide-white/10 text-zinc-300">{[['Standard Pin', '1000 × 1500', '2:3'], ['Square Pin', '1000 × 1000', '1:1'], ['Long Pin', '1000 × 2100', '10:21'], ['Idea / Story Pin', '1080 × 1920', '9:16'], ['Profile Photo', '400 × 400', '1:1'], ['Board Cover', '600 × 600', '1:1'], ['Profile Banner', '1600 × 900', '16:9']].map(([use, dimensions, ratio]) => <tr key={use}><th scope="row" className="px-3 py-3 font-medium text-white">{use}</th><td className="px-3 py-3">{dimensions}</td><td className="px-3 py-3">{ratio}</td></tr>)}</tbody></table></div></section></ToolPageFrame>;
}
