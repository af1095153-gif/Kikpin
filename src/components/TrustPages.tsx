import { Check, ShieldCheck, Zap } from 'lucide-react';
import { InfoPageShell } from './InfoPageShell';

const comparisons = [
  ['Pop-up ads and download buttons', 'KikPin has 0 pop-up ads, 0 redirects, and 0 fake download buttons in the download flow.', 'There is no category-wide standard. Check the exact site flow and avoid buttons that do not clearly identify the file they download.'],
  ['Browser extension access', 'The Manifest V3 extension requests activeTab only; it does not declare broad host permissions.', 'Permissions are defined by each extension. Review the store listing before installing.'],
  ['Remote executable code', 'The extension ships its popup code with the add-on and does not load remote scripts.', 'Review each publisher’s package and store disclosures; implementation differs.'],
  ['Idea Pin audio', 'The downloaded video keeps audio only when Pinterest includes an audio track in its source.', 'Audio retention depends on the source file and the specific tool’s handling.'],
  ['Source resolution', 'KikPin selects an exposed source variant and does not upscale lower-resolution files.', 'A resolution promise is meaningful only when tied to the actual Pin source; inspect the output dimensions.'],
  ['Creator tools and uploads', 'Image resizing, color extraction, safe-zone preview, and WebP conversion run locally in browser Canvas.', 'Upload and processing practices depend on the specific tool; check its privacy notice.'],
  ['Account and watermark', 'No KikPin account is required; KikPin does not add a watermark.', 'Account requirements and watermark behavior are product-specific.'],
];

export function ComparePage() {
  return (
    <InfoPageShell eyebrow="Compare" title="Compare Pinterest download workflows" description="A documented feature-by-feature review of KikPin alongside the specific checks to make before using another downloader. Third-party tools differ, so no category-wide claims are presented as competitor audits.">
      <div className="max-w-none space-y-8">
        <section aria-labelledby="comparison-table-heading">
          <h2 id="comparison-table-heading" className="sr-only">KikPin and other downloader features</h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="sr-only">Implementation details for KikPin and product-specific questions to check in other downloaders</caption>
              <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-zinc-400"><tr><th scope="col" className="px-5 py-4">Feature</th><th scope="col" className="px-5 py-4 text-white">KikPin implementation</th><th scope="col" className="px-5 py-4">What to verify elsewhere</th></tr></thead>
              <tbody className="divide-y divide-white/10">{comparisons.map(([item, ours, others]) => <tr key={item}><th scope="row" className="px-5 py-4 font-semibold text-white">{item}</th><td className="px-5 py-4 text-zinc-300"><Check className="mr-2 inline size-4 text-[#00B67A]" />{ours}</td><td className="px-5 py-4 text-zinc-400">{others}</td></tr>)}</tbody>
            </table>
          </div>
        </section>
        <section aria-labelledby="tradeoffs-heading" className="space-y-4">
          <h2 id="tradeoffs-heading" className="text-2xl font-bold text-white">Honest trade-offs: when another option makes sense</h2>
          <div className="grid gap-4 md:grid-cols-2">
<article className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h3 className="text-lg font-bold text-white">When Pinterest’s own Save or Download is better</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">Use Pinterest’s built-in Save action to organize a Pin on a board while keeping the original attribution and platform context. If the creator has enabled Pinterest’s native video download, that is the direct first-party option and may include the creator watermark.</p></article>
          <article className="rounded-2xl border border-white/10 bg-[#141418] p-5"><h3 className="text-lg font-bold text-white">When a bulk board tool is better</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">If you need to archive or reorganize many Pins at once, a purpose-built bulk board manager may fit better than a one-Pin-at-a-time downloader. Confirm its permissions, export format, and terms before granting account access.</p></article>
          </div>
        </section>
        <section aria-labelledby="comparison-sources-heading" className="rounded-2xl border border-white/10 bg-[#111114] p-5">
          <h2 id="comparison-sources-heading" className="text-base font-bold text-white">Evidence and scope</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">KikPin-specific claims above are checked against the published extension manifest, shipped extension files, and in-browser tool implementations in this project. No named competitor was independently audited; third-party cells describe the questions to verify rather than inventing category-wide statistics.</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm"><li><a className="underline underline-offset-4 text-zinc-200 hover:text-white" href="/extension">KikPin extension details</a></li><li><a className="underline underline-offset-4 text-zinc-200 hover:text-white" href="https://microsoftedge.microsoft.com/addons/detail/kikpin-pinterest-video-/kpgnbgodaeeapgnahngpaoijkonoboae" target="_blank" rel="noopener noreferrer">Microsoft Edge Add-ons listing</a></li><li><a className="underline underline-offset-4 text-zinc-200 hover:text-white" href="https://addons.mozilla.org/addon/kikpin-pinterest-downloader/" target="_blank" rel="noopener noreferrer">Mozilla Firefox Add-ons listing</a></li><li><a className="underline underline-offset-4 text-zinc-200 hover:text-white" href="/tools">Local creator tools</a></li><li><a className="underline underline-offset-4 text-zinc-200 hover:text-white" href="https://help.pinterest.com/" target="_blank" rel="noopener noreferrer">Pinterest Help Center</a></li></ul>
        </section>
        <div className="rounded-2xl border border-[#E60023]/20 bg-[#E60023]/[0.06] p-6"><h2 className="text-lg font-bold text-white">Try a focused workflow</h2><p className="mt-2 text-sm text-zinc-400">Paste a public Pin URL and review the media Pinterest makes available.</p><a href="/#downloader" className="mt-4 inline-flex min-h-10 items-center rounded-lg bg-[#E60023] px-4 text-sm font-semibold text-white hover:bg-[#c9001f]">Open KikPin</a></div>
      </div>
    </InfoPageShell>
  );
}

