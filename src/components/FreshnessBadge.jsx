import { getVerifiedDate } from '../guideFreshness';

export function FreshnessBadge({ datePublished, dateModified, className = '' }) {
  const verified = getVerifiedDate(datePublished, dateModified);
  if (!verified) return null;
  return (
    <time dateTime={verified.dateTime} className={`inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 ${className}`}>
      {verified.label}
    </time>
  );
}
