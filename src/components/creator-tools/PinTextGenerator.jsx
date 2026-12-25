'use client';

import { useState } from 'react';
import { Check, Copy, Sparkles, Wand2 } from 'lucide-react';
import { copyToClipboard } from './clipboard';

const TONES = ['Helpful', 'Casual', 'Minimal', 'Professional', 'Inspirational'];
const MAX_TITLE = 100;
const MAX_DESC = 500;
const MIN_DESC = 200;
const MAX_ALT = 500;
const MOBILE_TITLE_CUTOFF = 40;

const TONE_TITLES = {
  Helpful: ['Quick Step-by-Step Guide', 'Easy Tips That Work', 'Simple Ideas for Better Results', 'A Practical Guide for Creators', 'Save This Helpful Reference'],
  Casual: ['Ideas Worth Trying', 'The Easy Way', 'Simple Picks for Today', 'A Relaxed Guide', 'Ideas You Will Actually Use'],
  Minimal: ['Quick Guide', 'Simple Ideas', 'A Short Guide', 'The Essentials', 'Key Ideas'],
  Professional: ['Strategy Guide', 'Best Practices for Creators', 'A Practical Playbook', 'Smart Ideas That Work', 'A Clear Reference'],
  Inspirational: ['Ideas to Spark Your Next Project', 'Inspiration for Creators', 'Fresh Ideas to Try', 'A Little Inspiration', 'Ideas That Inspire'],
};

const TONE_HOOKS = {
  Helpful: ['A simple guide to', 'Easy ideas for', 'Quick tips for', 'A clear look at', 'Helpful steps for'],
  Casual: ['Easy ideas for', 'A relaxed take on', 'Fun picks for', 'Quick ideas for', 'Simple inspo for'],
  Minimal: ['Quick guide:', 'Short guide:', 'Simple:', 'Essentials:', 'Fast look:'],
  Professional: ['A practical guide to', 'Smart ideas for', 'Best practices for', 'A clear playbook for', 'A focused guide to'],
  Inspirational: ['Fresh inspiration for', 'Ideas to spark', 'A little inspiration for', 'Creative ideas for', 'Dreamy ideas for'],
};

const TONE_BODIES = {
  Helpful: ['clear, practical steps', 'simple tips you can apply right away', 'easy-to-follow ideas', 'useful details that save time', 'straightforward advice for real projects'],
  Casual: ['easy ideas you can try today', 'relaxed tips that are simple to use', 'fun ideas for your next board', 'quick picks worth saving', 'laid-back ideas that still look great'],
  Minimal: ['just the key ideas', 'short, practical tips', 'the essentials without extra fluff', 'simple steps that are easy to scan', 'a clean, focused take'],
  Professional: ['proven best practices', 'structured, practical guidance', 'clear steps for consistent results', 'smart ideas built for creators', 'a focused framework for better results'],
  Inspirational: ['fresh ideas to spark your next project', 'creative inspiration you can use', 'ideas that make your next Pin stand out', 'a little spark for your next board', 'bright ideas worth saving for later'],
};

const TONE_CTAS = {
  Helpful: 'Save this Pin for later so the steps stay handy.',
  Casual: 'Save it now and come back when you need inspiration.',
  Minimal: 'Save this Pin for quick reference.',
  Professional: 'Save this Pin as a quick reference for your next project.',
  Inspirational: 'Save this Pin for a burst of inspiration when you need it.',
};

const PAD_PHRASES = [
  'Short, practical details make it easy to know what to expect before you begin.',
  'Clear examples help you adapt the idea to your own style and audience.',
  'Use the suggestions as a starting point and make them fit your own project.',
  'Keep the key details handy so you can return to them whenever you plan a new Pin.',
];

function charLen(value) {
  return Array.from(value || '').length;
}

