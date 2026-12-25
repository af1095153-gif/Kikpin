import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import { getLocaleCopy } from '../lib/i18n';
import { arabicLatestCards } from './arabicBlogPosts';
import { getGuideReadTime, guides } from './components/BlogContent';
import { DownloaderPanel } from './components/DownloaderPanel';
import FAQStructuredData from './components/FAQStructuredData';
import { FormatBenchmarkTable } from './components/FormatBenchmarkTable';
import { Header } from './components/Header';
import { SiteFooter } from './components/ToolLinks';

const edgeUrl = 'https://microsoftedge.microsoft.com/addons/detail/kikpin-pinterest-video-/kpgnbgodaeeapgnahngpaoijkonoboae';
const firefoxUrl = 'https://addons.mozilla.org/addon/kikpin-pinterest-downloader/';
const saasHubUrl = 'https://www.saashub.com/kikpin-alternatives';
const trustpilotUrl = 'https://www.trustpilot.com/review/kikpin.me';
const guideCards = guides.slice(0, 3).map((guide) => ({ ...guide, readTime: getGuideReadTime(guide) }));
const localizedEnglishCardLabels = {
  es: [
    { category: 'Derechos y seguridad', title: '¿Es legal y seguro descargar vídeos de Pinterest?', excerpt: 'Avisos, uso personal, derechos de autor y precauciones al elegir un descargador.' },
    { category: 'Guía para móvil', title: 'Guardar vídeos de Pinterest en iPhone y Android', excerpt: 'Guarda un Pin público en Fotos o la galería sin instalar otra aplicación.' },
    { category: 'Guía de vídeo', title: 'Descargar vídeos e Idea Pins con audio', excerpt: 'Comprueba el archivo de origen y conserva el sonido cuando esté disponible.' },
  ],
  pt: [
    { category: 'Direitos e segurança', title: 'É legal e seguro baixar vídeos do Pinterest?', excerpt: 'Notificações, uso pessoal, direitos autorais e cuidados ao escolher um baixador.' },
    { category: 'Guia para celular', title: 'Salvar vídeos do Pinterest no iPhone e Android', excerpt: 'Salve um Pin público no Fotos ou na galeria sem instalar outro aplicativo.' },
    { category: 'Guia de vídeo', title: 'Baixar vídeos e Idea Pins com áudio', excerpt: 'Confira o arquivo de origem e mantenha o áudio quando estiver disponível.' },
  ],
  fr: [
    { category: 'Droits et sécurité', title: 'Télécharger des vidéos Pinterest : est-ce légal et sûr ?', excerpt: 'Notifications, usage personnel, droits d’auteur et précautions pour les outils de téléchargement.' },
    { category: 'Guide mobile', title: 'Enregistrer des vidéos Pinterest sur iPhone et Android', excerpt: 'Étapes pour enregistrer un Pin public dans Photos ou la galerie, sans installer d’application.' },
    { category: 'Guides vidéo', title: 'Télécharger des vidéos et Idea Pins avec leur audio', excerpt: 'Vérifiez le fichier source et conservez le son lorsqu’il est disponible.' },
  ],
  de: [
    { category: 'Recht und Sicherheit', title: 'Pinterest-Videos herunterladen: legal und sicher?', excerpt: 'Hinweise zu Benachrichtigungen, privater Nutzung, Urheberrecht und sicheren Downloadern.' },
    { category: 'Mobil-Anleitung', title: 'Pinterest-Videos auf iPhone und Android speichern', excerpt: 'So speicherst du einen öffentlichen Pin ohne zusätzliche App in Fotos oder Galerie.' },
    { category: 'Video-Anleitungen', title: 'Videos und Idea Pins mit Originalton herunterladen', excerpt: 'Prüfe die Quelldatei und behalte den Ton, sofern Pinterest ihn bereitstellt.' },
  ],
  ru: [
    { category: 'Права и безопасность', title: 'Законно и безопасно ли скачивать видео Pinterest?', excerpt: 'Уведомления, личное использование, авторские права и выбор безопасного загрузчика.' },
    { category: 'Мобильная инструкция', title: 'Как сохранить видео Pinterest на iPhone и Android', excerpt: 'Сохраните открытый пин в Фото или Галерею без установки приложения.' },
    { category: 'Видеоинструкции', title: 'Как скачать видео и пины-идеи со звуком', excerpt: 'Проверьте исходный файл: звук сохранится, если он доступен в источнике.' },
  ],
  hi: [
    { category: 'अधिकार और सुरक्षा', title: 'क्या Pinterest वीडियो डाउनलोड करना कानूनी और सुरक्षित है?', excerpt: 'सूचनाएँ, निजी उपयोग, कॉपीराइट और सुरक्षित डाउनलोडर चुनने के सुझाव।' },
    { category: 'मोबाइल गाइड', title: 'iPhone और Android पर Pinterest वीडियो सेव करें', excerpt: 'बिना ऐप इंस्टॉल किए सार्वजनिक Pin को Photos या Gallery में सेव करें।' },
    { category: 'वीडियो गाइड', title: 'ऑडियो सहित वीडियो और Idea Pins डाउनलोड करें', excerpt: 'स्रोत फ़ाइल जाँचें; ऑडियो उपलब्ध होने पर वीडियो के साथ सुरक्षित रहता है।' },
  ],
};

