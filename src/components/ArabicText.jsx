import { Fragment } from 'react';

const ltrTokenPattern = /((?:https?:\/\/)?(?:www\.)?(?:pin\.it|pinterest\.com|kikpin\.me)(?:\/[^\s،؛.)]*)?|[\w.+-]+@[\w.-]+\.\w+|Manifest V3|activeTab|Idea Pins?|MP4|GIF|WebP|JPG|PNG|1080p|720p|4K|Android|iPhone|iPad|Safari|Chrome|Firefox|Microsoft Edge(?: Add-ons)?|Mozilla Firefox(?: Add-ons)?)/g;

function renderLtrTokens(text, keyPrefix) {
  return text.split(ltrTokenPattern).map((part, index) => (index % 2
    ? <bdi key={`${keyPrefix}-ltr-${index}`} dir="ltr" className="inline-block font-mono text-[0.92em]">{part}</bdi>
    : <Fragment key={`${keyPrefix}-text-${index}`}>{part}</Fragment>));
}

export function renderArabicInline(text, keyPrefix = 'ar') {
  if (typeof text !== 'string') return text;
  const parts = [];
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match;
  let index = 0;

  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(...renderLtrTokens(text.slice(lastIndex, match.index), `${keyPrefix}-${index}`));
    const href = match[2];
    const isExternal = /^https?:\/\//.test(href);
    parts.push(
      <a
        key={`${keyPrefix}-link-${index}`}
        href={href}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="font-semibold text-zinc-100 underline decoration-[#E60023]/60 underline-offset-4 hover:text-white"
      >
        {renderLtrTokens(match[1], `${keyPrefix}-label-${index}`)}
      </a>
    );
    lastIndex = match.index + match[0].length;
    index += 1;
  }
  if (lastIndex < text.length) parts.push(...renderLtrTokens(text.slice(lastIndex), `${keyPrefix}-tail`));
  return parts;
}

export function ArabicText({ text, as: Tag = 'span', className }) {
  return <Tag className={className}>{renderArabicInline(text, 'ar-text')}</Tag>;
}
