import { ArrowRight, Check, Clock3 } from 'lucide-react';
import { InfoPageShell } from './components/InfoPageShell';
import { renderArabicInline } from './components/ArabicText';
import { FreshnessBadge } from './components/FreshnessBadge';
import { GoogleFavoritesLink } from './components/GoogleFavoritesLink';
import { arabicPosts } from './arabicBlogPosts';

export function ArabicBlogHub() {
  const [featured, ...rest] = arabicPosts;
  return (
    <InfoPageShell
      locale="ar"
      eyebrow="مدونة KikPin العربية · أدلة ونصائح"
      title="دليل تحميل فيديوهات بنترست وبينتريست"
      description="أدلة عملية بالعربية لتحميل فيديوهات بنترست وبينتريست وحفظها في الاستديو أو المعرض بدون علامة مائية وبدون تطبيق. نصائح الأمان وحقوق النشر، الصوت في Idea Pins، حل المشكلات، والجودة والصيغ — بروابط عامة فقط وبدون تسجيل دخول."
    >
      <div className="flex flex-wrap gap-3 text-sm">
        <a href="/ar/pinterest-audio-downloader" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/15 px-5 font-semibold text-zinc-200 hover:bg-white/5">
          تحميل الصوت MP3 <ArrowRight aria-hidden="true" className="size-4 rotate-180" />
        </a>
        <a href="/ar#downloader" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#E60023] px-5 font-bold text-white hover:bg-[#c9001f]">
          فتح أداة التنزيل
        </a>
      </div>

      <section aria-labelledby="ar-blog-featured-heading" className="rounded-2xl border border-[#E60023]/25 bg-gradient-to-l from-[#231116] to-[#151518] p-5 sm:p-7">
        <span className="rounded-full border border-[#E60023]/30 bg-[#E60023]/10 px-3 py-1 text-xs font-semibold text-zinc-200">الدليل المميز</span>
        <a href={`/ar/blog/${featured.slug}`} className="group mt-4 block">
          <p className="text-xs font-semibold text-zinc-400">{featured.category} · {featured.readTime}</p>
          <h2 className="mt-3 max-w-3xl text-2xl font-bold leading-tight text-white sm:text-3xl">{featured.title}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300">{renderArabicInline(featured.excerpt, 'ar-blog-featured')}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500"><time dateTime={featured.datePublished}>{featured.date}</time><FreshnessBadge datePublished={featured.datePublished} dateModified={featured.dateModified} /></div>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
            اقرأ الدليل الكامل <ArrowRight aria-hidden="true" className="size-4 rotate-180 transition-transform group-hover:-translate-x-1" />
          </span>
        </a>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {rest.map((post) => (
          <a key={post.slug} href={`/ar/blog/${post.slug}`} className="flex flex-col rounded-2xl border border-white/10 bg-[#141418] p-5 transition-colors hover:border-white/20">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="rounded-full bg-white/[0.06] px-3 py-1 font-medium text-zinc-300">{post.category}</span>
              <span className="flex items-center gap-1.5 text-zinc-500"><Clock3 aria-hidden="true" className="size-3.5" />{post.readTime}</span>
            </div>
            <h2 className="mt-4 text-lg font-bold leading-snug text-white">{post.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{renderArabicInline(post.excerpt, `ar-blog-${post.slug}`)}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500"><time dateTime={post.datePublished}>{post.date}</time><FreshnessBadge datePublished={post.datePublished} dateModified={post.dateModified} /></div>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-zinc-300">
              اقرأ الدليل <ArrowRight aria-hidden="true" className="size-3.5 rotate-180" />
            </span>
          </a>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-zinc-500">
        جميع الأدلة مخصصة للمنشورات العامة فقط. لا يمكن تنزيل اللوحات السرية أو المنشورات الخاصة أو المحذوفة. لأسئلتك راسل support@kikpin.me.
      </p>
    </InfoPageShell>
  );
}

export function ArabicGuidesHub() {
  return (
    <InfoPageShell
      locale="ar"
      eyebrow="أدلة KikPin العربية · خطوة بخطوة"
      title="كيفية تحميل فيديو من بنترست وبينتريست — أدلة عملية"
      description="خطوات واضحة لتحميل فيديو من بنترست وبينتريست على الآيفون والأندرويد والحاسوب. احفظ الفيديو في الاستديو أو المعرض بدون تطبيق وبدون علامة مائية، مع شرح Idea Pins والصوت والجودة والصيغ وروابط pin.it."
    >
      <div className="flex flex-wrap gap-3 text-sm">
        <a href="/ar/blog" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/15 px-5 font-semibold text-zinc-200 hover:bg-white/5">
          المدونة العربية <ArrowRight aria-hidden="true" className="size-4 rotate-180" />
        </a>
        <a href="/ar#downloader" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#E60023] px-5 font-bold text-white hover:bg-[#c9001f]">
          فتح أداة التنزيل
        </a>
      </div>

      <section aria-labelledby="ar-guides-quick-heading" className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5 sm:p-6">
        <h2 id="ar-guides-quick-heading" className="text-lg font-bold text-white">ملخص سريع</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          انسخ رابط Pin العام من مشاركة ← نسخ الرابط ← الصقه في KikPin ← اضغط استخراج الوسائط ← نزّل الملف المتاح. يتم التنزيل من المتصفح مباشرة بدون تطبيق وبدون تسجيل دخول وبدون علامة مائية.
        </p>
        <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-zinc-300">
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#FF7182]" /><span>الجودة تأتي من المصدر (720p أو 1080p أو أعلى عند توفره)؛ لا يرفع KikPin الدقة اصطناعياً.</span></li>
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#FF7182]" /><span>يبقى الصوت مع الفيديو عندما يوفره Pinterest في المصدر، ولا يوجد استخراج ملف MP3 منفصل.</span></li>
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#FF7182]" /><span>إضافتا Mozilla Firefox وMicrosoft Edge تعملان بمعيار Manifest V3 وصلاحية activeTab فقط.</span></li>
        </ul>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {arabicPosts.map((post) => (
          <a key={post.slug} href={`/ar/blog/${post.slug}`} className="flex flex-col rounded-2xl border border-white/10 bg-[#141418] p-5 transition-colors hover:border-white/20">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="rounded-full bg-white/[0.06] px-3 py-1 font-medium text-zinc-300">{post.category}</span>
              <span className="flex items-center gap-1.5 text-zinc-500"><Clock3 aria-hidden="true" className="size-3.5" />{post.readTime}</span>
            </div>
            <h2 className="mt-4 text-lg font-bold leading-snug text-white">{post.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{renderArabicInline(post.excerpt, `ar-guide-${post.slug}`)}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500"><time dateTime={post.datePublished}>{post.date}</time><FreshnessBadge datePublished={post.datePublished} dateModified={post.dateModified} /></div>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-zinc-300">
              اقرأ الخطوات <ArrowRight aria-hidden="true" className="size-3.5 rotate-180" />
            </span>
          </a>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-zinc-500">
        نزّل فقط المحتوى الذي تملكه أو لديك إذن بحفظه، وللمنشورات العامة فقط. للأسئلة راسل support@kikpin.me.
      </p>
      <GoogleFavoritesLink className="mt-8" />
    </InfoPageShell>
  );
}
