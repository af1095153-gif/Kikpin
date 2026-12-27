import { WebpConverter } from '../../../src/components/creator-tools/WebpConverter';
import { ToolPageFrame } from '../../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'Pinterest WebP to JPG & PNG Converter — Local Canvas Tool | KikPin',
  description: 'Convert Pinterest WebP images to JPG or PNG in batches using your browser. Adjust JPG quality; files stay on your device.',
  alternates: { canonical: 'https://kikpin.me/tools/pinterest-webp-to-jpg' },
  openGraph: { url: 'https://kikpin.me/tools/pinterest-webp-to-jpg', type: 'website', siteName: 'KikPin' },
};

const faqs = [
  [
    'Why do images saved from Pinterest download as .webp files instead of .jpg?',
    'Modern websites and CDNs like Pinterest automatically serve smaller WebP files when Chrome, Edge, or Firefox announces WebP support. Your browser saves whichever format the server delivered, so older editors, print kiosks, and upload forms often require converting WebP to JPG or PNG.',
  ],
  [
    'Can I just rename a .webp file extension to .jpg instead of converting it?',
    "No. Renaming a file from .webp to .jpg leaves the internal WebP bytes unchanged, which causes many apps, photo printers, and upload portals to reject it as corrupted. Re-encoding it locally through KikPin's converter creates a genuine JPG or PNG file.",
  ],
  [
    'What happens to transparent backgrounds or animated WebP files when converting to JPG?',
    'Because JPG does not support transparency, KikPin fills transparent areas with a clean white background (choose PNG output if you need to keep transparency). For animated WebP files, converting to JPG or PNG saves the first still frame.',
  ],
  [
    'Is batch WebP to JPG conversion on KikPin private and free?',
    'Yes. All batch conversions run locally in your browser via HTML5 Canvas—zero images are uploaded to any server, and there are no file limits, watermarks, or signups.',
  ],
];

export default function PinterestWebpConverterPage() {
  return <ToolPageFrame eyebrow="Free Pinterest creator tool" title="Pinterest WebP to JPG & PNG Converter" description="Convert one or more WebP images from Pinterest into compatible JPG or PNG files, right in your browser." howTo="Select or drop one or more WebP images, choose JPG or PNG, set JPG quality from 60% to 100%, then download individual files or use Download All. No files are sent to KikPin." faqs={faqs}><WebpConverter /></ToolPageFrame>;
}
