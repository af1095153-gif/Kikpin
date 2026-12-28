import type { Metadata } from 'next';
import { LegalPage } from '../../src/components/TrustPages';
export const metadata: Metadata = { title: 'Privacy Policy | KikPin', description: 'How KikPin handles public Pin links, local browser history, its Firefox and Edge extensions, and browser-based Canvas creator tools.', alternates: { canonical: 'https://kikpin.me/privacy' }, openGraph: { url: 'https://kikpin.me/privacy', type: 'website', siteName: 'KikPin' } };
export default function Page() { return <LegalPage kind="privacy" />; }
