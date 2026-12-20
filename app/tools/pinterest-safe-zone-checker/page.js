import { SafeZoneChecker } from '../../../src/components/creator-tools/SafeZoneChecker';
import { ToolPageFrame } from '../../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'Pinterest Pin Safe Zone Checker & Feed Crop Preview | KikPin',
  description: 'Preview 2:3 feed cropping and interface overlays on tall Pinterest Pins. Check safe zones for text and faces locally in your browser.',
  alternates: { canonical: 'https://kikpin.me/tools/pinterest-safe-zone-checker' },
};

const faqs = [
  ['What does the feed crop guide show?', 'It marks an approximate 2:3 display cutoff within a tall 1:2.1 Pin canvas so you can keep important details visible.'],
  ['Does the tool upload my Pin image?', 'No. The image is drawn and previewed locally in your browser with Canvas.'],
  ['Can Pinterest layouts vary?', 'Yes. The overlay is a planning reference; actual crop and controls can vary by placement, device, and product updates.'],
];

export default function PinterestSafeZoneCheckerPage() {
  return <ToolPageFrame eyebrow="Free Pinterest creator tool" title="Pinterest Pin Safe Zone Checker" description="Preview tall Pin crops and overlay common interface controls before publishing, so important text stays in view." howTo="Upload a Pin image, toggle the Save button, title, and corner overlays, then check where the approximate feed cutoff crosses your design." faqs={faqs}><SafeZoneChecker /></ToolPageFrame>;
}
