import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import { DownloaderPanel } from './components/DownloaderPanel';
import FAQStructuredData from './components/FAQStructuredData';
import { Header } from './components/Header';
import { SiteFooter } from './components/ToolLinks';
import { WordPressIcon, WORDPRESS_PLUGIN_URL, wordpressPluginCopy } from './components/WordPressIcon';
import { hinglishLatestCards } from './hinglishBlogPosts';

const edgeUrl = 'https://microsoftedge.microsoft.com/addons/detail/kikpin-pinterest-video-/kpgnbgodaeeapgnahngpaoijkonoboae';
const firefoxUrl = 'https://addons.mozilla.org/addon/kikpin-pinterest-downloader/';

const hinglishCopy = {
  eyebrow: 'Public Pins · Original Source Quality · Bina Login',
  h1: 'Pinterest Video Download Kaise Kare — Free HD & Bina Watermark',
  subtitle: 'Bas public Pinterest ya pin.it link paste karein aur video, Idea Pin (audio ke sath), HD photo, GIF ya carousel seedhe phone gallery me save karein. Jo original quality Pinterest deta hai (720p ya 1080p) wahi milti hai—koi fake 4K nahi, koi pop-up ad ya login nahi.',
  placeholder: 'Pinterest ya pin.it link yahan paste karein',
  paste: 'Paste',
  extract: 'Media Nikalein',
  sample: 'Example try karein:',
  sampleVideo: 'Sample Video Pin',
  sampleImage: 'Sample HD Photo',
  loading: 'Media dhoondh rahe hain…',
  error: 'Public Pinterest ya pin.it link daalein.',
  download: 'Download',
  coverDownload: 'Cover JPG download karein',
  coverError: 'Cover image download nahi ho payi.',
};

const features = [
  ['Pinterest Video & MP4 (Bina Watermark)', 'Public video ya Reel Pin ka link paste karein aur original HD MP4 file download karein; original sound hone par audio bhi sath save hota hai.'],
  ['Idea Pins Audio ke Sath & Carousels', 'Multi-slide Idea Pins, Story Pins aur carousels ke har available video clip aur slide ko preview karke alag-alag save karein.'],
  ['Original HD Photos & Animated GIFs', 'Blurry preview ki jagah Pinterest ka original high-resolution photo ya animated GIF download karein—bina compression aur bina watermark ke.'],
];

const comparisonRows = [
  ['Pop-ups & Login', 'Koi pop-up nahi · koi login nahi', 'Ads aur login alag-alag'],
  ['Source Quality & Audio', 'Original source file; audio agar source me ho', 'Quality aur audio service par depend'],
  ['Extension Permissions', 'Manifest V3 · sirf activeTab', 'Extra permissions maang sakte hain'],
];

const steps = [
  ['Link copy karein (pin.it ya pinterest.com/pin/)', 'Public Pin kholein aur Share ya ••• menu se Copy Link dabayein. pin.it/... short link aur pinterest.com/pin/... full link dono chalte hain.'],
  ['KikPin me Paste karein', 'Browser me kikpin.me/hinglish kholein, link box me paste karein aur Media Nikalein dabayein.'],
  ['Download karke gallery me save karein', 'Available video, Idea Pin clip, photo ya GIF preview karein aur Download dabayein. File original source quality me save hoti hai.'],
];

const devices = [
  ['Android (Chrome — Bina App ke)', 'Chrome me link paste karke download karein. File Downloads folder me aati hai aur Gallery me bhi dikhti hai; agar turant na dikhe to file manager se Gallery me move karein.'],
  ['iPhone & iPad (Safari → Files → Downloads → Share → Save Video to Camera Roll)', 'Safari me link paste karke download karein, phir Files → Downloads me file kholein aur Share → Save Video se Photos (Camera Roll) me save karein.'],
  ['PC & Mac', 'Browser me link paste karein, available media preview karein aur file ko Downloads folder me save karein.'],
];

