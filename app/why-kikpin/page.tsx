import type { Metadata } from 'next';
import { WhyPage } from '../../src/components/TrustPages';
export const metadata: Metadata = { title: 'Why KikPin — Privacy-First Pinterest Downloader', description: 'Learn about KikPin’s privacy-first workflow, source-quality downloads, browser-based creator tools, and Firefox and Edge extensions.', alternates: { canonical: 'https://kikpin.me/why-kikpin' }, openGraph: { url: 'https://kikpin.me/why-kikpin', type: 'website', siteName: 'KikPin' } };
export default function Page() { return <WhyPage />; }
