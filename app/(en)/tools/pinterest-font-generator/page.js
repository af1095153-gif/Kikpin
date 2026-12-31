import { FontGenerator } from '../../../../src/components/creator-tools/FontGenerator';
import { ToolPageFrame } from '../../../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'Pinterest Font Generator — Free Unicode Text Styles | KikPin',
  description: 'Create 18 copy-ready Unicode font styles for your Pinterest display name, bio, or board title. Free, instant, and processed in your browser.',
  alternates: {
    canonical: 'https://kikpin.me/tools/pinterest-font-generator',
    languages: {
      en: 'https://kikpin.me/tools/pinterest-font-generator',
      ru: 'https://kikpin.me/ru/tools/pinterest-font-generator',
      ar: 'https://kikpin.me/ar/tools/pinterest-font-generator',
      'x-default': 'https://kikpin.me/tools/pinterest-font-generator',
    },
  },
  openGraph: { title: 'Pinterest Font Generator — Free Unicode Text Styles | KikPin', description: 'Create 18 copy-ready Unicode font styles for your Pinterest display name, bio, or board title. Free, instant, and processed in your browser.', url: 'https://kikpin.me/tools/pinterest-font-generator', type: 'website', siteName: 'KikPin', locale: 'en_US', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'Pinterest Font Generator — Free Unicode Text Styles | KikPin', description: 'Create 18 copy-ready Unicode font styles for your Pinterest display name, bio, or board title. Free, instant, and processed in your browser.', images: ['https://kikpin.me/icons/icon-512.png'] },
};

const faqs = [
  [
    'Can I use fancy generated fonts in my Pinterest username, display name, bio, and board titles?',
    'You can paste generated Unicode styles into your Pinterest Display Name (up to 65 characters), About bio, Board names, Pin titles, descriptions, and comments. Your @username handle only accepts standard letters and numbers.',
  ],
  [
    'Do fancy Unicode fonts hurt Pinterest SEO or screen-reader accessibility?',
    'Styled Unicode letters are treated differently by search algorithms and screen readers than plain text. For best reach and accessibility, style only a few accent words or decorative headings and keep your core searchable keywords in normal plain text.',
  ],
  [
    'Why do some fancy Pinterest fonts show up as empty boxes on older phones?',
    "Unicode styles rely on the device's built-in font glyphs, so rare decorative styles like Fraktur or Squared letters can appear as blank boxes on older operating systems. Bold, Italic, Sans Bold, and Monospace display reliably across almost all iOS, Android, and desktop devices.",
  ],
];

export default function PinterestFontGeneratorPage() {
  return <ToolPageFrame eyebrow="Free Pinterest creator tool" title="Pinterest Font Generator" description="Give a Pinterest display name, bio, or board title a different look. Type once to preview 18 copy-and-paste Unicode styles." howTo="Type or paste your text into the box. Check the live Pinterest profile preview, browse the styles, then select Copy beside the version you want to paste into Pinterest." faqs={faqs}><FontGenerator /></ToolPageFrame>;
}
