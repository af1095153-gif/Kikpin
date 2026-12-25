import { PinterestThumbnailDownloader } from '../../src/components/PinterestThumbnailDownloader';
import { ToolPageFrame } from '../../src/components/creator-tools/ToolPageFrame';
import FAQStructuredData from '../../src/components/FAQStructuredData';

const title = 'Pinterest Thumbnail Downloader – Save Video Covers | KikPin';
const description =
  'Extract and download Pinterest video thumbnails and cover images in original HD JPG or PNG online. Free, no login, no watermark—works on phone & PC.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://kikpin.me/pinterest-thumbnail-downloader',
    languages: {
      en: 'https://kikpin.me/pinterest-thumbnail-downloader',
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
    images: [{ url: 'https://kikpin.me/icon.png', width: 96, height: 96, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['https://kikpin.me/icon.png'],
  },
};

const faqs = [
  [
    'How do I download a Pinterest video thumbnail or cover image?',
    'Open the public video Pin or Idea Pin in Pinterest, tap Share > Copy Link, paste the pinterest.com or pin.it link into KikPin, and select Find Pin Cover. Preview the poster frame Pinterest exposes, then choose Download Cover JPG to save it to your device.',
  ],
  [
    'Is the Pinterest thumbnail saved in its original resolution?',
    'KikPin saves the cover image at the resolution Pinterest exposes for that public Pin and converts it to JPG locally in your browser. Some Pins only provide a smaller poster frame, so the result cannot have more detail than the available source. KikPin does not upscale the image or add a watermark.',
  ],
  [
    'Can I get a thumbnail from a private board, deleted Pin, or regular photo Pin?',
    'No. Only public Pins with an available cover image can be processed. Private, deleted, or restricted Pins cannot be accessed. If you want a normal photo or carousel image instead of a video cover, use the Pinterest image downloader.',
  ],
  [
    'Does saving a Pinterest cover image notify the creator?',
    'No. Pinterest does not send a notification when you view or save a publicly available cover image. KikPin adds no watermark, but you should still respect copyright and use the cover only when you own it or have permission.',
  ],
];

export default function PinterestThumbnailDownloaderPage() {
  return (
    <ToolPageFrame
      eyebrow="Pinterest video cover tool"
      title="Pinterest Video Thumbnail Downloader"
      description="Preview the cover image Pinterest exposes for a public video Pin or Idea Pin and save a JPG copy to your device."
      howTo=""
      faqs={[]}
      showHowTo={false}
      showFaq={false}
    >
      <FAQStructuredData faqs={faqs} />
      <PinterestThumbnailDownloader />
      <section className="rounded-2xl border border-white/10 bg-[#141418] p-5">
        <h2 className="text-lg font-bold text-white">How to Download a Pinterest Video Thumbnail or Cover Image</h2>
        <ol className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-300">
          <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">1. Copy the public Pin link.</strong> Open the video Pin or Idea Pin in the Pinterest app or website, tap Share, and choose Copy Link. A full pinterest.com/pin/... URL or a short pin.it link both work.</li>
          <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">2. Paste it into the cover tool.</strong> Paste the link into the field above and select Find Pin Cover. Fragment text from a shared message is accepted, because KikPin extracts the Pinterest link for you.</li>
          <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">3. Preview the real poster frame.</strong> Check the image, title, and reported source size before saving. The preview shows the cover Pinterest exposes for the Pin, not a screenshot of the Pinterest player.</li>
          <li className="rounded-xl border border-white/10 bg-black/20 p-4"><strong className="text-white">4. Save the JPG.</strong> Choose Download Cover JPG. The image is converted locally in your browser and saved to your phone or computer with no login and no watermark added by KikPin.</li>
        </ol>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#141418] p-5">
        <h2 className="text-lg font-bold text-white">Original Thumbnail Resolution &amp; Format (JPG / PNG)</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">A Pinterest video thumbnail is the cover or poster frame attached to a public video Pin or Idea Pin. Its actual pixel dimensions depend on the image Pinterest stores and serves for that Pin. Some video Pins expose a sharp, large cover image, while older or lower-resolution uploads may expose a smaller poster frame. KikPin reports the source size so you can judge whether it fits your use before downloading.</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">Pinterest may deliver cover images in formats such as JPG, PNG, or WebP. KikPin fetches the public cover, draws it at its available dimensions, and converts it to JPG locally on an HTML5 Canvas. This keeps the workflow private and avoids server uploads. The result is an original-size JPG poster frame, not an upscaled 2K or 4K image. If you need PNG transparency or a different pixel size, use the browser tools in the KikPin Tools hub after you save the cover.</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">If the preview looks soft, compare the reported size with how you plan to use the image. A small cover works well as a reference or mood-board thumbnail, but it cannot become a high-resolution print file through a downloader. Open the public Pin in a browser if the app gives an incomplete link, then copy the full URL and try again.</p>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#141418] p-5">
        <h2 className="text-lg font-bold text-white">Thumbnail Downloader vs. Pinterest Image Downloader</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">These two tools solve different problems. The thumbnail downloader is for video and Idea Pin covers: it finds the poster frame Pinterest exposes for a public video Pin and saves that cover as a JPG. The <a href="/pinterest-image-downloader" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Pinterest Image Downloader</a> is for normal photo Pins and carousel slides. It saves the largest image source Pinterest exposes for a static image Pin, preserving the available source format instead of converting a video cover.</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">If you pasted a regular photo Pin into the thumbnail tool and it returns no cover, use the image downloader for that link. If you pasted a video Pin into the image downloader and want its cover, switch to this page. Need to change dimensions or format after saving? The <a href="/tools/pinterest-image-resizer" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Image Resizer</a> and <a href="/tools/pinterest-webp-to-jpg" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">WebP to JPG Converter</a> in <a href="/tools" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">free creator tools</a> run locally in your browser and do not upload files.</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">Works when Pinterest provides a public cover image for the Pin. Private, deleted, or restricted Pins, and Pins without a visible poster image, cannot be processed. Always respect the creator’s rights and keep attribution when you use a cover for reference or an approved project.</p>
      </section>

      <section aria-labelledby="thumbnail-faq-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
        <h2 id="thumbnail-faq-heading" className="text-xl font-bold text-white">Frequently Asked Questions</h2>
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
