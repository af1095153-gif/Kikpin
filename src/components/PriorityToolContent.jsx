import YouTubeFacade from './YouTubeFacade';

const YOUTUBE_WALKTHROUGH_ID = '';

const howToSteps = [
  { name: 'Copy the Pinterest Pin link', text: 'Open the public Pin in the Pinterest app or website, tap Share, and choose Copy Link.' },
  { name: "Paste into KikPin's Pinterest downloader", text: 'Paste the pinterest.com or pin.it link into the downloader and select Extract Media.' },
  { name: 'Download the original source MP4', text: 'Preview the available video and choose Download. KikPin saves the source quality Pinterest provides without adding a watermark.' },
];

const androidSteps = [
  { name: 'Copy the Pin link in the Pinterest Android app', text: 'Open the public video Pin in the Pinterest Android app and tap Share > Copy Link.' },
  { name: 'Paste the link into KikPin', text: 'Open Chrome, go to kikpin.me, paste the Pin or pin.it link, and select Extract Media.' },
  { name: 'Download the MP4 to your gallery', text: 'Preview the video and select Download. Open Chrome Downloads or your file manager, then move or copy the MP4 to your Gallery folder if it does not appear there automatically.' },
];

const iphoneSteps = [
  { name: 'Copy the Pin link', text: 'Open the public Pin in Pinterest and tap Share > Copy Link.' },
  { name: 'Paste into KikPin in Safari', text: 'Open Safari, go to kikpin.me, paste the link, and select Extract Media.' },
  { name: 'Save the video to Photos', text: 'Choose the video and download it. Safari saves the file to Files > Downloads. Open Files > Downloads, tap Share, then choose Save Video to add the MP4 to Photos.' },
];

const pcSteps = [
  { name: 'Copy the public Pin URL', text: 'Open the public Pin in your desktop browser and copy its address or use Share > Copy Link.' },
  { name: 'Extract the media in KikPin', text: 'Paste the link into KikPin and select Extract Media.' },
  { name: 'Download and locate the MP4', text: 'Preview the available video source and choose Download. Use the browser’s Downloads panel and Show in folder to find the saved MP4.' },
];

const imageSteps = [
  { name: 'Copy the Pinterest Pin link', text: 'Open the public Pinterest photo or carousel and copy its Pin link from Share or the browser address bar.' },
  { name: 'Paste the link into KikPin', text: 'Paste the pinterest.com or pin.it link into the downloader box above and select Extract Media.' },
  { name: 'Download the original image', text: 'Preview the image, choose each carousel slide you need, and download the source file. On iPhone, save it from Files > Downloads to Photos; on Android, check Downloads or Gallery.' },
];

const videoSteps = [
  { name: 'Copy a public Pinterest video link', text: 'Open a public Pinterest video, Reel, or Idea Pin and tap Share > Copy Link to get a pinterest.com or pin.it URL.' },
  { name: 'Paste the link into KikPin', text: 'Paste that link into the KikPin downloader above and select Extract Media.' },
  { name: 'Download the original HD MP4', text: 'Preview the available source video, choose the clip or slide you want if several are listed, and select Download. On iPhone, open Files > Downloads and use Share > Save Video to add it to Photos.' },
];

const gifMobileSteps = [
  { name: 'Copy the animated Pin link', text: 'Open the public animated Pin in the Pinterest app and tap Share > Copy Link.' },
  { name: 'Paste into KikPin on your phone', text: 'Open kikpin.me in Chrome on Android or Safari on iPhone and paste the link into the downloader above.' },
  { name: 'Download the available animation', text: 'Select Extract Media, preview the animation, and download the available source file. On Android, find it in Downloads or Gallery. On iPhone, open Files > Downloads and save a playable video to Photos with Share > Save Video.' },
];

