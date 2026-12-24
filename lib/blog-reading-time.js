const readingTimeLabels = {
  en: 'min read',
  es: 'min de lectura',
  pt: 'min de leitura',
  fr: 'min de lecture',
  de: 'Min. Lesezeit',
  ru: 'мин. чтения',
  hi: 'मिनट पढ़ें',
  ar: 'دقائق قراءة',
};

export function countWords(text = '') {
  const plainText = String(text)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[`*_>#~|]/g, ' ')
    .trim();

  return plainText ? plainText.split(/\s+/u).length : 0;
}

export function getReadingTime(text, locale = 'en') {
  const minutes = Math.max(1, Math.ceil(countWords(text) / 200));
  return `${minutes} ${readingTimeLabels[locale] || readingTimeLabels.en}`;
}
