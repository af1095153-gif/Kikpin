export function GoogleFavoritesLink({ className = '' }) {
  return (
    <aside dir="ltr" className={`rounded-2xl border border-white/10 bg-[#111114] p-5 text-left ${className}`}>
      <a
        href="https://www.google.com/preferences/favorites?q=kikpin.me"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-10 items-center justify-center rounded-xl border border-white/15 px-4 text-sm font-semibold text-zinc-100 hover:border-white/30 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]"
      >
        Add KikPin to Google Favorites
      </a>
      <p className="mt-3 text-xs leading-relaxed text-zinc-500">See KikPin guides more often in Google Search &amp; AI Overviews.</p>
    </aside>
  );
}
