import { PinTextGenerator } from '../../../../src/components/creator-tools/PinTextGenerator';
import { ToolPageFrame } from '../../../../src/components/creator-tools/ToolPageFrame';

const faqs = [
  [
    'How do I write an SEO Pinterest Pin title under 100 characters with front-loaded keywords?',
    'Keep your title under 100 characters and place your main keyword in the first 4 to 5 words (within roughly the first 40 characters), since Pinterest mobile feeds truncate longer titles. Use clear, natural phrasing instead of repeating the same word.',
  ],
  [
    'How do I generate Pinterest alt text under 500 characters without uploading my Pin image?',
    `Enter your Pin's subject, visual details, and any on-image text overlay into KikPin's local browser generator. It creates screen-reader-friendly alt text under 500 characters directly on your device—with no image upload, no login, and no "Image of" filler.`,
  ],
  [
    'What should go in a Pinterest Pin description vs. alt text so my Pin ranks higher?',
    'Use the Pin description (200–500 characters) for natural keyword variations, helpful context, and a clear call to action. Use alt text (under 500 characters) strictly for a literal visual description of the image plus any overlay text—without URLs or hashtags.',
  ],
];

const webApplicationLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Pinterest Pin Text Generator',
  url: 'https://kikpin.me/tools/pinterest-text-generator',
  description:
    'Free browser-based Pinterest Pin text generator for 5 SEO titles under 100 characters, 3 descriptions of 200–500 characters, and 3 alt-text options under 500 characters. No upload, login, or API needed.',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'All',
  browserRequirements: 'Requires JavaScript. Works in modern browsers on mobile and desktop.',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
};

const relatedTools = [
  ['Pinterest Character Counter', '/tools/pinterest-character-counter', 'Check title, description, bio, and board limits live.'],
  ['Pinterest Font Generator', '/tools/pinterest-font-generator', 'Create 18 copy-ready Unicode text styles for bios and titles.'],
  ['Pinterest Safe Zone Checker', '/tools/pinterest-safe-zone-checker', 'Preview tall Pin crops and interface overlays before publishing.'],
];

export const metadata = {
  title: 'Pinterest Pin Text Generator — Free SEO Titles, Descriptions & Alt Text | KikPin',
  description:
    'Generate 5 SEO Pinterest Pin titles under 100 characters, 3 descriptions (200–500 characters), and 3 alt-text options under 500 characters. Free, 100% private in your browser, no login.',
  alternates: { canonical: 'https://kikpin.me/tools/pinterest-text-generator' },
  openGraph: { title: 'Pinterest Pin Text Generator — Free SEO Titles, Descriptions & Alt Text | KikPin', description: 'Free browser-based Pinterest Pin text generator for 5 SEO titles under 100 characters, 3 descriptions of 200–500 characters, and 3 alt-text options under 500 characters. No upload, login, or API needed.', url: 'https://kikpin.me/tools/pinterest-text-generator', type: 'website', siteName: 'KikPin', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'Pinterest Pin Text Generator — Free SEO Titles, Descriptions & Alt Text | KikPin', description: 'Free browser-based Pinterest Pin text generator for 5 SEO titles under 100 characters, 3 descriptions of 200–500 characters, and 3 alt-text options under 500 characters. No upload, login, or API needed.', images: ['https://kikpin.me/icons/icon-512.png'] },
};

export default function PinterestTextGeneratorPage() {
  return (
    <ToolPageFrame
      eyebrow="Free Pinterest creator tool"
      title="Pinterest Pin Text Generator"
      description="Write Pinterest-ready copy in seconds: 5 SEO titles, 3 descriptions, and 3 alt-text options from one primary keyword. Everything generates in your browser with no upload or login."
      howTo="Enter a primary topic or keyword, add up to 3 secondary keywords, and choose an audience, tone, and optional image notes. Select Generate Pin Copy, then copy any title, description, or alt-text option with its character count."
      faqs={faqs}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationLd).replace(/</g, '\\u003c') }} />
      <PinTextGenerator />
      <section aria-labelledby="related-creator-tools" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
        <h2 id="related-creator-tools" className="text-xl font-bold text-white">Related free creator tools</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {relatedTools.map(([title, href, description]) => (
            <a key={href} href={href} className="rounded-xl border border-white/10 bg-[#111114] p-4 transition-colors hover:border-white/25 hover:bg-[#18181D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>
            </a>
          ))}
        </div>
      </section>
    </ToolPageFrame>
  );
}
