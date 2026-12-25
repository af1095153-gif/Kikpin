import { ArrowRight } from 'lucide-react';
import { guides } from './BlogContent';
import { FreshnessBadge } from './FreshnessBadge';
import { GoogleFavoritesLink } from './GoogleFavoritesLink';

export function GuidesHub() {
  return (
    <div className="space-y-6">
      <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">
        Original publish dates and verified update badges for KikPin guides. A verified badge appears only when a guide was reviewed or updated after its first publication.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {guides.map((guide) => (
          <a key={guide.slug} href={`/blog/${guide.slug}`} className="flex flex-col rounded-2xl border border-white/10 bg-[#141418] p-5 transition-colors hover:border-white/20">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-white/[0.06] px-3 py-1 font-medium text-zinc-300">{guide.category}</span>
              <time dateTime={guide.datePublished} className="text-zinc-500">{guide.date}</time>
              <FreshnessBadge datePublished={guide.datePublished} dateModified={guide.dateModified} />
            </div>
            <h2 className="mt-4 text-lg font-bold leading-snug text-white">{guide.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{guide.excerpt}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-zinc-300">
              Read guide <ArrowRight aria-hidden="true" className="size-3.5" />
            </span>
          </a>
        ))}
      </div>
      <GoogleFavoritesLink />
    </div>
  );
}
