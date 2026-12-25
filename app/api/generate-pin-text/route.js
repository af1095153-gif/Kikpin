export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TONES = ['Helpful', 'Casual', 'Minimal', 'Professional', 'Inspirational'];
const MAX_TITLE = 100;
const MAX_DESC = 500;
const MIN_DESC = 200;
const MAX_ALT = 500;

function fallbackResponse(reason) {
  return Response.json({ ok: false, fallback: true, reason }, { status: 200 });
}

function textList(value, count) {
  if (!Array.isArray(value) || value.length < count) return null;
  const items = value.slice(0, count).map((item) => (typeof item === 'string' ? item.trim() : ''));
  return items.every(Boolean) ? items : null;
}

function parseJsonPayload(text) {
  const cleaned = String(text || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start === -1 || end <= start) return null;
    try {
      return JSON.parse(cleaned.slice(start, end + 1));
    } catch {
      return null;
    }
  }
}

function normalizeResult(result) {
  if (!result || typeof result !== 'object') return null;
  const titles = textList(result.titles, 5);
  const descriptions = textList(result.descriptions, 3);
  const altTexts = Array.isArray(result.altTexts) ? textList(result.altTexts, 3) : textList(result.altTexts || result.alt_texts, 3);
  if (!titles || !descriptions || !altTexts) return null;
  if (titles.some((title) => Array.from(title).length > MAX_TITLE)) return null;
  if (descriptions.some((description) => Array.from(description).length < MIN_DESC || Array.from(description).length > MAX_DESC)) return null;
  if (altTexts.some((alt) => Array.from(alt).length > MAX_ALT)) return null;
  if (altTexts.some((alt) => /image of/i.test(alt) || /https?:\/\//i.test(alt) || /#\w+/.test(alt))) return null;
  return { titles, descriptions, altTexts };
}

export async function POST(request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return fallbackResponse('AI boost is not configured.');

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const primary = typeof body?.primary === 'string' ? body.primary.trim().slice(0, 160) : '';
  if (!primary) return Response.json({ ok: false, error: 'Missing primary keyword.' }, { status: 400 });
  const secondary = Array.isArray(body?.secondary) ? body.secondary.filter((item) => typeof item === 'string').map((item) => item.trim().slice(0, 80)).filter(Boolean).slice(0, 3) : [];
  const audience = typeof body?.audience === 'string' ? body.audience.trim().slice(0, 120) : '';
  const tone = TONES.includes(body?.tone) ? body.tone : 'Helpful';
  const imageNotes = typeof body?.imageNotes === 'string' ? body.imageNotes.trim().slice(0, 300) : '';
  const hashtags = Boolean(body?.hashtags);

  const prompt = [
    'You write Pinterest SEO copy. Return only valid JSON with keys titles, descriptions, altTexts.',
    `Primary keyword: ${primary}`,
    `Secondary keywords: ${secondary.join(', ') || 'none'}`,
    `Target audience: ${audience || 'general Pinterest users'}`,
    `Tone: ${tone}`,
    `Image notes or on-image text overlay: ${imageNotes || 'none'}`,
    `Hashtags: ${hashtags ? 'include 3-5 relevant hashtags at the end of each description' : 'do not include hashtags'}`,
    'Rules: titles is an array of 5 unique titles; each is at most 100 characters and starts with the main keyword in the first 4-5 words. descriptions is an array of 3 strings; each is 200-500 characters, opens with a hook within the first 50 characters, uses natural keyword variations, and ends with a clear call to action. altTexts is an array of 3 strings for Short, Full, and Text-First alt text; each is under 500 characters, is a literal visual description, includes any overlay text, and must not contain "Image of", URLs, or hashtags.',
  ].join('\n');

  try {
    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.7 },
        }),
        signal: AbortSignal.timeout(12000),
      },
    );
    if (!response.ok) return fallbackResponse('AI boost is unavailable.');
    const payload = await response.json().catch(() => null);
    const text = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('') || '';
    const normalized = normalizeResult(parseJsonPayload(text));
    if (!normalized) return fallbackResponse('AI boost returned an invalid response.');
    return Response.json({ ok: true, source: 'gemini', result: normalized }, { status: 200 });
  } catch {
    return fallbackResponse('AI boost is unavailable.');
  }
}
