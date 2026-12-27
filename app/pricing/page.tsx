import type { Metadata } from 'next';
import { PricingPage } from '../../src/components/TrustPages';
export const metadata: Metadata = { title: 'KikPin Pricing — 100% Free Pinterest Downloads', description: 'KikPin downloads, browser-based creator tools, and the Firefox and Edge extensions are free to use, with no account or subscription.', alternates: { canonical: 'https://kikpin.me/pricing' }, openGraph: { url: 'https://kikpin.me/pricing', type: 'website', siteName: 'KikPin' } };
export default function Page() { return <PricingPage />; }
