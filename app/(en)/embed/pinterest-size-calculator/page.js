import { PinterestSizeCalculator } from '../../../../src/components/creator-tools/PinterestSizeCalculator';

export const metadata = {
  title: '2027 Pinterest Size & Aspect Ratio Calculator (Embed) | KikPin',
  description: 'Embeddable 2027 Pinterest dimensions, aspect ratio, and safe-zone calculator by KikPin.',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://kikpin.me/tools/pinterest-size-guide' },
};

export default function EmbedPinterestSizeCalculatorPage() {
  return (
    <main className="mx-auto max-w-3xl bg-[#0B0B0E] p-3 text-[#F4F4F6] sm:p-4">
      <h1 className="sr-only">2027 Pinterest Size &amp; Aspect Ratio Calculator</h1>
      <PinterestSizeCalculator embedded />
    </main>
  );
}
