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
const wordpressPluginUrl = 'https://wordpress.org/plugins/kikpin-creator-tools/';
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
  en: { verified: 'Verified & Listed On', badges: ['Live on Microsoft Edge Add-ons', 'Live on Firefox Add-ons', 'KikPin on SaaSHub', 'Review KikPin on Trustpilot'], compare: 'Why Creators Use KikPin', columns: ['Feature', 'KikPin', 'Ad-Heavy Downloaders', 'Paywalled Tools'], rows: [['Price & Limits', '100% Free, unlimited', 'Free with pop-ups', 'Paid subscription required'], ['Video Quality', 'Honest original source HD MP4 (no fake 4K)', 'Often re-encoded/watermarked', 'Locked behind paywall'], ['Extras Included', 'Direct Cover JPG + MP3 audio + Carousel ZIP', 'Video only', 'Limited'], ['Privacy & Speed', 'Zero login, zero pop-ups', 'Heavy tracking & redirect ads', 'Account required']], supported: 'Supported links and formats', edgeButton: 'Get for Microsoft Edge', firefoxButton: 'Get for Firefox' },
  es: { verified: 'Verificado y disponible en', badges: ['Microsoft Edge Add-ons', 'Firefox Add-ons', 'KikPin en SaaSHub', 'Reseñas en Trustpilot'], compare: 'KikPin frente a descargadores con anuncios', columns: ['Qué importa', 'KikPin', 'Descargadores habituales'], rows: [['Ventanas y registro', 'Sin ventanas · sin cuenta', 'Los anuncios y el registro varían'], ['Calidad y audio', 'Archivo original; audio si está disponible', 'La calidad y el audio dependen del servicio'], ['Permisos', 'Manifest V3 · solo activeTab', 'Los permisos varían']], supported: 'Enlaces y formatos compatibles', edgeButton: 'Obtener para Microsoft Edge', firefoxButton: 'Obtener para Firefox' },
  pt: { verified: 'Verificado e disponível em', badges: ['Microsoft Edge Add-ons', 'Firefox Add-ons', 'KikPin no SaaSHub', 'Avalie no Trustpilot'], compare: 'KikPin e baixadores com anúncios', columns: ['O que importa', 'KikPin', 'Baixadores comuns'], rows: [['Pop-ups e login', 'Sem pop-ups · sem login', 'Anúncios e cadastro variam'], ['Qualidade e áudio', 'Arquivo original; áudio quando disponível', 'Qualidade e áudio variam por serviço'], ['Permissões', 'Manifest V3 · somente activeTab', 'As permissões variam']], supported: 'Links e formatos compatíveis', edgeButton: 'Instalar no Microsoft Edge', firefoxButton: 'Instalar no Firefox' },
  fr: { verified: 'Vérifié et disponible sur', badges: ['Microsoft Edge Add-ons', 'Firefox Add-ons', 'KikPin sur SaaSHub', 'Avis Trustpilot'], compare: 'KikPin face aux téléchargeurs avec publicités', columns: ['Critère', 'KikPin', 'Téléchargeurs courants'], rows: [['Pop-ups et compte', 'Sans pop-up · sans compte', 'Publicités et inscription variables'], ['Qualité et audio', 'Source originale ; audio si disponible', 'Qualité et audio selon le service'], ['Permissions', 'Manifest V3 · activeTab uniquement', 'Permissions variables']], supported: 'Liens et formats pris en charge', edgeButton: 'Installer pour Microsoft Edge', firefoxButton: 'Installer pour Firefox' },
  de: { verified: 'Geprüft und verfügbar bei', badges: ['Microsoft Edge Add-ons', 'Firefox Add-ons', 'KikPin bei SaaSHub', 'Bewertungen auf Trustpilot'], compare: 'KikPin im Vergleich zu Downloadern mit Werbung', columns: ['Kriterium', 'KikPin', 'Übliche Downloader'], rows: [['Pop-ups und Konto', 'Keine Pop-ups · kein Login', 'Werbung und Anmeldung variieren'], ['Qualität und Ton', 'Originalquelle; Ton, wenn enthalten', 'Qualität und Ton je nach Dienst'], ['Berechtigungen', 'Manifest V3 · nur activeTab', 'Berechtigungen variieren']], supported: 'Unterstützte Links und Formate', edgeButton: 'Für Microsoft Edge holen', firefoxButton: 'Für Firefox holen' },
  ru: { verified: 'Проверено и опубликовано на официальных площадках', badges: ['Доступно в Microsoft Edge Add-ons', 'Доступно в Firefox Add-ons', 'KikPin на SaaSHub', 'Отзывы о KikPin на Trustpilot'], compare: 'Сравнение KikPin с обычными загрузчиками с рекламой', columns: ['Что важно', 'KikPin (kikpin.me)', 'Обычные сайты-загрузчики'], rows: [['Всплывающая реклама и вход', 'Без pop-up окон, без редиректов и без регистрации', 'Агрессивные баннеры, фейковые кнопки и редиректы'], ['Исходное качество и звук', 'Честное исходное HD MP4 и оригинальный звук (без фейкового 4K)', 'Обещают «4K» на обычных 720p/1080p роликах'], ['Официальные расширения', 'Опубликовано в Microsoft Edge Add-ons и Firefox Add-ons (Manifest V3, минимум прав)', 'Нет расширений или подозрительные скрипты'], ['Инструменты для авторов', '9 бесплатных локальных инструментов в браузере без загрузки файлов на сервер', 'Только базовое скачивание']], supported: 'Полезные инструменты KikPin', edgeButton: 'Установить для Microsoft Edge', firefoxButton: 'Установить для Firefox' },
  hi: { verified: 'सत्यापित और उपलब्ध', badges: ['Microsoft Edge Add-ons', 'Firefox Add-ons', 'SaaSHub पर KikPin', 'Trustpilot पर समीक्षा'], compare: 'KikPin और विज्ञापन वाले डाउनलोडर', columns: ['ज़रूरी बात', 'KikPin', 'आम डाउनलोडर'], rows: [['पॉप-अप और लॉगिन', 'पॉप-अप नहीं · लॉगिन नहीं', 'विज्ञापन और साइन-अप अलग-अलग'], ['क्वालिटी और ऑडियो', 'मूल फ़ाइल; उपलब्ध होने पर ऑडियो', 'क्वालिटी और ऑडियो सेवा पर निर्भर'], ['अनुमतियाँ', 'Manifest V3 · केवल activeTab', 'अनुमतियाँ अलग-अलग']], supported: 'समर्थित लिंक और फ़ॉर्मेट', edgeButton: 'Microsoft Edge के लिए पाएँ', firefoxButton: 'Firefox के लिए पाएँ' },
  ar: { verified: 'موثّق ومتاح على', badges: ['إضافة Microsoft Edge', 'إضافة Firefox', 'KikPin على SaaSHub', 'مراجعات Trustpilot'], compare: 'مقارنة KikPin بأدوات التنزيل', columns: ['الميزة', 'تطبيق KikPin', 'ما ينبغي التحقق منه'], rows: [['النوافذ المنبثقة وتسجيل الدخول', 'بلا نوافذ منبثقة أو حساب', 'تختلف الإعلانات ومتطلبات الحساب'], ['جودة المصدر والصوت', 'ملف المصدر؛ والصوت عند توفره', 'تختلف الجودة والصوت حسب الخدمة'], ['صلاحيات الإضافة', 'Manifest V3 وصلاحية activeTab', 'تحقق من الصلاحيات المطلوبة']], supported: 'الروابط والصيغ المدعومة', edgeButton: 'لـ Microsoft Edge', firefoxButton: 'لـ Firefox' },
};