const gifDesktopSteps = [
  { name: 'Copy the Pin URL', text: 'Open the animated Pin in your desktop browser and copy its address or use Share > Copy Link.' },
  { name: 'Paste and extract in KikPin', text: 'Paste the pinterest.com or pin.it link into KikPin and select Extract Media.' },
  { name: 'Check the format and download', text: 'Check the file extension and preview, then choose Download to save the available .GIF or MP4 file.' },
];

function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

function faqEntities(faqs) {
  return faqs.map((faq) => {
    const [question, answer] = Array.isArray(faq) ? faq : [faq.question, faq.answer];
    return {
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    };
  });
}

function priorityStructuredData({ path, breadcrumbName, howToName, description, steps, faqs }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://kikpin.me/' },
          { '@type': 'ListItem', position: 2, name: breadcrumbName, item: `https://kikpin.me${path}` },
        ],
      },
      {
        '@type': 'HowTo',
        name: howToName,
        description,
        totalTime: 'PT1M',
        step: steps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.name,
          text: step.text,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqEntities(faqs),
      },
    ],
  };
}

function FaqGrid({ faqs }) {
  return (
    <section aria-labelledby="priority-faq-heading" className="mt-12 border-t border-white/10 pt-10">
      <h2 id="priority-faq-heading" className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">Frequently Asked Questions</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {faqs.map((faq) => {
          const [question, answer] = Array.isArray(faq) ? faq : [faq.question, faq.answer];
          return (
            <article key={question} className="rounded-2xl border border-white/10 bg-[#141418] p-5">
              <h3 className="text-sm font-semibold leading-relaxed text-white">{question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{answer}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Steps({ steps }) {
  return (
    <ol className="mt-5 grid gap-3 md:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.text} className="flex gap-3 rounded-xl border border-white/10 bg-[#141418] p-4">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#E60023]/15 text-xs font-bold text-[#FF7182]">{index + 1}</span>
          <p className="text-sm leading-relaxed text-zinc-300">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

const h2Class = 'text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl';
const h2TopClass = 'mt-12 border-t border-white/10 pt-10 text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl';
const h3Class = 'mt-8 text-lg font-semibold text-white';
const pClass = 'mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400';
const linkClass = 'font-semibold text-zinc-200 underline underline-offset-4 hover:text-white';

export default function PriorityToolContent({ page }) {
  const { pathname } = page;

  if (pathname === '/pinterest-image-downloader') {
    const structuredData = priorityStructuredData({
      path: pathname,
      breadcrumbName: 'Pinterest Image & Photo Downloader',
      howToName: 'How to Download Pinterest Photos and Images',
      description: page.description,
      steps: imageSteps,
      faqs: page.faqs,
    });
    return (
      <section className="mt-16 border-t border-white/10 pt-12">
        <JsonLd data={structuredData} />
        <h2 className={h2Class}>How to Download Photos &amp; Images From Pinterest (Phone &amp; PC)</h2>
        <Steps steps={imageSteps} />
        <h2 className={h2TopClass}>Original Full-Resolution JPG &amp; PNG vs. Blurry Screenshots</h2>
        <p className={pClass}>A screenshot captures only the pixels visible on your screen and can include interface elements or compression. KikPin looks for the largest public image source it can resolve, such as an available originals path or a larger rendition, and saves it without extra re-encoding. Pinterest may already have resized or compressed the file, so the result is the original full resolution the source provides, not a guaranteed fixed pixel size. We do not upscale small images or add a watermark.</p>
        <h2 className={h2TopClass}>Convert Pinterest WebP Images to JPG &amp; Resize Locally</h2>
        <p className={pClass}>Pinterest can serve images as WebP. Use the free <a href="/tools/pinterest-webp-to-jpg" className={linkClass}>WebP-to-JPG Converter</a> to change the format in your browser. To change dimensions, open the <a href="/tools/pinterest-image-resizer" className={linkClass}>Pinterest Image Resizer</a>, or preview safe crop areas with the <a href="/tools/pinterest-safe-zone-checker" className={linkClass}>Safe Zone Checker</a>. These <a href="/tools" className={linkClass}>free Pinterest creator tools</a> run locally with HTML5 Canvas and do not upload your file.</p>
        <section className="mt-12 rounded-2xl border border-[#E60023]/30 bg-[#E60023]/[0.06] p-5 sm:p-6">
          <h2 className={h2Class}>Looking for a Video Cover Image Instead?</h2>
          <p className={pClass}>If you want the poster frame of a video Pin rather than a regular photo, use the <a href="/pinterest-thumbnail-downloader" className={linkClass}>Pinterest thumbnail downloader</a> to preview and save the original cover image as a JPG.</p>
        </section>
        <h2 className={h2TopClass}>Common Issues &amp; Fixes</h2>
        <h3 className={h3Class}>A carousel slide looks smaller than expected</h3>
        <p className={pClass}>Pinterest may only expose a resized rendition for that slide. Check the downloaded dimensions before using it in a large layout; KikPin does not upscale the file.</p>
        <h3 className={h3Class}>A WebP image will not open in an older app</h3>
        <p className={pClass}>Convert the downloaded WebP to JPG in your browser with the WebP-to-JPG tool, then open the new JPG in the app that needs it.</p>
        <h3 className={h3Class}>The image does not appear in my phone gallery</h3>
        <p className={pClass}>On Android, check Downloads first and confirm Chrome can save files. On iPhone, open Files &gt; Downloads and use Share &gt; Save Image to move it to Photos.</p>
        <FaqGrid faqs={page.faqs} />
      </section>
    );
  }

  if (pathname === '/pinterest-video-downloader') {
    const structuredData = priorityStructuredData({
      path: pathname,
      breadcrumbName: 'Pinterest Video Downloader',
      howToName: 'How to Download Pinterest Videos From a Link Online',
      description: page.description,
      steps: videoSteps,
      faqs: page.faqs,
    });
    return (
      <section className="mt-16 border-t border-white/10 pt-12">
        <JsonLd data={structuredData} />
        <h2 className={h2Class}>How to Download Pinterest Videos From a Link Online</h2>
        <Steps steps={videoSteps} />
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">For device-specific steps, read <a href="/how-to-download-pinterest-videos" className={linkClass}>how to download Pinterest videos on phone and PC</a>.</p>
        <h2 className={h2TopClass}>Original HD Quality (No Fake 2K/4K Upscaling)</h2>
        <p className={pClass}>KikPin saves the highest genuine video source Pinterest exposes for that Pin, such as 720p or 1080p when available. If Pinterest stores a 720p file, it stays 720p. We do not label a lower-resolution video as 2K or 4K, do not upscale it, and do not add a watermark. Check the source quality shown in the preview before you save.</p>
        <h2 className={h2TopClass}>Download Pinterest Reels &amp; Convert Pinterest to MP4</h2>
        <p className={pClass}>Public short-form Reels and video Pins can be saved as MP4 when Pinterest provides an MP4 or compatible video source. Paste the Reel link, review the available media, and download it in the format Pinterest serves. If a Pin is an animated image rather than a video, use the <a href="/pinterest-gif-downloader" className={linkClass}>Pinterest GIF Downloader</a>; for static Pins, use the <a href="/pinterest-image-downloader" className={linkClass}>Pinterest Image &amp; Photo Downloader</a>.</p>
        <h2 className={h2TopClass}>Save Pinterest Videos Without Watermark or Account Login</h2>
        <p className={pClass}>KikPin works in your browser with no account, no app install, and no pop-up ads. Only public Pins with a downloadable source can be processed; private, deleted, or restricted Pins are unavailable. Use the <a href="/tools" className={linkClass}>9 Free Pinterest Creator Tools</a> for local image tasks, and save only content you own or have permission to use. Need the poster frame instead? Use the <a href="/pinterest-thumbnail-downloader" className={linkClass}>Pinterest thumbnail downloader</a>.</p>
        <h2 className={h2TopClass}>Common Issues &amp; Quick Fixes</h2>
        <h3 className={h3Class}>Private, deleted, or restricted Pins</h3>
        <p className={pClass}>KikPin cannot access private boards or restricted Pins. Confirm that the Pin opens publicly in a browser and that you copied the individual Pin link, not a board link.</p>
        <h3 className={h3Class}>The video will not save on iPhone Safari</h3>
        <p className={pClass}>Wait for Safari to finish the download, open Files &gt; Downloads, tap the MP4, then choose Share &gt; Save Video to add it to Photos.</p>
        <h3 className={h3Class}>The downloaded MP4 has no audio</h3>
        <p className={pClass}>KikPin keeps the native audio track whenever Pinterest includes it in the source video. If the creator uploaded a muted video or Pinterest does not expose the audio, it cannot be added back.</p>
        <FaqGrid faqs={page.faqs} />
      </section>
    );
  }

  if (pathname === '/pinterest-gif-downloader') {
    const structuredData = priorityStructuredData({
      path: pathname,
      breadcrumbName: 'Pinterest GIF Downloader',
      howToName: 'How to Download GIFs From Pinterest',
      description: page.description,
      steps: gifMobileSteps,
      faqs: page.faqs,
    });
    return (
      <section className="mt-16 border-t border-white/10 pt-12">
        <JsonLd data={structuredData} />
        <h2 className={h2Class}>How to Download GIFs From Pinterest Step by Step</h2>
        <h3 className={h3Class}>Android &amp; iPhone</h3>
        <Steps steps={gifMobileSteps} />
        <h3 className={h3Class}>PC &amp; Mac</h3>
        <Steps steps={gifDesktopSteps} />
        <h2 className={h2TopClass}>Original GIF vs. MP4: How Pinterest Stores Animated Pins</h2>
        <p className={pClass}>Pinterest stores animated Pins in different ways. Some expose a real animated GIF, while others expose a looping MP4 video even when the Pin looks like a GIF. KikPin saves the original format and quality Pinterest provides and does not add a watermark. If the source is MP4, it will download as MP4; KikPin does not turn that video into a new GIF unless a GIF source is available. Check the downloaded extension and open the file in a compatible gallery or player.</p>
        <h2 className={h2TopClass}>Common Issues &amp; Fixes</h2>
        <h3 className={h3Class}>The downloaded file is MP4 instead of GIF</h3>
        <p className={pClass}>That means Pinterest served a looping video for the Pin. The file still contains the animation and plays in modern galleries and media players.</p>
        <h3 className={h3Class}>The GIF does not animate on my phone</h3>
        <p className={pClass}>Try opening the downloaded file in your browser or a media player. On iPhone, save a playable MP4 to Photos from Files &gt; Downloads with Share &gt; Save Video.</p>
        <FaqGrid faqs={page.faqs} />
      </section>
    );
  }

  if (pathname === '/how-to-download-pinterest-videos') {
    const structuredData = priorityStructuredData({
      path: pathname,
      breadcrumbName: 'How to Download Pinterest Videos',
      howToName: 'How to Download Pinterest Videos on Any Device',
      description: page.description,
      steps: howToSteps,
      faqs: page.faqs,
    });
    return (
      <section className="mt-16 border-t border-white/10 pt-12">
        <JsonLd data={structuredData} />
        <nav aria-label="Table of contents" className="rounded-2xl border border-white/10 bg-[#141418] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FF7182]">Table of Contents</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <li><a href="#android" className={linkClass}>Android</a></li>
            <li><a href="#iphone" className={linkClass}>iPhone &amp; iPad</a></li>
            <li><a href="#pc" className={linkClass}>PC &amp; Mac</a></li>
            <li><a href="#idea-pins" className={linkClass}>Idea Pins</a></li>
            <li><a href="#common-issues" className={linkClass}>Common Issues</a></li>
            <li><a href="#priority-faq-heading" className={linkClass}>FAQ</a></li>
          </ul>
        </nav>

        <h2 id="android" className={h2Class}>How to Download Videos From the Pinterest App (Android — Save to Gallery)</h2>
        <Steps steps={androidSteps} />
        <h3 className={h3Class}>Where Downloaded Pinterest Videos Go on Android</h3>
        <p className={pClass}>Chrome usually saves files in the phone’s Downloads folder. Gallery apps may take a moment to index a new video. Open the completed file from Downloads first, then use your file manager to move it to a gallery album. Check that Android has enough storage and that Chrome has permission to store downloaded files.</p>

        <h2 id="iphone" className={h2TopClass}>How to Download Pinterest Videos on iPhone &amp; iPad (iOS)</h2>
        <Steps steps={iphoneSteps} />
        <p className={pClass}>Need more detail on moving the file to Photos or Android Gallery? Read <a href="/blog/save-pinterest-videos-to-iphone-camera-roll-android-gallery" className={linkClass}>how to save Pinterest videos to iPhone Camera Roll and Android Gallery</a>.</p>

        <h2 id="pc" className={h2TopClass}>How to Download Pinterest Videos on PC &amp; Mac</h2>
        <Steps steps={pcSteps} />
        <h3 className={h3Class}>Faster One-Click Saving With Official Firefox &amp; Edge Extensions</h3>
        <p className={pClass}>If you save Pinterest videos often, use the official KikPin browser add-ons for Firefox and Microsoft Edge. They use Manifest V3 and activeTab-only access to send the public Pin you are viewing to KikPin. Visit the <a href="/extension" className={linkClass}>KikPin browser extension page</a> to install the add-on for your browser.</p>

        {YOUTUBE_WALKTHROUGH_ID ? (
          <section aria-labelledby="walkthrough-heading" className="mt-12 border-t border-white/10 pt-10">
            <h2 id="walkthrough-heading" className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">Watch: 30-Second Video Walkthrough</h2>
            <div className="mt-5 max-w-3xl"><YouTubeFacade videoId={YOUTUBE_WALKTHROUGH_ID} title="How to download Pinterest videos on KikPin" /></div>
          </section>
        ) : null}

        <h2 id="idea-pins" className={h2TopClass}>How to Download Pinterest Idea Pins With Audio</h2>
        <p className={pClass}>Idea Pins can contain several scenes. Paste the direct Idea Pin share link and review the available clips. KikPin keeps source audio when Pinterest includes it in the video file, and cannot add audio that is missing from the source. Read the full <a href="/blog/how-to-download-pinterest-videos-idea-pins-with-audio" className={linkClass}>Idea Pins with audio guide</a> for scene and audio troubleshooting.</p>

        <h2 id="common-issues" className={h2TopClass}>Common Issues &amp; Fixes When Downloading Pinterest Videos</h2>
        <h3 className={h3Class}>Pin Link Says Private or Unavailable</h3>
        <p className={pClass}>Only public Pins can be saved. If the Pin was deleted, moved to a private board, or restricted by its owner, KikPin cannot access it. Confirm the Pin opens publicly in a browser and copy its individual share link.</p>
        <h3 className={h3Class}>Downloaded MP4 Plays Without Sound</h3>
        <p className={pClass}>The original Pin may have been muted or used separately licensed audio that Pinterest does not include in the downloadable video. KikPin preserves native audio tracks whenever present, but it cannot restore sound that is absent from the source.</p>
        <h3 className={h3Class}>Video Won&apos;t Play on Older Devices</h3>
        <p className={pClass}>Pinterest serves H.264/HEVC MP4 streams. If an older phone or gallery app will not open the file, try VLC or another modern media player, or update the device’s gallery app.</p>

        <FaqGrid faqs={page.faqs} />
      </section>
    );
  }

  return null;
}
