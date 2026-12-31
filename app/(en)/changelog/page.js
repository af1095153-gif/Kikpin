import { InfoPageShell } from '../../../src/components/InfoPageShell';

const releases = [
  {
    month: 'December 2026',
    dateTime: '2026-12',
    items: [
      ['Pinterest Pin Text & Alt-Text Generator', 'Added a free browser-based generator for SEO Pin titles, descriptions, and alt text. Text stays on your device, with optional server-side AI boost when configured.'],
      ['Hinglish & Arabic RTL support', 'Added Hinglish and native Arabic sections with dedicated blog hubs, guides, Arabic RTL layout, and reciprocal language links.'],
      ['llms.txt AI discoverability', 'Published a structured llms.txt file with Markdown links so search and AI tools can find KikPin tools and guides.'],
      ['Lazy-loaded third-party scripts', 'Delayed non-critical third-party scripts until interaction to keep mobile performance at 100 and avoid third-party cookies during page load.'],
    ],
  },
  {
    month: 'November 2026',
    dateTime: '2026-11',
    items: [
      ['8 local HTML5 Canvas creator tools', 'Released browser-based tools for resizing images, checking safe zones, converting WebP to JPG, extracting color palettes, counting characters, and styling text. Files are processed locally and are not uploaded.'],
      ['Mozilla Firefox & Microsoft Edge Manifest V3 extensions', 'Published both browser extensions using Manifest V3 with activeTab-only access. The extension reads the current tab only after you choose its action.'],
    ],
  },
];

export const metadata = {
  title: 'KikPin Changelog — Real Product Updates & Release Dates',
  description: 'Read real KikPin updates from December 2026 and November 2026, including the Pin text generator, Hinglish and Arabic support, creator tools, and Manifest V3 extensions.',
  alternates: { canonical: 'https://kikpin.me/changelog' },
  openGraph: { title: 'KikPin Changelog — Real Product Updates & Release Dates', description: 'Read real KikPin updates from December 2026 and November 2026, including the Pin text generator, Hinglish and Arabic support, creator tools, and Manifest V3 extensions.', url: 'https://kikpin.me/changelog', type: 'website', siteName: 'KikPin', images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }] }, twitter: { card: 'summary_large_image', title: 'KikPin Changelog — Real Product Updates & Release Dates', description: 'Read real KikPin updates from December 2026 and November 2026, including the Pin text generator, Hinglish and Arabic support, creator tools, and Manifest V3 extensions.', images: ['https://kikpin.me/icons/icon-512.png'] },
};

export default function ChangelogPage() {
  return (
    <InfoPageShell
      eyebrow="KikPin changelog"
      title="What is new in KikPin"
      description="A plain record of real KikPin product updates. Dates reflect the month each change shipped."
    >
      <div className="max-w-3xl space-y-10">
        {releases.map((release) => (
          <section key={release.month} aria-labelledby={`release-${release.dateTime}`}>
            <time dateTime={release.dateTime} id={`release-${release.dateTime}`} className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF7182]">
              {release.month}
            </time>
            <div className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#141418]">
              {release.items.map(([title, description]) => (
                <article key={title} className="p-5 sm:p-6">
                  <h2 className="text-lg font-bold text-white">{title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
        <p className="border-t border-white/10 pt-6 text-xs leading-relaxed text-zinc-500">
          Questions about an update? Email <a href="mailto:support@kikpin.me" className="underline underline-offset-4 hover:text-zinc-300">support@kikpin.me</a>.
        </p>
      </div>
    </InfoPageShell>
  );
}
