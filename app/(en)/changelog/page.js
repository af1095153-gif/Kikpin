import { InfoPageShell } from '../../../src/components/InfoPageShell';
import { WORDPRESS_PLUGIN_URL } from '../../../src/components/WordPressIcon';

const badgeStyles = {
  New: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  Improved: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  Fixed: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
};

const releases = [
  {
    period: 'Dec 31, 2026 – Jan 1, 2027',
    dateTime: '2027-01-01',
    version: 'v2.4.0',
    summary: 'Official WordPress.org Plugin launch and cross-language ecosystem integration.',
    items: [
      {
        badge: 'New',
        title: 'Official WordPress.org Plugin Live (v1.0.0)',
        description:
          'Approved and published KikPin Creator Tools on the official WordPress.org Plugin Directory. WordPress site owners can embed 4 zero-upload HTML5 Canvas creator tools (Image Resizer, Color Palette Generator, Font Generator, and Character Counter) via shortcodes with zero external tracking or server uploads.',
        href: WORDPRESS_PLUGIN_URL,
        linkLabel: 'View KikPin Creator Tools on WordPress.org',
      },
      {
        badge: 'Improved',
        title: 'Ecosystem & Brand Trust Updates Across All 9 Languages',
        description:
          'Connected the official WordPress.org plugin listing across all 9 KikPin homepages (English, Spanish, Portuguese, French, German, Russian, Hindi, Hinglish, and Arabic RTL), the Creator Tools hub, the About page, the official footer product links, and Organization/WebApplication JSON-LD sameAs schema.',
      },
    ],
  },
  {
    period: 'December 31, 2026',
    dateTime: '2026-12-31',
    version: 'v2.3.0',
    summary: 'Edge caching overhaul, technical SEO & accessibility cleanup, and faster downloader UX.',
    items: [
      {
        badge: 'Improved',
        title: 'Vercel Edge Caching & Core Web Vitals Overhaul',
        description:
          'Removed dynamic request header lookups from the global layout and switched all public HTML routes to static/ISR rendering with 1-day Edge revalidation (s-maxage=86400). Added explicit width/height dimensions on shared badges and preview images plus lazy-loading for stronger Core Web Vitals.',
      },
      {
        badge: 'Fixed',
        title: 'Multi-Root HTML lang, Arabic RTL, CSP & Accessibility Cleanup',
        description:
          'Split layouts into route groups so every language emits an exact SSR <html lang> matching its self-referencing hreflang (and native <html dir="rtl"> on all /ar routes). Added Content-Security-Policy and X-XSS-Protection headers, complete Open Graph and Twitter Card metadata, distinct H1 headings, screen-reader <caption> elements on static and CMS Markdown tables, and guarded empty blog figure slots.',
      },
      {
        badge: 'Improved',
        title: 'Downloader UX: Messy-Paste Cleaner, Cover JPG & Lazy Carousel ZIP',
        description:
          'Added automatic extraction of Pinterest and pin.it links from full mobile share text, a direct 1-click Cover JPG button on video results, a Supported Pinterest Links strip on the homepage, and a lazy-loaded "Download All as ZIP" option (via client-side jszip) for 3+ slide carousels.',
      },
    ],
  },
  {
    period: 'December 28 – 29, 2026',
    dateTime: '2026-12-29',
    version: 'v2.2.0',
    summary: 'Client-side MP3/M4A audio extraction, interactive 2027 Size Guide, and 22 localized pages.',
    items: [
      {
        badge: 'New',
        title: 'Audio-Only Extractor (MP3 / M4A) & File-Size Preview',
        description:
          'Added lazy-loaded browser-based audio extraction using mediabunny and @mediabunny/mp3-encoder (0 KB added to initial page load, zero server-side FFmpeg) with honest detection when a Pin has no audio track, plus pre-download format, resolution, and file-size metadata pills.',
      },
      {
        badge: 'New',
        title: '2027 Pinterest Size Guide & Embeddable Calculator',
        description:
          'Launched the interactive 2027 Pinterest Dimensions, Aspect Ratio & Video Specs Tool (/tools/pinterest-size-guide) and standalone zero-navbar embed widget (/embed/pinterest-size-calculator), plus updated UI vs. API character limits.',
      },
      {
        badge: 'New',
        title: '22 Localized Audio, Sub-Format & Creator Tool Routes',
        description:
          'Expanded coverage across Russian, Spanish, Portuguese, French, German, Hindi, Hinglish, and Arabic with localized MP3 downloaders, pin.it link expanders, Hindi/Hinglish sub-format downloaders, and localized creator tools.',
      },
      {
        badge: 'Improved',
        title: 'IndexNow, 1-Tap PWA Install & Brand Entity Schema',
        description:
          'Added IndexNow submission tooling for Bing/Yandex, a dismissible 1-tap PWA install prompt, a 1-click Paste button inside the downloader input bar, an Audio (MP3) header navigation link, and strengthened WebSite, Organization, and WebApplication JSON-LD schema.',
      },
    ],
  },
  {
    period: 'December 23 – 27, 2026',
    dateTime: '2026-12-27',
    version: 'v2.1.0',
    summary: 'Hinglish & Arabic RTL hubs, PWA offline support, E-E-A-T About pages, and Pin text generator.',
    items: [
      {
        badge: 'New',
        title: 'Hinglish & Arabic RTL Sections with Guides Hubs',
        description:
          'Shipped dedicated Hinglish and native Arabic RTL homepages, blog hubs, and full guides with reciprocal hreflang clusters, alongside an expanded Russian homepage with localized SEO content and schema.',
      },
      {
        badge: 'New',
        title: 'PWA Manifest, Service Worker & Offline Fallback',
        description:
          'Published web manifest, app icons, service worker, offline page, Android Digital Asset Links (assetlinks.json), and Yandex Webmaster verification.',
      },
      {
        badge: 'New',
        title: 'Pinterest Pin Text & Alt-Text Generator',
        description:
          'Added a free browser-based generator for SEO Pin titles, descriptions, and alt text. Text stays on your device, with optional server-side AI boost when configured.',
      },
      {
        badge: 'Improved',
        title: 'E-E-A-T About Pages, llms.txt & Lazy-Loaded Scripts',
        description:
          'Upgraded localized About pages with founder attribution, official store listings, and structured schema; published llms.txt for AI discoverability; and deferred non-critical third-party scripts until interaction.',
      },
    ],
  },
  {
    period: 'November 2026',
    dateTime: '2026-11',
    version: 'v1.0.0',
    summary: 'Initial launch of local HTML5 Canvas creator tools and Manifest V3 browser extensions.',
    items: [
      {
        badge: 'New',
        title: 'Local HTML5 Canvas Creator Tools Suite',
        description:
          'Released browser-based tools for resizing images, checking safe zones, converting WebP to JPG, extracting color palettes, counting characters, and styling Unicode text. Files are processed locally and are not uploaded.',
      },
      {
        badge: 'New',
        title: 'Mozilla Firefox & Microsoft Edge Manifest V3 Extensions',
        description:
          'Published both browser extensions using Manifest V3 with activeTab-only access. The extension reads the current tab only after you choose its action.',
      },
    ],
  },
];

