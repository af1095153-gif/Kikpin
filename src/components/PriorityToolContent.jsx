import FAQStructuredData from './FAQStructuredData';
import YouTubeFacade from './YouTubeFacade';

const YOUTUBE_WALKTHROUGH_ID = '';

const howToSteps = [
  { name: 'Copy a public Pin link', text: 'Open the Pinterest video Pin in the app or on the web, tap Share, and choose Copy Link.' },
  { name: 'Paste the link into KikPin', text: 'Open kikpin.me in your browser, paste the pinterest.com or pin.it link into the downloader, and select Extract Media.' },
  { name: 'Download the original source MP4', text: 'Preview the available video and download it. KikPin saves the HD source quality Pinterest provides, without adding a watermark.' },
];

function FaqGrid({ faqs }) {
  return (
    <section aria-labelledby="priority-faq-heading" className="mt-12 border-t border-white/10 pt-10">
      <h2 id="priority-faq-heading" className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">Frequently Asked Questions</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {faqs.map((faq) => (
          <article key={faq.question} className="rounded-2xl border border-white/10 bg-[#141418] p-5">
            <h3 className="text-sm font-semibold leading-relaxed text-white">{faq.question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Steps({ steps }) {
  return (
    <ol className="mt-5 grid gap-3 md:grid-cols-2">
      {steps.map((text, index) => (
        <li key={text} className="flex gap-3 rounded-xl border border-white/10 bg-[#141418] p-4">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#E60023]/15 text-xs font-bold text-[#FF7182]">{index + 1}</span>
          <p className="text-sm leading-relaxed text-zinc-300">{text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function PriorityToolContent({ page }) {
  const { pathname } = page;

  if (pathname === '/pinterest-image-downloader') {
    return (
      <section className="mt-16 border-t border-white/10 pt-12">
        <FAQStructuredData faqs={page.faqs} />
        <h2 className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">How to Download Photos &amp; Images From Pinterest (Phone &amp; PC)</h2>
        <Steps steps={[
          'Open the public Pinterest photo or carousel and copy its Pin link from Share or the browser address bar.',
          'Paste the pinterest.com or pin.it link into the downloader box above and select Extract Media.',
          'Preview the available image and choose each carousel slide you want to keep.',
          'Download the source file. On iPhone, save it from Files > Downloads to Photos; on Android, check Downloads or Gallery.',
        ]} />
        <h2 className="mt-12 border-t border-white/10 pt-10 text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">Pinterest Photo vs. Image Quality: Original Full Resolution</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">KikPin looks for the largest public image source it can resolve, such as an available originals path or a larger rendition, and saves it without extra re-encoding. Pinterest may already have resized or compressed the file before it reaches KikPin, so the result is the original full resolution the source provides, not a guaranteed fixed pixel size. We do not upscale small images or add a watermark.</p>
        <h2 className="mt-12 border-t border-white/10 pt-10 text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">Convert Pinterest WebP Images to JPG &amp; Resize Locally</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">Pinterest can serve images as WebP. Use the free <a href="/tools/pinterest-webp-to-jpg" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">WebP to JPG Converter</a> to change the format in your browser. To change dimensions, open the <a href="/tools/pinterest-image-resizer" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Image Resizer</a>, or preview safe crop areas with the <a href="/tools/pinterest-safe-zone-checker" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Safe Zone Checker</a>. All of these tools run locally with HTML5 Canvas and do not upload your file.</p>
        <h2 className="mt-12 border-t border-white/10 pt-10 text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">Need a Video Cover Image Instead?</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">If you want the poster frame of a video Pin rather than a regular photo, use the <a href="/pinterest-thumbnail-downloader" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Pinterest thumbnail downloader</a> to preview and save the cover image as a JPG.</p>
        <FaqGrid faqs={page.faqs} />
      </section>
    );
  }

  if (pathname === '/pinterest-video-downloader') {
    return (
      <section className="mt-16 border-t border-white/10 pt-12">
        <FAQStructuredData faqs={page.faqs} />
        <h2 className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">How to Download Pinterest Videos From a Link Online</h2>
        <Steps steps={[
          'Open a public Pinterest video, Reel, or Idea Pin and tap Share > Copy Link to get a pinterest.com or pin.it URL.',
          'Paste that link into the KikPin downloader above and select Extract Media.',
          'Preview the available source video and choose the clip or slide you want if several are listed.',
          'Select Download to save the MP4. On iPhone, open Files > Downloads and use Share > Save Video to add it to Photos.',
        ]} />
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">For device-specific steps, read <a href="/how-to-download-pinterest-videos" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">how to download Pinterest videos on phone and PC</a>.</p>
        <h2 className="mt-12 border-t border-white/10 pt-10 text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">HD Quality (What the Source Allows — No Fake 4K)</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">KikPin saves the highest genuine video source Pinterest exposes for that Pin, such as 720p or 1080p when available. If Pinterest stores a 720p file, it stays 720p. We do not label a lower-resolution video as 2K or 4K, do not upscale it, and do not add a watermark. Check the source quality shown in the preview before you save.</p>
        <h2 className="mt-12 border-t border-white/10 pt-10 text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">Download Pinterest Reels &amp; Convert Pinterest to MP4</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">Public short-form Reels and video Pins can be saved as MP4 when Pinterest provides an MP4 or compatible video source. Paste the Reel link, review the available media, and download it in the format Pinterest serves. If a Pin is an animated image rather than a video, use the <a href="/pinterest-gif-downloader" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Pinterest GIF downloader</a>; for static Pins, use the <a href="/pinterest-image-downloader" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Pinterest image downloader</a>.</p>
        <h2 className="mt-12 border-t border-white/10 pt-10 text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">Save Videos Without Watermark or Account Login</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">KikPin works in your browser with no account, no app install, and no pop-up ads. Only public Pins with a downloadable source can be processed; private, deleted, or restricted Pins are unavailable. Use the <a href="/tools" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">free creator tools</a> for local image tasks, and save only content you own or have permission to use.</p>
        <FaqGrid faqs={page.faqs} />
      </section>
    );
  }

  if (pathname === '/pinterest-gif-downloader') {
    return (
      <section className="mt-16 border-t border-white/10 pt-12">
        <FAQStructuredData faqs={page.faqs} />
        <h2 className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">How to Download GIFs From Pinterest Step by Step</h2>
        <h3 className="mt-6 text-lg font-semibold text-white">Android &amp; iPhone</h3>
        <Steps steps={[
          'Open the public animated Pin in the Pinterest app and tap Share > Copy Link.',
          'Open kikpin.me in Chrome on Android or Safari on iPhone and paste the link into the downloader above.',
          'Select Extract Media, preview the animation, and download the available source file.',
          'On Android, find it in Downloads or Gallery. On iPhone, open Files > Downloads and save a playable video to Photos with Share > Save Video.',
        ]} />
        <h3 className="mt-8 text-lg font-semibold text-white">PC &amp; Mac</h3>
        <Steps steps={[
          'Open the animated Pin in your desktop browser and copy its address or use Share > Copy Link.',
          'Paste the pinterest.com or pin.it link into KikPin and select Extract Media.',
          'Check the file extension and preview, then choose Download to save the available .GIF or MP4 file.',
        ]} />
        <h2 className="mt-12 border-t border-white/10 pt-10 text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">Original GIF vs. MP4: How Pinterest Stores Animated Pins</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">Pinterest stores animated Pins in different ways. Some expose a real animated GIF, while others expose a looping MP4 video even when the Pin looks like a GIF. KikPin saves the original format and quality Pinterest provides and does not add a watermark. If the source is MP4, it will download as MP4; KikPin does not turn that video into a new GIF unless a GIF source is available. Check the downloaded extension and open the file in a compatible gallery or player.</p>
        <FaqGrid faqs={page.faqs} />
      </section>
    );
  }

  if (pathname === '/how-to-download-pinterest-videos') {
    const howToLd = {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to Download Pinterest Videos on Any Device',
      description: page.description,
      inLanguage: 'en',
      mainEntityOfPage: 'https://kikpin.me/how-to-download-pinterest-videos',
      step: howToSteps.map((step) => ({ '@type': 'HowToStep', name: step.name, text: step.text })),
    };
    return (
      <section className="mt-16 border-t border-white/10 pt-12">
        <FAQStructuredData faqs={page.faqs} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToLd).replace(/</g, '\\u003c') }} />
        <h2 className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">How to Download Videos From the Pinterest App (Android — Save to Gallery)</h2>
        <Steps steps={[
          'Open the public video Pin in the Pinterest Android app and tap Share > Copy Link.',
          'Open Chrome, go to kikpin.me, paste the Pin or pin.it link, and select Extract Media.',
          'Preview the video and select Download. Wait for Chrome to report the transfer is complete.',
          'Open Chrome Downloads or your file manager, then move or copy the MP4 to your Gallery folder if it does not appear there automatically.',
        ]} />
        <h3 className="mt-8 text-lg font-semibold text-white">Where Downloaded Videos Save on Android</h3>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">Chrome usually saves files in the phone’s Downloads folder. Gallery apps may take a moment to index a new video. Open the completed file from Downloads first, then use your file manager to move it to a gallery album. Check that Android has enough storage and that Chrome has permission to store downloaded files.</p>

        <h2 className="mt-12 border-t border-white/10 pt-10 text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">How to Download Pinterest Videos on iPhone &amp; iPad (iOS)</h2>
        <Steps steps={[
          'Open the public Pin in Pinterest and tap Share > Copy Link.',
          'Open Safari, go to kikpin.me, paste the link, and select Extract Media.',
          'Choose the video and download it. Safari saves the file to Files > Downloads.',
          'Open Files > Downloads, tap Share, then choose Save Video to add the MP4 to Photos.',
        ]} />
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">Need more detail on moving the file to Photos or Android Gallery? Read <a href="/blog/save-pinterest-videos-to-iphone-camera-roll-android-gallery" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">how to save Pinterest videos to iPhone Camera Roll and Android Gallery</a>.</p>

        <h2 className="mt-12 border-t border-white/10 pt-10 text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">How to Download Pinterest Videos on PC &amp; Mac</h2>
        <Steps steps={[
          'Open the public Pin in your desktop browser and copy its address or use Share > Copy Link.',
          'Paste the link into KikPin and select Extract Media.',
          'Preview the available video source and choose Download.',
          'Use the browser’s Downloads panel and Show in folder to find the saved MP4.',
        ]} />
        <h3 className="mt-8 text-lg font-semibold text-white">One-Click Saving With Firefox &amp; Edge Extensions</h3>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">If you save Pinterest videos often, use the official KikPin browser add-ons for Firefox and Microsoft Edge. They use Manifest V3 and activeTab-only access to send the public Pin you are viewing to KikPin. Visit the <a href="/extension" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">KikPin browser extension page</a> to install the add-on for your browser.</p>

        {YOUTUBE_WALKTHROUGH_ID ? (
          <section aria-labelledby="walkthrough-heading" className="mt-12 border-t border-white/10 pt-10">
            <h2 id="walkthrough-heading" className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">Watch: 30-Second Video Walkthrough</h2>
            <div className="mt-5 max-w-3xl"><YouTubeFacade videoId={YOUTUBE_WALKTHROUGH_ID} title="How to download Pinterest videos on KikPin" /></div>
          </section>
        ) : null}

        <h2 className="mt-12 border-t border-white/10 pt-10 text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">How to Download Pinterest Idea Pins With Audio</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">Idea Pins can contain several scenes. Paste the direct Idea Pin share link and review the available clips. KikPin keeps source audio when Pinterest includes it in the video file, and cannot add audio that is missing from the source. Read the full <a href="/blog/how-to-download-pinterest-videos-idea-pins-with-audio" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Idea Pins with audio guide</a> for scene and audio troubleshooting.</p>

        <FaqGrid faqs={page.faqs} />
      </section>
    );
  }

  return null;
}
