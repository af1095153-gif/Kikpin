import { ArrowRight, Check } from 'lucide-react';
import { InfoPageShell } from '../../../../src/components/InfoPageShell';
import { GoogleFavoritesLink } from '../../../../src/components/GoogleFavoritesLink';
import { FreshnessBadge } from '../../../../src/components/FreshnessBadge';
import { WordPressIcon, WORDPRESS_PLUGIN_URL } from '../../../../src/components/WordPressIcon';

const SLUG = 'how-to-use-kikpin-creator-tools-wordpress-plugin';
const CANONICAL = `https://kikpin.me/blog/${SLUG}`;
const COVER_IMAGE = `/images/blog/${SLUG}.svg`;
const COVER_URL = `https://kikpin.me${COVER_IMAGE}`;
const SEO_TITLE = 'How to Use KikPin Creator Tools WordPress Plugin (Guide)';
const META_DESCRIPTION =
  'Install KikPin Creator Tools from WordPress.org and embed 4 zero-upload HTML5 Canvas creator tools on any page using 5 simple shortcodes.';
const H1_TITLE = 'How to Install & Use the KikPin Creator Tools WordPress Plugin';
const DATE_ISO = '2027-01-01';
const DATE_DISPLAY = 'Jan 1, 2027';

export const metadata = {
  title: SEO_TITLE,
  description: META_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: SEO_TITLE,
    description: META_DESCRIPTION,
    type: 'article',
    url: CANONICAL,
    siteName: 'KikPin',
    locale: 'en_US',
    publishedTime: DATE_ISO,
    modifiedTime: DATE_ISO,
    images: [
      {
        url: COVER_URL,
        width: 1200,
        height: 675,
        alt: 'KikPin Creator Tools WordPress.org plugin v1.0.0 guide showing all 5 zero-upload shortcodes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: META_DESCRIPTION,
    images: [COVER_URL],
  },
};

const shortcodes = [
  [
    '[kikpin_creator_tools]',
    'All 4 tools together in one unified tabbed toolkit',
    'Dedicated "Free Creator Tools" resource pages',
    '100% Local (HTML5 Canvas + JS)',
  ],
  [
    '[kikpin_image_resizer]',
    'Browser-based image resizer with instant download',
    'Design tutorials, Pinterest guides, blog utility pages',
    '100% Local (HTML5 Canvas)',
  ],
  [
    '[kikpin_color_palette]',
    'Color palette extractor from any uploaded image',
    'Branding, graphic design, and mood-board posts',
    '100% Local (HTML5 Canvas)',
  ],
  [
    '[kikpin_font_generator]',
    'Unicode styled text & bio font generator',
    'Social media bio tips, Instagram/Pinterest guides',
    '100% Local (JavaScript)',
  ],
  [
    '[kikpin_character_counter]',
    'Real-time character, word, and limit counter',
    'SEO writing guides, copywriting & student resources',
    '100% Local (JavaScript)',
  ],
];

const faqs = [
  [
    'Why is the shortcode showing up as plain text on my page?',
    'Check two quick things: first, confirm KikPin Creator Tools is set to Active under Plugins → Installed Plugins. Second, make sure you typed exact straight brackets (for example [kikpin_image_resizer]) inside a Gutenberg Shortcode block without extra spaces or bold formatting inside the brackets.',
  ],
  [
    'Will this plugin slow down my WordPress site or hurt Core Web Vitals?',
    'No. The plugin uses lightweight local CSS and JavaScript with zero external script embeds, zero web fonts, and zero server-side processing during page loads.',
  ],
  [
    'Can I put more than one shortcode on the same page?',
    'Yes—though if you want multiple tools on a single page, using the all-in-one [kikpin_creator_tools] shortcode keeps the layout cleaner and easier to navigate on mobile devices.',
  ],
  [
    'Does the WordPress plugin download Pinterest videos or images?',
    'No. To stay 100% compliant with official WordPress.org Plugin Directory guidelines, KikPin Creator Tools includes only local HTML5 Canvas and JavaScript creator utilities. If you want to save public Pinterest videos, images, or Idea Pins in HD, use our web app directly at kikpin.me, or explore our full web creator suite on the KikPin Creator Tools page.',
  ],
  [
    'Is KikPin Creator Tools free to use on commercial blogs and client websites?',
    'Yes. The plugin is completely free and released under the GPLv2 (or later) license with no paywalls, watermarks, or forced branding.',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TechArticle',
      '@id': `${CANONICAL}#article`,
      headline: H1_TITLE,
      description: META_DESCRIPTION,
      image: COVER_URL,
      datePublished: DATE_ISO,
      dateModified: DATE_ISO,
      inLanguage: 'en',
      author: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
      publisher: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
      mainEntityOfPage: CANONICAL,
      isPartOf: { '@id': 'https://kikpin.me/#website' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://kikpin.me/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://kikpin.me/blog' },
        { '@type': 'ListItem', position: 3, name: H1_TITLE, item: CANONICAL },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL}#faq`,
      mainEntity: faqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

export default function WordPressPluginGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <InfoPageShell eyebrow="Creator tools" locale="en" showIntro={false}>
        <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-xs text-zinc-500">
            <a href="/blog" className="hover:text-white">Blog</a>
            <span className="mx-2">/</span>
            <span>Creator tools</span>
          </nav>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-semibold text-sky-300">
                Creator tools
              </span>
              <span className="text-zinc-500">5 min read</span>
              <time dateTime={DATE_ISO} className="text-zinc-500">{DATE_DISPLAY}</time>
              <FreshnessBadge datePublished={DATE_ISO} dateModified={DATE_ISO} />
            </div>
            <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              {H1_TITLE}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400">
              {META_DESCRIPTION}
            </p>
          </header>

          <figure className="mt-8">
            <img
              src={COVER_IMAGE}
              alt="KikPin Creator Tools WordPress.org plugin v1.0.0 guide showing all 5 zero-upload shortcodes"
              width="1200"
              height="675"
              fetchPriority="high"
              className="aspect-video w-full rounded-xl border border-white/10 object-cover"
            />
            <figcaption className="mt-2 text-xs text-zinc-500">
              Creator tools · Official WordPress.org Plugin (v1.0.0)
            </figcaption>
          </figure>

          <div className="mt-9 space-y-10 text-[15px] leading-7 text-zinc-300">
            <section aria-labelledby="intro-summary">
              <h2 id="intro-summary" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Intro &amp; Quick Summary
              </h2>
              <p className="mt-4">
                <strong className="font-semibold text-white">KikPin Creator Tools (<code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-sky-300">v1.0.0</code>)</strong>{' '}
                is our official, free plugin hosted on the{' '}
                <a
                  href={WORDPRESS_PLUGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-sky-300 underline underline-offset-4 hover:text-sky-200"
                >
                  WordPress.org Plugin Directory
                </a>
                . It lets WordPress bloggers, educators, and creator sites embed{' '}
                <strong className="font-semibold text-white">4 client-side creator utilities</strong>
                —an Image Resizer, Color Palette Generator, Font Generator, and Character Counter—directly inside any post or page using simple shortcodes.
              </p>
              <p className="mt-4">
                Unlike server-heavy utility plugins, every tool runs{' '}
                <strong className="font-semibold text-white">100% inside the visitor&apos;s browser using HTML5 Canvas and local JavaScript</strong>.
                Nothing is uploaded to your WordPress server, no external API keys are required, and zero third-party tracking scripts are loaded.
              </p>

              <aside className="mt-6 rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
                <p className="flex items-center gap-2 text-sm font-bold text-white">
                  <WordPressIcon size={16} className="shrink-0 text-sky-400" />
                  At a glance:
                </p>
                <ul className="mt-3 grid gap-2.5 text-sm text-zinc-300">
                  <li className="flex items-start gap-2.5">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#00B67A]" />
                    <span>
                      <strong className="text-white">Official WordPress.org Listing:</strong>{' '}
                      <code className="break-all font-mono text-xs text-sky-300">{WORDPRESS_PLUGIN_URL}</code>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#00B67A]" />
                    <span>
                      <strong className="text-white">Current Version:</strong> <code className="font-mono text-xs text-zinc-200">1.0.0</code> (GPLv2 or later)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#00B67A]" />
                    <span>
                      <strong className="text-white">Tools Included:</strong> 4 browser-based tools + 1 all-in-one suite shortcode (5 shortcodes total)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#00B67A]" />
                    <span>
                      <strong className="text-white">Server Impact:</strong> Zero file uploads, zero external API calls, works cleanly with page caching plugins
                    </span>
                  </li>
                </ul>
              </aside>
            </section>

            <section aria-labelledby="shortcodes-heading">
              <h2 id="shortcodes-heading" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                What&apos;s Included: All 5 Shortcodes at a Glance
              </h2>
              <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full min-w-[660px] border-collapse text-left text-sm">
                  <caption className="sr-only">
                    KikPin Creator Tools WordPress plugin shortcodes reference
                  </caption>
                  <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-zinc-400">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Shortcode</th>
                      <th scope="col" className="px-4 py-3 font-semibold">What It Embeds</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Best Used On</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Processing Method</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-zinc-300">
                    {shortcodes.map(([code, embeds, bestFor, method]) => (
                      <tr key={code}>
                        <th scope="row" className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold text-sky-300">
                          {code}
                        </th>
                        <td className="px-4 py-3">{embeds}</td>
                        <td className="px-4 py-3">{bestFor}</td>
                        <td className="px-4 py-3 text-emerald-300">{method}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section aria-labelledby="install-heading">
              <h2 id="install-heading" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                How to Install KikPin Creator Tools
              </h2>

              <div className="mt-5 space-y-6">
                <div className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-white">
                    Method 1: Install Directly from Your WordPress Dashboard (Recommended)
                  </h3>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-300">
                    <li>Log in to your <strong className="text-white">WordPress Admin Dashboard</strong> (<code className="font-mono text-xs text-zinc-200">/wp-admin</code>).</li>
                    <li>Go to <strong className="text-white">Plugins → Add New Plugin</strong> in the left sidebar.</li>
                    <li>In the top-right search bar, type <strong className="text-white"><code className="font-mono text-xs text-sky-300">KikPin Creator Tools</code></strong>.</li>
                    <li>Locate <strong className="text-white">KikPin Creator Tools</strong> and click <strong className="text-white">Install Now</strong>.</li>
                    <li>Once installation finishes, click <strong className="text-white">Activate</strong>.</li>
                  </ol>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-white">
                    Method 2: Manual ZIP Upload from WordPress.org
                  </h3>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-300">
                    <li>
                      Download the official plugin ZIP from{' '}
                      <a
                        href={WORDPRESS_PLUGIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-sky-300 underline underline-offset-4 hover:text-sky-200"
                      >
                        wordpress.org/plugins/kikpin-creator-tools
                      </a>.
                    </li>
                    <li>In your WordPress Admin, open <strong className="text-white">Plugins → Add New Plugin</strong> and click <strong className="text-white">Upload Plugin</strong> at the top of the screen.</li>
                    <li>Select the downloaded <code className="font-mono text-xs text-zinc-200">kikpin-creator-tools.zip</code> file and click <strong className="text-white">Install Now</strong>.</li>
                    <li>Click <strong className="text-white">Activate Plugin</strong> once the upload completes.</li>
                  </ol>
                </div>
              </div>
            </section>

            <section aria-labelledby="embed-heading">
              <h2 id="embed-heading" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                How to Embed Any Tool on a Post or Page
              </h2>
              <p className="mt-3">
                No configuration or API key is needed after activation. Just place any of the 5 shortcodes where you want the tool to appear:
              </p>

              <h3 className="mt-6 text-lg font-semibold text-white">
                In the WordPress Block Editor (Gutenberg)
              </h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-300">
                <li>Open the post or page where you want the tool.</li>
                <li>Click the <strong className="text-white"><code className="font-mono text-xs text-zinc-200">+</code> (Add Block)</strong> button and search for <strong className="text-white">Shortcode</strong>.</li>
                <li>Paste one of the shortcodes below into the Shortcode block:</li>
              </ol>

              <div className="mt-4 space-y-3">
                <pre className="overflow-x-auto rounded-xl border border-sky-400/25 bg-[#0e1520] px-4 py-3 font-mono text-sm text-sky-300">
                  <code>[kikpin_creator_tools]</code>
                </pre>
                <p className="text-sm text-zinc-400">Or embed a single standalone tool:</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[
                    '[kikpin_image_resizer]',
                    '[kikpin_color_palette]',
                    '[kikpin_font_generator]',
                    '[kikpin_character_counter]',
                  ].map((sc) => (
                    <pre
                      key={sc}
                      className="overflow-x-auto rounded-xl border border-white/10 bg-[#141418] px-4 py-3 font-mono text-sm text-zinc-100"
                    >
                      <code>{sc}</code>
                    </pre>
                  ))}
                </div>
              </div>

              <ol start={4} className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-300">
                <li>Click <strong className="text-white">Publish</strong> or <strong className="text-white">Update</strong>, then preview the live page—the interactive tool renders immediately.</li>
              </ol>

              <h3 className="mt-7 text-lg font-semibold text-white">
                In the Classic Editor, Elementor, or Other Page Builders
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-300">
                <li><strong className="text-white">Classic Editor:</strong> Paste the shortcode directly onto its own line in the Visual or Text editor and click <strong className="text-white">Update</strong>.</li>
                <li><strong className="text-white">Elementor / Divi / Bricks:</strong> Drag a <strong className="text-white">Shortcode</strong> widget onto your section, paste the exact shortcode (e.g., <code className="font-mono text-xs text-sky-300">[kikpin_image_resizer]</code>), and save.</li>
              </ul>
            </section>

            <section aria-labelledby="practical-uses-heading">
              <h2 id="practical-uses-heading" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Practical Ways to Use Each Shortcode
              </h2>
              <ul className="mt-4 list-disc space-y-3 pl-5">
                <li>
                  <strong className="text-white">Build a standalone Creator Hub (<code className="font-mono text-xs text-sky-300">[kikpin_creator_tools]</code>):</strong>{' '}
                  Create a page at <code className="font-mono text-xs text-zinc-200">/creator-tools/</code> on your WordPress site and drop <code className="font-mono text-xs text-sky-300">[kikpin_creator_tools]</code> inside. Visitors get all 4 tools in one clean interface without leaving your site.
                </li>
                <li>
                  <strong className="text-white">Boost time-on-page inside tutorials (<code className="font-mono text-xs text-sky-300">[kikpin_image_resizer]</code> &amp; <code className="font-mono text-xs text-sky-300">[kikpin_color_palette]</code>):</strong>{' '}
                  If you write a blog post about Pinterest pin dimensions or blog branding, embed <code className="font-mono text-xs text-sky-300">[kikpin_image_resizer]</code> or <code className="font-mono text-xs text-sky-300">[kikpin_color_palette]</code> right inside the article so readers can resize their image or pull hex colors immediately.
                </li>
                <li>
                  <strong className="text-white">Add instant value to social media &amp; SEO guides (<code className="font-mono text-xs text-sky-300">[kikpin_font_generator]</code> &amp; <code className="font-mono text-xs text-sky-300">[kikpin_character_counter]</code>):</strong>{' '}
                  Embed <code className="font-mono text-xs text-sky-300">[kikpin_font_generator]</code> in a bio-ideas post or <code className="font-mono text-xs text-sky-300">[kikpin_character_counter]</code> inside a meta-description / title-tag guide.
                </li>
              </ul>
            </section>

            <section aria-labelledby="canvas-benefits-heading">
              <h2 id="canvas-benefits-heading" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Why Zero-Upload HTML5 Canvas Processing Matters for WordPress
              </h2>
              <p className="mt-3">
                Most online-tool plugins upload visitor files to your server or load heavy third-party iframes that hurt Core Web Vitals. KikPin Creator Tools avoids all of that:
              </p>
              <ol className="mt-4 list-decimal space-y-3 pl-5">
                <li>
                  <strong className="text-white">Zero Server Load or Storage Bloat:</strong> Images never touch your PHP memory limit or your <code className="font-mono text-xs text-zinc-200">wp-content/uploads/</code> folder. Even low-cost shared hosting handles traffic spikes effortlessly.
                </li>
                <li>
                  <strong className="text-white">Full Page-Cache Compatibility:</strong> Because all processing happens in client-side JavaScript and HTML5 Canvas, pages containing KikPin shortcodes stay 100% compatible with WP Rocket, LiteSpeed Cache, W3 Total Cache, and Cloudflare.
                </li>
                <li>
                  <strong className="text-white">Privacy-First &amp; GDPR-Friendly:</strong> Visitor images and text never leave their device, and the plugin does not send telemetry, analytics, or background requests to external servers.
                </li>
              </ol>
            </section>

            <section aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Troubleshooting &amp; Frequently Asked Questions
              </h2>
              <div className="mt-4 grid gap-3">
                {faqs.map(([question, answer], idx) => (
                  <details
                    key={question}
                    open={idx === 0}
                    className="group rounded-xl border border-white/10 bg-[#141418] p-4 sm:p-5"
                  >
                    <summary className="cursor-pointer list-none text-sm font-semibold leading-relaxed text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                      {idx + 1}. {question}
                      <span aria-hidden="true" className="float-right text-zinc-500 transition-transform group-open:rotate-45">+</span>
                    </summary>
                    {idx === 3 ? (
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        No. To stay 100% compliant with official WordPress.org Plugin Directory guidelines,{' '}
                        <code className="font-mono text-xs text-zinc-200">KikPin Creator Tools</code> includes only local HTML5 Canvas and JavaScript creator utilities. If you want to save public Pinterest videos, images, or Idea Pins in HD, use our web app directly at{' '}
                        <a href="https://kikpin.me/" className="font-medium text-white underline underline-offset-4 hover:text-zinc-200">kikpin.me</a>, or explore our full web creator suite on the{' '}
                        <a href="/tools" className="font-medium text-white underline underline-offset-4 hover:text-zinc-200">KikPin Creator Tools page</a>.
                      </p>
                    ) : (
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">{answer}</p>
                    )}
                  </details>
                ))}
              </div>
            </section>

            <section aria-labelledby="next-steps-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
              <h2 id="next-steps-heading" className="text-xl font-bold text-white">
                Next Steps &amp; Useful Links
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <strong className="text-white">Install from WordPress.org:</strong>{' '}
                  <a
                    href={WORDPRESS_PLUGIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-sky-300 underline underline-offset-4 hover:text-sky-200"
                  >
                    KikPin Creator Tools on WordPress.org
                  </a>
                </li>
                <li>
                  <strong className="text-white">Try the full web suite:</strong>{' '}
                  <a href="/tools" className="font-medium text-zinc-100 underline underline-offset-4 hover:text-white">
                    KikPin Free Creator Tools
                  </a>
                </li>
                <li>
                  <strong className="text-white">Learn about our ecosystem:</strong>{' '}
                  <a href="/about" className="font-medium text-zinc-100 underline underline-offset-4 hover:text-white">
                    About KikPin
                  </a>{' '}
                  <span className="text-zinc-400">(Web App, Firefox Add-on, Microsoft Edge Add-on, and Official WordPress Plugin)</span>
                </li>
              </ul>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Related Guides</h3>
                <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  <li>
                    <a href="/blog/privacy-first-pinterest-downloader-extension" className="inline-flex items-center gap-1.5 font-medium text-zinc-200 underline underline-offset-4 hover:text-white">
                      Privacy-first browser extension guide <ArrowRight aria-hidden="true" className="size-3.5" />
                    </a>
                  </li>
                  <li>
                    <a href="/blog/understanding-pinterest-file-formats" className="inline-flex items-center gap-1.5 font-medium text-zinc-200 underline underline-offset-4 hover:text-white">
                      Understanding Pinterest file formats <ArrowRight aria-hidden="true" className="size-3.5" />
                    </a>
                  </li>
                </ul>
              </div>
            </section>

            <GoogleFavoritesLink className="mt-8" />
          </div>
        </article>
      </InfoPageShell>
    </>
  );
}
