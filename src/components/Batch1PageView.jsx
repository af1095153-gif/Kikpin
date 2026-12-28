import { InfoPageShell } from './InfoPageShell';
import { ToolPageFrame } from './creator-tools/ToolPageFrame';
import { DownloaderPanel } from './DownloaderPanel';
import { PinItLinkExpander } from './PinItLinkExpander';
import { PinterestThumbnailDownloader } from './PinterestThumbnailDownloader';
import { FontGenerator } from './creator-tools/FontGenerator';
import { ColorPaletteGenerator } from './creator-tools/ColorPaletteGenerator';
import { PinterestSizeCalculator } from './creator-tools/PinterestSizeCalculator';
import FAQStructuredData from './FAQStructuredData';

const SITE = 'https://kikpin.me';

const SECTION_LABELS = {
  en: { faq: 'Frequently Asked Questions', related: 'More KikPin Tools', troubleshooting: 'Quick Fixes' },
  ru: { faq: 'Частые вопросы', related: 'Другие инструменты KikPin', troubleshooting: 'Быстрые решения' },
  es: { faq: 'Preguntas frecuentes', related: 'Más herramientas KikPin', troubleshooting: 'Soluciones rápidas' },
  pt: { faq: 'Perguntas frequentes', related: 'Mais ferramentas KikPin', troubleshooting: 'Soluções rápidas' },
  fr: { faq: 'Questions fréquentes', related: 'Autres outils KikPin', troubleshooting: 'Dépannage rapide' },
  de: { faq: 'Häufige Fragen', related: 'Weitere KikPin-Tools', troubleshooting: 'Schnelle Lösungen' },
  hi: { faq: 'अक्सर पूछे जाने वाले सवाल', related: 'अन्य KikPin टूल', troubleshooting: 'त्वरित समाधान' },
  'hi-Latn': { faq: 'Aksar Poochhe Jaane Wale Sawal', related: 'Aur KikPin Tools', troubleshooting: 'Quick Fixes' },
  ar: { faq: 'الأسئلة الشائعة', related: 'أدوات KikPin الأخرى', troubleshooting: 'حلول سريعة' },
};

function buildSchema(page, appCategory = 'MultimediaApplication') {
  const url = `${SITE}${page.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: page.breadcrumbHome || 'KikPin', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: page.breadcrumbLabel || page.h1, item: url },
        ],
      },
      {
        '@type': 'WebApplication',
        name: page.appName || page.title,
        url,
        inLanguage: page.locale,
        applicationCategory: appCategory,
        operatingSystem: 'All',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@type': 'Organization', name: 'KikPin', url: SITE },
      },
    ],
  };
}

function RichSections({ page }) {
  const labels = SECTION_LABELS[page.locale] || SECTION_LABELS.en;
  return (
    <>
      {page.steps?.length > 0 && (
        <section aria-labelledby="batch1-steps-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
          <h2 id="batch1-steps-heading" className="text-xl font-bold text-white">{page.stepsTitle}</h2>
          <ol className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-300 md:grid-cols-3">
            {page.steps.map(([heading, body]) => (
              <li key={heading} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <strong className="block text-white">{heading}</strong>
                <p className="mt-2 text-zinc-400">{body}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {page.tableRows?.length > 0 && (
        <section aria-labelledby="batch1-table-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
          <h2 id="batch1-table-heading" className="text-xl font-bold text-white">{page.tableTitle}</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full min-w-[540px] text-start text-sm">
              <caption className="sr-only">{page.tableTitle}</caption>
              <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-zinc-400">
                <tr>
                  {page.tableHeaders.map((header) => (
                    <th key={header} scope="col" className="px-4 py-3 text-start">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-zinc-300">
                {page.tableRows.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row" className="px-4 py-3 font-semibold text-white text-start">{row[0]}</th>
                    {row.slice(1).map((cell, idx) => (
                      <td key={`${row[0]}-${idx}`} className="px-4 py-3 text-zinc-300 text-start">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {page.troubleshooting?.length > 0 && (
        <section aria-labelledby="batch1-troubleshooting-heading" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
          <h2 id="batch1-troubleshooting-heading" className="text-xl font-bold text-white">{page.troubleshootingTitle || labels.troubleshooting}</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {page.troubleshooting.map(([heading, body]) => (
              <article key={heading} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <h3 className="text-sm font-semibold text-white">{heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{body}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {page.relatedLinks?.length > 0 && (
        <nav aria-label={labels.related} className="rounded-2xl border border-white/10 bg-[#111114] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">{labels.related}</p>
          <ul className="mt-3 flex flex-wrap gap-2.5 text-sm">
            {page.relatedLinks.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-zinc-200 transition-colors hover:border-[#E60023]/50 hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

export function Batch1DownloaderView({ page }) {
  const labels = SECTION_LABELS[page.locale] || SECTION_LABELS.en;
  const schema = buildSchema(page, 'MultimediaApplication');
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <InfoPageShell locale={page.locale} showIntro={false} eyebrow={page.eyebrow} title={page.h1} description={page.subtitle}>
        <FAQStructuredData faqs={page.faqs} />
        <DownloaderPanel copy={page.panel} locale={page.locale} audioCallout={page.audioCallout || null} />
        <RichSections page={page} />
        <section aria-labelledby="batch1-faq-heading">
          <h2 id="batch1-faq-heading" className="text-xl font-bold text-white">{labels.faq}</h2>
          <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
            {page.faqs.map(([question, answer]) => (
              <details key={question} className="group py-4">
                <summary className="cursor-pointer list-none pr-8 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                  {question}
                  <span aria-hidden="true" className="float-right text-zinc-500 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </InfoPageShell>
    </>
  );
}

export function Batch1ToolView({ page }) {
  const appCategory = page.tool === 'size' ? 'DesignApplication' : 'UtilitiesApplication';
  const schema = buildSchema(page, appCategory);

  let widget = null;
  if (page.kind === 'expander' || page.path?.endsWith('/pin-it-link-expander')) widget = <PinItLinkExpander locale={page.locale} />;
  else if (page.kind === 'thumbnail') widget = <PinterestThumbnailDownloader locale={page.locale} />;
  else if (page.tool === 'font') widget = <FontGenerator locale={page.locale} />;
  else if (page.tool === 'palette') widget = <ColorPaletteGenerator locale={page.locale} />;
  else if (page.tool === 'size') widget = <PinterestSizeCalculator locale={page.locale} />;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <ToolPageFrame
        eyebrow={page.eyebrow}
        title={page.h1}
        description={page.intro}
        howTo={page.howTo}
        faqs={page.faqs}
        locale={page.locale}
        backHref={page.backHref}
        backLabel={page.backLabel}
      >
        {widget}
        <RichSections page={page} />
      </ToolPageFrame>
    </>
  );
}