const creatorTools = [
  ['Pinterest Audio (MP3) Downloader', '/hinglish/pinterest-audio-downloader', 'Pinterest video se sirf sound ya music MP3/M4A me browser ke andar download karein.'],
  ['Photo Gallery Me Save Karein', '/hinglish/pinterest-image-downloader', 'Original HD Pinterest photos bina screenshot aur bina blur direct gallery me save karein.'],
  ['Pinterest GIF Downloader', '/hinglish/pinterest-gif-downloader', 'Animated Pinterest GIFs bina watermark original GIF ya MP4 me download karein.'],
  ['Pinterest Thumbnail Downloader', '/pinterest-thumbnail-downloader', 'Pinterest video ka thumbnail ya cover image JPG me kaise download kare.'],
  ['pin.it Link Expander', '/pin-it-link-expander', 'pin.it short link ko full Pinterest Pin URL aur ID me expand karein.'],
  ['WebP to JPG Converter', '/tools/pinterest-webp-to-jpg', 'Pinterest WebP image ko JPG ya PNG me online free convert karein (batch me, bina upload kiye).'],
  ['Pinterest Image Resizer', '/tools/pinterest-image-resizer', 'Photo ko Pinterest Pin size (1000x1500 aur 8 presets) me resize karein.'],
  ['Pinterest Font Generator', '/tools/pinterest-font-generator', 'Pinterest bio, profile name aur board title ke liye 15+ stylish Unicode fonts copy-paste karein.'],
];

export const hinglishFaqs = [
  ['Pinterest se video download kaise kare bina app aur bina watermark ke?', 'Public Pin ka link copy karein, kikpin.me/hinglish kholein, link paste karke Media Nikalein dabayein aur available MP4 download karein. Koi app ya login nahi chahiye, aur KikPin koi watermark nahi lagata. Quality wahi rehti hai jo Pinterest source me deta hai, jaise 720p ya 1080p.'],
  ['Android aur iPhone gallery (Camera Roll) me Pinterest video kaise save kare?', 'Android par Chrome me link paste karke download karein; file Downloads folder me aati hai aur Gallery me bhi dikhne lagti hai. iPhone par Safari se download karein, phir Files → Downloads me file kholein aur Share → Save Video se Photos (Camera Roll) me save karein.'],
  ['Kya pin.it short link se video aur photo download ho jata hai?', 'Haan. pin.it/... short link ya pinterest.com/pin/... full link dono paste kar sakte hain. KikPin short link ko resolve karke public Pin ka available video ya photo nikal deta hai.'],
  ['Kya Pinterest Idea Pin audio ke sath download hota hai?', 'Idea Pin ka audio tabhi video ke sath aata hai jab Pinterest ke source clip me audio maujood ho. Multi-slide Idea Pin ke har available clip ko alag download kar sakte hain, aur source me sound hone par browser me hi sirf MP3 ya M4A audio bhi save kar sakte hain.'],
  ['Pinterest se HD photo, GIF aur carousel slides kaise download kare?', 'Public Pin ka link paste karein aur Media Nikalein dabayein. Photo original high resolution me, animated GIF uske source format me, aur carousel ke har slide ko alag-alag preview karke download karein.'],
  ['Pinterest video ka thumbnail (cover image) kaise download kare?', 'Pin link extract karke video ke sath available thumbnail use karein, ya KikPin ke free Pinterest Thumbnail Downloader tool me Pin link daal kar cover image JPG me save karein.'],
  ['Pinterest WebP photo ko JPG me kaise convert kare bina kisi software ke?', 'KikPin ke free WebP to JPG Converter kholen, WebP image select karein aur JPG ya PNG me convert karein. Conversion browser me HTML5 Canvas se hota hai, photo server par upload nahi hoti.'],
  ['Kya KikPin free aur safe hai? Kya Pinterest login ya account chahiye?', 'Haan, KikPin bilkul free hai aur koi Pinterest login ya account nahi chahiye. Sirf public Pin links process hote hain, koi pop-up ad nahi hai, aur creator tools aapke browser me hi kaam karte hain. Sawal ho to support@kikpin.me par likhein.'],
  ['Kya private board ya deleted Pin download kar sakte hain?', 'Nahi. Sirf public Pins download ho sakte hain. Private board, secret Pin ya deleted Pin Pinterest se available nahi hota, isliye KikPin use download nahi kar sakta.'],
];