export function WhyPage() {
  const points = [
    ['Privacy-first by design', 'The Edge extension uses Manifest V3 and activeTab-only access. No browsing history, account, or download library is collected.'],
    ['Fast, focused extraction', 'A simple paste-and-save flow resolves supported Pinterest links without ad redirects, fake buttons, or unnecessary steps.'],
    ['Creator-focused source files', 'Save the original media Pinterest exposes, including Idea Pin audio when present. KikPin does not add a watermark or claim ownership of creators’ work.'],
  ];
  return <InfoPageShell eyebrow="Why KikPin" title="A small tool with clear priorities" description="KikPin is built around three things: respect for your privacy, a direct path to source media, and a workflow that stays out of the way."><ul className="grid gap-4">{points.map(([title, text], index) => <li key={title} className="flex gap-4 rounded-2xl border border-white/10 bg-[#141418] p-5"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E60023]/10 text-[#FF7182]">{index === 0 ? <ShieldCheck className="size-5"/> : index === 1 ? <Zap className="size-5"/> : <Check className="size-5"/>}</span><div><h2 className="font-bold text-white">{title}</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p></div></li>)}</ul><p className="text-xs leading-relaxed text-zinc-500">Pinterest controls the formats and resolutions available for each Pin. Save only media you own or have permission to use.</p></InfoPageShell>;
}

export function PricingPage() {
  return <InfoPageShell eyebrow="Pricing · always simple" title="Core downloads are 100% free forever" description="No account, trial, subscription, or hidden paywall. KikPin’s core Pinterest downloads remain free to use."><section className="rounded-2xl border border-[#E60023]/25 bg-gradient-to-br from-[#211216] to-[#141418] p-6"><p className="text-xs font-semibold uppercase tracking-wide text-[#FF7182]">Core downloader</p><div className="mt-2 flex items-baseline gap-2"><span className="text-4xl font-extrabold text-white">$0</span><span className="text-sm text-zinc-400">forever</span></div><p className="mt-3 text-sm leading-relaxed text-zinc-300">Video, Idea Pin, GIF, carousel, and image downloads. No account, login, or file storage required.</p></section><section><h2 className="text-lg font-bold text-white">How KikPin stays sustainable</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">KikPin is independently maintained using lean serverless hosting and indie maintenance. Keeping the product focused helps keep operating costs modest. If the product adds optional creator workflow tools or sponsorships in the future, core downloads will remain free.</p></section></InfoPageShell>;
}

const terms = [
  ['Use responsibly', 'Use KikPin only for public content you own or are authorized to save. You are responsible for respecting copyright, creator rights, and Pinterest’s terms.'],
  ['Service availability', 'KikPin is provided as-is. Source links, media formats, and availability are controlled by Pinterest and may change without notice.'],
  ['No account or file storage', 'No account, login, or file storage is required. Media is processed to fulfill the requested download and is not retained as a user library.'],
  ['Independent service', 'KikPin is independent and not affiliated with, endorsed by, or sponsored by Pinterest.'],
];

export function LegalPage({ kind }: { kind: 'terms' | 'privacy' }) {
  const isTerms = kind === 'terms';
  const title = isTerms ? 'Terms of use' : 'Privacy policy';
  const privacy = [
    ['No account or login', 'You can use KikPin without creating an account, entering a password, or connecting a Pinterest account. Never send KikPin your Pinterest credentials, browser cookies, or private Pin links. The downloader is intended for public Pins that Pinterest makes available without signing in.'],
    ['Pin links and download requests', 'When you submit a Pin URL, your browser sends that URL to KikPin so the service can resolve supported public links, request the source media Pinterest exposes, and return an available file. The URL is necessary to fulfill that request. KikPin does not create a personal download library or save the returned media to an account. Pinterest and other services involved in delivering a Pin may process requests under their own privacy terms.'],
    ['Recent history stays in your browser', 'The optional recent-items list is stored in this browser using local browser storage so you can revisit items on this device. It is not a KikPin account history and is not synced between devices. Use the Clear history control in the page or your browser settings to remove it. Downloaded files are saved by your browser to the device location you choose; KikPin does not host a personal file locker.'],
    ['Firefox and Microsoft Edge extensions', 'KikPin offers extensions for Mozilla Firefox and Microsoft Edge. Both use the Manifest V3 extension model and request only the activeTab permission rather than broad access to every site. The extension reads the current tab only after you choose its action, then opens KikPin with that Pin URL. Its packaged code runs locally in the extension: it does not fetch remote executable code, collect browsing history, or send analytics. A request is sent to KikPin only when you choose to open a Pin for processing.'],
    ['Creator tools process files on your device', 'The image resizer, color-palette tools, WebP converter, safe-zone checker, font generator, and character counter are designed to process their working content in your browser. Image tools draw or inspect images with the HTML5 Canvas API on your device; the selected image is not uploaded to KikPin as part of those Canvas operations. Text entered into the character and font tools is handled in the page and is not submitted as a download request.'],
    ['Analytics and service operation', 'KikPin does not add analytics collection to its browser extensions. The public site does not ask for an identity to use its core tools. Like other hosted websites, the infrastructure that delivers the site and processes a request may handle standard connection data needed to operate and protect the service; consult the hosting provider’s privacy information for its practices.'],
    ['Your choices and responsible use', 'You can avoid submitting a URL, clear the local recent history, and remove downloaded files from your device at any time. Only submit public links and save content you own or have permission to use. A public Pin link does not transfer copyright or grant permission to repost a creator’s work.'],
    ['Contact', 'For privacy questions about KikPin, email support@kikpin.me.'],
  ];
  const sections = isTerms ? terms : privacy;
  return <InfoPageShell eyebrow={`KikPin policies · Updated ${isTerms ? 'Nov 26' : 'Dec 20'}, 2026`} title={title} description={isTerms ? 'Please use KikPin lawfully and respect the creators and platforms that publish the media.' : 'A plain-language overview of how KikPin handles Pin links, local browser data, extensions, and in-browser creator tools.'}><div className="max-w-none space-y-6">{sections.map(([heading, text]) => <section key={heading}><h2 className="text-lg font-bold text-white">{heading}</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p></section>)}<p className="border-t border-white/10 pt-5 text-xs leading-relaxed text-zinc-500">Last updated: {isTerms ? 'November 26' : 'December 20'}, 2026. This summary is informational and is not legal advice.</p></div></InfoPageShell>;
}

const termsGlossary = [
  ['Idea Pins', 'Pinterest’s multi-scene video format, which may include music or original audio. Available downloads depend on the Pin source.'],
  ['HLS-to-MP4', 'HLS is a streaming format delivered in small media segments. A downloader may combine an accessible stream into an MP4 file when the source and service allow it.'],
  ['pin.it short links', 'Pinterest share links that redirect to a full Pin URL. KikPin can resolve supported short links before extracting media.'],
  ['Manifest V3', 'The current Chrome and Microsoft Edge extension platform, with a service-worker model and updated permission controls.'],
  ['Watermark-free source extraction', 'Saving the original media file without overlaying a new KikPin watermark. It does not remove watermarks already present in a source.'],
];

export function GlossaryPage() {
  return <InfoPageShell eyebrow="Glossary hub" title="Pinterest media terms, explained" description="Short, useful definitions for the formats and tools you may encounter while saving Pinterest media."><dl className="max-w-none divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#141418] px-5">{termsGlossary.map(([term, description]) => <div key={term} className="py-5"><dt className="font-bold text-white">{term}</dt><dd className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</dd></div>)}</dl><a href="/blog" className="inline-flex min-h-10 items-center rounded-lg border border-white/10 px-4 text-sm font-semibold text-zinc-200 hover:bg-white/5">Browse download guides</a></InfoPageShell>;
}
