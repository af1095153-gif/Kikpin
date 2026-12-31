import RootDocument, { sharedMetadata, sharedViewport } from '../../../src/components/RootDocument';

export const revalidate = 86400;
export const metadata = sharedMetadata;
export const viewport = sharedViewport;

export default function ArabicRootLayout({ children }) {
  return (
    <RootDocument lang="ar" dir="rtl">
      {children}
    </RootDocument>
  );
}
