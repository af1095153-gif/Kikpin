import { ColorPaletteGenerator } from '../../../../src/components/creator-tools/ColorPaletteGenerator';
import { ToolPageFrame } from '../../../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'Pinterest Color Palette Generator — Extract Colors Free | KikPin',
  description: 'Extract five prominent colors from any Pin or photo in your browser. Copy HEX and RGB codes instantly—no upload, login, or API required.',
  alternates: {
    canonical: 'https://kikpin.me/tools/pinterest-color-palette-generator',
    languages: {
      en: 'https://kikpin.me/tools/pinterest-color-palette-generator',
      fr: 'https://kikpin.me/fr/tools/pinterest-color-palette-generator',
      'x-default': 'https://kikpin.me/tools/pinterest-color-palette-generator',
    },
  },
  openGraph: { title: 'Pinterest Color Palette Generator — Extract Colors Free | KikPin', description: 'Extract five prominent colors from any Pin or photo in your browser. Copy HEX and RGB codes instantly—no upload, login, or API required.', url: 'https://kikpin.me/tools/pinterest-color-palette-generator', type: 'website', siteName: 'KikPin', locale: 'en_US', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'Pinterest Color Palette Generator — Extract Colors Free | KikPin', description: 'Extract five prominent colors from any Pin or photo in your browser. Copy HEX and RGB codes instantly—no upload, login, or API required.', images: ['https://kikpin.me/icons/icon-512.png'] },
};

const faqs = [
  [
    'How do I extract exact HEX and RGB color codes from a Pinterest Pin or photo?',
    "Select any JPG, PNG, or WebP image from your device in KikPin's Color Palette Generator. Your browser analyzes the image locally and displays its five most prominent colors with one-click Copy HEX and Copy RGB buttons.",
  ],
  [
    'Why should Pinterest creators extract a 5-color palette from top-performing Pins?',
    'Using consistent brand HEX colors across Pin templates, text overlays, and board covers makes your Pins instantly recognizable in crowded feeds and speeds up designing in Canva, Figma, or CSS.',
  ],
  [
    'Are my photos uploaded to a server when generating a color palette?',
    'No. Color extraction runs entirely on your device using local HTML5 Canvas pixel sampling, so unpublished drafts and client photos stay completely private.',
  ],
  [
    'Which image formats work best for pulling accurate Pin colors?',
    'Standard PNG, JPG, and WebP files work cleanly. For flat graphics or logos, PNG avoids JPEG compression artifacts around sharp edges, giving cleaner dominant HEX codes. For lifestyle photos, save the original resolution Pin image first instead of taking a screenshot.',
  ],
  [
    'How do I build a high-contrast Pin palette that stays readable on mobile?',
    'Pick one dark shade or deep neutral from the extracted swatches for headline text, one light tint for clean text boxes, and one accent color reserved strictly for call-to-action pills or key numbers. That 60-30-10 split keeps text legible on small smartphone screens.',
  ],
  [
    'Can I copy all five extracted HEX codes at once into Canva or CSS?',
    'Yes. Use the Copy All Palette button right below the swatches to grab every HEX value in one step, then paste the codes straight into your Canva Brand Kit, Figma color styles, or CSS custom properties.',
  ],
];

export default function PinterestColorPaletteGeneratorPage() {
  return (
    <ToolPageFrame
      eyebrow="Free Pinterest creator tool"
      title="Pinterest Color Palette Generator"
      description="Discover a Pin’s color story in seconds. Extract five distinct dominant colors from a photo and copy each swatch as HEX or RGB—100% locally in your browser."
      howTo="Drop a Pin image or photo into the upload area, or choose it from your device. Your browser samples the pixels locally and outputs five dominant swatches right away. Click any swatch to copy its HEX or RGB code, or use Copy All Palette to export the full five-color set."
      faqs={faqs}
    >
      <ColorPaletteGenerator />

      <section aria-labelledby="palette-workflow-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
        <h2 id="palette-workflow-heading" className="text-xl font-bold text-white">3-Step Workflow: Turn Any Pin Into a Reusable Brand Palette</h2>
        <ol className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-300 md:grid-cols-3">
          <li className="rounded-xl border border-white/10 bg-black/20 p-4">
            <strong className="block text-white">1. Load a clean source image</strong>
            <p className="mt-2 text-zinc-400">Save the original Pin image (avoid blurry screenshots) or drop a product photo in JPG, PNG, or WebP format. Everything stays on your device via HTML5 Canvas.</p>
          </li>
          <li className="rounded-xl border border-white/10 bg-black/20 p-4">
            <strong className="block text-white">2. Review dominant tones &amp; contrast</strong>
            <p className="mt-2 text-zinc-400">Check which of the five swatches carry the light background, primary brand tone, and boldest accent color. Pair light and dark values for readable headlines.</p>
          </li>
          <li className="rounded-xl border border-white/10 bg-black/20 p-4">
            <strong className="block text-white">3. Copy HEX/RGB into your templates</strong>
            <p className="mt-2 text-zinc-400">Paste your copied codes into Canva, Figma, Photoshop, or your CSS variables so every Pin, Idea Pin cover, and board banner shares one cohesive visual identity.</p>
          </li>
        </ol>
      </section>

      <section aria-labelledby="palette-design-tips-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
        <h2 id="palette-design-tips-heading" className="text-xl font-bold text-white">Practical Color Tips for Higher Pinterest Click-Through Rates</h2>
        <div className="mt-4 grid gap-4 text-sm leading-relaxed text-zinc-300 md:grid-cols-3">
          <article className="rounded-xl border border-white/10 bg-black/20 p-4">
            <h3 className="font-semibold text-white">Follow the 60–30–10 rule</h3>
            <p className="mt-2 text-zinc-400">Keep 60% of a 1000×1500 Pin calm with your dominant background tone, 30% on photography or secondary cards, and 10% on a crisp accent highlight that draws the eye to your title or offer.</p>
          </article>
          <article className="rounded-xl border border-white/10 bg-black/20 p-4">
            <h3 className="font-semibold text-white">Protect mobile text legibility</h3>
            <p className="mt-2 text-zinc-400">Most Pinterest browsing happens on phones where Pins shrink to two columns. Avoid pairing two mid-tone swatches; always place dark text on pale tints or white text on deep saturated shades.</p>
          </article>
          <article className="rounded-xl border border-white/10 bg-black/20 p-4">
            <h3 className="font-semibold text-white">Stay cohesive across boards</h3>
            <p className="mt-2 text-zinc-400">Reusing one saved 5-color palette across seasonal boards builds instant recognition in the home feed. Need matching sizes too? Pair your swatches with KikPin&apos;s <a href="/tools/pinterest-size-guide" className="font-semibold text-[#FF7182] underline underline-offset-2">Pinterest Size Guide</a> or <a href="/tools/pinterest-safe-zone-checker" className="font-semibold text-[#FF7182] underline underline-offset-2">Safe Zone Checker</a>.</p>
          </article>
        </div>
      </section>
    </ToolPageFrame>
  );
}
