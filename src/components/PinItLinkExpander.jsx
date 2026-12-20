'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Link2 } from 'lucide-react';
import { copyToClipboard } from './creator-tools/clipboard';
import { validatePinUrlInput } from '../utils/pinterestClient';

export function PinItLinkExpander() {
  const [input, setInput] = useState('');
  const [resolvedUrl, setResolvedUrl] = useState('');
  const [pinId, setPinId] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  async function resolveLink(event) {
    event.preventDefault();
    const validation = validatePinUrlInput(input);
    if (!validation.valid || !validation.normalized) { setError(validation.error || 'Enter a Pinterest or pin.it link.'); return; }
    setBusy(true);
    setError('');
    setResolvedUrl('');
    setPinId('');
    try {
      const response = await fetch(`/api/extract?url=${encodeURIComponent(validation.normalized)}`);
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'Could not resolve this public Pin.');
      const canonical = new URL(payload.sourceUrl);
      if (!/(^|\.)pinterest\.[a-z]{2,}(\.[a-z]{2,})?$/i.test(canonical.hostname)) throw new Error('The resolved address is not a Pinterest Pin.');
      canonical.search = '';
      canonical.hash = '';
      const cleanUrl = canonical.toString().replace(/\/$/, '/');
      const match = cleanUrl.match(/\/pin\/(?:[\w-]+--)?(\d+)/i);
      if (!match) throw new Error('The resolved Pinterest page did not contain a Pin ID.');
      setResolvedUrl(cleanUrl);
      setPinId(match[1]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Link expansion failed.');
    } finally {
      setBusy(false);
    }
  }

  async function copyResolvedUrl() {
    try { await copyToClipboard(resolvedUrl); setCopied(true); window.setTimeout(() => setCopied(false), 1500); }
    catch { setError('Clipboard access is unavailable. Select the URL and copy it manually.'); }
  }

  return (
    <section aria-label="pin.it link expander" className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <form onSubmit={resolveLink} className="grid gap-3 sm:grid-cols-[1fr_auto]"><label className="sr-only" htmlFor="short-pin-link">Pinterest or pin.it link</label><input id="short-pin-link" value={input} onChange={(event) => setInput(event.target.value)} placeholder="https://pin.it/... or pinterest.com/pin/..." className="min-h-12 rounded-xl border border-white/10 bg-[#0B0B0E] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" /><button type="submit" disabled={busy} className="min-h-12 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#CC001F] disabled:opacity-50">{busy ? 'Resolving…' : 'Expand Link'}</button></form>
      <p className="mt-2 text-xs text-zinc-500">Resolves public Pinterest links through the existing Pin extractor. Private or unavailable Pins cannot be expanded here.</p>
      {resolvedUrl && <div className="mt-5 rounded-xl border border-white/10 bg-[#0B0B0E] p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Resolved Pin ID</p><p className="mt-1 font-mono text-sm text-white">{pinId}</p></div><Link2 aria-hidden="true" className="size-4 text-zinc-500" /></div><label htmlFor="resolved-pin-url" className="mt-4 block text-xs font-semibold text-zinc-400">Clean Pinterest URL</label><input id="resolved-pin-url" readOnly value={resolvedUrl} className="mt-2 min-h-11 w-full rounded-lg border border-white/10 bg-[#141418] px-3 font-mono text-xs text-zinc-200" /><div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={copyResolvedUrl} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs font-semibold text-white hover:border-white/25">{copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}{copied ? 'Copied' : 'Copy Full URL'}</button><a href={`/?url=${encodeURIComponent(resolvedUrl)}`} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#E60023] px-3 text-xs font-semibold text-white hover:bg-[#CC001F]">Open in Downloader <ArrowUpRight aria-hidden="true" className="size-4" /></a></div></div>}
      {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
    </section>
  );
}
