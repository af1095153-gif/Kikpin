import { arabicSeoPages } from './arabicSeoPages.js';

export const seoPages = {
  '/pinterest-video-downloader': {
    pathname: '/pinterest-video-downloader',
    title: 'Pinterest Video Downloader — Save Available Source-Quality MP4 | KikPin',
    description:
      'Download public Pinterest videos as MP4 in the original source quality available from Pinterest. Works with pin.it links on Android, iPhone, and desktop—no app or added watermark.',
    h1: 'Pinterest Video Downloader (Original Source Quality)',
    eyebrow: 'MP4 · HD · Public Reels',
    lead:
      'Download public Pinterest videos and reels as MP4 files in the highest source quality Pinterest provides. Paste a standard Pin URL or pin.it shortcut and save it on Android, iPhone, Windows, or Mac.',
    sectionTitle: 'Download Pinterest videos in original HD',
    sectionIntro:
      'Use KikPin for public video Pins, short-form reels, and clips shared on Pinterest.',
    topics: [
      { title: 'MP4 and HD quality', description: 'Save the source MP4 Pinterest provides, including 1080p when it is available for the Pin.' },
      { title: 'Reels and video Pins', description: 'Paste a public reel or video Pin URL to preview the media and choose the download action.' },
      { title: 'No app or watermark', description: 'Download in your browser without installing an app, signing in, or adding a watermark.' },
    ],
    guideTitle: 'How to download Pinterest videos on any device',
    steps: [
      { title: 'Android', description: 'Copy the Pin link in Pinterest, open KikPin in Chrome, paste the link, then download the MP4 to your device.' },
      { title: 'iPhone', description: 'Copy the Pin link, open KikPin in Safari, paste it, and download. Find the file in Safari Downloads or save it to Photos from Files.' },
      { title: 'PC or Mac', description: 'Copy the Pin URL from your browser, paste it into KikPin, and choose Download HD to save the MP4.' },
    ],
    faqTitle: 'Pinterest video downloader FAQs',
    faqs: [
      { question: 'How do I save a Pinterest video to iPhone Safari or Gallery?', answer: 'Open KikPin in Safari, extract the public Pin, and tap Download. Safari saves the file to Downloads in Files; use Share > Save Video to add a compatible video to Photos.' },
      { question: 'Do Pinterest pin.it short links work?', answer: 'Yes. Paste a public pin.it link directly. KikPin follows the short link to its Pinterest Pin before extracting available media.' },
      { question: 'Can I download Pinterest videos in 1080p HD?', answer: 'KikPin downloads the best source quality Pinterest makes available for that Pin. If Pinterest only provides a lower-resolution version, KikPin cannot upscale it to 1080p.' },
      { question: 'How do I download a Pinterest Idea Pin with audio?', answer: 'Paste the public Idea Pin share link and select each available clip. Audio stays with the video when Pinterest includes it in the source file; missing source audio cannot be restored.' },
      { question: 'Does KikPin add a watermark to an HD MP4 download?', answer: 'No. KikPin does not add a watermark. The downloaded MP4 keeps the highest resolution Pinterest provides for that Pin, without artificial upscaling.' },
    ],
  },
  '/pinterest-image-downloader': {
    pathname: '/pinterest-image-downloader',
    title: 'Pinterest Image Downloader — Save Full-Resolution HD Photos | KikPin',
    description:
      'Download the largest public Pinterest image or carousel source KikPin can resolve in its available JPG, PNG, or WebP format, without additional re-encoding by KikPin.',
    h1: 'Pinterest Image Downloader',
    eyebrow: 'Original Resolution · Photos · Carousels',
    lead:
      'Save public Pinterest images and carousel slides in the highest resolution Pinterest provides. Paste a Pin link or pin.it shortcut to preview and download JPG or PNG files.',
    sectionTitle: 'Save Pinterest photos at source resolution',
    sectionIntro:
      'KikPin resolves the largest image available for public Pins instead of saving only a small preview.',
    imageVariantComparison: {
      title: 'Pinterest image URL variants: preview sizes vs. originals',
      headers: ['Pinterest path', 'Typical role', 'What to expect'],
      rows: [
        ['236x', 'Small preview rendition', 'Useful for quick previews; usually fewer pixels than larger variants.'],
        ['564x', 'Medium preview rendition', 'A resized delivery variant; dimensions can vary by image.'],
        ['736x', 'Larger preview rendition', 'Often a higher-resolution preview, but not necessarily the largest source.'],
        ['originals', 'Largest exposed source path', 'May provide more detail; it is not a guarantee of an untouched upload or a fixed resolution.'],
      ],
      note: 'These path labels describe Pinterest delivery variants, not guaranteed pixel dimensions. KikPin looks for the largest source it can resolve and does not re-encode it; Pinterest may already have resized or compressed the image. Inspect the downloaded file dimensions when exact size matters.',
    },
    topics: [
      { title: 'Full-resolution photos', description: 'Download the source image Pinterest serves, without re-encoding or adding compression.' },
      { title: 'Image carousels', description: 'Review the images available in a multi-image Pin and save the slide you need.' },
      { title: 'JPG and PNG', description: 'Keep the source format when Pinterest provides a JPG or PNG image.' },
    ],
    guideTitle: 'How to save Pinterest images',
    steps: [
      { title: 'Copy the Pin link', description: 'Open the public Pinterest image or carousel and copy its link using Share or the browser address bar.' },
      { title: 'Paste into KikPin', description: 'Paste the Pinterest or pin.it URL into the downloader above and select Extract Media.' },
      { title: 'Choose and save', description: 'Preview the available image, select a carousel slide when shown, and download the original file.' },
    ],
    faqTitle: 'Pinterest image downloader FAQs',
    faqs: [
      { question: 'Are images saved in their original resolution?', answer: 'KikPin selects the largest source image it can resolve for that public Pin, preferring an available originals source and then larger image renditions. Pinterest may resize or recompress media before KikPin receives it, so check the downloaded pixel dimensions; KikPin does not re-encode the selected source.' },
      { question: 'Can I download images from a Pinterest carousel?', answer: 'Yes. When Pinterest exposes multiple images, KikPin lists the available slides so you can preview and save each one.' },
      { question: 'How do I save Pinterest images on mobile?', answer: 'Open KikPin in Safari or Chrome, paste the Pin link, and download the image. On iPhone, use Files or Share > Save Image; on Android, find it in Downloads or Gallery.' },
      { question: 'Can I download Pinterest images as JPG, PNG, or WebP?', answer: 'KikPin saves the image format Pinterest provides for that Pin, such as JPG, PNG, or WebP when available. If Pinterest provides a PNG with transparency, the source transparency is preserved; downloading cannot create transparency that is absent from the source.' },
      { question: 'Do I need an account or app to download an HD Pinterest image?', answer: 'No. Open KikPin in a browser, paste the public Pin link, and download the available source image. No KikPin account or app is required, and no watermark is added.' },
    ],
  },
  '/pinterest-gif-downloader': {
    pathname: '/pinterest-gif-downloader',
    title: 'Pinterest GIF Downloader — Save Animated Pinterest GIFs Free | KikPin',
    description:
      'Save animated GIFs from Pinterest in original quality with KikPin. Free, fast, watermark-free, and works in any browser.',
    h1: 'Pinterest GIF Downloader',
    eyebrow: 'Animated GIFs · Original Quality',
    lead:
      'Save public animated Pinterest GIFs in the original quality available. Paste a Pinterest or pin.it link and use KikPin in any modern browser—no login or watermark.',
    sectionTitle: 'Save animated Pinterest GIFs',
    sectionIntro:
      'KikPin finds the media Pinterest makes available for a public Pin and provides a direct download.',
    topics: [
      { title: 'Animated media', description: 'Save the animated source when Pinterest exposes a GIF or a compatible video file.' },
      { title: 'Original quality', description: 'Download the available source file without adding a watermark or re-encoding it.' },
      { title: 'Browser based', description: 'Use the downloader from a phone, tablet, or desktop without installing an app.' },
    ],
    guideTitle: 'How to download a Pinterest GIF',
    steps: [
      { title: 'Copy the Pin URL', description: 'Open the public Pin that contains the animation and copy its link from Pinterest or your browser.' },
      { title: 'Extract the media', description: 'Paste the Pinterest or pin.it URL into KikPin and select Extract Media to preview the result.' },
      { title: 'Download and play', description: 'Choose Download to save the available GIF or video file, then open it in a compatible player or gallery app.' },
    ],
    faqTitle: 'Pinterest GIF downloader FAQs',
    faqs: [
      { question: 'Will an animated Pinterest GIF play on Android and iPhone?', answer: 'KikPin downloads the source format Pinterest provides. Most modern browsers can play GIFs; if the file is a video, open it in Photos, Gallery, or a compatible media player.' },
      { question: 'Do pin.it links work for GIF Pins?', answer: 'Yes. Paste the public pin.it short link into KikPin. The link is resolved to the Pinterest Pin before its available media is extracted.' },
      { question: 'Will the downloaded GIF keep its animation and quality?', answer: 'KikPin saves the available original media without adding a watermark. The file format and quality depend on what Pinterest serves for that Pin.' },
      { question: 'Does Pinterest sometimes serve GIF Pins as MP4 videos?', answer: 'Yes. Some animated-looking Pins are served as MP4 video instead of a .gif file. KikPin downloads the format available from Pinterest, so check the file extension after saving.' },
      { question: 'How do I save an animated Pinterest GIF to my phone?', answer: 'Copy the public Pin link, open KikPin in Safari or Chrome, paste it, select Extract Media, then download the available animation. On iPhone, save a compatible file from Files to Photos; on Android, check Downloads or Gallery.' },
    ],
  },
  '/idea-pin-downloader': {
    pathname: '/idea-pin-downloader',
    title: 'Pinterest Idea Pin Downloader — Save Idea Pins & Reels With Audio | KikPin',
    description:
      'Download Pinterest Idea Pins and Reels in HD with original audio intact. Free, no watermark, and no login required on KikPin.me.',
    h1: 'Pinterest Idea Pin Downloader (With Audio)',
    eyebrow: 'Idea Pins · Reels · Original Audio',
    lead:
      'Download media from public Pinterest Idea Pins and Reels. KikPin keeps the original audio when it is included in the source video and lets you choose from available slides or clips.',
    sectionTitle: 'Save Pinterest Idea Pins and Reels',
    sectionIntro:
      'Paste a public Pin link to preview the video clips and images Pinterest makes available for download.',
    topics: [
      { title: 'Audio preserved', description: 'Video downloads retain the source audio track when Pinterest provides it with the media.' },
      { title: 'Multi-page Pins', description: 'Preview and choose individual video or image slides from multi-page Idea Pins.' },
      { title: 'Mobile and desktop', description: 'Use the same browser-based downloader on iPhone, Android, Windows, or Mac.' },
    ],
    guideTitle: 'How to download a Pinterest Idea Pin',
    steps: [
      { title: 'Copy the Idea Pin link', description: 'Open the public Idea Pin or Reel in Pinterest and copy its link using the Share menu.' },
      { title: 'Paste and extract', description: 'Open KikPin, paste the URL, and select Extract Media to see available video clips and slides.' },
      { title: 'Select a slide and save', description: 'Choose the clip or image you want, then download it. Video audio is retained when present in the source.' },
    ],
    faqTitle: 'Pinterest Idea Pin downloader FAQs',
    faqs: [
      { question: 'Will downloaded Idea Pin videos keep their audio?', answer: 'KikPin preserves the source audio when Pinterest includes it in the available video stream. Muted or missing source audio cannot be added back.' },
      { question: 'Can I download every page of a multi-page Idea Pin?', answer: 'If Pinterest exposes the Pin slides, KikPin lists them in the result so you can select and download each available video or image.' },
      { question: 'Can I download Idea Pins on a phone?', answer: 'Yes. Use Safari on iPhone or Chrome on Android, paste the public Pin link, and download the available media to your device.' },
    ],
  },
  '/pinterest-story-downloader': {
    pathname: '/pinterest-story-downloader',
    title: 'Pinterest Story Downloader — Save Story Pins in HD Without Watermarks | KikPin',
    description: 'Download public Pinterest Story Pins in the quality Pinterest provides. Free, no added watermark, no pop-ups, and no login.',
    h1: 'Pinterest Story Downloader',
    eyebrow: 'Pinterest Stories · Original Quality',
    lead: 'Save media from public Pinterest Story Pins in the source quality available. Paste a Pin or pin.it link to preview the available video or image.',
    sectionTitle: 'Download Pinterest Story Pins in HD',
    sectionIntro: 'KikPin handles public Story Pins through the same simple paste-and-extract workflow as other Pinterest media.',
    topics: [
      { title: 'Public story media', description: 'Extract the source image or video Pinterest makes available for public Story Pins.' },
      { title: 'No watermark added', description: 'Save available source media without overlaying a KikPin watermark.' },
      { title: 'Works in your browser', description: 'Use the same downloader on Android, iPhone, Windows, or Mac without an app or account.' },
    ],
    guideTitle: 'How to download a Pinterest Story Pin',
    steps: [
      { title: 'Copy the public Pin link', description: 'Open the Story Pin in Pinterest and use Share > Copy Link.' },
      { title: 'Paste the link', description: 'Paste the Pinterest or pin.it URL into KikPin and select Extract Media.' },
      { title: 'Preview and save', description: 'Review the available source and download the file to your device.' },
    ],
    faqTitle: 'Pinterest Story downloader FAQs',
    faqs: [
      { question: 'Can KikPin download every Pinterest Story?', answer: 'KikPin can process public Stories only when Pinterest makes the source media accessible. Private, expired, deleted, or restricted content is unavailable.' },
      { question: 'Will downloads include a watermark?', answer: 'KikPin does not add a watermark. Any watermark already included in the original source remains part of that source.' },
      { question: 'Does this work on mobile?', answer: 'Yes. Open KikPin in Safari or Chrome, paste the public Story Pin link, and save the available file.' },
    ],
  },
  '/pinterest-carousel-downloader': {
    pathname: '/pinterest-carousel-downloader',
    title: 'Pinterest Carousel Downloader — Save Every Slide and Image | KikPin',
    description: 'Preview and download the available images and clips from a public multi-slide Pinterest carousel. No login or added watermark.',
    h1: 'Pinterest Carousel Downloader',
    eyebrow: 'Multi-slide Pins · Images · Clips',
    lead: 'Save the images or video clips Pinterest exposes from a public multi-slide Pin. Paste its direct URL to review each available item and download the files you need.',
    sectionTitle: 'Save Pinterest carousel slides individually',
    sectionIntro: 'When Pinterest exposes multiple media items, KikPin lets you preview the result and select each available slide.',
    topics: [
      { title: 'Review every available item', description: 'See the images or clips Pinterest exposes for the public multi-slide Pin.' },
      { title: 'Download slides one by one', description: 'Use the result selector to save the individual media items available from the source.' },
      { title: 'Keep the source quality', description: 'Files are delivered in the quality Pinterest provides; KikPin does not upscale or add a watermark.' },
    ],
    guideTitle: 'How to download a Pinterest carousel',
    steps: [
      { title: 'Copy the carousel link', description: 'Open the public carousel itself and copy its Share link, not the board URL.' },
      { title: 'Extract its media', description: 'Paste the URL into KikPin and select Extract Media to load the available slides.' },
      { title: 'Choose each slide', description: 'Preview and download each image or clip you want to keep.' },
    ],
    faqTitle: 'Pinterest carousel downloader FAQs',
    faqs: [
      { question: 'Can I save every carousel slide?', answer: 'KikPin lists each slide Pinterest exposes to the public page. Some Pins may not expose every item as a separate downloadable file.' },
      { question: 'Can a carousel contain video clips?', answer: 'Yes. Pinterest may provide image slides, clips, or a mix. The formats available depend on the Pin.' },
      { question: 'Are the files compressed?', answer: 'KikPin uses the available source files and does not re-encode them. Resolution depends on Pinterest’s source.' },
      { question: 'Can I download Pinterest carousel slides on an iPhone or Android phone?', answer: 'Yes. Copy the public Pin link, open KikPin in Safari or Chrome, paste it, select Extract Media, and download the available slides. On iPhone, use Files or Save Image; on Android, check Downloads or Gallery.' },
      { question: 'Can the Pinterest carousel downloader save slides in HD?', answer: 'It saves the source images Pinterest makes available for that Pin. Resolution varies by source, and KikPin does not upscale a lower-resolution slide.' },
    ],
  },
  '/pinterest-idea-pin-downloader': {
    pathname: '/pinterest-idea-pin-downloader',
    title: 'Pinterest Idea Pin Downloader — Download with Original Audio | KikPin',
    description: 'Download public Pinterest Idea Pins with original audio when included in the source video. Preview clips and slides; no account or watermark.',
    h1: 'Pinterest Idea Pin Downloader With Audio',
    eyebrow: 'Idea Pins · Video Clips · Original Audio',
    lead: 'Preview and download available clips and images from public Pinterest Idea Pins. Source audio stays with a video when Pinterest includes it in the media.',
    sectionTitle: 'Download Pinterest Idea Pins with audio',
    sectionIntro: 'Paste a public Idea Pin URL and review the slides and clips available from its source.',
    topics: [
      { title: 'Audio from the source', description: 'Video downloads retain audio when it is included in the media Pinterest provides.' },
      { title: 'Individual slides and clips', description: 'Select from the images and videos exposed for the multi-page Idea Pin.' },
      { title: 'No login or watermark', description: 'Use KikPin in a browser and save available public media without account setup.' },
    ],
    guideTitle: 'How to download an Idea Pin',
    steps: [
      { title: 'Copy the Pin URL', description: 'Open the public Idea Pin and choose Share > Copy Link.' },
      { title: 'Paste and extract', description: 'Paste its URL in the downloader above to load the source media.' },
      { title: 'Pick the clip or slide', description: 'Review available items and download the one you need; source audio is preserved when present.' },
    ],
    faqTitle: 'Pinterest Idea Pin downloader FAQs',
    faqs: [
      { question: 'Will the original audio be kept?', answer: 'Yes, when the audio is present in Pinterest’s source video. KikPin cannot add audio that is absent from the source.' },
      { question: 'Can I download separate Idea Pin slides?', answer: 'KikPin displays the slides Pinterest exposes as individual media items so you can select an available clip or image.' },
      { question: 'Can I download Idea Pins on a phone?', answer: 'Yes. Use KikPin in Safari or Chrome, paste the public link, and save the available media.' },
    ],
  },
  '/how-to-download-pinterest-videos': {
    pathname: '/how-to-download-pinterest-videos',
    title: 'How to Download Pinterest Videos – iPhone, Android & PC',
    description:
      'Step-by-step guide to downloading public Pinterest videos on iPhone, Android, and PC. Includes pin.it troubleshooting and private Pin limitations.',
    h1: 'How to Download Pinterest Videos',
    eyebrow: 'iPhone · Android · PC/Desktop',
    lead:
      'Follow this guide to copy a public Pinterest Pin or pin.it link and save its video on iPhone (iOS), Android, or a PC/Desktop browser. Troubleshooting covers private and unavailable Pins too.',
    sectionTitle: 'Step-by-step by device',
    sectionIntro:
      'Copy the link first, then paste it into the KikPin box above and select Download.',
    topics: [
      { title: 'iPhone (iOS)', description: 'Open the Pin in the Pinterest app, tap the share or ••• menu, choose Copy Link, and paste the pinterest.com or pin.it link into KikPin in Safari.' },
      { title: 'Android', description: 'Open the Pin, use Share or Copy Link, then paste the URL into KikPin in Chrome or another mobile browser.' },
      { title: 'PC/Desktop browsers', description: 'Open the Pin in Chrome, Edge, Firefox, or Safari, copy the address bar or share URL, and paste it into KikPin.' },
    ],
    guideTitle: 'Download a Pinterest video in three steps',
    steps: [
      { title: 'Copy a public Pin link', description: 'Use Share > Copy Link in Pinterest or copy the URL from your desktop browser.' },
      { title: 'Paste into KikPin', description: 'Open KikPin on your device, paste the link, and select Extract Media.' },
      { title: 'Download the file', description: 'Preview the available video and select Download to save it to your device.' },
    ],
    faqTitle: 'Pinterest video download guide FAQs',
    faqs: [
      { question: 'Can I download private Pins?', answer: 'No. KikPin only works with public Pins you can access. Deleted, private, or restricted content cannot be extracted.' },
      { question: 'Do short pin.it links work?', answer: 'Yes. Paste a public pin.it link directly into the downloader. KikPin follows the short link to the Pin.' },
      { question: 'Why is a Pin unavailable?', answer: 'The Pin may be private, deleted, region-restricted, or no longer served by Pinterest. Try copying a fresh link to a public Pin.' },
    ],
  },
};

export function getSeoPage(pathname, locale = 'en') {
  if (locale === 'ar') return arabicSeoPages[pathname] || null;
  return seoPages[pathname] || null;
}
