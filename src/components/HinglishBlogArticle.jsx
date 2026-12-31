import { ArrowRight, Check, Clock3 } from 'lucide-react';
import { InfoPageShell } from './InfoPageShell';
import { FreshnessBadge } from './FreshnessBadge';
import { GoogleFavoritesLink } from './GoogleFavoritesLink';

function renderInline(text) {
  const parts = [];
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match;
  let index = 0;

  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const href = match[2];
    const isExternal = /^https?:\/\//.test(href);
    parts.push(
      <a
        key={`${href}-${index}`}
        href={href}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="font-semibold text-zinc-100 underline decoration-[#E60023]/60 underline-offset-4 hover:text-white"
      >
        {match[1]}
      </a>
    );
    lastIndex = match.index + match[0].length;
    index += 1;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

export function HinglishBlogArticle({ post }) {
  const canonical = `https://kikpin.me/hinglish/blog/${post.slug}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonical}#article`,
        headline: post.title,
        description: post.metaDescription,
        image: `https://kikpin.me/images/blog/${post.englishSlug}.svg`,
        inLanguage: 'hi-Latn',
        datePublished: post.datePublished,
        dateModified: post.dateModified || post.datePublished,
        author: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
        publisher: { '@type': 'Organization', name: 'KikPin', url: 'https://kikpin.me' },
        mainEntityOfPage: canonical,
        isPartOf: { '@id': 'https://kikpin.me/#website' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Hinglish Home', item: 'https://kikpin.me/hinglish' },
          { '@type': 'ListItem', position: 2, name: 'Hinglish Blog', item: 'https://kikpin.me/hinglish/blog' },
          { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        inLanguage: 'hi-Latn',
        mainEntity: post.faqs.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };

  return (
    <>
      <InfoPageShell locale="hi-Latn" showIntro={false}>
        <article className="mx-auto max-w-4xl">
          <div className="text-xs text-zinc-500">
            <a href="/hinglish" className="hover:text-white">Hinglish Home</a>
            <span className="mx-2">/</span>
            <a href="/hinglish/blog" className="hover:text-white">Blog</a>
            <span className="mx-2">/</span>
            <span>{post.category}</span>
          </div>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full border border-[#E60023]/30 bg-[#E60023]/10 px-3 py-1 font-semibold text-zinc-300">{post.category}</span>
              <span className="flex items-center gap-1.5 text-zinc-500"><Clock3 aria-hidden="true" className="size-3.5" />{post.readTime}</span>
              <time dateTime={post.datePublished} className="text-zinc-500">{post.date}</time><FreshnessBadge datePublished={post.datePublished} dateModified={post.dateModified} />
            </div>
            <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">{post.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400">{post.intro}</p>
          </header>

          <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.045] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Check aria-hidden="true" className="size-4 text-[#00B67A]" />
              TL;DR / Key Takeaways
            </div>
            <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-300">
              {post.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#00B67A]" />
                  <span>{renderInline(point)}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-9 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl">{section.heading}</h2>
                {(section.paragraphs || []).map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">{renderInline(paragraph)}</p>
                ))}
                {section.list && (
                  <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {section.list.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#FF7182]" />
                        <span>{renderInline(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.outro && <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">{renderInline(section.outro)}</p>}
              </section>
            ))}
          </div>

          <section className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#E60023]/25 bg-gradient-to-r from-[#231116] to-[#151518] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-300">Ready to save?</p>
              <h2 className="mt-2 text-xl font-bold text-white">Pinterest link abhi try karein</h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">Public Pin link paste karein, available media preview karein aur download karein. Koi login, pop-up ya added watermark nahi.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="/hinglish" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#c9001f]">
                Hinglish downloader <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a href="/hinglish/blog" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-semibold text-zinc-200 hover:bg-white/5">
                Blog aur guides
              </a>
            </div>
          </section>

          <section aria-labelledby="hinglish-article-faq-heading" className="mt-10">
            <h2 id="hinglish-article-faq-heading" className="text-xl font-bold text-white sm:text-2xl">Aksar Poochhe Jaane Wale Sawal</h2>
            <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {post.faqs.map(([question, answer]) => (
                <details key={question} className="group py-4">
                  <summary className="cursor-pointer list-none text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                    {question}
                    <span className="float-right text-zinc-400 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-8 border-t border-white/10 pt-6">
            <h2 className="text-sm font-semibold text-white">Useful links</h2>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {post.relatedLinks.map(([label, href]) => {
                const isExternal = /^https?:\/\//.test(href);
                return (
                  <li key={href}>
                    <a
                      href={href}
                      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline"
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-zinc-500">
              Sirf public Pins download karein aur sirf wahi content save karein jiska aapko adhikar hai. Private, secret ya deleted Pins available nahi hote. Sawal ho to support@kikpin.me par likhein.
            </p>
            <a href="/hinglish/blog" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-white">
              Aur Hinglish guides padhein <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </section>
          <GoogleFavoritesLink className="mt-8" />
        </article>
      </InfoPageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