const localizedQuickLinks = {
  en: ['Pinterest video downloader', 'KikPin browser extension', 'Pinterest download safety guide', 'Free creator tools'],
  es: ['Descargador de vídeos de Pinterest', 'Extensión de KikPin para el navegador', 'Guía de seguridad para descargas de Pinterest', 'Herramientas gratuitas para creadores'],
  pt: ['Baixador de vídeos do Pinterest', 'Extensão do KikPin para navegador', 'Guia de segurança para downloads do Pinterest', 'Ferramentas gratuitas para criadores'],
  fr: ['Téléchargeur de vidéos Pinterest', 'Extension KikPin pour navigateur', 'Guide de sécurité des téléchargements Pinterest', 'Outils gratuits pour les créateurs'],
  de: ['Pinterest-Video-Downloader', 'KikPin-Browser-Erweiterung', 'Sicherheitsratgeber für Pinterest-Downloads', 'Kostenlose Creator-Tools'],
  ru: ['Загрузчик видео Pinterest', 'Расширение KikPin для браузера', 'Руководство по безопасной загрузке Pinterest', 'Бесплатные инструменты для авторов'],
  hi: ['Pinterest वीडियो डाउनलोडर', 'KikPin ब्राउज़र एक्सटेंशन', 'Pinterest डाउनलोड सुरक्षा गाइड', 'क्रिएटर के लिए मुफ़्त टूल'],
  ar: ['منزّل فيديوهات Pinterest', 'منزّل صور Pinterest', 'منزّل GIF من Pinterest', 'منزّل Idea Pin'],
};

