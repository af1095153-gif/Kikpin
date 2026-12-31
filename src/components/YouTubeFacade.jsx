'use client';

import { useState } from 'react';

export default function YouTubeFacade({ videoId, title }) {
  const [active, setActive] = useState(false);
  if (!videoId) return null;

  if (active) {
    return (
      <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      aria-label={`Play video: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]"
    >
      <img
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt={title}
        width="480"
        height="360"
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover opacity-80 transition group-hover:opacity-100"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#E60023] px-5 text-sm font-bold text-white shadow-lg">Play video</span>
      </span>
    </button>
  );
}
