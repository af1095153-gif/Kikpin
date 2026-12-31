import RootDocument, { sharedMetadata, sharedViewport } from '../../../src/components/RootDocument';

export const revalidate = 86400;
export const metadata = sharedMetadata;
export const viewport = sharedViewport;

export default function HinglishRootLayout({ children }) {
  return (
    <RootDocument lang="hi-Latn" dir="ltr">
      {children}
    </RootDocument>
  );
}
