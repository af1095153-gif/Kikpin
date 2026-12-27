import { Content, formatDate } from 'v0-cms/react';
import { getReadingTime } from '../../lib/blog-reading-time.js';
import { FreshnessBadge } from './FreshnessBadge';
import { GoogleFavoritesLink } from './GoogleFavoritesLink';

export function CmsBlogArticle({ entry, canonicalUrl }) {
  const { data } = entry;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: entry.title,
    description: data.metaDescription || data.description || data.excerpt,
    image: data.image ? `https://kikpin.me${data.image}` : undefined,
    datePublished: data.date,
    dateModified: data.modifiedDate || data.date,
    inLanguage: data.locale,
    author: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
    publisher: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
    mainEntityOfPage: canonicalUrl,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <nav aria-label="Breadcrumb" className="text-xs text-zinc-500">
          <a href={['ar', 'hi-Latn'].includes(data.locale) ? `/${data.locale}/blog` : '/blog'} className="hover:text-white">{{ en: 'Blog', es: 'Blog', pt: 'Blog', fr: 'Blog', de: 'Blog', ru: 'Блог', hi: 'ब्लॉग', ar: 'المدونة', 'hi-Latn': 'Blog' }[data.locale] || 'Blog'}</a>
          <span className="mx-2">/</span>
          <span>{data.category}</span>
        </nav>
        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full border border-[#E60023]/30 bg-[#E60023]/10 px-3 py-1 font-semibold text-zinc-300">{data.category}</span>
            <span className="text-zinc-500">{getReadingTime(entry.body, data.locale)}</span>
            {data.date && <time dateTime={data.date} className="text-zinc-500">{formatDate(data.date, data.locale)}</time>}<FreshnessBadge datePublished={data.date} dateModified={data.modifiedDate} />
          </div>
          <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">{entry.title}</h1>
          {data.description && <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400">{data.description}</p>}
        </header>
        {data.image && <img src={data.image} alt={data.coverAlt || ''} width="1200" height="675" fetchPriority="high" className="mt-8 aspect-video w-full rounded-xl object-cover" />}
        <div className="v0-cms-content mt-9 space-y-6 text-[15px] leading-7 text-zinc-300 [&_a]:font-medium [&_a]:text-zinc-100 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:leading-tight [&_h2]:text-white [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_li]:ml-6 [&_li]:list-disc [&_ol_li]:list-decimal [&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-white">
          <Content markdown={entry.body} />
        </div>
        <GoogleFavoritesLink className="mt-10" />
      </article>
    </>
  );
}