export default function HinglishHome() {
  return (
    <div lang="hi-Latn" dir="ltr" className="min-h-screen bg-[#0B0B0E] text-[#F4F4F6]">
      <FAQStructuredData faqs={hinglishFaqs} />
      <Header locale="hi-Latn" actionLabel={hinglishCopy.paste} />

      <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
        <p className="text-xs text-zinc-400">Devanagari Hindi me padhna chahte hain? <a href="/hi" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">→ /hi</a></p>
      </div>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-10">
        <DownloaderPanel copy={hinglishCopy} locale="hi-Latn" />

        <section aria-labelledby="hinglish-extension-heading" className="mt-12 rounded-2xl border border-white/[0.08] bg-[#111114] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
          <div>
            <h2 id="hinglish-extension-heading" className="text-xl font-bold text-white">Browser me 1-Click Pinterest Downloader</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">Mozilla Firefox aur Microsoft Edge ke liye lightweight Manifest V3 add-on (sirf activeTab permission ke sath), taaki aap jo Pin dekh rahe hain use seedhe KikPin par bhej sakein.</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-0 sm:shrink-0">
            <a href={edgeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#E60023] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#c9001f]">Microsoft Edge ke liye<ExternalLink aria-hidden="true" className="size-4" /></a>
            <a href={firefoxUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm font-semibold text-zinc-100 transition-colors hover:bg-white/5">Firefox ke liye<ExternalLink aria-hidden="true" className="size-4" /></a>
          </div>
        </section>

        <section aria-labelledby="hinglish-wp-plugin-heading" className="mt-4 rounded-2xl border border-white/[0.08] bg-[#111114] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-400">
              <WordPressIcon size={20} />
            </span>
            <div>
              <h2 id="hinglish-wp-plugin-heading" className="text-xs font-semibold uppercase tracking-wide text-sky-400">{wordpressPluginCopy['hi-Latn'].eyebrow}</h2>
              <p className="mt-1.5 text-sm font-semibold text-white">{wordpressPluginCopy['hi-Latn'].title}</p>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-zinc-400">{wordpressPluginCopy['hi-Latn'].description}</p>
            </div>
          </div>
          <div className="mt-4 flex shrink-0 sm:mt-0">
            <a href={WORDPRESS_PLUGIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm font-semibold text-zinc-100 transition-colors hover:border-sky-400/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
              {wordpressPluginCopy['hi-Latn'].button}<ExternalLink aria-hidden="true" className="size-4" />
            </a>
          </div>
        </section>

        <section aria-labelledby="hinglish-features-heading" className="mt-14">
          <h2 id="hinglish-features-heading" className="text-2xl font-bold text-white">KikPin Kyun Use Karein?</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {features.map(([title, description]) => (
              <li key={title} className="rounded-xl border border-white/[0.08] bg-[#141418] p-5">
                <Check aria-hidden="true" className="size-5 text-[#FF7182]" />
                <h3 className="mt-3 text-sm font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="hinglish-compare-heading" className="mt-14">
          <h2 id="hinglish-compare-heading" className="text-2xl font-bold text-white">KikPin vs Aam Ad-Wale Downloaders</h2>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[560px] text-left text-sm">
              <caption className="sr-only">KikPin aur aam downloaders ka farak</caption>
              <thead className="bg-[#141418] text-xs uppercase tracking-wide text-zinc-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Kya Zaroori Hai</th>
                  <th scope="col" className="px-4 py-3 text-white">KikPin</th>
                  <th scope="col" className="px-4 py-3">Aam Downloaders</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {comparisonRows.map(([label, kikpin, typical]) => (
                  <tr key={label}>
                    <th scope="row" className="px-4 py-3 font-medium text-white">{label}</th>
                    <td className="px-4 py-3 text-zinc-300">{kikpin}</td>
                    <td className="px-4 py-3 text-zinc-500">{typical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="hinglish-guide-heading" className="mt-14">
          <h2 id="hinglish-guide-heading" className="text-2xl font-bold text-white">Pinterest Se Video Gallery Me Kaise Save Kare — Android, iPhone &amp; PC</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">Pura flow simple hai: Share / ••• → Copy Link → KikPin me Paste → Media Nikalein → Download.</p>
          <ol className="mt-5 grid gap-3 md:grid-cols-3">
            {steps.map(([title, description], index) => (
              <li key={title} className="rounded-xl border border-white/10 bg-[#141418] p-5">
                <div className="flex items-start gap-3">
                  <span aria-hidden="true" className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E60023]/15 text-sm font-bold text-[#FF7182]">{index + 1}</span>
                  <h3 className="pt-1 font-semibold text-white">{title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{description}</p>
              </li>
            ))}
          </ol>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {devices.map(([title, description]) => (
              <article key={title} className="rounded-xl border border-white/10 bg-[#141418] p-5">
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-zinc-500">Pinterest ka native &quot;Download image&quot; option sirf kuch image Pins par milta hai, videos par nahi. Private ya deleted Pins download nahi ho sakte.</p>
        </section>

        <section aria-labelledby="hinglish-tools-heading" className="mt-14 rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
          <h2 id="hinglish-tools-heading" className="text-2xl font-bold text-white">8 Free Pinterest Creator Tools (Seedhe Browser Me — Bina Upload Kiye)</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">HTML5 Canvas aur local browser processing—aapki photos aur text kabhi server par upload nahi hote.</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {creatorTools.map(([title, href, description]) => (
              <li key={href}>
                <a href={href} className="flex h-full flex-col rounded-xl border border-white/10 bg-black/20 p-4 transition-colors hover:border-[#E60023]/40">
                  <h3 className="text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-zinc-300">Tool kholein <ArrowRight aria-hidden="true" className="size-3.5" /></span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="hinglish-blog-heading" className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-300">KikPin Hinglish</p>
              <h2 id="hinglish-blog-heading" className="mt-2 text-2xl font-bold text-white">Latest from the Blog</h2>
            </div>
            <div className="flex flex-wrap gap-4 text-sm font-semibold text-zinc-300">
              <a href="/hinglish/blog" className="hover:text-white">Sabhi articles aur guides <ArrowRight aria-hidden="true" className="ml-1 inline size-4" /></a>
            </div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {hinglishLatestCards.map((card) => (
              <a key={card.id} href={card.href} className="flex flex-col rounded-xl border border-white/10 bg-[#141418] p-5 transition-colors hover:border-[#E60023]/40">
                <p className="text-xs font-semibold text-zinc-400">{card.category} · {card.readTime}</p>
                <h3 className="mt-3 text-base font-bold leading-snug text-white">{card.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{card.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-zinc-300">Guide padhein <ArrowRight aria-hidden="true" className="size-3.5" /></span>
              </a>
            ))}
          </div>
        </section>

        <section id="faq" aria-labelledby="hinglish-faq-heading" className="mt-14">
          <h2 id="hinglish-faq-heading" className="text-2xl font-bold text-white">Aksar Poochhe Jaane Wale Sawal</h2>
          <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
            {hinglishFaqs.map(([question, answer]) => (
              <details key={question} className="group py-4">
                <summary className="cursor-pointer list-none text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">{question}<span className="float-right text-zinc-400 group-open:rotate-45">+</span></summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter locale="hi-Latn" />
    </div>
  );
}
