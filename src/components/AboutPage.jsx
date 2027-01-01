import { InfoPageShell } from './InfoPageShell';
import { WordPressIcon, WORDPRESS_PLUGIN_URL, wordpressPluginCopy } from './WordPressIcon';
import {
  SITE_URL,
  EDGE_URL,
  FIREFOX_URL,
  YOUTUBE_URL,
  GITHUB_URL,
  SOURCEFORGE_URL,
  INDIEHACKERS_URL,
  TINYLAUNCH_URL,
  LISTINGS,
  ABOUT_PATHS,
  aboutCopy,
} from '../aboutContent';

const ORG_SAME_AS = [
  EDGE_URL,
  FIREFOX_URL,
  WORDPRESS_PLUGIN_URL,
  'https://www.crunchbase.com/organization/kikpin',
  'https://www.saashub.com/kikpin',
  'https://www.trustpilot.com/review/kikpin.me',
  SOURCEFORGE_URL,
  INDIEHACKERS_URL,
  TINYLAUNCH_URL,
];

export function buildAboutSchema(copy, url) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${url}#webpage`,
        url,
        name: copy.title,
        description: copy.description,
        inLanguage: copy.inLanguage,
        dateModified: '2027-01-01',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: copy.homeLabel, item: `${SITE_URL}${copy.homeHref === '/' ? '/' : copy.homeHref}` },
          { '@type': 'ListItem', position: 2, name: copy.breadcrumbLabel, item: url },
        ],
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'KikPin',
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/icons/icon-512.png`,
          width: 512,
          height: 512,
        },
        email: 'support@kikpin.me',
        founder: { '@id': `${SITE_URL}/#founder` },
        sameAs: ORG_SAME_AS,
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#founder`,
        name: 'Ahmad Faraz',
        alternateName: copy.founderName,
        jobTitle: copy.founderRole || 'Founder & Developer',
        url,
        worksFor: { '@id': `${SITE_URL}/#organization` },
        sameAs: [YOUTUBE_URL, GITHUB_URL],
      },
    ],
  };
}

const profileLinkClass = 'text-zinc-200 underline underline-offset-4 hover:text-white';

export function AboutPage({ locale = 'en' }) {
  const copy = aboutCopy[locale] || aboutCopy.en;
  const wpCopy = wordpressPluginCopy[locale] || wordpressPluginCopy.en;
  const path = ABOUT_PATHS[locale] || ABOUT_PATHS.en;
  const url = `${SITE_URL}${path}`;
  const schema = buildAboutSchema(copy, url);
  const { profiles } = copy;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <InfoPageShell locale={locale} showIntro={false} eyebrow={copy.breadcrumbLabel} title={copy.h1} description={copy.intro}>
        <nav aria-label={copy.breadcrumbLabel} className="text-sm text-zinc-400">
          <a href={copy.homeHref} className="underline-offset-4 hover:text-white hover:underline">{copy.homeLabel}</a>
          <span aria-hidden="true" className="mx-2 text-zinc-600">/</span>
          <span aria-current="page" className="text-zinc-200">{copy.breadcrumbLabel}</span>
        </nav>
        <header className="max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{copy.h1}</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-400">{copy.intro}</p>
        </header>

        <section aria-labelledby="about-who">
          <h2 id="about-who" className="text-lg font-bold text-white">{copy.who.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{copy.who.before}<strong className="text-zinc-200">{copy.founderName}</strong>{copy.who.after}</p>
        </section>

        <section aria-labelledby="about-why">
          <h2 id="about-why" className="text-lg font-bold text-white">{copy.why.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{copy.why.body}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
            {copy.why.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{copy.why.note}</p>
        </section>

        <section aria-labelledby="about-works">
          <h2 id="about-works" className="text-lg font-bold text-white">{copy.works.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{copy.works.body}</p>
        </section>

        <section aria-labelledby="about-profiles">
          <h2 id="about-profiles" className="text-lg font-bold text-white">{profiles.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{profiles.body}</p>
          <h3 className="mt-4 text-base font-bold text-white">{profiles.extTitle}</h3>
          <p className="mt-1 text-sm leading-relaxed text-zinc-400">{profiles.extText}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
            <li><a href={FIREFOX_URL} target="_blank" rel="noopener noreferrer" className={profileLinkClass}>{profiles.firefox}</a></li>
            <li><a href={EDGE_URL} target="_blank" rel="noopener noreferrer" className={profileLinkClass}>{profiles.edge}</a></li>
            <li>
              <a href={WORDPRESS_PLUGIN_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 ${profileLinkClass}`}>
                <WordPressIcon size={15} className="shrink-0 text-sky-400" />
                <span>{profiles.wordpress || wpCopy.title}</span>
              </a>
              <span className="text-zinc-400"> — {profiles.wordpressNote || wpCopy.description}</span>
              {locale === 'en' && (
                <>
                  {' '}
                  <a href="/blog/how-to-use-kikpin-creator-tools-wordpress-plugin" className="font-semibold text-sky-300 underline underline-offset-4 hover:text-sky-200">
                    Read setup &amp; shortcode guide →
                  </a>
                </>
              )}
            </li>
            <li><a href="/extension" className={profileLinkClass}>{profiles.extDetails}</a></li>
          </ul>
          <h3 className="mt-4 text-base font-bold text-white">{profiles.channelsTitle}</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
            <li><a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className={profileLinkClass}>{profiles.youtube}</a></li>
            <li><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={profileLinkClass}>{profiles.github}</a></li>
          </ul>
          <h3 className="mt-4 text-base font-bold text-white">{profiles.listingsTitle}</h3>
          <p className="mt-1 text-sm leading-relaxed text-zinc-400">{profiles.listingsNote}</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-relaxed">
            {LISTINGS.map(([label, href]) => (
              <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className={profileLinkClass}>{label}</a></li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about-copyright">
          <h2 id="about-copyright" className="text-lg font-bold text-white">{copy.copyright.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{copy.copyright.body}</p>
        </section>

        <section aria-labelledby="about-contact" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
          <h2 id="about-contact" className="text-lg font-bold text-white">{copy.contact.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{copy.contact.body}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {copy.contact.links.map(([label, href]) => (
              <li key={href}><a href={href} className={profileLinkClass}>{label}</a></li>
            ))}
          </ul>
        </section>
      </InfoPageShell>
    </>
  );
}
