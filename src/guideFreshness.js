const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function toIsoDate(value) {
  const match = String(value || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  return match ? `${match[1]}-${match[2]}-${match[3]}` : '';
}

export function getVerifiedDate(datePublished, dateModified) {
  const published = toIsoDate(datePublished);
  const modified = toIsoDate(dateModified);
  if (!published || !modified || modified <= published) return null;
  const [year, month] = modified.split('-');
  const monthLabel = MONTHS[Number(month) - 1];
  if (!monthLabel) return null;
  const monthYear = `${monthLabel} ${year}`;
  return { dateTime: modified, label: `Last verified: ${monthYear}` };
}
