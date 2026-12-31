import { SafeZoneChecker } from '../../../../src/components/creator-tools/SafeZoneChecker';
import { ToolPageFrame } from '../../../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'Pinterest Pin Safe Zone Checker & Feed Crop Preview | KikPin',
  description: 'Preview 2:3 feed cropping and interface overlays on tall Pinterest Pins. Check safe zones for text and faces locally in your browser.',
  alternates: { canonical: 'https://kikpin.me/tools/pinterest-safe-zone-checker' },
  openGraph: { title: 'Pinterest Pin Safe Zone Checker & Feed Crop Preview | KikPin', description: 'Preview 2:3 feed cropping and interface overlays on tall Pinterest Pins. Check safe zones for text and faces locally in your browser.', url: 'https://kikpin.me/tools/pinterest-safe-zone-checker', type: 'website', siteName: 'KikPin', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'Pinterest Pin Safe Zone Checker & Feed Crop Preview | KikPin', description: 'Preview 2:3 feed cropping and interface overlays on tall Pinterest Pins. Check safe zones for text and faces locally in your browser.', images: ['https://kikpin.me/icons/icon-512.png'] },
};

const faqs = [
  [
    'What are the exact Pinterest safe zone margins for a full-screen 9:16 vertical or Idea Pin?',
    'On a 1080 × 1920 (9:16) vertical Pin, keep key text, faces, and logos outside the top 270 px (back/menu bar), left 65 px, right 195 px (Save, Share, and More buttons), and bottom 440 px for Idea ads—or up to the bottom 790 px for organic Pins where titles and descriptions sit.',
  ],
  [
    'Why does Pinterest cut off the bottom of my tall infographic Pin in the feed?',
    "Pinterest crops Pins taller than a 1:2.1 aspect ratio (1000 × 2100 px) in the main feed, showing only the top portion until a user opens the Pin. Use KikPin's Safe Zone Checker to make sure your main headline and visual hook fit cleanly inside the top 2:3 feed view.",
  ],
  [
    'Is the safe zone different for standard 2:3 image Pins vs. 9:16 video or Idea Pins?',
    'Yes. Standard 2:3 image Pins (1000 × 1500 px) display almost cleanly with titles underneath, whereas 9:16 full-screen video and Idea Pins place interactive buttons along the right edge and titles over the bottom area.',
  ],
];

export default function PinterestSafeZoneCheckerPage() {
  return <ToolPageFrame eyebrow="Free Pinterest creator tool" title="Pinterest Pin Safe Zone Checker" description="Preview tall Pin crops and overlay common interface controls before publishing, so important text stays in view." howTo="Upload a Pin image, choose the Pin format, toggle the feed crop line and app UI safe margins, zoom or fit the preview, then download the annotated PNG locally." faqs={faqs}><SafeZoneChecker /></ToolPageFrame>;
}
