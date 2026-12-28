import { ColorPaletteGenerator } from '../../../src/components/creator-tools/ColorPaletteGenerator';
import { ToolPageFrame } from '../../../src/components/creator-tools/ToolPageFrame';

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
  openGraph: { url: 'https://kikpin.me/tools/pinterest-color-palette-generator', type: 'website', siteName: 'KikPin', locale: 'en_US' },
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
];

export default function PinterestColorPaletteGeneratorPage() {
  return <ToolPageFrame eyebrow="Free Pinterest creator tool" title="Pinterest Color Palette Generator" description="Discover a Pin’s color story in seconds. Extract five distinct dominant colors from a photo and copy each swatch as HEX or RGB." howTo="Drop a Pin image or photo into the upload area, or choose it from your device. The palette appears automatically; use Copy HEX, Copy RGB, or Copy All Palette." faqs={faqs}><ColorPaletteGenerator /></ToolPageFrame>;
}
