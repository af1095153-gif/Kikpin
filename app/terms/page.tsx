import type { Metadata } from 'next';
import { LegalPage } from '../../src/components/TrustPages';
export const metadata: Metadata = { title: 'Terms of Use | KikPin', description: 'Read KikPin’s terms for public Pin links, creator permissions, source files, service availability, and copyright notices.', alternates: { canonical: 'https://kikpin.me/terms' }, openGraph: { url: 'https://kikpin.me/terms', type: 'website', siteName: 'KikPin' } };
export default function Page() { return <LegalPage kind="terms" />; }