function getBlogCards(locale, localizedGuides) {
  if (localizedGuides.length) return localizedGuides;
  const localLabels = localizedEnglishCardLabels[locale];
  return guideCards.map((guide, index) => ({
    ...guide,
    ...(localLabels?.[index] || {}),
    routePath: `/blog/${guide.slug}`,
    english: locale !== 'en',
  }));
}
const localizedLabels = {
  en: { verified: 'Verified & Listed On', badges: ['Live on Microsoft Edge Add-ons', 'Live on Firefox Add-ons', 'KikPin on SaaSHub', 'Review KikPin on Trustpilot'], compare: 'KikPin compared with typical ad-heavy downloaders', columns: ['What matters', 'KikPin', 'Typical downloader'], rows: [['Pop-ups and login', 'No pop-ups · no login', 'Ads and signup vary'], ['Source quality and audio', 'Original source; Idea Pin audio when available', 'Quality and audio handling vary'], ['Extension permissions', 'Manifest V3 · activeTab-only', 'Permissions vary']], supported: 'Supported links and formats', edgeButton: 'Get for Microsoft Edge', firefoxButton: 'Get for Firefox' },
  es: { verified: 'Verificado y disponible en', badges: ['Microsoft Edge Add-ons', 'Firefox Add-ons', 'KikPin en SaaSHub', 'Reseñas en Trustpilot'], compare: 'KikPin frente a descargadores con anuncios', columns: ['Qué importa', 'KikPin', 'Descargadores habituales'], rows: [['Ventanas y registro', 'Sin ventanas · sin cuenta', 'Los anuncios y el registro varían'], ['Calidad y audio', 'Archivo original; audio si está disponible', 'La calidad y el audio dependen del servicio'], ['Permisos', 'Manifest V3 · solo activeTab', 'Los permisos varían']], supported: 'Enlaces y formatos compatibles', edgeButton: 'Obtener para Microsoft Edge', firefoxButton: 'Obtener para Firefox' },
  pt: { verified: 'Verificado e disponível em', badges: ['Microsoft Edge Add-ons', 'Firefox Add-ons', 'KikPin no SaaSHub', 'Avalie no Trustpilot'], compare: 'KikPin e baixadores com anúncios', columns: ['O que importa', 'KikPin', 'Baixadores comuns'], rows: [['Pop-ups e login', 'Sem pop-ups · sem login', 'Anúncios e cadastro variam'], ['Qualidade e áudio', 'Arquivo original; áudio quando disponível', 'Qualidade e áudio variam por serviço'], ['Permissões', 'Manifest V3 · somente activeTab', 'As permissões variam']], supported: 'Links e formatos compatíveis', edgeButton: 'Instalar no Microsoft Edge', firefoxButton: 'Instalar no Firefox' },
  fr: { verified: 'Vérifié et disponible sur', badges: ['Microsoft Edge Add-ons', 'Firefox Add-ons', 'KikPin sur SaaSHub', 'Avis Trustpilot'], compare: 'KikPin face aux téléchargeurs avec publicités', columns: ['Critère', 'KikPin', 'Téléchargeurs courants'], rows: [['Pop-ups et compte', 'Sans pop-up · sans compte', 'Publicités et inscription variables'], ['Qualité et audio', 'Source originale ; audio si disponible', 'Qualité et audio selon le service'], ['Permissions', 'Manifest V3 · activeTab uniquement', 'Permissions variables']], supported: 'Liens et formats pris en charge', edgeButton: 'Installer pour Microsoft Edge', firefoxButton: 'Installer pour Firefox' },
  de: { verified: 'Geprüft und verfügbar bei', badges: ['Microsoft Edge Add-ons', 'Firefox Add-ons', 'KikPin bei SaaSHub', 'Bewertungen auf Trustpilot'], compare: 'KikPin im Vergleich zu Downloadern mit Werbung', columns: ['Kriterium', 'KikPin', 'Übliche Downloader'], rows: [['Pop-ups und Konto', 'Keine Pop-ups · kein Login', 'Werbung und Anmeldung variieren'], ['Qualität und Ton', 'Originalquelle; Ton, wenn enthalten', 'Qualität und Ton je nach Dienst'], ['Berechtigungen', 'Manifest V3 · nur activeTab', 'Berechtigungen variieren']], supported: 'Unterstützte Links und Formate', edgeButton: 'Für Microsoft Edge holen', firefoxButton: 'Für Firefox holen' },
  ru: { verified: 'Проверено и доступно в', badges: ['Microsoft Edge Add-ons', 'Firefox Add-ons', 'KikPin на SaaSHub', 'Отзывы на Trustpilot'], compare: 'KikPin и загрузчики с рекламой', columns: ['Критерий', 'KikPin', 'Обычные загрузчики'], rows: [['Всплывающая реклама и вход', 'Без всплывающей рекламы и аккаунта', 'Реклама и регистрация зависят от сервиса'], ['Качество и звук', 'Исходный файл; звук при наличии', 'Качество и звук различаются'], ['Разрешения', 'Manifest V3 · только activeTab', 'Разрешения различаются']], supported: 'Поддерживаемые ссылки и форматы', edgeButton: 'Для Microsoft Edge', firefoxButton: 'Для Firefox' },
  hi: { verified: 'सत्यापित और उपलब्ध', badges: ['Microsoft Edge Add-ons', 'Firefox Add-ons', 'SaaSHub पर KikPin', 'Trustpilot पर समीक्षा'], compare: 'KikPin और विज्ञापन वाले डाउनलोडर', columns: ['ज़रूरी बात', 'KikPin', 'आम डाउनलोडर'], rows: [['पॉप-अप और लॉगिन', 'पॉप-अप नहीं · लॉगिन नहीं', 'विज्ञापन और साइन-अप अलग-अलग'], ['क्वालिटी और ऑडियो', 'मूल फ़ाइल; उपलब्ध होने पर ऑडियो', 'क्वालिटी और ऑडियो सेवा पर निर्भर'], ['अनुमतियाँ', 'Manifest V3 · केवल activeTab', 'अनुमतियाँ अलग-अलग']], supported: 'समर्थित लिंक और फ़ॉर्मेट', edgeButton: 'Microsoft Edge के लिए पाएँ', firefoxButton: 'Firefox के लिए पाएँ' },
  ar: { verified: 'موثّق ومتاح على', badges: ['إضافة Microsoft Edge', 'إضافة Firefox', 'KikPin على SaaSHub', 'مراجعات Trustpilot'], compare: 'مقارنة KikPin بأدوات التنزيل', columns: ['الميزة', 'تطبيق KikPin', 'ما ينبغي التحقق منه'], rows: [['النوافذ المنبثقة وتسجيل الدخول', 'بلا نوافذ منبثقة أو حساب', 'تختلف الإعلانات ومتطلبات الحساب'], ['جودة المصدر والصوت', 'ملف المصدر؛ والصوت عند توفره', 'تختلف الجودة والصوت حسب الخدمة'], ['صلاحيات الإضافة', 'Manifest V3 وصلاحية activeTab', 'تحقق من الصلاحيات المطلوبة']], supported: 'الروابط والصيغ المدعومة', edgeButton: 'لـ Microsoft Edge', firefoxButton: 'لـ Firefox' },
};

