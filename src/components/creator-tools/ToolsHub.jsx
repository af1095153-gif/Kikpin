import { ArrowRight, ArrowUpRight, FileText, Image, Link2, Palette, Type, TextCursorInput } from 'lucide-react';
import { ToolPageFrame } from './ToolPageFrame';

const tools = [
  { title: 'Pinterest Thumbnail Downloader', description: 'Preview and save a public video Pin cover image as a JPG.', href: '/pinterest-thumbnail-downloader', icon: Image, label: 'Cover image' },
  { title: 'pin.it Link Expander', description: 'Resolve a short share link to its clean Pinterest Pin URL and ID.', href: '/pin-it-link-expander', icon: Link2, label: 'URL utility' },
  { title: 'Pinterest Pin Text Generator', description: 'Write 5 SEO Pin titles, 3 descriptions, and 3 alt-text options from one keyword.', href: '/tools/pinterest-text-generator', icon: FileText, label: 'SEO copy · local' },
  { title: 'Pinterest Font Generator', description: 'Turn a name, bio, or board title into copy-ready Unicode text styles.', href: '/tools/pinterest-font-generator', icon: Type, label: '15+ text styles' },
  { title: 'Pinterest Image Resizer', description: 'Resize a photo to eight Pinterest Pin, profile, cover, or custom dimensions.', href: '/tools/pinterest-image-resizer', icon: Image, label: '8 Pin presets' },
  { title: 'Pinterest Color Palette Generator', description: 'Find five prominent colors in a Pin or photo and copy their color codes.', href: '/tools/pinterest-color-palette-generator', icon: Palette, label: 'HEX + RGB' },
  { title: 'Pinterest Character Counter', description: 'Draft titles, descriptions, alt text, bios, display names, and board names within 2026 Pinterest limits, with a feed cutoff preview.', href: '/tools/pinterest-character-counter', icon: TextCursorInput, label: '6 content fields' },
  { title: 'Pinterest Safe Zone Checker', description: 'Preview tall Pin feed crops and common interface overlays before publishing.', href: '/tools/pinterest-safe-zone-checker', icon: Image, label: 'Local Canvas preview' },
  { title: 'Pinterest WebP to JPG Converter', description: 'Convert Pinterest WebP images to JPG or PNG in batches without uploading files.', href: '/tools/pinterest-webp-to-jpg', icon: Image, label: 'Batch · local conversion' },
  { title: '2027 Pinterest Size Guide & Calculator', description: 'Interactive pixel-to-ratio calculator, video safe zones, and free blog embed widget.', href: '/tools/pinterest-size-guide', icon: Image, label: 'Interactive · embeddable' },
];

const faqs = [
  ['Are these Pinterest creator tools free?', 'Yes. Each tool runs in your browser at no cost. There is no account, subscription, or paid API.'],
  ['Do my text and images get uploaded?', 'No. The tools process text and image files locally in your browser. They are not sent to KikPin.'],
  ['Can I also download a Pinterest video?', 'Yes. Use the main Pinterest Video Downloader. It is a separate tool linked below.'],
];

export function ToolsHub() {
  return (
    <ToolPageFrame
      eyebrow="Free creator toolkit"
      title="Free Pinterest Creator Tools"
      description="A small set of practical tools for Pinterest creators. Generate Pin titles, descriptions, and alt text, format text, resize a Pin image, find a color palette, or check your character count—all free and processed in your browser."
      howTo="Choose a tool below, add text or an image if it asks for one, then copy or download the result. Images and text stay in your browser; nothing needs an account or a paid API."
      faqs={faqs}
    >
      <section aria-label="Pinterest creator tools" className="grid gap-4 sm:grid-cols-2">
        {tools.map(({ title, description, href, icon: Icon, label }) => (
          <a key={href} href={href} className="group rounded-2xl border border-white/[0.08] bg-[#141418] p-5 transition-colors hover:border-white/20 hover:bg-[#18181D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#FF7182]"><Icon aria-hidden="true" className="size-5" /></span>
              <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-medium text-zinc-500">{label}</span>
            </div>
            <h2 className="mt-5 text-lg font-bold text-white">{title}</h2>
            <p className="mt-2 min-h-12 text-sm leading-relaxed text-zinc-400">{description}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-zinc-200 transition-colors group-hover:text-white">Open tool <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span>
          </a>
        ))}
      </section>
      <a href="/pinterest-video-downloader" className="flex items-center justify-between gap-4 rounded-2xl border border-[#E60023]/30 bg-[#E60023]/[0.06] p-5 transition-colors hover:border-[#E60023]/60 hover:bg-[#E60023]/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] sm:p-6">
        <span><span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#FF7182]">KikPin downloader</span><span className="mt-2 block text-base font-bold text-white">Pinterest Video Downloader</span><span className="mt-1 block text-sm text-zinc-400">Save public Pin videos in the source quality available.</span></span>
        <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-zinc-300" />
      </a>
      <a href="https://wordpress.org/plugins/kikpin-creator-tools/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#141418] p-5 transition-colors hover:border-sky-400/40 hover:bg-[#18181D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] sm:p-6">
        <span className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-400">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-8.46 10c0-1.227.265-2.392.735-3.445l4.05 11.097C5.453 18.255 3.54 15.352 3.54 12zm8.46 8.46c-.826 0-1.622-.122-2.378-.342l2.525-7.336 2.587 7.088c.017.041.038.08.06.115a8.42 8.42 0 0 1-2.794.475zm1.163-12.408c.507-.027.964-.08.964-.08.454-.053.4-.72-.054-.694 0 0-1.363.107-2.243.107-.827 0-2.217-.107-2.217-.107-.454-.027-.507.667-.053.694 0 0 .43.053.884.08l1.312 3.597-1.844 5.529-3.068-9.126c.507-.027.964-.08.964-.08.453-.053.4-.72-.054-.694 0 0-1.363.107-2.243.107-.158 0-.344-.004-.54-.01A8.455 8.455 0 0 1 12 3.54c2.2 0 4.205.841 5.71 2.219-.036-.002-.072-.007-.11-.007-.827 0-1.413.72-1.413 1.494 0 .694.4 1.281.827 1.974.32.56.694 1.281.694 2.321 0 .72-.277 1.556-.64 2.721l-.84 2.804-3.065-9.014zm4.962 10.677l2.573-7.442c.48-1.201.64-2.161.64-3.015 0-.31-.02-.597-.057-.865a8.42 8.42 0 0 1 1.179 4.293c0 3.133-1.703 5.865-4.335 7.029z" />
            </svg>
          </span>
          <span>
            <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-sky-400">Official WordPress Plugin</span>
            <span className="mt-1.5 block text-base font-bold text-white">WordPress.org Plugin — KikPin Creator Tools</span>
            <span className="mt-1 block text-sm text-zinc-400">Embed 4 free zero-upload HTML5 Canvas creator tools on any WordPress site via shortcodes.</span>
          </span>
        </span>
        <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-zinc-300" />
      </a>
    </ToolPageFrame>
  );
}