const changelogDescription =
  'Real KikPin product updates from November 2026 through January 1, 2027, including the official WordPress.org plugin (v1.0.0), Vercel Edge caching, Arabic RTL, client-side MP3 audio extraction, 2027 Size Guide, and Manifest V3 extensions.';

export const metadata = {
  title: 'KikPin Changelog — Real Product Updates & Release Dates',
  description: changelogDescription,
  alternates: { canonical: 'https://kikpin.me/changelog' },
  openGraph: {
    title: 'KikPin Changelog — Real Product Updates & Release Dates',
    description: changelogDescription,
    url: 'https://kikpin.me/changelog',
    type: 'website',
    siteName: 'KikPin',
    images: [{ url: 'https://kikpin.me/icons/icon-512.png', width: 512, height: 512, alt: 'KikPin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KikPin Changelog — Real Product Updates & Release Dates',
    description: changelogDescription,
    images: ['https://kikpin.me/icons/icon-512.png'],
  },
};

const changelogStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://kikpin.me/changelog#webpage',
      url: 'https://kikpin.me/changelog',
      name: 'KikPin Changelog — Real Product Updates & Release Dates',
      description: changelogDescription,
      dateModified: '2027-01-01',
      isPartOf: { '@id': 'https://kikpin.me/#website' },
      publisher: { '@id': 'https://kikpin.me/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://kikpin.me/' },
        { '@type': 'ListItem', position: 2, name: 'Changelog', item: 'https://kikpin.me/changelog' },
      ],
    },
  ],
};

export default function ChangelogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(changelogStructuredData) }}
      />
      <InfoPageShell
        eyebrow="KikPin changelog"
        title="What is new in KikPin"
        description="A plain record of real KikPin product updates verified against shipped releases. Last updated January 1, 2027."
      >
        <div className="max-w-3xl space-y-10">
          <p className="text-xs font-medium text-zinc-400">
            Last updated: <time dateTime="2027-01-01" className="text-zinc-200">January 1, 2027</time> · Running Next.js 16 &amp; React 19 on Vercel Edge
          </p>
          {releases.map((release) => (
            <section key={release.period} aria-labelledby={`release-${release.dateTime}`}>
              <div className="flex flex-wrap items-center gap-2.5">
                <time
                  dateTime={release.dateTime}
                  id={`release-${release.dateTime}`}
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF7182]"
                >
                  {release.period}
                </time>
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-zinc-200">
                  {release.version}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-zinc-400">{release.summary}</p>
              <div className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#141418]">
                {release.items.map((item) => (
                  <article key={item.title} className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${badgeStyles[item.badge]}`}
                      >
                        {item.badge}
                      </span>
                      <h2 className="text-lg font-bold text-white">{item.title}</h2>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.description}</p>
                    {item.href && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center text-sm font-semibold text-sky-300 underline underline-offset-4 hover:text-sky-200"
                      >
                        {item.linkLabel}
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
          <p className="border-t border-white/10 pt-6 text-xs leading-relaxed text-zinc-500">
            Questions about an update? Email{' '}
            <a href="mailto:support@kikpin.me" className="underline underline-offset-4 hover:text-zinc-300">
              support@kikpin.me
            </a>
            .
          </p>
        </div>
      </InfoPageShell>
    </>
  );
}