const spanishFaqs = [
  [
    "¿Cómo descargar videos de Pinterest sin marca de agua?",
    "Copia el enlace de un Pin público, pégalo en KikPin y pulsa Extraer contenido. Descarga el MP4 en la calidad HD original que ofrezca Pinterest; KikPin no añade marcas de agua ni inventa 4K."
  ],
  [
    "¿Puedo descargar videos de Pinterest en HD desde el celular?",
    "Sí. En Android, abre KikPin en Chrome y guarda el archivo en Descargas o Galería. En iPhone, descarga en Safari y usa Archivos > Descargas > Compartir > Guardar video para pasarlo a Fotos."
  ],
  [
    "¿Necesito instalar una aplicación o registrarme?",
    "No. KikPin funciona en el navegador, es gratis y no pide cuenta ni inicio de sesión. Solo se procesan Pins públicos que Pinterest permite descargar."
  ],
  [
    "¿Se pueden descargar Pins privados o de tableros privados?",
    "No. KikPin solo puede procesar Pins públicos. Los Pins privados, eliminados o restringidos no están disponibles."
  ]
];

function withLtrTokens(text) {
  if (typeof text !== 'string') return text;
  return text.split(/((?:https?:\/\/)?(?:www\.)?(?:pin\.it|pinterest\.com|kikpin\.me)(?:\/[^\s،؛)]*)?)/g).map((part, index) => index % 2
    ? <bdi key={index} dir="ltr" className="inline-block font-mono text-[0.92em]">{part}</bdi>
    : part);
}