function collapseSpaces(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function truncateText(value, max) {
  const chars = Array.from(collapseSpaces(value));
  if (chars.length <= max) return chars.join('');
  if (max <= 1) return chars.slice(0, max).join('');
  const slice = chars.slice(0, max - 1).join('');
  const lastSpace = slice.lastIndexOf(' ');
  const base = lastSpace > max * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${base.replace(/[,:;|\-–—\s]+$/u, '').trim()}…`;
}

function capitalize(value) {
  const text = String(value || '');
  return text ? text[0].toUpperCase() + text.slice(1) : text;
}

function cleanAltText(value) {
  return collapseSpaces(
    String(value || '')
      .replace(/https?:\/\/\S+/gi, ' ')
      .replace(/\bwww\.\S+/gi, ' ')
      .replace(/\b[\w-]+\.(?:com|net|org|me|co|io|app)\b\S*/gi, ' ')
      .replace(/#[\w\u00C0-\uFFFF]+/g, ' ')
      .replace(/\b(?:image|picture|photo|graphic)\s+of\b/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
  );
}

function titleKeyword(primary) {
  const words = collapseSpaces(primary).split(' ').filter(Boolean);
  let core = words.length > 5 ? words.slice(0, 5) : words;
  while (core.length > 1 && /^(?:for|with|and|to|in|of|the|a|an|on|&)$/i.test(core[core.length - 1])) {
    core = core.slice(0, -1);
  }
  return core.join(' ') || 'Pinterest Pin';
}

function buildHashtags(primary, secondary) {
  const phrases = [primary, ...secondary].filter(Boolean);
  const tags = [];
  for (const phrase of phrases) {
    const words = collapseSpaces(phrase)
      .split(' ')
      .map((word) => word.replace(/[^a-zA-Z0-9\u00C0-\uFFFF]/g, ''))
      .filter(Boolean);
    if (!words.length) continue;
    const tag = `#${words.slice(0, 4).map(capitalize).join('')}`;
    if (tag.length > 2 && !tags.includes(tag)) tags.push(tag);
    if (tags.length >= 4) break;
  }
  for (const fallback of ['#PinterestTips', '#PinterestIdeas', '#Pinterest']) {
    if (tags.length >= 5) break;
    if (!tags.includes(fallback)) tags.push(fallback);
  }
  return tags.slice(0, 5).join(' ');
}

export function generatePinText({ primary, secondary = [], audience = '', tone = 'Helpful', imageNotes = '', hashtags = false }) {
  const cleanPrimary = collapseSpaces(primary) || 'Pinterest Pin';
  const cleanSecondary = secondary.map(collapseSpaces).filter(Boolean).slice(0, 3);
  const cleanAudience = collapseSpaces(audience);
  const cleanNotes = cleanAltText(imageNotes);
  const safeTone = TONES.includes(tone) ? tone : 'Helpful';
  const keyword = titleKeyword(cleanPrimary);
  const titleSuffixes = TONE_TITLES[safeTone];
  const hooks = TONE_HOOKS[safeTone];
  const bodies = TONE_BODIES[safeTone];
  const cta = TONE_CTAS[safeTone];

  const titles = titleSuffixes.map((suffix, index) => {
    const separators = [': ', ' — ', ' | ', ': ', ' — '];
    let text;
    if (index === 3 && cleanAudience) text = `${keyword} for ${cleanAudience}${separators[index]}${suffix}`;
    else if (index === 4 && cleanSecondary[0]) text = `${keyword}${separators[index]}${suffix} (${cleanSecondary[0]})`;
    else text = `${keyword}${separators[index]}${suffix}`;
    return truncateText(text, MAX_TITLE - 1);
  });

  const secondaryText = cleanSecondary.length
    ? ` It also touches on ${cleanSecondary.map((item) => item.toLowerCase()).join(', ')}.`
    : '';
  const audienceText = cleanAudience ? ` Made for ${cleanAudience}.` : '';
  const notesText = cleanNotes ? ` On-image text: “${cleanNotes}”.` : '';

  const descriptions = [0, 1, 2].map((index) => {
    const hookCore = `${hooks[index]} ${keyword}`;
    const hook = charLen(hookCore) <= 48
      ? `${capitalize(hookCore)}.`
      : `${truncateText(capitalize(hookCore), 48)}`;
    const variation = index === 0
      ? `${cleanPrimary} with ${bodies[index]}`
      : index === 1
        ? `${bodies[index]} for ${cleanPrimary}`
        : `${cleanPrimary}: ${bodies[index]}`;
    const tail = index === 2 && cleanSecondary.length
      ? ` Related terms include ${cleanSecondary.join(', ')}.`
      : '';
    const body = `${hook} This Pin shares ${variation}.${cleanSecondary.length ? secondaryText : ''}${audienceText}${notesText}${tail} ${cta} ${PAD_PHRASES[index]}`;
    const tagsSuffix = hashtags ? ` ${buildHashtags(cleanPrimary, cleanSecondary)}` : '';
    const maxBase = MAX_DESC - charLen(tagsSuffix);
    let base = collapseSpaces(body);
    if (charLen(base) > maxBase) base = truncateText(base, maxBase);
    let full = `${base}${tagsSuffix}`;
    let padIndex = 0;
    while (charLen(full) < MIN_DESC && padIndex < PAD_PHRASES.length) {
      const pad = ` ${PAD_PHRASES[padIndex]}`;
      if (charLen(base + pad) <= maxBase) {
        base += pad;
        full = `${base}${tagsSuffix}`;
      }
      padIndex += 1;
    }
    if (charLen(full) > MAX_DESC) full = truncateText(full, MAX_DESC);
    return full;
  });

  const shortAlt = truncateText(
    cleanNotes
      ? `${capitalize(cleanPrimary)} with on-image text “${cleanNotes}”`
      : `${capitalize(cleanPrimary)} Pin design with a clear focal point`,
    140,
  );
  const fullAlt = truncateText(
    `${capitalize(cleanPrimary)}${cleanAudience ? ` for ${cleanAudience}` : ''}. ${
      cleanNotes ? `On-image text reads “${cleanNotes}”.` : 'The design is shown without an on-image text overlay.'
    }`,
    320,
  );
  const textFirstAlt = truncateText(
    cleanNotes
      ? `“${cleanNotes}” text overlay on ${cleanPrimary}${cleanAudience ? ` for ${cleanAudience}` : ''}.`
      : `Text-first layout for ${cleanPrimary}${cleanAudience ? ` for ${cleanAudience}` : ''} with a large headline area and a clear focal point.`,
    320,
  );

  const altTexts = [shortAlt, fullAlt, textFirstAlt].map((text) => truncateText(cleanAltText(text), MAX_ALT - 1));

  return { titles, descriptions, altTexts };
}

