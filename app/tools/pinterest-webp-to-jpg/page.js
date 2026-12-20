import { WebpConverter } from '../../../src/components/creator-tools/WebpConverter';
import { ToolPageFrame } from '../../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'Pinterest WebP to JPG & PNG Converter — Local Canvas Tool | KikPin',
  description: 'Convert Pinterest WebP images to JPG or PNG in batches using your browser. Adjust JPG quality; files stay on your device.',
  alternates: { canonical: 'https://kikpin.me/tools/pinterest-webp-to-jpg' },
};

const faqs = [
  ['Are images uploaded?', 'No. Your browser decodes each image and converts it locally with HTML5 Canvas.'],
  ['Can I convert several images at once?', 'Yes. Select multiple WebP files, choose JPG or PNG, and convert them together or one by one.'],
  ['Can I adjust JPG output quality?', 'Yes. Use the quality control before converting; PNG is exported without lossy quality adjustment.'],
];

export default function PinterestWebpConverterPage() {
  return <ToolPageFrame eyebrow="Free Pinterest creator tool" title="Pinterest WebP to JPG & PNG Converter" description="Convert one or more WebP images from Pinterest into compatible JPG or PNG files, right in your browser." howTo="Select WebP images, choose JPG or PNG, set JPG quality if needed, then convert individual files or download the selected batch. No files are sent to KikPin." faqs={faqs}><WebpConverter /></ToolPageFrame>;
}
