import type { Metadata } from 'next';
import { AboutPage } from '../../../../src/components/AboutPage';
import { aboutMetadata } from '../../../../src/aboutMetadata.ts';

export const metadata: Metadata = aboutMetadata('hi-Latn');

export default function HinglishAboutRoute() {
  return <AboutPage locale="hi-Latn" />;
}
