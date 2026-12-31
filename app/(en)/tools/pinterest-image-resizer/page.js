import { ImageResizer } from '../../../../src/components/creator-tools/ImageResizer';
import { ToolPageFrame } from '../../../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'Pinterest Image Resizer — Free Pin Size Presets | KikPin',
  description: 'Resize and center-crop an image to Pinterest Standard, Square, Long Pin, or Story/Idea Pin dimensions. Export JPG, WebP, or PNG locally for free.',
  alternates: { canonical: 'https://kikpin.me/tools/pinterest-image-resizer' },
  openGraph: { title: 'Pinterest Image Resizer — Free Pin Size Presets | KikPin', description: 'Resize and center-crop an image to Pinterest Standard, Square, Long Pin, or Story/Idea Pin dimensions. Export JPG, WebP, or PNG locally for free.', url: 'https://kikpin.me/tools/pinterest-image-resizer', type: 'website', siteName: 'KikPin', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'Pinterest Image Resizer — Free Pin Size Presets | KikPin', description: 'Resize and center-crop an image to Pinterest Standard, Square, Long Pin, or Story/Idea Pin dimensions. Export JPG, WebP, or PNG locally for free.', images: ['https://kikpin.me/icons/icon-512.png'] },
};

const faqs = [
  [
    'What is the best Pinterest Pin image size in pixels so my Pin does not get cropped?',
    'Pinterest recommends a 2:3 vertical ratio at 1000 × 1500 pixels for standard Pins. Pins taller than 1:2.1 (1000 × 2100 px) get cut off in the home feed until tapped, while square Pins (1000 × 1000), profile photos (400 × 400 or 800 × 800), board covers (600 × 600), and profile covers (1600 × 900) each use their own preset.',
  ],
  [
    'How do I resize a photo to custom pixel dimensions for Pinterest without stretching it?',
    'Select the Custom preset, enter your exact width and height in pixels, and keep Lock Aspect Ratio enabled or choose Crop to Fill (fills the canvas cleanly by trimming edges) or Fit with Padding (keeps the entire photo visible with a clean background border) instead of Stretch.',
  ],
  [
    'Does resizing a photo in KikPin upload my images to a server or add a watermark?',
    'No. KikPin resizes and exports your photos 100% locally inside your browser using HTML5 Canvas. Your files are never uploaded to KikPin servers, require no login, and never get a watermark added.',
  ],
  [
    'Can resizing a small blurry image to 1000 × 1500 pixels make it sharp HD?',
    'Enlarging a low-resolution photo increases pixel dimensions but cannot invent missing detail. Always start with the highest-resolution original photo you have and preview it before downloading for Pinterest.',
  ],
];

export default function PinterestImageResizerPage() {
  return <ToolPageFrame eyebrow="Free Pinterest creator tool" title="Pinterest Image Resizer" description="Make a Pin-ready image in a few clicks. Choose from eight exact Pinterest presets, use Crop or Fit mode, and download the result locally." howTo="Choose one image or a batch, pick a Pin size, select Crop to Fill, Fit with Padding, or Stretch, then download JPG, WebP, or PNG files." faqs={faqs}><ImageResizer /><section aria-labelledby="pin-size-cheatsheet" className="mt-10 rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7"><h2 id="pin-size-cheatsheet" className="text-xl font-bold text-white">Pinterest Image Size Cheatsheet</h2><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm"><caption className="sr-only">Pinterest Image Size Cheatsheet</caption><thead className="text-xs uppercase tracking-wide text-zinc-400"><tr><th scope="col" className="px-3 py-3">Use</th><th scope="col" className="px-3 py-3">Dimensions</th><th scope="col" className="px-3 py-3">Ratio</th></tr></thead><tbody className="divide-y divide-white/10 text-zinc-300">{[['Standard Pin', '1000 × 1500', '2:3'], ['Square Pin', '1000 × 1000', '1:1'], ['Long Pin', '1000 × 2100', '10:21'], ['Idea / Story Pin', '1080 × 1920', '9:16'], ['Profile Photo', '400 × 400', '1:1'], ['Board Cover', '600 × 600', '1:1'], ['Profile Cover', '1600 × 900', '16:9']].map(([use, dimensions, ratio]) => <tr key={use}><th scope="row" className="px-3 py-3 font-medium text-white">{use}</th><td className="px-3 py-3">{dimensions}</td><td className="px-3 py-3">{ratio}</td></tr>)}</tbody></table></div></section></ToolPageFrame>;
}