const spanishFaqs = [
  [
    '¿Cómo descargar videos de Pinterest sin marca de agua gratis?',
    'Copia el enlace del Pin público, pégalo en KikPin y descarga el MP4 en calidad HD original sin marca de agua, sin registro y sin anuncios invasivos.'
  ],
  [
    '¿Sirve para descargar videos desde la app de Pinterest en celular?',
    'Sí. Usa Compartir y Copiar enlace dentro de la app de Pinterest en Android o iPhone y pégalo en kikpin.me/es desde tu navegador.'
  ],
  [
    '¿Qué formatos soportan las descargas de Pinterest en KikPin?',
    'Puedes guardar videos y Reels en MP4 HD, fotos en JPG o PNG en tamaño original y GIFs animados sin marca de agua.'
  ],
  [
    '¿Es seguro descargar en Pinterest online con KikPin?',
    'Sí, no necesitas iniciar sesión con tu cuenta de Pinterest ni instalar aplicaciones externas.'
  ]
];

const spanishStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'KikPin', item: 'https://kikpin.me/' },
        { '@type': 'ListItem', position: 2, name: 'Descargar Videos de Pinterest', item: 'https://kikpin.me/es' },
      ],
    },
    {
      '@type': 'HowTo',
      name: 'Cómo descargar videos de Pinterest sin marca de agua',
      description: 'Guía rápida en 3 pasos para descargar videos desde la app de Pinterest online en HD MP4 gratis con KikPin.',
      totalTime: 'PT1M',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Copia el enlace en la app de Pinterest', text: 'Abre la app o web de Pinterest, selecciona el video y toca Compartir y Copiar enlace.' },
        { '@type': 'HowToStep', position: 2, name: 'Pega el enlace en KikPin', text: 'Pega la URL copiada en el descargador de Pinterest online de kikpin.me/es.' },
        { '@type': 'HowToStep', position: 3, name: 'Descarga el video en HD MP4', text: 'Pulsa Descargar para guardar el video sin marca de agua directamente en tu galería o carpeta de descargas.' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: spanishFaqs.map(([name, text]) => ({
        '@type': 'Question',
        name,
        acceptedAnswer: { '@type': 'Answer', text },
      })),
    },
  ],
};

const russianStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'KikPin', item: 'https://kikpin.me/' },
        { '@type': 'ListItem', position: 2, name: 'Скачать видео с Pinterest', item: 'https://kikpin.me/ru' },
      ],
    },
    {
      '@type': 'HowTo',
      name: 'Как скачать видео с Pinterest бесплатно без водяных знаков',
      description: 'Пошаговая инструкция по сохранению видео с Пинтерест онлайн по ссылке в исходном HD MP4 на Android, iPhone и ПК с помощью KikPin.',
      totalTime: 'PT1M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Скопируйте ссылку на видео в Pinterest',
          text: 'Откройте приложение или сайт Pinterest, выберите видеопин, нажмите «Поделиться» и «Копировать ссылку».',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Вставьте ссылку в KikPin',
          text: 'Откройте kikpin.me/ru в браузере и вставьте скопированный URL pinterest.com или pin.it в поле загрузчика.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Скачайте видео в HD MP4 без водяных знаков',
          text: 'Нажмите «Скачать MP4», чтобы сохранить видео в исходном качестве на телефон в Галерею, в Фотоплёнку iPhone или в папку «Загрузки» на ПК.',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Безопасно ли скачивать видео с Пинтерест онлайн через KikPin?',
          acceptedAnswer: { '@type': 'Answer', text: 'Да. KikPin работает прямо в браузере, не требует логина и пароля от Pinterest, не устанавливает сторонние программы и не показывает всплывающую рекламу.' },
        },
        {
          '@type': 'Question',
          name: 'Добавляет ли KikPin водяные знаки на скачанные видео?',
          acceptedAnswer: { '@type': 'Answer', text: 'Нет. Видео, фото, обложки и GIF сохраняются в чистом исходном виде без водяных знаков и логотипов.' },
        },
        {
          '@type': 'Question',
          name: 'Можно ли скачать видео с Pinterest в качестве HD и 4K?',
          acceptedAnswer: { '@type': 'Answer', text: 'KikPin всегда отдаёт максимальное исходное качество MP4, загруженное на серверы Pinterest (чаще всего 720p или 1080p HD), без фейкового растягивания до 4K.' },
        },
        {
          '@type': 'Question',
          name: 'Как скачать обложку (миниатюру) видео с Пинтереста?',
          acceptedAnswer: { '@type': 'Answer', text: 'Вставьте ссылку на видеопин в KikPin — рядом с кнопкой загрузки MP4 вы сможете сохранить оригинальную обложку видео в формате JPG без значка Play.' },
        },
        {
          '@type': 'Question',
          name: 'Поддерживаются ли короткие ссылки pin.it из мобильного приложения?',
          acceptedAnswer: { '@type': 'Answer', text: 'Да, сервис автоматически распознаёт и раскрывает как короткие ссылки «pin.it/...», так и стандартные адреса «pinterest.com/pin/...».' },
        },
        {
          '@type': 'Question',
          name: 'Куда сохраняются видео на телефоне Android и iPhone?',
          acceptedAnswer: { '@type': 'Answer', text: 'На Android файл сразу попадает в папку «Загрузки» и отображается в «Галерее». На iPhone видео сохраняется в «Файлы» (раздел «Загрузки» в Safari), откуда в два касания переносится в «Фото» через «Поделиться» → «Сохранить видео».' },
        },
      ],
    },
  ],
};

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
  const showBlogCards = locale !== 'ru' || localizedGuides.length > 0;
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
            : locale === 'ru'
              ? copy.whyCards
              : [
                  [copy.formats[0], 'Скачайте MP4-файл, который Pinterest предоставляет для этого пина; звук сохранится, если он есть в источнике.'],
                  [copy.formats[1], 'Просмотрите доступные клипы пина-идеи и сохраните исходный звук, если он включён в видео.'],
                  [copy.formats[4], 'Сохраняйте изображения в исходных размерах — без водяных знаков и искусственного увеличения.'],
                ];

  return (
    <div lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#0B0B0E] text-[#F4F4F6]">
      {locale === 'es' ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(spanishStructuredData).replace(/</g, '\\u003c') }} />
      ) : locale === 'ru' ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(russianStructuredData).replace(/</g, '\\u003c') }} />
      ) : (
        <FAQStructuredData faqs={copy.faqs} />
      )}
      <Header locale={locale} actionLabel={copy.paste} />

      {locale === 'hi' && (
        <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
          <p className="text-xs text-zinc-400">Hinglish (Roman Hindi) में पढ़ना चाहते हैं? <a href="/hinglish" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">→ /hinglish</a></p>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
        <DownloaderPanel copy={copy} locale={locale} />

        {locale === 'en' && (
          <section aria-label="Supported Pinterest links and freshness" className="mt-5 max-w-4xl space-y-2.5">
            <div className="rounded-xl border border-white/10 bg-[#141418]/80 px-4 py-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-zinc-200">Supported Pinterest links:</span>
                {[
                  'https://www.pinterest.com/pin/...',
                  'https://in.pinterest.com/pin/...',
                  'https://pin.it/...',
                ].map((sample) => (
                  <code key={sample} className="rounded-md border border-white/10 bg-black/30 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                    {sample}
                  </code>
                ))}
                {['Video Pins', 'Idea Pins', 'Carousels', 'GIFs', 'Images'].map((label) => (
                  <span key={label} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-zinc-300">
                    {label}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-xs text-zinc-400">
                Pasting full mobile share text from WhatsApp, Messages, or the Pinterest app works automatically—KikPin cleans and extracts the Pin link for you.
              </p>
            </div>
            <p className="text-xs text-zinc-500">
              Updated December 2026 · Verified with current Pinterest video, Idea Pin &amp; pin.it links
            </p>
          </section>
        )}

        {locale === 'ru' && (
          <section aria-label="Коротко" className="mt-5 rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-zinc-300"><strong className="text-white">Коротко:</strong> Чтобы скачать видео с Пинтереста на телефон или ПК, откройте пин, нажмите <strong className="text-white">«Поделиться» → «Скопировать ссылку»</strong>, вставьте URL (<code className="font-mono text-zinc-200">pinterest.com/pin/...</code> или короткую ссылку <code className="font-mono text-zinc-200">pin.it/...</code>) в поле KikPin выше и нажмите <strong className="text-white">«Скачать MP4»</strong>. Файл сохраняется напрямую в исходном HD-качестве без водяных знаков и без установки приложений.</p>
          </section>
        )}

        {locale === 'en' && (
          <section aria-labelledby="home-quick-guide-heading" className="mt-14 border-t border-white/10 pt-10">
            <h2 id="home-quick-guide-heading" className="text-2xl font-bold text-white">How to Download From Pinterest in 3 Steps</h2>
            <ol className="mt-5 grid gap-3 md:grid-cols-3">
              <li className="rounded-xl border border-white/10 bg-[#141418] p-5"><span className="flex size-8 items-center justify-center rounded-full bg-[#E60023]/15 text-sm font-bold text-[#FF7182]">1</span><p className="mt-3 text-sm leading-relaxed text-zinc-300"><strong className="text-white">Copy the Pinterest Pin link.</strong> Open the public Pin in the app or on the web and tap Share → Copy Link.</p></li>
              <li className="rounded-xl border border-white/10 bg-[#141418] p-5"><span className="flex size-8 items-center justify-center rounded-full bg-[#E60023]/15 text-sm font-bold text-[#FF7182]">2</span><p className="mt-3 text-sm leading-relaxed text-zinc-300"><strong className="text-white">Paste into KikPin&apos;s Pinterest downloader.</strong> Paste the pinterest.com or pin.it link into the box above and select Extract Media.</p></li>
              <li className="rounded-xl border border-white/10 bg-[#141418] p-5"><span className="flex size-8 items-center justify-center rounded-full bg-[#E60023]/15 text-sm font-bold text-[#FF7182]">3</span><p className="mt-3 text-sm leading-relaxed text-zinc-300"><strong className="text-white">Download original HD MP4, photo, or GIF with no watermark.</strong> Save the source quality Pinterest provides, with no login and no added watermark.</p></li>
            </ol>
            <nav aria-label="Pinterest downloaders and guides" className="mt-7 rounded-2xl border border-white/10 bg-[#141418] p-5">
              <p className="text-sm font-semibold text-white">Explore KikPin downloaders and guides</p>
              <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                <li><a href="/pinterest-video-downloader" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Pinterest Video Downloader</a></li>
                <li><a href="/pinterest-image-downloader" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Pinterest Image &amp; Photo Downloader</a></li>
                <li><a href="/pinterest-gif-downloader" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Pinterest GIF Downloader</a></li>
                <li><a href="/pinterest-audio-downloader" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Pinterest Audio &amp; MP3 Downloader</a></li>
                <li><a href="/pinterest-thumbnail-downloader" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">Pinterest thumbnail downloader</a></li>
                <li><a href="/how-to-download-pinterest-videos" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">How to Download Pinterest Videos (All Devices)</a></li>
                <li><a href="/tools" className="font-semibold text-zinc-200 underline underline-offset-4 hover:text-white">9 Free Pinterest Creator Tools</a></li>
              </ul>
            </nav>
          </section>
        )}

        {locale === 'es' && (
          <>
            <section aria-labelledby="es-app-heading" className="mt-14">
              <h2 id="es-app-heading" className="text-2xl font-bold text-white">Cómo Descargar Videos desde la App de Pinterest (Android y iPhone)</h2>
              <ol className="mt-5 grid gap-3 md:grid-cols-3">
                {['Abre la app de Pinterest, busca los videos de Pinterest para descargar y toca Compartir → Copiar enlace.', 'Pega el enlace (pinterest.com o pin.it) en el cuadro de KikPin arriba.', 'Toca Descargar MP4 HD para guardar el archivo en tu galería (Android: carpeta Descargas/Galería; iPhone: Safari Descargas → Guardar video).'].map((text, index) => (
                  <li key={text} className="rounded-xl border border-white/10 bg-[#141418] p-5"><span className="flex size-8 items-center justify-center rounded-full bg-[#E60023]/15 text-sm font-bold text-[#FF7182]">{index + 1}</span><p className="mt-3 text-sm leading-relaxed text-zinc-400">{text}</p></li>
                ))}
              </ol>
            </section>
            <section aria-labelledby="es-hd-heading" className="mt-10">
              <h2 id="es-hd-heading" className="text-2xl font-bold text-white">Descargar Videos de Pinterest Sin Marca de Agua (Calidad HD Original)</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">KikPin extrae el archivo MP4 en la calidad HD original más alta que Pinterest ofrece para cada Pin público, por ejemplo 720p o 1080p. No añadimos marcas de agua ni ampliamos artificialmente la resolución a 2K o 4K.</p>
            </section>
            <section aria-labelledby="es-online-heading" className="mt-10">
              <h2 id="es-online-heading" className="text-2xl font-bold text-white">Descargas de Pinterest Online Gratis: Videos, Fotos, Reels y GIFs</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">Encuentra videos para descargar de Pinterest y guarda también imágenes en tamaño original, carruseles, Reels y GIFs online en cualquier navegador sin instalar nada.</p>
            </section>
            <section aria-labelledby="es-issues-heading" className="mt-10">
              <h2 id="es-issues-heading" className="text-2xl font-bold text-white">Problemas Comunes al Descargar en Pinterest y Cómo Solucionarlos</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <article className="rounded-xl border border-white/10 bg-[#141418] p-5"><h3 className="text-sm font-semibold text-white">El video es de un tablero privado o secreto</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">Solo se descargan Pines públicos por privacidad. Los tableros privados o secretos y los Pines restringidos no se pueden procesar.</p></article>
                <article className="rounded-xl border border-white/10 bg-[#141418] p-5"><h3 className="text-sm font-semibold text-white">El video descargado no tiene audio</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">KikPin conserva el audio original siempre que el video de Pinterest lo incluya; si el creador lo subió sin sonido, el MP4 también será silencioso.</p></article>
                <article className="rounded-xl border border-white/10 bg-[#141418] p-5"><h3 className="text-sm font-semibold text-white">No aparece en la galería de iPhone</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">Abre Safari → ícono de descargas → Compartir → Guardar video para mover el archivo a Fotos.</p></article>
              </div>
            </section>
            <section aria-labelledby="es-faq-heading" className="mt-14">
              <h2 id="es-faq-heading" className="text-2xl font-bold text-white">Preguntas Frecuentes sobre Descargar en Pinterest</h2>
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

        <section aria-label={labels.verified} className="mt-10 border-y border-white/10 py-5">
          <h2 className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">{labels.verified}</h2>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {[
              { label: labels.badges[0], href: edgeUrl, accent: 'group-hover:text-sky-400' },
              { label: labels.badges[1], href: firefoxUrl, accent: 'group-hover:text-orange-400' },
              ...(locale === 'en' ? [{ label: 'WordPress.org Plugin', href: wordpressPluginUrl, accent: 'group-hover:text-sky-300', isWp: true }] : []),
              { label: labels.badges[2], href: saasHubUrl, accent: 'group-hover:text-indigo-300' },
              { label: labels.badges[3], href: trustpilotUrl, accent: 'group-hover:text-emerald-400' },
            ].map((listing) => (
              <a key={listing.label} href={listing.href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-4 py-2 text-xs font-semibold text-zinc-400 transition-colors hover:border-white/20 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                {listing.isWp && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0 text-sky-400">
                    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-8.46 10c0-1.227.265-2.392.735-3.445l4.05 11.097C5.453 18.255 3.54 15.352 3.54 12zm8.46 8.46c-.826 0-1.622-.122-2.378-.342l2.525-7.336 2.587 7.088c.017.041.038.08.06.115a8.42 8.42 0 0 1-2.794.475zm1.163-12.408c.507-.027.964-.08.964-.08.454-.053.4-.72-.054-.694 0 0-1.363.107-2.243.107-.827 0-2.217-.107-2.217-.107-.454-.027-.507.667-.053.694 0 0 .43.053.884.08l1.312 3.597-1.844 5.529-3.068-9.126c.507-.027.964-.08.964-.08.453-.053.4-.72-.054-.694 0 0-1.363.107-2.243.107-.158 0-.344-.004-.54-.01A8.455 8.455 0 0 1 12 3.54c2.2 0 4.205.841 5.71 2.219-.036-.002-.072-.007-.11-.007-.827 0-1.413.72-1.413 1.494 0 .694.4 1.281.827 1.974.32.56.694 1.281.694 2.321 0 .72-.277 1.556-.64 2.721l-.84 2.804-3.065-9.014zm4.962 10.677l2.573-7.442c.48-1.201.64-2.161.64-3.015 0-.31-.02-.597-.057-.865a8.42 8.42 0 0 1 1.179 4.293c0 3.133-1.703 5.865-4.335 7.029z" />
                  </svg>
                )}
                <span className={`grayscale transition-[filter,color] ${listing.accent}`}>{listing.label}</span>
                <span className="sr-only">{({ en: ' (opens in a new tab)', es: ' (se abre en una nueva pestaña)', pt: ' (abre em uma nova aba)', fr: ' (s’ouvre dans un nouvel onglet)', de: ' (öffnet in einem neuen Tab)', ru: ' (открывается в новой вкладке)', hi: ' (नए टैब में खुलता है)', ar: ' (يفتح في علامة تبويب جديدة)' })[locale] || ' (opens in a new tab)'}</span>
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

        {locale === 'en' && (
          <section aria-labelledby="wp-plugin-heading" className="mt-4 rounded-2xl border border-white/[0.08] bg-[#111114] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-8.46 10c0-1.227.265-2.392.735-3.445l4.05 11.097C5.453 18.255 3.54 15.352 3.54 12zm8.46 8.46c-.826 0-1.622-.122-2.378-.342l2.525-7.336 2.587 7.088c.017.041.038.08.06.115a8.42 8.42 0 0 1-2.794.475zm1.163-12.408c.507-.027.964-.08.964-.08.454-.053.4-.72-.054-.694 0 0-1.363.107-2.243.107-.827 0-2.217-.107-2.217-.107-.454-.027-.507.667-.053.694 0 0 .43.053.884.08l1.312 3.597-1.844 5.529-3.068-9.126c.507-.027.964-.08.964-.08.453-.053.4-.72-.054-.694 0 0-1.363.107-2.243.107-.158 0-.344-.004-.54-.01A8.455 8.455 0 0 1 12 3.54c2.2 0 4.205.841 5.71 2.219-.036-.002-.072-.007-.11-.007-.827 0-1.413.72-1.413 1.494 0 .694.4 1.281.827 1.974.32.56.694 1.281.694 2.321 0 .72-.277 1.556-.64 2.721l-.84 2.804-3.065-9.014zm4.962 10.677l2.573-7.442c.48-1.201.64-2.161.64-3.015 0-.31-.02-.597-.057-.865a8.42 8.42 0 0 1 1.179 4.293c0 3.133-1.703 5.865-4.335 7.029z" />
                </svg>
              </span>
              <div>
                <h2 id="wp-plugin-heading" className="text-xs font-semibold uppercase tracking-wide text-sky-400">Official WordPress Plugin</h2>
                <p className="mt-1.5 text-sm font-semibold text-white">WordPress.org Plugin — KikPin Creator Tools</p>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-zinc-400">Embed 4 free zero-upload HTML5 Canvas creator tools on any WordPress site via shortcodes.</p>
              </div>
            </div>
            <div className="mt-4 flex shrink-0 sm:mt-0">
              <a href={wordpressPluginUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm font-semibold text-zinc-100 transition-colors hover:border-sky-400/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                Get on WordPress.org<ExternalLink aria-hidden="true" className="size-4" />
              </a>
            </div>
          </section>
        )}

        <section className="mt-14"><div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">KikPin</p><h2 className="mt-2 text-2xl font-bold text-white">{copy.whyTitle}</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">{copy.whyText}</p></div><ul className={`mt-5 grid gap-3 ${locale === 'ru' ? 'sm:grid-cols-2' : 'md:grid-cols-3'}`}>{homepageFeatures.map(([feature, description]) => <li key={feature} className="rounded-xl border border-white/[0.08] bg-[#141418] p-5"><Check aria-hidden="true" className="size-5 text-zinc-400" /><h3 className="mt-3 text-sm font-semibold text-white">{feature}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p></li>)}</ul><div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">{locale === 'ru' ? <h2 className="mb-2 px-4 pt-4 text-lg font-semibold text-white">{labels.compare}</h2> : <h3 className="mb-2 px-4 pt-4 text-lg font-semibold text-white">{labels.compare}</h3>}<table className="w-full min-w-[600px] text-left text-sm"><caption className="sr-only">{labels.columns.join(' · ')}</caption><thead className="bg-[#141418] text-xs uppercase tracking-wide text-zinc-400"><tr>{labels.columns.map((column, index) => <th key={column} scope="col" className={`px-4 py-3 ${index === 1 ? 'text-white' : ''}`}>{column}</th>)}</tr></thead><tbody className="divide-y divide-white/10">{labels.rows.map(([label, ...cells]) => <tr key={label}><th scope="row" className="px-4 py-3 font-medium text-white">{label}</th>{cells.map((cell, cellIndex) => <td key={`${label}-${cellIndex}`} className={`px-4 py-3 ${cellIndex === 0 ? 'font-medium text-emerald-300' : 'text-zinc-500'}`}>{cell}</td>)}</tr>)}</tbody></table></div></section>

        {locale !== 'ru' && <section className="mt-14"><h2 className="text-2xl font-bold text-white">{copy.devicesTitle}</h2><div className="mt-5 grid gap-3 md:grid-cols-3">{[['android', copy.android, copy.deviceAndroid], ['ios', copy.ios, copy.deviceIos], ['desktop', copy.desktop, copy.deviceDesktop]].map(([id, title, body]) => <article key={id} className="rounded-xl border border-white/10 bg-[#141418] p-5"><h3 className="font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{body}</p></article>)}</div><p className="mt-4 text-xs leading-relaxed text-zinc-500">{copy.nativeDownloadNote}</p></section>}

        {locale === 'ru' && copy.deviceGuideTitle && (
          <section aria-labelledby="ru-device-guide-heading" className="mt-14">
            <h2 id="ru-device-guide-heading" className="text-2xl font-bold text-white">{copy.deviceGuideTitle}</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {copy.deviceGuides.map((guide) => (
                <article key={guide.title} className="rounded-xl border border-white/10 bg-[#141418] p-5">
                  <h3 className="font-semibold text-white">{guide.title}</h3>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
                    {guide.steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                  {guide.hint && <p className="mt-3 text-xs leading-relaxed text-zinc-500"><em>{guide.hint}</em></p>}
                </article>
              ))}
            </div>
          </section>
        )}

        {locale !== 'ar' && copy.howToTitle && <section aria-labelledby="localized-how-to-heading" className="mt-14"><h2 id="localized-how-to-heading" className="text-2xl font-bold text-white">{copy.howToTitle}</h2><ol className="mt-5 grid gap-3 md:grid-cols-3">{copy.howToSteps.map((step) => <li key={step.title} className="rounded-xl border border-white/10 bg-[#141418] p-5"><h3 className="font-semibold text-white">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.description}</p></li>)}</ol></section>}

        {locale !== 'ru' && <section className="mt-14 rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7"><h2 className="text-2xl font-bold text-white">{copy.formatsTitle}</h2><ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{copy.formats.map((format) => <li key={format} className="flex items-center gap-3 rounded-xl border border-white/5 bg-black/20 p-4 text-sm text-zinc-300"><Check aria-hidden="true" className="size-4 shrink-0 text-zinc-400" />{format}</li>)}</ul><a href={locale === 'ar' ? '/ar/pinterest-image-downloader' : '/supported-urls'} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-zinc-400">{labels.supported} <ArrowRight aria-hidden="true" className="size-4" /></a><QuickLinks aria-label={({ en: 'Explore KikPin pages', es: 'Explorar páginas de KikPin', pt: 'Explorar páginas do KikPin', fr: 'Explorer les pages KikPin', de: 'KikPin-Seiten entdecken', ru: 'Страницы KikPin', hi: 'KikPin पेज देखें', ar: 'استكشف صفحات KikPin' })[locale] || 'Explore KikPin pages'} className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm"><a href={quickLinkHrefs[0]} className="font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline">{quickLinks[0]}</a><a href={quickLinkHrefs[1]} className="font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline">{quickLinks[1]}</a><a href={quickLinkHrefs[2]} className="font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline">{quickLinks[2]}</a><a href={quickLinkHrefs[3]} className="font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline">{quickLinks[3]}</a></QuickLinks></section>}

        {locale === 'ru' && (
          <>
            <section aria-labelledby="ru-formats-heading" className="mt-14 rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
              <h2 id="ru-formats-heading" className="text-2xl font-bold text-white">{copy.formatsTableTitle}</h2>
              <div className="mt-5 overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <caption className="sr-only">{copy.formatsTableTitle}</caption>
                  <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-zinc-400">
                    <tr>{copy.formatHeaders.map((header) => <th key={header} scope="col" className="px-4 py-3">{header}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-zinc-300">
                    {copy.formatsTable.map(([type, example, formats, feature]) => (
                      <tr key={type}>
                        <th scope="row" className="px-4 py-3 font-medium text-white">{type}</th>
                        <td className="px-4 py-3 font-mono text-xs">{example}</td>
                        <td className="px-4 py-3">{formats}</td>
                        <td className="px-4 py-3 text-zinc-400">{feature}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section aria-labelledby="ru-tools-links-heading" className="mt-10 rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
              <h2 id="ru-tools-links-heading" className="text-2xl font-bold text-white">{copy.toolsLinksTitle}</h2>
              <nav aria-label={copy.toolsLinksTitle} className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
                {copy.toolsLinks.map(([label, href]) => (
                  <a key={href} href={href} className="font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline">{label}</a>
                ))}
              </nav>
            </section>
          </>
        )}

        {locale === 'en' && <FormatBenchmarkTable />}

        {showBlogCards && <section className="mt-14"><div className="flex flex-wrap items-end justify-between gap-4"><h2 className="text-2xl font-bold text-white">{copy.blogTitle}</h2><div className="flex flex-wrap items-center gap-4"><a href={isArabic ? '/ar/blog' : '/blog'} className="text-sm font-semibold text-zinc-300 hover:text-white">{copy.blogLink} <ArrowRight aria-hidden="true" className="ms-1 inline size-4 rotate-180" /></a></div></div><div className="mt-5 grid gap-3 md:grid-cols-3">{blogCards.map((guide) => <a key={guide.href || guide.routePath || guide.slug} href={guide.href || guide.routePath || `/blog/${guide.slug}`} className="overflow-hidden rounded-xl border border-white/10 bg-[#141418] transition-colors hover:border-[#E60023]/40">{!isArabic && <img src={guide.image || `/images/blog/${guide.slug}.svg`} alt={guide.coverAlt || guide.title} width="1200" height="675" loading="lazy" decoding="async" className="aspect-video w-full border-b border-white/10 object-cover"/>}<div className="p-5"><p className="text-xs font-semibold text-zinc-400">{guide.category} · {guide.readTime}{guide.english && <span className="ml-1 text-zinc-500">(EN)</span>}</p><h3 className="mt-3 text-base font-bold leading-snug text-white">{guide.title}</h3><p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">{guide.excerpt}</p><p className="mt-3 text-xs text-zinc-500">{guide.date}</p></div></a>)}</div></section>}

        {locale !== 'es' && locale !== 'ru' && <section id="faq" className="mt-14"><h2 className="text-2xl font-bold text-white">{copy.faqTitle}</h2><div className="mt-5 divide-y divide-white/10 border-y border-white/10">{copy.faqs.map(([question, answer]) => <details key={question} className="group py-4"><summary className="cursor-pointer list-none text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">{withLtrTokens(question)}<span className="float-right text-zinc-400 group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">{withLtrTokens(answer)}</p></details>)}</div></section>}

        {locale === 'ru' && (
          <>
            <section aria-labelledby="ru-troubleshooting-heading" className="mt-14">
              <h2 id="ru-troubleshooting-heading" className="text-2xl font-bold text-white">{copy.troubleshootingTitle}</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {copy.troubleshooting.map(([question, answer]) => (
                  <article key={question} className="rounded-xl border border-white/10 bg-[#141418] p-5">
                    <h3 className="text-sm font-semibold text-white">{question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{answer}</p>
                  </article>
                ))}
              </div>
            </section>
            <section id="faq" className="mt-14">
              <h2 className="text-2xl font-bold text-white">{copy.faqTitle}</h2>
              <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {copy.faqs.map(([question, answer]) => (
                  <article key={question} className="py-4">
                    <h3 className="text-sm font-semibold text-white">{question}</h3>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">{answer}</p>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
