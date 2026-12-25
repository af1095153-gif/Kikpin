import { ArrowRight, Check, Clock3 } from 'lucide-react';
import { InfoPageShell } from './InfoPageShell';
import { renderArabicInline } from './ArabicText';
import { FreshnessBadge } from './FreshnessBadge';
import { GoogleFavoritesLink } from './GoogleFavoritesLink';

export function ArabicBlogArticle({ post }) {
  const canonical = `https://kikpin.me/ar/blog/${post.slug}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonical}#article`,
        headline: post.title,
        description: post.metaDescription,
        image: `https://kikpin.me/images/blog/${post.englishSlug}.svg`,
        inLanguage: 'ar',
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
          { '@type': 'ListItem', position: 1, name: 'KikPin بالعربية', item: 'https://kikpin.me/ar' },
          { '@type': 'ListItem', position: 2, name: 'المدونة العربية', item: 'https://kikpin.me/ar/blog' },
          { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        inLanguage: 'ar',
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
      <InfoPageShell locale="ar" showIntro={false}>
        <article className="mx-auto max-w-4xl">
          <div className="text-xs text-zinc-500">
            <a href="/ar" className="hover:text-white">KikPin بالعربية</a>
            <span className="mx-2">/</span>
            <a href="/ar/blog" className="hover:text-white">المدونة</a>
            <span className="mx-2">/</span>
            <span>{post.category}</span>
          </div>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full border border-[#E60023]/30 bg-[#E60023]/10 px-3 py-1 font-semibold text-zinc-300">{post.category}</span>
              <span className="flex items-center gap-1.5 text-zinc-500"><Clock3 aria-hidden="true" className="size-3.5" />{post.readTime}</span>
              <time dateTime={post.datePublished} className="text-zinc-500">{post.date}</time>
              <FreshnessBadge datePublished={post.datePublished} dateModified={post.dateModified} />
            </div>
            <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">{post.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400">{renderArabicInline(post.intro, 'ar-article-intro')}</p>
          </header>

          <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.045] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Check aria-hidden="true" className="size-4 text-[#00B67A]" />
              أهم النقاط باختصار
            </div>
            <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-300">
              {post.points.map((point, index) => (
                <li key={point} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#00B67A]" />
                  <span>{renderArabicInline(point, `ar-article-point-${index}`)}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-9 space-y-8">
            {post.sections.map((section, sectionIndex) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl">{section.heading}</h2>
                {(section.paragraphs || []).map((paragraph, paragraphIndex) => (
                  <p key={paragraph} className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {renderArabicInline(paragraph, `ar-article-${sectionIndex}-${paragraphIndex}`)}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {section.list.map((item, itemIndex) => (
                      <li key={item} className="flex gap-3">
                        <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#FF7182]" />
                        <span>{renderArabicInline(item, `ar-article-${sectionIndex}-item-${itemIndex}`)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.outro && <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">{renderArabicInline(section.outro, `ar-article-${sectionIndex}-outro`)}</p>}
              </section>
            ))}
          </div>

          <section className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#E60023]/25 bg-gradient-to-l from-[#231116] to-[#151518] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-zinc-300">جاهز للحفظ؟</p>
              <h2 className="mt-2 text-xl font-bold text-white">جرّب أداة KikPin الآن</h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                الصق رابط Pin عاماً، وعاين الوسائط المتاحة، ثم نزّل الملف. بدون تسجيل دخول وبدون علامة مائية.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="/ar#downloader" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#c9001f]">
                فتح أداة التنزيل <ArrowRight aria-hidden="true" className="size-4 rotate-180" />
              </a>
              <a href="/ar/guides" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-semibold text-zinc-200 hover:bg-white/5">
                جميع الأدلة
              </a>
            </div>
          </section>

          <section aria-labelledby="ar-article-faq-heading" className="mt-10">
            <h2 id="ar-article-faq-heading" className="text-xl font-bold text-white sm:text-2xl">الأسئلة الشائعة</h2>
            <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {post.faqs.map(([question, answer], faqIndex) => (
                <details key={question} className="group py-4">
                  <summary className="cursor-pointer list-none text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                    {renderArabicInline(question, `ar-faq-q-${faqIndex}`)}
                    <span className="float-left text-zinc-400 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">{renderArabicInline(answer, `ar-faq-a-${faqIndex}`)}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-8 border-t border-white/10 pt-6">
            <h2 className="text-sm font-semibold text-white">روابط مفيدة</h2>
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
                      {renderArabicInline(label, `ar-related-${href}`)}
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-zinc-500">
              نزّل فقط المحتوى الذي تملكه أو لديك إذن بحفظه، وللمنشورات العامة فقط. لا تتوفر اللوحات السرية أو المنشورات الخاصة أو المحذوفة. للأسئلة راسل support@kikpin.me.
            </p>
            <a href="/ar/blog" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-white">
              المزيد من الأدلة العربية <ArrowRight aria-hidden="true" className="size-4 rotate-180" />
            </a>
          </section>
          <GoogleFavoritesLink className="mt-8" />
        </article>
      </InfoPageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </>
  );
}
