export const AUDIO_LABELS = {
  en: {
    extractMp3: 'Download Audio Only (MP3)',
    extractM4a: 'Original Audio (M4A)',
    loading: 'Loading audio engine…',
    extracting: 'Extracting audio…',
    done: 'Audio saved',
    noAudio: 'No audio track found',
    tooLarge: 'Video exceeds the 50 MB in-browser audio limit.',
    failed: 'Could not extract audio in this browser.',
  },
  ru: {
    extractMp3: 'Скачать только звук (MP3)',
    extractM4a: 'Оригинальный звук (M4A)',
    loading: 'Загрузка аудиодвижка…',
    extracting: 'Извлечение звука…',
    done: 'Аудио сохранено',
    noAudio: 'В этом видео нет звука',
    tooLarge: 'Видео превышает лимит 50 МБ для извлечения звука в браузере.',
    failed: 'Не удалось извлечь звук в этом браузере.',
  },
  es: {
    extractMp3: 'Descargar solo audio (MP3)',
    extractM4a: 'Audio original (M4A)',
    loading: 'Cargando motor de audio…',
    extracting: 'Extrayendo audio…',
    done: 'Audio guardado',
    noAudio: 'Este video no tiene audio',
    tooLarge: 'El video supera el límite de 50 MB para extraer audio en el navegador.',
    failed: 'No se pudo extraer el audio en este navegador.',
  },
  pt: {
    extractMp3: 'Baixar apenas áudio (MP3)',
    extractM4a: 'Áudio original (M4A)',
    loading: 'Carregando motor de áudio…',
    extracting: 'Extraindo áudio…',
    done: 'Áudio salvo',
    noAudio: 'Este vídeo não tem áudio',
    tooLarge: 'O vídeo excede o limite de 50 MB para extração de áudio no navegador.',
    failed: 'Não foi possível extrair o áudio neste navegador.',
  },
  fr: {
    extractMp3: 'Télécharger l’audio uniquement (MP3)',
    extractM4a: 'Audio d’origine (M4A)',
    loading: 'Chargement du moteur audio…',
    extracting: 'Extraction de l’audio…',
    done: 'Audio enregistré',
    noAudio: 'Aucune piste audio trouvée',
    tooLarge: 'La vidéo dépasse la limite de 50 Mo pour l’extraction audio dans le navigateur.',
    failed: 'Impossible d’extraire l’audio dans ce navigateur.',
  },
  de: {
    extractMp3: 'Nur Audio herunterladen (MP3)',
    extractM4a: 'Original-Audio (M4A)',
    loading: 'Audio-Engine wird geladen…',
    extracting: 'Audio wird extrahiert…',
    done: 'Audio gespeichert',
    noAudio: 'Keine Audiospur gefunden',
    tooLarge: 'Das Video überschreitet das 50-MB-Limit für die Browser-Audioextraktion.',
    failed: 'Audio konnte in diesem Browser nicht extrahiert werden.',
  },
  hi: {
    extractMp3: 'सिर्फ़ ऑडियो डाउनलोड करें (MP3)',
    extractM4a: 'मूल ऑडियो (M4A)',
    loading: 'ऑडियो इंजन लोड हो रहा है…',
    extracting: 'ऑडियो निकाला जा रहा है…',
    done: 'ऑडियो सेव हो गया',
    noAudio: 'इस वीडियो में कोई ऑडियो ट्रैक नहीं मिला',
    tooLarge: 'ब्राउज़र में ऑडियो निकालने के लिए वीडियो 50 MB की सीमा से बड़ा है।',
    failed: 'इस ब्राउज़र में ऑडियो नहीं निकाला जा सका।',
  },
  'hi-Latn': {
    extractMp3: 'Sirf Audio Download Karein (MP3)',
    extractM4a: 'Original Audio (M4A)',
    loading: 'Audio engine load ho raha hai…',
    extracting: 'Audio nikaala ja raha hai…',
    done: 'Audio save ho gaya',
    noAudio: 'Is video me koi audio track nahi mila',
    tooLarge: 'Video 50 MB browser limit se bada hai.',
    failed: 'Is browser me audio extract nahi ho paya.',
  },
  ar: {
    extractMp3: 'تنزيل الصوت فقط (MP3)',
    extractM4a: 'الصوت الأصلي (M4A)',
    loading: 'جارٍ تحميل محرّك الصوت…',
    extracting: 'جارٍ استخراج الصوت…',
    done: 'تم حفظ الصوت',
    noAudio: 'لم يُعثر على مسار صوتي في هذا الفيديو',
    tooLarge: 'يتجاوز الفيديو حد 50 ميجابايت لاستخراج الصوت داخل المتصفح.',
    failed: 'تعذّر استخراج الصوت في هذا المتصفح.',
  },
};

export function getAudioLabels(locale = 'en') {
  return AUDIO_LABELS[locale] || AUDIO_LABELS.en;
}

export function formatDurationSeconds(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return null;
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