export default function LocalizedHome({ locale = 'en', localizedGuides = [] }) {
  const isArabic = locale === 'ar';
  const blogCards = (isArabic ? arabicLatestCards : getBlogCards(locale, localizedGuides)).slice(0, 3);
  const copy = getLocaleCopy(locale) || getLocaleCopy('en');
  const labels = localizedLabels[locale] || localizedLabels.en;
  const quickLinks = localizedQuickLinks[locale] || localizedQuickLinks.en;
  const QuickLinks = isArabic ? 'div' : 'nav';
  const quickLinkHrefs = locale === 'ar'
    ? ['/ar/pinterest-video-downloader', '/ar/pinterest-image-downloader', '/ar/pinterest-gif-downloader', '/ar/pinterest-idea-pin-downloader']
    : ['/pinterest-video-downloader', '/extension', '/blog/is-it-legal-safe-to-download-pinterest-videos', '/tools'];
  const homepageFeatures = locale === 'ar'
    ? [
        [copy.formats[0], 'نزّل ملف الفيديو الذي يتيحه Pinterest لهذا Pin العام؛ ويبقى الصوت إذا كان موجودًا في المصدر.'],
        [copy.formats[1], 'عاين مقاطع وصور Idea Pin المتاحة واحفظ كل عنصر على حدة.'],
        [copy.formats[4], 'احفظ صورة المصدر بأكبر أبعاد متاحة؛ لا يضيف KikPin علامة مائية ولا يرفع الدقة اصطناعيًا.'],
      ]
    : locale === 'hi'
    ? [
        [copy.formats[0], 'सार्वजनिक वीडियो Pin का लिंक डालें और Pinterest द्वारा उपलब्ध कराई गई मूल वीडियो फ़ाइल डाउनलोड करें।'],
        [copy.formats[1], 'मल्टी-पेज Idea Pin में उपलब्ध क्लिप चुनें; स्रोत में मौजूद ऑडियो ही वीडियो के साथ रहेगा।'],
        [copy.formats[4], 'Pinterest की ओर से उपलब्ध मूल रिज़ॉल्यूशन वाली इमेज सेव करें; KikPin उसे upscale नहीं करता।'],
      ]
    : locale === 'en'
      ? [
          [copy.formats[0], 'Paste a public Pin link and download the video file Pinterest provides. Audio stays when it is in the source.'],
          [copy.formats[1], 'Idea Pins can contain several scenes. Use the Pin’s share link to see the clips and audio that are available.'],
          [copy.formats[4], 'Save the image at its available source dimensions. KikPin does not add a watermark or upscale it.'],
        ]
      : locale === 'es'
      ? [
          [copy.formats[0], 'Descarga el MP4 que Pinterest ofrece para ese Pin; el audio se conserva cuando forma parte del archivo original.'],
          [copy.formats[1], 'Revisa los clips disponibles de cada Idea Pin y guarda el sonido que incluya su video de origen.'],
          [copy.formats[4], 'Guarda imágenes en sus dimensiones originales, sin marca de agua ni ampliación artificial.'],
        ]
      : locale === 'pt'
        ? [
            [copy.formats[0], 'Baixe o MP4 que o Pinterest disponibiliza para o Pin; o áudio permanece quando faz parte do arquivo original.'],
            [copy.formats[1], 'Confira os clipes disponíveis de cada Idea Pin e salve o áudio incluído no vídeo de origem.'],
            [copy.formats[4], 'Salve imagens nas dimensões originais, sem marca d\'água adicionada ou ampliação artificial.'],
          ]
        : locale === 'fr'
          ? [
              [copy.formats[0], 'Téléchargez le MP4 proposé par Pinterest pour ce Pin ; le son reste présent s’il figure dans le fichier source.'],
              [copy.formats[1], 'Parcourez les clips disponibles de chaque Idea Pin et conservez l’audio fourni avec la vidéo source.'],
              [copy.formats[4], 'Enregistrez les images dans leurs dimensions d’origine, sans filigrane ajouté ni agrandissement artificiel.'],
            ]
          : locale === 'de'
            ? [
                [copy.formats[0], 'Lade die MP4-Datei herunter, die Pinterest für diesen Pin bereitstellt; Quellton bleibt erhalten, wenn er enthalten ist.'],
                [copy.formats[1], 'Prüfe die verfügbaren Clips eines Idea Pins und speichere den Ton, der in der Quelldatei enthalten ist.'],
                [copy.formats[4], 'Speichere Bilder in den verfügbaren Originalmaßen – ohne zusätzliches Wasserzeichen oder künstliche Vergrößerung.'],
              ]
            : [
                [copy.formats[0], 'Скачайте MP4-файл, который Pinterest предоставляет для этого пина; звук сохранится, если он есть в источнике.'],
                [copy.formats[1], 'Просмотрите доступные клипы пина-идеи и сохраните исходный звук, если он включён в видео.'],
                [copy.formats[4], 'Сохраняйте изображения в исходных размерах — без водяных знаков и искусственного увеличения.'],
              ];

  return (
    <div lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#0B0B0E] text-[#F4F4F6]">
      <FAQStructuredData faqs={locale === 'es' ? spanishFaqs : copy.faqs} />
      <Header locale={locale} actionLabel={copy.paste} />

      {locale === 'hi' && (
        <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
          <p className="text-xs text-zinc-400">Hinglish (Roman Hindi) में पढ़ना चाहते हैं? <a href="/hinglish" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">→ /hinglish</a></p>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
        <DownloaderPanel copy={copy} locale={locale} />

        {locale === 'es' && (
          <>
            <section aria-labelledby="es-hd-heading" className="mt-14">
              <h2 id="es-hd-heading" className="text-2xl font-bold text-white">Descargar Videos de Pinterest Sin Marca de Agua (HD Original)</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">KikPin guarda el archivo MP4 en la calidad HD original que Pinterest entrega para cada Pin público, por ejemplo 720p o 1080p. No añadimos marcas de agua ni ampliamos artificialmente la resolución a 2K o 4K.</p>
            </section>
            <section aria-labelledby="es-online-heading" className="mt-10">
              <h2 id="es-online-heading" className="text-2xl font-bold text-white">Descargador de Pinterest Online Gratis (Sin Instalar Nada)</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">Funciona en el navegador de tu celular o computadora, sin instalaciones, cuentas ni anuncios emergentes. Pega un enlace pinterest.com o pin.it, revisa la vista previa y descarga el archivo disponible.</p>
            </section>
            <section aria-labelledby="es-app-heading" className="mt-10">
              <h2 id="es-app-heading" className="text-2xl font-bold text-white">Cómo Descargar Videos Desde la App de Pinterest (Android y iPhone)</h2>
              <ol className="mt-5 grid gap-3 md:grid-cols-3">
                {['Abre el Pin público en la app de Pinterest y pulsa Compartir > Copiar enlace.', 'Abre kikpin.me en Chrome (Android) o Safari (iPhone), pega el enlace y pulsa Extraer contenido.', 'Elige el video y descárgalo. En Android revisa Descargas o Galería; en iPhone abre Archivos > Descargas y usa Compartir > Guardar video para llevarlo a Fotos.'].map((text, index) => (
                  <li key={text} className="rounded-xl border border-white/10 bg-[#141418] p-5"><span className="flex size-8 items-center justify-center rounded-full bg-[#E60023]/15 text-sm font-bold text-[#FF7182]">{index + 1}</span><p className="mt-3 text-sm leading-relaxed text-zinc-400">{text}</p></li>
                ))}
              </ol>
            </section>
            <section aria-labelledby="es-faq-heading" className="mt-14">
              <h2 id="es-faq-heading" className="text-2xl font-bold text-white">Preguntas Frecuentes</h2>
              <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {spanishFaqs.map(([question, answer]) => (
                  <article key={question} className="py-4"><h3 className="text-sm font-semibold text-white">{question}</h3><p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">{answer}</p></article>
                ))}
              </div>
            </section>
          </>
        )}

        {locale === 'ar' && copy.howToTitle && (
          <section aria-labelledby="ar-how-to-heading" className="mt-12">
            <h2 id="ar-how-to-heading" className="text-2xl font-bold text-white">{copy.howToTitle}</h2>
            <ol className="mt-5 grid gap-3 md:grid-cols-3">
              {copy.howToSteps.map((step, index) => (
                <li key={step.title} className="rounded-xl border border-white/10 bg-[#141418] p-5">
                  <div className="flex items-start gap-3">
                    <span aria-hidden="true" dir="ltr" className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E60023]/15 text-sm font-bold text-[#FF7182]">{index + 1}</span>
                    <h3 className="pt-1 font-semibold text-white"><span className="sr-only">الخطوة {index + 1}: </span>{withLtrTokens(step.title)}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{withLtrTokens(step.description)}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {locale === 'ar' && copy.featureHighlights?.length > 0 && (
          <section aria-labelledby="ar-features-heading" className="mt-10">
            <h2 id="ar-features-heading" className="text-2xl font-bold text-white">{copy.featuresTitle}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {copy.featureHighlights.map(([title, description]) => (
                <li key={title} className="rounded-xl border border-white/[0.08] bg-[#141418] p-5">
                  <div className="flex items-start gap-3">
                    <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#FF7182]" />
                    <h3 className="text-sm font-semibold leading-relaxed text-white">{withLtrTokens(title)}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{withLtrTokens(description)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-label={locale === 'ar' ? 'موثّق ومتاح على' : 'Verified and listed on'} className="mt-10 border-y border-white/10 py-5">
          <h2 className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">{labels.verified}</h2>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {[
              { label: labels.badges[0], href: edgeUrl, accent: 'group-hover:text-sky-400' },
              { label: labels.badges[1], href: firefoxUrl, accent: 'group-hover:text-orange-400' },
              { label: labels.badges[2], href: saasHubUrl, accent: 'group-hover:text-indigo-300' },
              { label: labels.badges[3], href: trustpilotUrl, accent: 'group-hover:text-emerald-400' },
            ].map((listing) => (
              <a key={listing.label} href={listing.href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-10 items-center rounded-lg border border-white/[0.08] bg-white/[0.025] px-4 py-2 text-xs font-semibold text-zinc-400 transition-colors hover:border-white/20 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                <span className={`grayscale transition-[filter,color] ${listing.accent}`}>{listing.label}</span>
                <span className="sr-only">{locale === 'ar' ? ' (يفتح في علامة تبويب جديدة)' : ' (opens in a new tab)'}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-white/[0.08] bg-[#111114] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
          <div><p className="text-xs font-semibold uppercase tracking-wide text-zinc-300">{copy.extensionTitle}</p><p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">{copy.extensionText}</p></div>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-0">
            <a href={edgeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#E60023] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#c9001f]">{labels.edgeButton}<ExternalLink aria-hidden="true" className="size-4" /></a>
            <a href={firefoxUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm font-semibold text-zinc-100 transition-colors hover:bg-white/5">{labels.firefoxButton}<ExternalLink aria-hidden="true" className="size-4" /></a>
          </div>
        </section>

        <section className="mt-14"><div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">KikPin</p><h2 className="mt-2 text-2xl font-bold text-white">{copy.whyTitle}</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">{copy.whyText}</p></div><ul className="mt-5 grid gap-3 md:grid-cols-3">{homepageFeatures.map(([feature, description]) => <li key={feature} className="rounded-xl border border-white/[0.08] bg-[#141418] p-5"><Check aria-hidden="true" className="size-5 text-zinc-400" /><h3 className="mt-3 text-sm font-semibold text-white">{feature}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p></li>)}</ul><div className="mt-6 overflow-x-auto rounded-2xl border border-white/10"><h3 className="mb-2 px-4 pt-4 text-lg font-semibold text-white">{labels.compare}</h3><table className="w-full min-w-[560px] text-left text-sm"><caption className="sr-only">{labels.columns.join(' · ')}</caption><thead className="bg-[#141418] text-xs uppercase tracking-wide text-zinc-400"><tr>{labels.columns.map((column, index) => <th key={column} scope="col" className={`px-4 py-3 ${index === 1 ? 'text-white' : ''}`}>{column}</th>)}</tr></thead><tbody className="divide-y divide-white/10">{labels.rows.map(([label, kikpin, typical]) => <tr key={label}><th scope="row" className="px-4 py-3 font-medium text-white">{label}</th><td className="px-4 py-3 text-zinc-300">{kikpin}</td><td className="px-4 py-3 text-zinc-500">{typical}</td></tr>)}</tbody></table></div></section>

        <section className="mt-14"><h2 className="text-2xl font-bold text-white">{copy.devicesTitle}</h2><div className="mt-5 grid gap-3 md:grid-cols-3">{[['android', copy.android, copy.deviceAndroid], ['ios', copy.ios, copy.deviceIos], ['desktop', copy.desktop, copy.deviceDesktop]].map(([id, title, body]) => <article key={id} className="rounded-xl border border-white/10 bg-[#141418] p-5"><h3 className="font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{body}</p></article>)}</div><p className="mt-4 text-xs leading-relaxed text-zinc-500">{copy.nativeDownloadNote}</p></section>

        {locale !== 'ar' && copy.howToTitle && <section aria-labelledby="localized-how-to-heading" className="mt-14"><h2 id="localized-how-to-heading" className="text-2xl font-bold text-white">{copy.howToTitle}</h2><ol className="mt-5 grid gap-3 md:grid-cols-3">{copy.howToSteps.map((step) => <li key={step.title} className="rounded-xl border border-white/10 bg-[#141418] p-5"><h3 className="font-semibold text-white">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.description}</p></li>)}</ol></section>}

        <section className="mt-14 rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7"><h2 className="text-2xl font-bold text-white">{copy.formatsTitle}</h2><ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{copy.formats.map((format) => <li key={format} className="flex items-center gap-3 rounded-xl border border-white/5 bg-black/20 p-4 text-sm text-zinc-300"><Check aria-hidden="true" className="size-4 shrink-0 text-zinc-400" />{format}</li>)}</ul><a href={locale === 'ar' ? '/ar/pinterest-image-downloader' : '/supported-urls'} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-zinc-400">{labels.supported} <ArrowRight aria-hidden="true" className="size-4" /></a><QuickLinks aria-label={locale === 'ar' ? 'استكشف صفحات KikPin' : 'Explore KikPin pages'} className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm"><a href={quickLinkHrefs[0]} className="font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline">{quickLinks[0]}</a><a href={quickLinkHrefs[1]} className="font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline">{quickLinks[1]}</a><a href={quickLinkHrefs[2]} className="font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline">{quickLinks[2]}</a><a href={quickLinkHrefs[3]} className="font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline">{quickLinks[3]}</a></QuickLinks></section>

        {locale === 'en' && <FormatBenchmarkTable />}

        <section className="mt-14"><div className="flex flex-wrap items-end justify-between gap-4"><h2 className="text-2xl font-bold text-white">{copy.blogTitle}</h2><div className="flex flex-wrap items-center gap-4"><a href={isArabic ? '/ar/blog' : '/blog'} className="text-sm font-semibold text-zinc-300 hover:text-white">{copy.blogLink} <ArrowRight aria-hidden="true" className="ms-1 inline size-4 rotate-180" /></a>{isArabic && <a href="/ar/guides" className="text-sm font-semibold text-zinc-300 hover:text-white">الأدلة خطوة بخطوة</a>}</div></div><div className="mt-5 grid gap-3 md:grid-cols-3">{blogCards.map((guide) => <a key={guide.href || guide.routePath || guide.slug} href={guide.href || guide.routePath || `/blog/${guide.slug}`} className="overflow-hidden rounded-xl border border-white/10 bg-[#141418] transition-colors hover:border-[#E60023]/40">{!isArabic && <img src={guide.image || `/images/blog/${guide.slug}.svg`} alt={guide.coverAlt || guide.title} width="1200" height="675" loading="lazy" decoding="async" className="aspect-video w-full border-b border-white/10 object-cover"/>}<div className="p-5"><p className="text-xs font-semibold text-zinc-400">{guide.category} · {guide.readTime}{guide.english && <span className="ml-1 text-zinc-500">(EN)</span>}</p><h3 className="mt-3 text-base font-bold leading-snug text-white">{guide.title}</h3><p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">{guide.excerpt}</p><p className="mt-3 text-xs text-zinc-500">{guide.date}</p></div></a>)}</div></section>

        {locale !== 'es' && <section id="faq" className="mt-14"><h2 className="text-2xl font-bold text-white">{copy.faqTitle}</h2><div className="mt-5 divide-y divide-white/10 border-y border-white/10">{copy.faqs.map(([question, answer]) => <details key={question} className="group py-4"><summary className="cursor-pointer list-none text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">{withLtrTokens(question)}<span className="float-right text-zinc-400 group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">{withLtrTokens(answer)}</p></details>)}</div></section>}
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
