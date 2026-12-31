import { ArrowRight, Clock3 } from 'lucide-react';
import { InfoPageShell } from './components/InfoPageShell';
import { FreshnessBadge } from './components/FreshnessBadge';
import { GoogleFavoritesLink } from './components/GoogleFavoritesLink';
import { hinglishPosts } from './hinglishBlogPosts';

export function HinglishBlogHub() {
  const [featured, ...rest] = hinglishPosts;
  return (
    <InfoPageShell
      locale="hi-Latn"
      eyebrow="KikPin Hinglish Blog · Tips aur Guides"
      title="Pinterest Video Download Guides Hinglish"
      description="Pinterest se video kaise download kare, Idea Pin audio, mobile gallery, common errors aur video quality ke aasan Hinglish guides. Public Pin links ke practical tips aur free creator tools — bina app, bina login aur bina watermark ke."
    >
      <div className="flex flex-wrap gap-3 text-sm">
        <a href="/hinglish/pinterest-audio-downloader" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/15 px-5 font-semibold text-zinc-200 hover:bg-white/5">
          Audio / MP3 Downloader <ArrowRight aria-hidden="true" className="size-4" />
        </a>
        <a href="/hinglish#downloader" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#E60023] px-5 font-bold text-white hover:bg-[#c9001f]">
          Pinterest downloader kholein
        </a>
      </div>

      <a href={`/hinglish/blog/${featured.slug}`} className="group block rounded-3xl border border-white/[0.08] bg-[#141418] p-5 transition-colors hover:border-white/20 sm:p-7">
        <span className="rounded-full border border-[#E60023]/30 bg-[#E60023]/10 px-3 py-1 text-xs font-semibold text-zinc-300">Featured guide</span>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-zinc-400">{featured.category} · {featured.readTime}</p>
        <h2 className="mt-3 max-w-3xl text-2xl font-bold leading-tight text-white sm:text-3xl">{featured.title}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">{featured.excerpt}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500"><time dateTime={featured.datePublished}>{featured.date}</time><FreshnessBadge datePublished={featured.datePublished} dateModified={featured.dateModified} /></div>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">Full guide padhein <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span>
      </a>

      <div className="grid gap-4 sm:grid-cols-2">
        {rest.map((post) => (
          <a key={post.slug} href={`/hinglish/blog/${post.slug}`} className="flex flex-col rounded-2xl border border-white/10 bg-[#141418] p-5 transition-colors hover:border-white/20">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="rounded-full bg-white/[0.06] px-3 py-1 font-medium text-zinc-300">{post.category}</span>
              <span className="flex items-center gap-1.5 text-zinc-500"><Clock3 aria-hidden="true" className="size-3.5" />{post.readTime}</span>
            </div>
            <h2 className="mt-4 text-lg font-bold leading-snug text-white">{post.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{post.excerpt}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500"><time dateTime={post.datePublished}>{post.date}</time><FreshnessBadge datePublished={post.datePublished} dateModified={post.dateModified} /></div>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-zinc-300">Guide padhein <ArrowRight aria-hidden="true" className="size-3.5" /></span>
          </a>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-zinc-500">
        Har guide sirf public Pinterest Pins ke liye hai. Private, secret ya deleted Pins download nahi ho sakte. Sawal ho to support@kikpin.me par likhein.
      </p>
    </InfoPageShell>
  );
}

export function HinglishGuidesHub() {
  return (
    <InfoPageShell
      locale="hi-Latn"
      eyebrow="KikPin Hinglish Guides · Step-by-step"
      title="Pinterest Se Video Kaise Download Kare — Hinglish Guides"
      description="Pinterest se video kaise download kare — Android, iPhone aur PC ke liye step-by-step Hinglish guides. Original source quality (720p ya 1080p, fake 4K nahi), Idea Pin audio, HD photos, GIF aur carousel save karne ka poora tareeka."
    >
      <div className="flex flex-wrap gap-3 text-sm">
        <a href="/hinglish/blog" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/15 px-5 font-semibold text-zinc-200 hover:bg-white/5">
          Hinglish blog kholein <ArrowRight aria-hidden="true" className="size-4" />
        </a>
        <a href="/hinglish#downloader" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#E60023] px-5 font-bold text-white hover:bg-[#c9001f]">
          Downloader kholein
        </a>
      </div>

      <section aria-labelledby="hinglish-guides-quick-heading" className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5 sm:p-6">
        <h2 id="hinglish-guides-quick-heading" className="text-lg font-bold text-white">Jaldi samajh lein</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          Public Pin ya pin.it link copy karein → kikpin.me/hinglish par paste karein → Media Nikalein dabayein → available file download karein. Koi app, login ya pop-up ad nahi.
        </p>
        <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-zinc-300">
          <li>Original source quality milti hai (jaise 720p ya 1080p); KikPin fake 4K upscaling nahi karta.</li>
          <li>Mozilla Firefox aur Microsoft Edge ke Manifest V3 extensions sirf activeTab permission use karte hain.</li>
          <li>KikPin alag MP3 file nahi nikalta; audio video ke sath tabhi aata hai jab source me ho.</li>
        </ul>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {hinglishPosts.map((post) => (
          <a key={post.slug} href={`/hinglish/blog/${post.slug}`} className="flex flex-col rounded-2xl border border-white/10 bg-[#141418] p-5 transition-colors hover:border-white/20">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="rounded-full bg-white/[0.06] px-3 py-1 font-medium text-zinc-300">{post.category}</span>
              <span className="flex items-center gap-1.5 text-zinc-500"><Clock3 aria-hidden="true" className="size-3.5" />{post.readTime}</span>
            </div>
            <h2 className="mt-4 text-lg font-bold leading-snug text-white">{post.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{post.excerpt}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500"><time dateTime={post.datePublished}>{post.date}</time><FreshnessBadge datePublished={post.datePublished} dateModified={post.dateModified} /></div>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-zinc-300">Step-by-step guide padhein <ArrowRight aria-hidden="true" className="size-3.5" /></span>
          </a>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-zinc-500">
        Sirf public Pins download karein aur sirf wahi content save karein jiska aapko adhikar hai. Private, secret ya deleted Pins available nahi hote. Sawal ho to support@kikpin.me par likhein.
      </p>
      <GoogleFavoritesLink className="mt-8" />
    </InfoPageShell>
  );
}
