import { PinterestSizeCalculator } from '../../../../src/components/creator-tools/PinterestSizeCalculator';
import { ToolPageFrame } from '../../../../src/components/creator-tools/ToolPageFrame';

const canonicalUrl = 'https://kikpin.me/tools/pinterest-size-guide';
const title = '2027 Pinterest Pin Size Guide & Aspect Ratio Calculator | KikPin';
const description =
  'Interactive 2027 Pinterest dimensions, aspect ratio calculator, and video/Idea Pin safe-zone preview. Check custom pixel sizes, feed crop limits, and embed the calculator free on your blog.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: canonicalUrl,
    languages: {
      en: canonicalUrl,
      pt: 'https://kikpin.me/pt/tools/pinterest-size-guide',
      'x-default': canonicalUrl,
    },
  },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    type: 'website',
    siteName: 'KikPin',
    locale: 'en_US',
    images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['https://kikpin.me/icons/icon-512.png'],
  },
};

const faqs = [
  [
    'What is the best Pinterest Pin size in 2027?',
    'A 2:3 vertical aspect ratio at 1000 × 1500 px remains the best standard Pinterest Pin size in 2027. It gives you maximum feed visibility without getting cropped on mobile or desktop.',
  ],
  [
    'What size are Pinterest Video Pins and Idea Pins?',
    'Full-screen vertical Video Pins and Idea Pins use a 9:16 ratio at 1080 × 1920 px (MP4/MOV, H.264 or H.265). Standard feed Video Pins also work cleanly at 1000 × 1500 px (2:3).',
  ],
  [
    'When does Pinterest crop tall Pins in the home feed?',
    'Pinterest crops vertical Pins taller than a 1:2.1 ratio (for example, taller than 1000 × 2100 px) in the main feed. Place headlines, hooks, and focal subjects inside the top 2:3 portion.',
  ],
  [
    'What are the safe zone margins for 9:16 Pinterest Idea and Video Pins?',
    'On a 1080 × 1920 px canvas, keep important text and faces clear of the top 270 px, left 65 px, right 195 px (action icons), and bottom 440 px for ads—or up to 790 px from the bottom for organic Pins where title and creator text sit.',
  ],
  [
    'Can I embed the Pinterest Size Calculator on my blog for free?',
    'Yes. Copy the free iframe snippet on this page and paste it into WordPress, Webflow, Notion, Ghost, or plain HTML. It loads fast, collects zero personal data, and stays updated for 2027 Pinterest specs.',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'KikPin', item: 'https://kikpin.me/' },
        { '@type': 'ListItem', position: 2, name: 'Creator Tools', item: 'https://kikpin.me/tools' },
        { '@type': 'ListItem', position: 3, name: '2027 Pinterest Size Guide', item: canonicalUrl },
      ],
    },
    {
      '@type': 'WebApplication',
      name: '2027 Pinterest Pin Size Guide & Aspect Ratio Calculator',
      url: canonicalUrl,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'All',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
    },
  ],
};

export default function PinterestSizeGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <ToolPageFrame
        eyebrow="Interactive 2027 spec guide · Free embed"
        title="2027 Pinterest Size Guide & Aspect Ratio Calculator"
        description="Check exact pixel dimensions, aspect ratios, feed crop limits, and video/Idea Pin safe zones for every Pinterest format—or embed this free calculator on your blog."
        howTo="Select any 2027 Pinterest preset above (Standard 2:3, Square 1:1, Long 1:2.1, Video/Idea 9:16, or Profile assets) or type custom pixel dimensions. Toggle safe zones to preview mobile UI overlays and the 2:3 feed cutoff line, then copy specs or grab the free iframe embed code for your site."
        faqs={faqs}
      >
        <PinterestSizeCalculator />
        <section aria-labelledby="size-api-notes-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
          <h2 id="size-api-notes-heading" className="text-lg font-bold text-white">2027 Upload &amp; API Spec Notes</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">
            Desktop web image uploads accept up to <strong className="text-zinc-200">20 MB</strong> (mobile app up to <strong className="text-zinc-200">32 MB</strong>) in JPG/PNG; video Pins accept up to <strong className="text-zinc-200">2 GB</strong> in MP4/MOV/M4V (H.264/H.265). For text metadata paired with your Pin, remember that the standard Pinterest UI caps descriptions at <strong className="text-zinc-200">500 characters</strong> while the Pinterest API v5 accepts up to <strong className="text-zinc-200">800 characters</strong> (and Profile Bios allow <strong className="text-zinc-200">500 characters</strong>, not 160). Double-check copy in our{' '}
            <a href="/tools/pinterest-character-counter" className="font-semibold text-[#FF7182] underline underline-offset-2 hover:text-white">2027 Pinterest Character Counter</a>.
          </p>
        </section>
      </ToolPageFrame>
    </>
  );
}
