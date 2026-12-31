import { PinterestThumbnailDownloader } from '../../../src/components/PinterestThumbnailDownloader';
import { ToolPageFrame } from '../../../src/components/creator-tools/ToolPageFrame';

const title = 'Pinterest Video Thumbnail Downloader – Full HD Cover Free';
const description =
  'Save the full-resolution cover image from any public Pinterest video or Idea Pin in seconds. Free browser tool, no login, works with pin.it short links.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://kikpin.me/pinterest-thumbnail-downloader',
    languages: {
      en: 'https://kikpin.me/pinterest-thumbnail-downloader',
      hi: 'https://kikpin.me/hi/pinterest-thumbnail-downloader',
      ar: 'https://kikpin.me/ar/pinterest-thumbnail-downloader',
      'x-default': 'https://kikpin.me/pinterest-thumbnail-downloader',
    },
  },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://kikpin.me/pinterest-thumbnail-downloader',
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
    'How do I get the thumbnail image from a Pinterest video?',
    "Copy the public Pinterest video link, paste it into KikPin's Pinterest thumbnail downloader, and click Download to save the original cover image without the play button overlay.",
  ],
  [
    'Does the Pinterest thumbnail downloader work on Idea Pins too?',
    'Yes. Paste any public Idea Pin link to extract its original cover thumbnail in full resolution.',
  ],
  [
    'What image format and quality are saved?',
    'KikPin saves the original cover file provided by Pinterest, typically high-resolution JPG or PNG, with zero compression or watermarks.',
  ],
  [
    'Is it free and safe to use on mobile and PC?',
    'Yes. It is 100% free, requires no Pinterest login, and runs cleanly on Android, iPhone, Windows, and Mac browsers.',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://kikpin.me/' },
        { '@type': 'ListItem', position: 2, name: 'Pinterest Thumbnail Downloader', item: 'https://kikpin.me/pinterest-thumbnail-downloader' },
      ],
    },
    {
      '@type': 'HowTo',
      name: 'How to Download a Pinterest Video Thumbnail',
      description: 'Extract and save the original HD cover image from any public Pinterest video or Idea Pin using KikPin.',
      totalTime: 'PT1M',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Copy the Pinterest video link', text: 'Open the public Pinterest video or Idea Pin and select Share then Copy Link.' },
        { '@type': 'HowToStep', position: 2, name: 'Paste into KikPin', text: 'Paste the copied Pin URL into the KikPin Pinterest Thumbnail Downloader box.' },
        { '@type': 'HowToStep', position: 3, name: 'Download the original HD cover', text: 'Click Download to save the clean, watermark-free JPG or PNG thumbnail with no play icon overlay.' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

const answerBox = (
  <span className="block rounded-2xl border border-white/10 bg-[#141418] p-4 text-sm leading-relaxed text-zinc-300 sm:p-5">
    Use KikPin&apos;s free <strong className="text-white">Pinterest thumbnail downloader</strong> to extract the original HD cover image from any public Pinterest video Pin or Idea Pin in one click. Just copy the Pin link, paste it above, and save the full-resolution JPG or PNG thumbnail directly to your phone or computer with zero watermarks or login.
  </span>
);

export default function PinterestThumbnailDownloaderPage() {
  return (
    <ToolPageFrame
      eyebrow="Pinterest video cover tool"
      title="Pinterest Thumbnail Downloader – Save Video Cover Images"
      description={answerBox}
      howTo=""
      faqs={[]}
      showHowTo={false}
      showFaq={false}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <PinterestThumbnailDownloader />

      <section className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-white sm:text-xl">How to Download a Pinterest Video Thumbnail or Cover Image</h2>
        <ol className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-300 sm:grid-cols-3">
          <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">1. Copy the video or Idea Pin link.</strong> Open the public Pin in Pinterest, tap Share, and choose Copy Link. A full pinterest.com/pin/... URL or a short pin.it link both work.</li>
          <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">2. Paste it into KikPin.</strong> Paste the link into the box above and select Find Pin Cover. KikPin extracts the Pinterest link even from pasted share text.</li>
          <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">3. Download the original HD cover.</strong> Preview the cover Pinterest exposes, then choose Download Cover JPG to save the full-resolution image to your phone or computer.</li>
        </ol>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-white sm:text-xl">Original Thumbnail Resolution &amp; Format (JPG / PNG vs. Screenshots)</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">A Pinterest video thumbnail is the cover or poster frame attached to a public video Pin or Idea Pin. KikPin fetches that public cover at its available source resolution and converts it to JPG locally in your browser. Some Pins expose a sharp, large cover; older uploads may only provide a smaller poster frame. KikPin reports the source size and does not upscale or add a watermark.</p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">Direct Pinterest thumbnail extraction compared with cropped phone screenshots</caption>
            <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-zinc-400">
              <tr>
                <th scope="col" className="px-4 py-3">What matters</th>
                <th scope="col" className="px-4 py-3">Cropped phone screenshot</th>
                <th scope="col" className="px-4 py-3">KikPin cover extraction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-zinc-300">
              <tr><th scope="row" className="px-4 py-3 font-semibold text-white">Play icon overlay</th><td className="px-4 py-3 text-zinc-500">Often visible in the image</td><td className="px-4 py-3">Clean source cover, no player overlay</td></tr>
              <tr><th scope="row" className="px-4 py-3 font-semibold text-white">Interface clutter</th><td className="px-4 py-3 text-zinc-500">Can include buttons, captions, and borders</td><td className="px-4 py-3">No app UI or surrounding clutter</td></tr>
              <tr><th scope="row" className="px-4 py-3 font-semibold text-white">Resolution</th><td className="px-4 py-3 text-zinc-500">Limited by your screen and crop</td><td className="px-4 py-3">Full source resolution Pinterest exposes</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-white sm:text-xl">Pinterest Thumbnail Downloader vs. Pinterest Image Downloader</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">Use this page to grab the cover preview of a video or Idea Pin. For standard photo Pins and carousel slides, use our <a href="/pinterest-image-downloader" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Pinterest Image Downloader</a>. To resize the saved cover or convert WebP files locally, open our <a href="/tools" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">free Pinterest Creator Tools</a>.</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">Only public Pins that expose a cover image can be processed. Private, deleted, or restricted Pins are unavailable. Respect the creator’s rights and save only covers you own or have permission to use.</p>
      </section>

      <section aria-labelledby="thumbnail-faq-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
        <h2 id="thumbnail-faq-heading" className="text-xl font-bold text-white sm:text-2xl">Frequently Asked Questions</h2>
        <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
          {faqs.map(([question, answer]) => (
            <article key={question} className="py-4">
              <h3 className="text-sm font-semibold leading-relaxed text-white">{question}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">{answer}</p>
            </article>
          ))}
        </div>
      </section>
    </ToolPageFrame>
  );
}
