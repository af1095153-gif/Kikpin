import { CharacterCounter } from '../../../src/components/creator-tools/CharacterCounter';
import { ToolPageFrame } from '../../../src/components/creator-tools/ToolPageFrame';

export const metadata = {
  title: 'Pinterest Character Counter — Pin, Bio & Board Limits | KikPin',
  description: 'Count characters and words as you draft a Pinterest Pin title, description, alt text, profile bio, display name, or board name. See limit progress and copy text free.',
  alternates: { canonical: 'https://kikpin.me/tools/pinterest-character-counter' },
  openGraph: { url: 'https://kikpin.me/tools/pinterest-character-counter', type: 'website', siteName: 'KikPin' },
};

const faqs = [
  [
    'What are the exact Pinterest character limits for Pin titles, descriptions, alt text, and bios in 2026?',
    'Pin titles allow up to 100 characters, Pin descriptions allow up to 800 characters (many outdated guides still list 500), Alt text allows up to 500 characters, Profile About bios allow up to 500 characters, and Profile display names allow up to 65 characters.',
  ],
  [
    'How many characters of a Pinterest Pin title actually show in mobile feeds before cutting off?',
    "Although you can write up to 100 characters, Pinterest feeds often display only the first 35 to 40 characters on mobile screens. Front-load your primary keyword and hook inside that first 40-character window using KikPin's cutoff preview.",
  ],
  [
    "Why does Pinterest give 800 characters for Pin descriptions if they don't show in the main feed?",
    "Pinterest indexes description text for search discovery and topic matching, even when users only see the image and short title while scrolling. Writing 200 to 500 natural characters with keyword variations helps Pins rank without keyword stuffing.",
  ],
];

export default function PinterestCharacterCounterPage() {
  return <ToolPageFrame eyebrow="Free Pinterest creator tool" title="Pinterest Character Counter" description="Write Pinterest-ready titles, descriptions, alt text, bios, display names, and board names with live character counts, word counts, and visual progress against each 2026 limit." howTo="Type or paste into any of the six fields. Character and word counts update on every keystroke; use Copy Text or Clear, and watch the title cutoff preview." faqs={faqs}><CharacterCounter /></ToolPageFrame>;
}
