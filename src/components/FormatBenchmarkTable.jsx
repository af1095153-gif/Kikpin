export const formatBenchmarkRows = [
  ['Standard Video Pin', '720p–1080p MP4 (higher only if originally uploaded — no fake upscaling)', 'Included when present in source', 'Video Downloader'],
  ['Multi-Slide Idea Pin', 'Individual MP4 clips & HD images per slide', 'Source audio kept per clip; silent clips stay silent; no separate MP3', 'Idea Pin Downloader'],
  ['Image Pin (WebP / JPG)', 'Original source dimensions (often served as WebP)', 'N/A', 'Image Downloader + WebP to JPG Converter'],
  ['Animated GIF Pin', 'Original animated GIF or MP4 loop', 'Silent', 'GIF Downloader'],
  ['Video Cover / Poster', 'Original high-res JPG thumbnail frame', 'N/A', 'Thumbnail Downloader'],
];

export function FormatBenchmarkTable() {
  return (
    <section aria-labelledby="format-benchmark-heading" className="mt-12 rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <h2 id="format-benchmark-heading" className="text-xl font-bold text-white sm:text-2xl">Tested Pinterest Formats &amp; Real Source Quality (No Fake 4K)</h2>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">Last verified: December 2026 across public desktop and mobile pin.it links.</p>
      <div className="mt-5 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[720px] text-left text-sm">
          <caption className="sr-only">Tested Pinterest Formats &amp; Real Source Quality (No Fake 4K)</caption>
          <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-zinc-400">
            <tr>
              <th scope="col" className="px-4 py-3">Pin Format</th>
              <th scope="col" className="px-4 py-3">What Pinterest Actually Serves</th>
              <th scope="col" className="px-4 py-3">Audio Behavior</th>
              <th scope="col" className="px-4 py-3">Best KikPin Tool</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-zinc-300">
            {formatBenchmarkRows.map(([format, serves, audio, tool]) => (
              <tr key={format}>
                <th scope="row" className="whitespace-nowrap px-4 py-3 font-medium text-white">{format}</th>
                <td className="px-4 py-3">{serves}</td>
                <td className="px-4 py-3">{audio}</td>
                <td className="px-4 py-3">{tool}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
