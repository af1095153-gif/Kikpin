'use client';

import { useMemo, useState } from 'react';
import { Check, Copy, Type } from 'lucide-react';
import { copyToClipboard } from './clipboard';

const specialCharacters = {
  italic: { h: 'ℎ' },
  script: { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' },
  fraktur: { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' },
  double: { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' },
};

function alphabet(upperStart, lowerStart, digitStart, exceptions = {}) {
  return (value) => Array.from(value, (character) => {
    if (exceptions[character]) return exceptions[character];
    const code = character.codePointAt(0);
    if (code >= 65 && code <= 90 && upperStart) return String.fromCodePoint(upperStart + code - 65);
    if (code >= 97 && code <= 122 && lowerStart) return String.fromCodePoint(lowerStart + code - 97);
    if (code >= 48 && code <= 57 && digitStart) return String.fromCodePoint(digitStart + code - 48);
    return character;
  }).join('');
}

function combining(mark) {
  return (value) => Array.from(value, (character) => /[\p{L}\p{N}]/u.test(character) ? `${character}${mark}` : character).join('');
}

const smallCaps = { a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ', j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ', s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ' };
const fullwidth = (value) => Array.from(value, (character) => {
  const code = character.codePointAt(0);
  return code >= 33 && code <= 126 ? String.fromCodePoint(code + 0xFEE0) : character === ' ' ? '　' : character;
}).join('');
const circled = (value) => Array.from(value, (character) => {
  const code = character.codePointAt(0);
  if (code >= 65 && code <= 90) return String.fromCodePoint(0x24B6 + code - 65);
  if (code >= 97 && code <= 122) return String.fromCodePoint(0x24D0 + code - 97);
  if (character === '0') return '⓪';
  if (code >= 49 && code <= 57) return String.fromCodePoint(0x2460 + code - 49);
  return character;
}).join('');

const styles = [
  ['Bold', alphabet(0x1D400, 0x1D41A, 0x1D7CE)],
  ['Italic', alphabet(0x1D434, 0x1D44E, null, specialCharacters.italic)],
  ['Bold italic', alphabet(0x1D468, 0x1D482)],
  ['Cursive script', alphabet(0x1D49C, 0x1D4B6, null, specialCharacters.script)],
  ['Bold script', alphabet(0x1D4D0, 0x1D4EA)],
  ['Fraktur', alphabet(0x1D504, 0x1D51E, null, specialCharacters.fraktur)],
  ['Bold Fraktur', alphabet(0x1D56C, 0x1D586)],
  ['Double-struck', alphabet(0x1D538, 0x1D552, 0x1D7D8, specialCharacters.double)],
  ['Sans serif', alphabet(0x1D5A0, 0x1D5BA, 0x1D7E2)],
  ['Sans serif bold', alphabet(0x1D5D4, 0x1D5EE, 0x1D7EC)],
  ['Sans serif italic', alphabet(0x1D608, 0x1D622)],
  ['Sans serif bold italic', alphabet(0x1D63C, 0x1D656)],
  ['Monospace', alphabet(0x1D670, 0x1D68A, 0x1D7F6)],
  ['Small caps', (value) => Array.from(value, (character) => smallCaps[character.toLowerCase()] || character).join('')],
  ['Circled', circled],
  ['Aesthetic fullwidth', fullwidth],
  ['Underline', combining('\u0332')],
  ['Strikethrough', combining('\u0336')],
];

const AR_TATWEEL = '\u0640';
const NON_CONNECTING_AR = new Set(['ا', 'أ', 'إ', 'آ', 'د', 'ذ', 'ر', 'ز', 'و', 'ؤ', 'ة', 'ى', 'ء', 'لا']);

function arStretch(value, repeats = 1) {
  const chars = Array.from(value);
  return chars.map((ch, idx) => {
    const next = chars[idx + 1];
    if (/[\u0621-\u064A]/.test(ch) && !NON_CONNECTING_AR.has(ch) && next && /[\u0621-\u064A]/.test(next)) {
      return ch + AR_TATWEEL.repeat(repeats);
    }
    return ch;
  }).join('');
}

function arWrap(prefix, suffix) {
  return (value) => (value ? `${prefix}${value}${suffix}` : '');
}

const arabicZakhrafaStyles = [
  ['زخرفة ملكية ♛', arWrap('♛『 ', ' 』♛')],
  ['زخرفة ناعمة ✿', arWrap('✿ ~ ', ' ~ ✿')],
  ['تطويل خفيف (ممدود)', (v) => arStretch(v, 1)],
  ['تطويل أنيق (مزدوج)', (v) => arStretch(v, 2)],
  ['إطار زخرفي ꧁꧂', arWrap('꧁༒ ', ' ༒꧂')],
  ['أقواس عربية ﴿﴾', arWrap('﴿ ', ' ﴾')],
  ['زخرفة نجوم ✦', arWrap('✦˚₊ ', ' ₊˚✦')],
  ['زخرفة قلب ♡', arWrap('♡·˚ ', ' ˚·♡')],
  ['فواصل عصرية ━', (v) => (v ? v.split(/\s+/).filter(Boolean).join(' ◈ ') : '')],
  ['زخرفة تاج ♚', arWrap('★彡 ', ' 彡★')],
  ['خط عريض إنجليزي (Bold)', alphabet(0x1D400, 0x1D41A, 0x1D7CE)],
  ['خط مائل أنيق (Italic)', alphabet(0x1D434, 0x1D44E, null, specialCharacters.italic)],
  ['خط مخطوط (Script)', alphabet(0x1D49C, 0x1D4B6, null, specialCharacters.script)],
  ['خط مفرّغ (Double-struck)', alphabet(0x1D538, 0x1D552, 0x1D7D8, specialCharacters.double)],
  ['خط محاط بدوائر (Circled)', circled],
  ['خط عريض جمالي (Fullwidth)', fullwidth],
];

const fontLabels = {
  en: {
    section: 'Font style generator',
    yourText: 'Your text',
    placeholder: 'Try a name, bio, or board title',
    hint: 'Unicode text styles. Appearance may vary by device and app.',
    whereWorks: 'Unicode fonts work in Display Name, Bio, and Board Titles — not in @username.',
    togglePreview: 'Show Pinterest Profile Name (65 chars) & Bio preview',
    previewTitle: 'Live Pinterest profile preview',
    displayName: 'Display Name',
    displayNamePh: 'Your display name',
    bio: 'Bio',
    bioPh: 'A short description of your profile',
    boardTitle: 'Board Title',
    boardTitlePh: 'Your board title',
    styledPh: 'Your styled text appears here',
    copy: 'Copy',
    copied: 'Copied!',
    copyError: 'Clipboard access is unavailable. Select and copy the style manually.',
  },
  ar: {
    section: 'أداة زخرفة أسماء بنترست والبايو',
    yourText: 'اكتب الاسم أو البايو',
    placeholder: 'مثال: سارة أو Sara Design',
    hint: 'زخارف عربية وخطوط Unicode جاهزة للنسخ واللصق. قد يختلف الشكل قليلاً حسب نوع الجهاز.',
    whereWorks: 'تعمل الزخرفة في الاسم الظاهر (Display Name)، البايو، وأسماء اللوحات — لا تعمل داخل @username.',
    togglePreview: 'إظهار معاينة اسم الحساب (65 حرفاً) والبايو (500 حرف)',
    previewTitle: 'معاينة حية لملفك على بنترست',
    displayName: 'الاسم الظاهر',
    displayNamePh: 'اسم حسابك المزخرف',
    bio: 'البايو',
    bioPh: 'نبذة قصيرة عن حسابك ولوحاتك',
    boardTitle: 'اسم اللوحة',
    boardTitlePh: 'عنوان اللوحة',
    styledPh: 'سيظهر النص المزخرف هنا',
    copy: 'نسخ',
    copied: 'تم النسخ!',
    copyError: 'تعذّر النسخ تلقائياً. حدّد النص المزخرف وانسخه يدوياً.',
  },
  ru: {
    section: 'Генератор шрифтов для Пинтерест',
    yourText: 'Ваш текст',
    placeholder: 'Например: Anna Design или вдохновение',
    hint: 'Стили Unicode работают для латиницы, цифр и декоративных рамок вокруг кириллицы.',
    whereWorks: 'Необычные шрифты работают в отображаемом имени, описании (био) и названиях досок — но не в @username.',
    togglePreview: 'Показать предпросмотр имени (65 симв.) и био (500 симв.)',
    previewTitle: 'Предпросмотр профиля Pinterest',
    displayName: 'Отображаемое имя',
    displayNamePh: 'Ваше имя в профиле',
    bio: 'Био (О себе)',
    bioPh: 'Короткое описание вашего профиля',
    boardTitle: 'Название доски',
    boardTitlePh: 'Название вашей доски',
    styledPh: 'Здесь появится готовый стиль',
    copy: 'Копировать',
    copied: 'Скопировано!',
    copyError: 'Буфер обмена недоступен. Выделите и скопируйте текст вручную.',
  },
};

const ruDecorativeStyles = [
  ['Звёздочки ✦', arWrap('✦ ', ' ✦')],
  ['Эстетика ˚₊·', arWrap('˚₊· ', ' ·₊˚')],
  ['Рамка 『 』', arWrap('『 ', ' 』')],
  ['Подчёркивание', combining('\u0332')],
  ['Зачёркивание', combining('\u0336')],
  ['Жирный (Latin Bold)', alphabet(0x1D400, 0x1D41A, 0x1D7CE)],
  ['Курсив (Latin Italic)', alphabet(0x1D434, 0x1D44E, null, specialCharacters.italic)],
  ['Жирный курсив', alphabet(0x1D468, 0x1D482)],
  ['Рукописный (Script)', alphabet(0x1D49C, 0x1D4B6, null, specialCharacters.script)],
  ['Жирный рукописный', alphabet(0x1D4D0, 0x1D4EA)],
  ['Готический (Fraktur)', alphabet(0x1D504, 0x1D51E, null, specialCharacters.fraktur)],
  ['Контурный (Double-struck)', alphabet(0x1D538, 0x1D552, 0x1D7D8, specialCharacters.double)],
  ['Без засечек (Sans)', alphabet(0x1D5A0, 0x1D5BA, 0x1D7E2)],
  ['Жирный без засечек', alphabet(0x1D5D4, 0x1D5EE, 0x1D7EC)],
  ['Моноширинный', alphabet(0x1D670, 0x1D68A, 0x1D7F6)],
  ['Капитель (Small caps)', (value) => Array.from(value, (character) => smallCaps[character.toLowerCase()] || character).join('')],
  ['В кружках (Circled)', circled],
  ['Широкий (Fullwidth)', fullwidth],
];

export function FontGenerator({ locale = 'en' }) {
  const copy = fontLabels[locale] || fontLabels.en;
  const activeStyles = locale === 'ar' ? arabicZakhrafaStyles : locale === 'ru' ? ruDecorativeStyles : styles;
  const [text, setText] = useState('');
  const [showProfilePreview, setShowProfilePreview] = useState(true);
  const [copied, setCopied] = useState('');
  const [error, setError] = useState('');

  const transformedStyles = useMemo(
    () => activeStyles.map(([label, transform]) => {
      try {
        return { label, result: transform(text) };
      } catch {
        return { label, result: text };
      }
    }),
    [activeStyles, text],
  );
  const styledPreview = transformedStyles[0]?.result || text;

  async function copyStyle(label, value) {
    try {
      await copyToClipboard(value);
      setCopied(label);
      setError('');
      window.setTimeout(() => setCopied((current) => (current === label ? '' : current)), 1800);
    } catch {
      setError(copy.copyError);
    }
  }

  return (
    <section aria-label={copy.section} className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
      <label htmlFor="font-input" className="flex items-center gap-2 text-sm font-semibold text-white"><Type aria-hidden="true" className="size-4 text-[#FF7182]" />{copy.yourText}</label>
      <textarea id="font-input" value={text} onChange={(event) => setText(event.target.value)} placeholder={copy.placeholder} rows={3} className="mt-3 w-full resize-y rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-3 text-base text-white placeholder:text-zinc-600 focus:border-[#E60023] focus:outline-none focus:ring-2 focus:ring-[#E60023]/30" />
      <p className="mt-2 text-xs text-zinc-500">{copy.hint}</p>
      <p className="mt-2 text-xs leading-relaxed text-zinc-400">{copy.whereWorks}</p>

      <label className="mt-4 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-[#141418] px-3 text-xs font-semibold text-zinc-200">
        <input type="checkbox" checked={showProfilePreview} onChange={(event) => setShowProfilePreview(event.target.checked)} className="size-4 accent-[#E60023]" />
        {copy.togglePreview}
      </label>

      {showProfilePreview && (
        <section aria-labelledby="font-profile-mockup" className="mt-4 rounded-xl border border-white/10 bg-[#0B0B0E] p-4">
          <h2 id="font-profile-mockup" className="text-sm font-semibold text-white">{copy.previewTitle}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <article className="rounded-lg border border-white/10 bg-[#141418] p-3">
              <p className="text-xs text-zinc-500">{copy.displayName} · {Math.min(Array.from(text).length, 65)}/65</p>
              <p className="mt-2 break-words text-sm font-semibold text-white">{Array.from(styledPreview).slice(0, 65).join('') || copy.displayNamePh}</p>
            </article>
            <article className="rounded-lg border border-white/10 bg-[#141418] p-3">
              <p className="text-xs text-zinc-500">{copy.bio} · {Math.min(Array.from(text).length, 500)}/500</p>
              <p className="mt-2 break-words text-sm leading-relaxed text-zinc-300">{Array.from(styledPreview).slice(0, 500).join('') || copy.bioPh}</p>
            </article>
            <article className="rounded-lg border border-white/10 bg-[#141418] p-3">
              <p className="text-xs text-zinc-500">{copy.boardTitle}</p>
              <p className="mt-2 break-words text-sm font-semibold text-white">{Array.from(styledPreview).slice(0, 50).join('') || copy.boardTitlePh}</p>
            </article>
          </div>
        </section>
      )}

      {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {transformedStyles.map(({ label, result }) => (
          <div key={label} className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#141418] p-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-zinc-500">{label}</p>
              <p className="mt-1 break-all text-sm text-white">{result || copy.styledPh}</p>
            </div>
            <button type="button" onClick={() => result && copyStyle(label, result)} disabled={!result} aria-label={`${copy.copy} ${label}`} className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs font-semibold text-zinc-300 hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
              {copied === label ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
              {copied === label ? copy.copied : copy.copy}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
