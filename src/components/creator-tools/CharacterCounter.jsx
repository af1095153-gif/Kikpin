'use client';

import { useState } from 'react';
import { Check, Copy, RotateCcw, TextCursorInput } from 'lucide-react';
import { copyToClipboard } from './clipboard';

const fields = [
  { id: 'title', label: 'Pin Title', limit: 100, rows: 2, note: '2027 limit: 100 characters. Mobile feeds often cut off after ~35–40 characters—front-load your keyword.' },
  { id: 'description', label: 'Pin Description', limit: 800, rows: 5, note: '2027 UI vs. API note: 500 characters in the Pinterest web/mobile UI editor; up to 800 characters via the Pinterest API & approved schedulers.' },
  { id: 'alt', label: 'Alt Text', limit: 500, rows: 3, note: '2027 limit: 500 characters. Describe clearly what appears in the image for accessibility and search.' },
  { id: 'bio', label: 'Profile Bio (About)', limit: 500, rows: 3, note: '2027 limit: 500 characters (many outdated guides still list the old 160-character bio cap).' },
  { id: 'displayName', label: 'Profile Display Name', limit: 65, rows: 2, note: '2027 limit: 65 characters. Keep your brand or creator name clear and easy to scan.' },
  { id: 'board', label: 'Board Name', limit: 50, rows: 2, note: '2027 limit: 50 characters. Use specific, searchable topic phrases.' },
];

const initialValues = Object.fromEntries(fields.map((field) => [field.id, '']));

export function CharacterCounter() {
  const [values, setValues] = useState(initialValues);
  const [copied, setCopied] = useState('');
  const [error, setError] = useState('');

  async function copyField(field) {
    if (!values[field.id]) return;
    try {
      await copyToClipboard(values[field.id]);
      setCopied(field.id);
      setError('');
      window.setTimeout(() => setCopied((current) => (current === field.id ? '' : current)), 1600);
    } catch {
      setError('Clipboard access is unavailable. Select the text and copy it manually.');
    }
  }

  function clearField(field) {
    setValues((previous) => ({ ...previous, [field.id]: '' }));
    setCopied((current) => (current === field.id ? '' : current));
    setError('');
  }

  return (
    <section aria-label="Pinterest character counter" className="grid gap-4 lg:grid-cols-2">
      {fields.map((field) => {
        const value = values[field.id] || '';
        const characters = Array.from(value);
        const count = characters.length;
        const words = value.trim() ? value.trim().split(/\s+/).length : 0;
        const overLimit = count > field.limit;
        const nearLimit = !overLimit && count >= field.limit * 0.9;
        const countClass = overLimit ? 'text-rose-300' : nearLimit ? 'text-amber-300' : 'text-emerald-300';
        const barClass = overLimit ? 'bg-rose-500' : nearLimit ? 'bg-amber-400' : 'bg-emerald-500';
        const progress = Math.min(100, (count / field.limit) * 100);
        return (
          <article key={field.id} className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label htmlFor={`counter-${field.id}`} className="flex items-center gap-2 text-base font-bold text-white"><TextCursorInput aria-hidden="true" className="size-4 text-[#FF7182]" />{field.label}</label>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => copyField(field)} disabled={!value} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs font-semibold text-zinc-300 hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                  {copied === field.id ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
                  {copied === field.id ? 'Copied!' : 'Copy Text'}
                </button>
                <button type="button" onClick={() => clearField(field)} disabled={!value} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs font-semibold text-zinc-300 hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                  <RotateCcw aria-hidden="true" className="size-3.5" />
                  Clear
                </button>
              </div>
            </div>
            <textarea id={`counter-${field.id}`} value={value} onChange={(event) => setValues((previous) => ({ ...previous, [field.id]: event.target.value }))} rows={field.rows} placeholder={`Write your ${field.label.toLowerCase()}…`} className="mt-4 w-full resize-y rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-3 text-sm leading-relaxed text-white placeholder:text-zinc-600 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
              <p className={`text-sm font-semibold ${countClass}`} aria-live="polite">{count} / {field.limit} characters{overLimit ? ' — over limit' : nearLimit ? ' — near limit' : ''}</p>
              <p className="text-xs text-zinc-500">{words} {words === 1 ? 'word' : 'words'}</p>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label={`${field.label} character limit`} aria-valuemin={0} aria-valuemax={field.limit} aria-valuenow={Math.min(count, field.limit)}>
              <div className={`h-full rounded-full transition-[width] ${barClass}`} style={{ width: `${progress}%` }} />
            </div>
            {field.id === 'title' && (
              <div className="mt-4 rounded-lg border border-white/10 bg-[#0B0B0E] p-3">
                <p className="text-xs font-semibold text-zinc-300">~40-character mobile feed cutoff preview</p>
                <p className="mt-2 break-words text-sm leading-relaxed text-zinc-200">
                  <span className="rounded-sm bg-[#E60023]/30 text-white">{characters.slice(0, 40).join('') || 'Your first 40 characters appear here.'}</span>
                  {characters.length > 40 && <><span className="text-zinc-500">{characters.slice(40).join('')}</span><span className="font-medium text-zinc-400"> …cut off in mobile feed</span></>}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-500">{characters.length > 40 ? 'Feeds often cut off here. Keep your main keyword and hook inside the first 40 characters.' : 'Your full title fits inside the mobile feed window. Keep the main keyword inside the first 40 characters.'}</p>
              </div>
            )}
            {field.id === 'description' && (
              <div className="mt-4 rounded-lg border border-white/10 bg-[#0B0B0E] p-3">
                <p className="text-xs font-semibold text-zinc-300">Opening hook preview · first 50 characters</p>
                <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-zinc-200">
                  <span className="rounded-sm bg-[#E60023]/30">{characters.slice(0, 50).join('') || 'Your first 50 characters appear here.'}</span>
                  {characters.length > 50 && <span className="text-zinc-500">{characters.slice(50).join('')}</span>}
                </p>
              </div>
            )}
            <p className="mt-3 text-xs leading-relaxed text-zinc-500">{field.note}</p>
          </article>
        );
      })}
      {error && <p role="alert" className="text-sm text-rose-300 lg:col-span-2">{error}</p>}
    </section>
  );
}