function countBadgeClass(ok) {
  return ok ? 'text-emerald-300' : 'text-amber-300';
}

export function PinTextGenerator() {
  const [primary, setPrimary] = useState('');
  const [secondaryInput, setSecondaryInput] = useState('');
  const [audience, setAudience] = useState('');
  const [tone, setTone] = useState('Helpful');
  const [imageNotes, setImageNotes] = useState('');
  const [hashtags, setHashtags] = useState(true);
  const [outputs, setOutputs] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const [aiStatus, setAiStatus] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const secondary = secondaryInput.split(',').map((item) => item.trim()).filter(Boolean).slice(0, 3);

  function buildLocal() {
    if (!primary.trim()) {
      setError('Add a primary topic or keyword to generate Pin copy.');
      return null;
    }
    setError('');
    const result = generatePinText({ primary, secondary, audience, tone, imageNotes, hashtags });
    setOutputs(result);
    setAiStatus('');
    return result;
  }

  function handleGenerate(event) {
    event.preventDefault();
    buildLocal();
  }

  async function handleAiBoost() {
    const local = outputs || buildLocal();
    if (!local) return;
    setAiLoading(true);
    setAiStatus('');
    try {
      const response = await fetch('/api/generate-pin-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ primary, secondary, audience, tone, imageNotes, hashtags }),
      });
      const payload = await response.json().catch(() => ({}));
      if (response.ok && payload?.ok && payload.result) {
        setOutputs(payload.result);
        setAiStatus('AI boost applied. Your local results are still one click away if you generate again.');
      } else {
        setOutputs(local);
        setAiStatus('AI boost is not available right now. Your local browser results stay active.');
      }
    } catch {
      setOutputs(local);
      setAiStatus('AI boost could not be reached. Your local browser results stay active.');
    } finally {
      setAiLoading(false);
    }
  }

  async function copyValue(id, value) {
    if (!value) return;
    try {
      await copyToClipboard(value);
      setCopied(id);
      setError('');
      window.setTimeout(() => setCopied(''), 1600);
    } catch {
      setError('Clipboard access is unavailable. Select the text and copy it manually.');
    }
  }

  function updateOutput(group, index, value) {
    setOutputs((previous) => {
      if (!previous) return previous;
      const next = { ...previous, [group]: previous[group].map((item, itemIndex) => (itemIndex === index ? value : item)) };
      return next;
    });
  }

  function CopyButton({ id, value }) {
    return (
      <button type="button" onClick={() => copyValue(id, value)} disabled={!value} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs font-semibold text-zinc-300 hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
        {copied === id ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
        {copied === id ? 'Copied' : 'Copy'}
      </button>
    );
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleGenerate} className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
        <div className="flex items-center gap-2 text-base font-bold text-white">
          <Wand2 aria-hidden="true" className="size-4 text-[#FF7182]" />
          Pin copy inputs
          <span className="ml-auto rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-medium text-zinc-400">100% in your browser</span>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="pin-primary" className="text-sm font-semibold text-white">Primary Topic / Keyword <span className="text-[#FF7182]">*</span></label>
            <input id="pin-primary" type="text" value={primary} onChange={(event) => setPrimary(event.target.value)} required placeholder="e.g. Easy sourdough bread recipe" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
          </div>
          <div>
            <label htmlFor="pin-secondary" className="text-sm font-semibold text-white">Secondary Keywords (up to 3, comma-separated)</label>
            <input id="pin-secondary" type="text" value={secondaryInput} onChange={(event) => setSecondaryInput(event.target.value)} placeholder="beginners, homemade, weekend baking" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
          </div>
          <div>
            <label htmlFor="pin-audience" className="text-sm font-semibold text-white">Target Audience (optional)</label>
            <input id="pin-audience" type="text" value={audience} onChange={(event) => setAudience(event.target.value)} placeholder="home bakers" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
          </div>
          <div>
            <label htmlFor="pin-tone" className="text-sm font-semibold text-white">Tone</label>
            <select id="pin-tone" value={tone} onChange={(event) => setTone(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-3 text-sm text-white focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30">
              {TONES.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="pin-notes" className="text-sm font-semibold text-white">Image Notes / On-Image Text Overlay (optional, for Alt Text)</label>
            <input id="pin-notes" type="text" value={imageNotes} onChange={(event) => setImageNotes(event.target.value)} placeholder="Golden loaf on a wooden board, text overlay: Bake in 30 minutes" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-sm text-zinc-300">
            <input type="checkbox" checked={hashtags} onChange={(event) => setHashtags(event.target.checked)} className="size-4 accent-[#E60023]" />
            Add hashtags to descriptions
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={handleAiBoost} disabled={aiLoading || !primary.trim()} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 px-4 text-sm font-semibold text-zinc-200 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
              <Sparkles aria-hidden="true" className="size-4" />
              {aiLoading ? 'Checking AI boost…' : 'Try AI boost (optional)'}
            </button>
            <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#E60023] px-5 text-sm font-bold text-white hover:bg-[#c9001f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <Wand2 aria-hidden="true" className="size-4" />
              Generate Pin Copy
            </button>
          </div>
        </div>
        {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
        {aiStatus && <p role="status" className="mt-3 text-sm text-zinc-400">{aiStatus}</p>}
      </form>

      {!outputs && (
        <section aria-label="Generator preview" className="rounded-2xl border border-dashed border-white/10 bg-[#111114] p-6 text-sm leading-relaxed text-zinc-400">
          Add a primary topic or keyword, then choose Generate Pin Copy. You will get 5 SEO Pin titles, 3 Pin descriptions, and 3 alt-text options. Nothing is uploaded and no login is needed.
        </section>
      )}

      {outputs && (
        <>
          <section aria-labelledby="pin-titles-heading" className="space-y-3">
            <div>
              <h2 id="pin-titles-heading" className="text-xl font-bold text-white">5 SEO Pin Titles</h2>
              <p className="mt-1 text-sm text-zinc-400">Each title starts with the main keyword and stays under 100 characters. Pinterest mobile feeds truncate around 40 characters.</p>
            </div>
            <div className="grid gap-3">
              {outputs.titles.map((title, index) => {
                const count = charLen(title);
                const under = count < MAX_TITLE;
                const chars = Array.from(title);
                const mobileVisible = chars.slice(0, MOBILE_TITLE_CUTOFF).join('');
                const mobileRest = chars.slice(MOBILE_TITLE_CUTOFF).join('');
                return (
                  <article key={`title-${index}`} className="rounded-2xl border border-white/10 bg-[#111114] p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <label htmlFor={`pin-title-${index}`} className="text-xs font-semibold uppercase tracking-wide text-zinc-400">Title {index + 1}</label>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full border border-white/10 px-2.5 py-1 text-xs font-semibold tabular-nums ${countBadgeClass(under)}`} aria-live="polite">{count} / {MAX_TITLE} chars</span>
                        <CopyButton id={`title-${index}`} value={title} />
                      </div>
                    </div>
                    <input id={`pin-title-${index}`} type="text" value={title} onChange={(event) => updateOutput('titles', index, event.target.value)} className="mt-3 w-full rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-3 text-sm text-white focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
                    <p className="mt-2 break-words text-xs leading-relaxed text-zinc-500"><span className="font-semibold text-zinc-300">Mobile ~40-char preview:</span> <span className="rounded-sm bg-[#E60023]/25 text-zinc-100">{mobileVisible || '—'}</span>{mobileRest && <><span className="text-zinc-500">{mobileRest}</span><span className="font-medium text-zinc-400"> …truncated on mobile</span></>}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="pin-descriptions-heading" className="space-y-3">
            <div>
              <h2 id="pin-descriptions-heading" className="text-xl font-bold text-white">3 Pin Descriptions</h2>
              <p className="mt-1 text-sm text-zinc-400">Each description is 200–500 characters, opens with a short hook for the first 50 characters, and uses natural keyword variations.</p>
            </div>
            <div className="grid gap-3">
              {outputs.descriptions.map((description, index) => {
                const count = charLen(description);
                const inRange = count >= MIN_DESC && count <= MAX_DESC;
                return (
                  <article key={`desc-${index}`} className="rounded-2xl border border-white/10 bg-[#111114] p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <label htmlFor={`pin-desc-${index}`} className="text-xs font-semibold uppercase tracking-wide text-zinc-400">Description {index + 1}</label>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full border border-white/10 px-2.5 py-1 text-xs font-semibold tabular-nums ${countBadgeClass(inRange)}`} aria-live="polite">{count} / {MAX_DESC} chars</span>
                        <CopyButton id={`desc-${index}`} value={description} />
                      </div>
                    </div>
                    <textarea id={`pin-desc-${index}`} value={description} onChange={(event) => updateOutput('descriptions', index, event.target.value)} rows={4} className="mt-3 w-full resize-y rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-3 text-sm leading-relaxed text-white focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
                    <p className="mt-2 text-xs text-zinc-500">{inRange ? 'Within the 200–500 character range.' : 'Aim for 200–500 characters for Pinterest descriptions.'}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="pin-alt-heading" className="space-y-3">
            <div>
              <h2 id="pin-alt-heading" className="text-xl font-bold text-white">3 Alt-Text Options</h2>
              <p className="mt-1 text-sm text-zinc-400">Short, Full, and Text-First options stay under 500 characters, include any overlay text, and avoid &quot;Image of&quot; filler, URLs, and hashtags.</p>
            </div>
            <div className="grid gap-3">
              {['Short', 'Full', 'Text-First'].map((label, index) => {
                const value = outputs.altTexts[index] || '';
                const count = charLen(value);
                const under = count < MAX_ALT;
                return (
                  <article key={label} className="rounded-2xl border border-white/10 bg-[#111114] p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <label htmlFor={`pin-alt-${index}`} className="text-xs font-semibold uppercase tracking-wide text-zinc-400">Alt text · {label}</label>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full border border-white/10 px-2.5 py-1 text-xs font-semibold tabular-nums ${countBadgeClass(under)}`} aria-live="polite">{count} / {MAX_ALT} chars</span>
                        <CopyButton id={`alt-${index}`} value={value} />
                      </div>
                    </div>
                    <textarea id={`pin-alt-${index}`} value={value} onChange={(event) => updateOutput('altTexts', index, event.target.value)} rows={2} className="mt-3 w-full resize-y rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-3 text-sm leading-relaxed text-white focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
                  </article>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
