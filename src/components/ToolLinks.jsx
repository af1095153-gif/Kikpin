import { MessageCircle } from 'lucide-react';
import { languages } from '../../lib/i18n.js';
import { WordPressIcon, WORDPRESS_PLUGIN_URL, wordpressPluginCopy } from './WordPressIcon';
const trustpilotUrl = 'https://www.trustpilot.com/review/kikpin.me';

const footerGroups = [
  { title: 'TOOLS', links: [['Video Downloader', '/pinterest-video-downloader'], ['Image Downloader', '/pinterest-image-downloader'], ['GIF Downloader', '/pinterest-gif-downloader'], ['Story Downloader', '/pinterest-story-downloader'], ['Carousel Downloader', '/pinterest-carousel-downloader'], ['Idea Pin Downloader', '/pinterest-idea-pin-downloader'], ['Browser Extension', '/extension'], ['Free Tools', '/tools'], ['Pinterest Size Guide', '/tools/pinterest-size-guide'], ['Safe Zone Checker', '/tools/pinterest-safe-zone-checker'], ['WebP to JPG Converter', '/tools/pinterest-webp-to-jpg'], ['Thumbnail Downloader', '/pinterest-thumbnail-downloader'], ['pin.it Link Expander', '/pin-it-link-expander']] },
  { title: 'RESOURCES', links: [['Blog', '/blog'], ['Guides', '/how-to-download-pinterest-videos'], ['Supported URLs', '/supported-urls'], ['Compare', '/compare'], ['Glossary', '/glossary'], ['Pricing', '/pricing'], ['FAQ', '/#faq'], ['Changelog', '/changelog']] },
  { title: 'COMPANY', links: [['Why Us', '/why-kikpin'], ['About', '/about'], ['Contact', '/contact'], ['Terms', '/terms'], ['Privacy', '/privacy']] },
];

const footerCopy = {
  en: { description: 'A small, independently built tool for saving public Pinterest media in the source quality available.', maintainer: 'Built & maintained by an indie developer', groups: [footerGroups[0].links.map(([label]) => label), footerGroups[1].links.map(([label]) => label), footerGroups[2].links.map(([label]) => label)], headings: ['Tools', 'Resources', 'Company'], copyright: '© 2026–2027 KikPin. All rights reserved. KikPin is independent and not affiliated with Pinterest.', disclaimer: 'Download only content you own or have permission to save. Pinterest controls available source formats and quality.', hubs: ['Compare Hub', 'FAQ', 'Glossary Hub', 'Guides Hub', 'Tools'] },
  es: { description: 'Una herramienta independiente para guardar contenido público de Pinterest en la calidad de origen disponible.', maintainer: 'Creado y mantenido por un desarrollador independiente', headings: ['Herramientas', 'Recursos', 'Empresa'], copyright: '© 2026–2027 KikPin. Todos los derechos reservados. KikPin es independiente y no está afiliado a Pinterest.', disclaimer: 'Descarga solo contenido propio o autorizado. Pinterest determina los formatos y la calidad de origen disponibles.', hubs: ['Comparar', 'Preguntas frecuentes', 'Glosario', 'Guías', 'Herramientas'], groups: [['Descargador de videos', 'Descargador de imágenes', 'Descargador de GIF', 'Descargador de Stories', 'Descargador de carruseles', 'Descargador de Idea Pins', 'Extensión del navegador', 'Herramientas gratis', 'Guía de tamaños Pinterest', 'Comprobador de zona segura', 'Convertidor WebP a JPG', 'Descargador de miniaturas', 'Expansor de enlaces pin.it'], ['Blog', 'Guías', 'URLs compatibles', 'Comparar', 'Glosario', 'Precios', 'Preguntas frecuentes', 'Cambios'], ['Por qué KikPin', 'Acerca de', 'Contacto', 'Términos', 'Privacidad']] },
  pt: { description: 'Uma ferramenta independente para salvar conteúdo público do Pinterest na qualidade de origem disponível.', maintainer: 'Criado e mantido por um desenvolvedor independente', headings: ['Ferramentas', 'Recursos', 'Empresa'], copyright: '© 2026–2027 KikPin. Todos os direitos reservados. KikPin é independente e não tem afiliação com o Pinterest.', disclaimer: 'Baixe apenas conteúdo próprio ou autorizado. O Pinterest determina os formatos e a qualidade de origem disponíveis.', hubs: ['Comparar', 'Perguntas frequentes', 'Glossário', 'Guias', 'Ferramentas'], groups: [['Baixador de vídeos', 'Baixador de imagens', 'Baixador de GIFs', 'Baixador de Stories', 'Baixador de carrosséis', 'Baixador de Idea Pins', 'Extensão do navegador', 'Ferramentas grátis', 'Guia de tamanhos Pinterest', 'Verificador de área segura', 'Conversor WebP para JPG', 'Baixador de miniaturas', 'Expansor de link pin.it'], ['Blog', 'Guias', 'URLs compatíveis', 'Comparar', 'Glossário', 'Preços', 'Perguntas frequentes', 'Novidades'], ['Por que KikPin', 'Sobre', 'Contato', 'Termos', 'Privacidade']] },
  fr: { description: 'Un outil indépendant pour enregistrer des médias Pinterest publics dans la qualité source disponible.', maintainer: 'Créé et maintenu par un développeur indépendant', headings: ['Outils', 'Ressources', 'Entreprise'], copyright: '© 2026–2027 KikPin. Tous droits réservés. KikPin est indépendant et sans affiliation avec Pinterest.', disclaimer: 'Téléchargez uniquement les contenus que vous possédez ou êtes autorisé à enregistrer. Pinterest détermine les formats et la qualité disponibles.', hubs: ['Comparer', 'FAQ', 'Glossaire', 'Guides', 'Outils'], groups: [['Téléchargeur vidéo', 'Téléchargeur d’images', 'Téléchargeur GIF', 'Téléchargeur de Stories', 'Téléchargeur de carrousels', 'Téléchargeur Idea Pin', 'Extension navigateur', 'Outils gratuits', 'Guide des tailles Pinterest', 'Vérificateur de zone sûre', 'Convertisseur WebP en JPG', 'Téléchargeur de vignettes', 'Développeur de lien pin.it'], ['Blog', 'Guides', 'URL prises en charge', 'Comparer', 'Glossaire', 'Tarifs', 'FAQ', 'Nouveautés'], ['Pourquoi KikPin', 'À propos', 'Contact', 'Conditions', 'Confidentialité']] },
  de: { description: 'Ein unabhängig entwickeltes Tool zum Speichern öffentlicher Pinterest-Medien in verfügbarer Quellqualität.', maintainer: 'Unabhängig entwickelt und gepflegt', headings: ['Tools', 'Ressourcen', 'Unternehmen'], copyright: '© 2026–2027 KikPin. Alle Rechte vorbehalten. KikPin ist unabhängig und nicht mit Pinterest verbunden.', disclaimer: 'Lade nur Inhalte herunter, die dir gehören oder für die du eine Erlaubnis hast. Pinterest bestimmt verfügbare Formate und Quellqualität.', hubs: ['Vergleich', 'FAQ', 'Glossar', 'Anleitungen', 'Tools'], groups: [['Video-Downloader', 'Bild-Downloader', 'GIF-Downloader', 'Story-Downloader', 'Carousel-Downloader', 'Idea-Pin-Downloader', 'Browser-Erweiterung', 'Kostenlose Tools', 'Pinterest-Größenguide', 'Safe-Zone-Prüfer', 'WebP-zu-JPG-Konverter', 'Thumbnail-Downloader', 'pin.it-Link-Expander'], ['Blog', 'Anleitungen', 'Unterstützte URLs', 'Vergleich', 'Glossar', 'Preise', 'FAQ', 'Änderungsprotokoll'], ['Warum KikPin', 'Über KikPin', 'Kontakt', 'Nutzungsbedingungen', 'Datenschutz']] },
  ru: { description: 'Независимый инструмент для сохранения общедоступных медиа Pinterest в доступном исходном качестве.', maintainer: 'Создано и поддерживается независимым разработчиком', headings: ['Инструменты', 'Материалы', 'О проекте'], copyright: '© 2026–2027 KikPin. Все права защищены. KikPin — независимый сервис, не связанный с Pinterest.', disclaimer: 'Скачивайте только собственные материалы или контент с разрешением. Pinterest определяет доступные форматы и качество источника.', hubs: ['Сравнение', 'Вопросы', 'Глоссарий', 'Инструкции', 'Инструменты'], groups: [['Загрузчик видео', 'Загрузчик изображений', 'Загрузчик GIF', 'Загрузчик историй', 'Загрузчик каруселей', 'Загрузчик пинов-идей', 'Расширение браузера', 'Бесплатные инструменты', 'Гид по размерам Pinterest', 'Проверка безопасной зоны', 'Конвертер WebP в JPG', 'Загрузчик обложек', 'Расширитель ссылок pin.it'], ['Блог', 'Инструкции', 'Поддерживаемые ссылки', 'Сравнение', 'Глоссарий', 'Цены', 'Вопросы', 'Обновления'], ['Почему KikPin', 'О KikPin', 'Контакты', 'Условия', 'Конфиденциальность']] },
  hi: { description: 'सार्वजनिक Pinterest मीडिया को उपलब्ध मूल गुणवत्ता में सेव करने का स्वतंत्र टूल।', maintainer: 'स्वतंत्र डेवलपर द्वारा बनाया और संचालित', headings: ['टूल', 'संसाधन', 'कंपनी'], copyright: '© 2026–2027 KikPin. सर्वाधिकार सुरक्षित। KikPin स्वतंत्र है और Pinterest से संबद्ध नहीं है।', disclaimer: 'केवल अपना या अनुमति-प्राप्त कंटेंट डाउनलोड करें। उपलब्ध फ़ॉर्मेट और स्रोत गुणवत्ता Pinterest तय करता है।', hubs: ['तुलना', 'FAQ', 'शब्दावली', 'गाइड', 'टूल'], groups: [['वीडियो डाउनलोडर', 'इमेज डाउनलोडर', 'GIF डाउनलोडर', 'Story डाउनलोडर', 'Carousel डाउनलोडर', 'Idea Pin डाउनलोडर', 'ब्राउज़र एक्सटेंशन', 'मुफ़्त टूल', 'Pinterest साइज़ गाइड', 'सेफ़ ज़ोन चेकर', 'WebP से JPG कन्वर्टर', 'थंबनेल डाउनलोडर', 'pin.it लिंक एक्सपैंडर'], ['ब्लॉग', 'गाइड', 'समर्थित URLs', 'तुलना', 'शब्दावली', 'मूल्य', 'FAQ', 'चेंजलॉग'], ['KikPin क्यों', 'हमारे बारे में', 'संपर्क', 'शर्तें', 'गोपनीयता']] },
  ar: { description: 'أداة مستقلة لحفظ وسائط Pinterest العامة بالجودة التي يتيحها المصدر.', maintainer: 'تطوير وصيانة مطوّر مستقل', headings: ['الأدوات', 'المصادر', 'الشركة'], copyright: '© 2026–2027 KikPin. جميع الحقوق محفوظة. KikPin خدمة مستقلة وغير تابعة لـ Pinterest.', disclaimer: 'نزّل فقط المحتوى الذي تملكه أو لديك إذن بحفظه. يحدد Pinterest صيغ المصدر وجودته المتاحة.', hubs: ['مركز المقارنة', 'الأسئلة الشائعة', 'المصطلحات', 'الأدلة', 'الأدوات'], groups: [['منزّل الفيديو', 'منزّل الصور', 'منزّل GIF', 'منزّل القصص', 'منزّل الشرائح', 'منزّل Idea Pin', 'إضافة المتصفح', 'أدوات مجانية', 'دليل مقاسات Pinterest', 'فاحص منطقة الأمان', 'تحويل WebP إلى JPG', 'منزّل الصور المصغرة', 'موسّع رابط pin.it'], ['المدونة', 'الأدلة', 'الروابط المدعومة', 'مقارنة', 'المصطلحات', 'الأسعار', 'الأسئلة الشائعة', 'سجل التغييرات'], ['لماذا KikPin', 'عن KikPin', 'اتصل بنا', 'الشروط', 'الخصوصية']] },
  'hi-Latn': { description: 'Public Pinterest media ko available source quality me save karne ka ek chhota, independent tool.', maintainer: 'Ek indie developer dwara banaya aur maintain kiya gaya', headings: ['Tools', 'Guides aur Resources', 'KikPin Info'], copyright: '© 2026–2027 KikPin. Sabhi adhikar surakshit. KikPin ek independent tool hai aur Pinterest se juda nahi hai.', disclaimer: 'Sirf wahi content download karein jiska aapko adhikar hai ya jise save karne ki anumati hai. Available source formats aur quality Pinterest tay karta hai.', hubs: ['Compare', 'FAQ', 'Glossary', 'Guides', 'Tools'], groups: [['Video Downloader', 'Image Downloader', 'GIF Downloader', 'Story Downloader', 'Carousel Downloader', 'Idea Pin Downloader', 'Browser Extension', 'Free Tools', 'Pinterest Size Guide', 'Safe Zone Checker', 'WebP se JPG Converter', 'Thumbnail Downloader', 'pin.it Link Expander'], ['Blog', 'Guides aur Tutorials', 'Supported URLs', 'Compare', 'Glossary', 'Pricing', 'FAQ', 'Changelog'], ['Why KikPin', 'Hamare Baare Mein', 'Contact', 'Terms', 'Privacy']] },
};

export function ToolLinks() {
  return <nav aria-label="Explore KikPin tools" className="mt-16 border-t border-white/10 pt-8"><span className="sr-only">Pinterest Video Downloader · Pinterest Image Downloader · Pinterest GIF Downloader · Idea Pin Downloader · Browser Extension</span><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><h2 className="text-sm font-semibold text-white">Explore KikPin</h2><p className="mt-1 text-xs text-zinc-500">Tools and guides for public Pinterest media.</p></div><ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">{footerGroups[0].links.slice(0, 4).map(([label, href]) => <li key={href}><a href={href} className="text-zinc-400 underline-offset-4 hover:text-white hover:underline">{label}</a></li>)}</ul></div></nav>;
}

export function SiteFooter({ locale = 'en' }) {
  const copy = footerCopy[locale] || footerCopy.en;
  const hinglishHrefs = { '/blog': '/hinglish/blog', '/how-to-download-pinterest-videos': '/hinglish/blog' };
  const arabicHrefs = { '/blog': '/ar/blog', '/how-to-download-pinterest-videos': '/ar/blog', '/about': '/ar/about' };
  hinglishHrefs['/about'] = '/hinglish/about';
  const aboutHref = locale === 'hi-Latn' ? '/hinglish/about' : locale === 'ar' ? '/ar/about' : locale === 'en' ? '/about' : `/${locale}/about`;
  const FooterGroup = 'div';
  const FooterLanguageGroup = 'div';
  const trustpilotLabels = {
    en: 'Review us on Trustpilot',
    es: 'Opina en Trustpilot',
    pt: 'Avalie no Trustpilot',
    fr: 'Avis sur Trustpilot',
    de: 'Auf Trustpilot bewerten',
    ru: 'Оставить отзыв на Trustpilot',
    hi: 'Trustpilot पर समीक्षा लिखें',
    ar: 'قيّمنا على Trustpilot',
    'hi-Latn': 'Trustpilot par review karein',
  };
  const supportLabels = {
    en: 'Contact KikPin support',
    es: 'Contactar soporte de KikPin',
    pt: 'Contatar suporte KikPin',
    fr: 'Contacter le support KikPin',
    de: 'KikPin-Support kontaktieren',
    ru: 'Связаться с поддержкой KikPin',
    hi: 'KikPin सहायता से संपर्क करें',
    ar: 'تواصل مع دعم KikPin',
    'hi-Latn': 'KikPin support se sampark karein',
  };
  const trustpilotLabel = trustpilotLabels[locale] || trustpilotLabels.en;
  const supportLabel = supportLabels[locale] || supportLabels.en;
  const groups = footerGroups.map((group, groupIndex) => ({
    title: copy.headings[groupIndex],
    links: group.links.map(([, href], linkIndex) => [copy.groups[groupIndex][linkIndex], href === '/about' ? aboutHref : locale === 'hi-Latn' ? hinglishHrefs[href] || href : locale === 'ar' ? arabicHrefs[href] || href : href]),
  }));
const localeExtraFooterLinks = {
  en: [
    ['Audio / MP3 Downloader', '/pinterest-audio-downloader'],
    ['Guides Hub', '/guides'],
  ],
  ru: [
    ['Скачать звук (MP3)', '/ru/pinterest-audio-downloader'],
    ['Расширитель ссылок pin.it', '/ru/pin-it-link-expander'],
    ['Шрифты для Пинтерест', '/ru/tools/pinterest-font-generator'],
  ],
  es: [
    ['Audio / MP3 Pinterest', '/es/pinterest-audio-downloader'],
    ['Expansor de enlaces pin.it', '/es/pin-it-link-expander'],
  ],
  pt: [
    ['Baixar MP3 do Pinterest', '/pt/pinterest-audio-downloader'],
    ['Expansor de link pin.it', '/pt/pin-it-link-expander'],
    ['Tamanho Capa de Pasta', '/pt/tools/pinterest-size-guide'],
  ],
  fr: [
    ['Audio Pinterest (MP3)', '/fr/pinterest-audio-downloader'],
    ['Développeur de lien pin.it', '/fr/pin-it-link-expander'],
    ['Nuancier Couleur Pinterest', '/fr/tools/pinterest-color-palette-generator'],
  ],
  de: [
    ['Audio Downloader (MP3)', '/de/pinterest-audio-downloader'],
    ['pin.it-Link-Expander', '/de/pin-it-link-expander'],
  ],
  hi: [
    ['ऑडियो डाउनलोडर (MP3)', '/hi/pinterest-audio-downloader'],
    ['थंबनेल डाउनलोडर', '/hi/pinterest-thumbnail-downloader'],
    ['GIF डाउनलोडर', '/hi/pinterest-gif-downloader'],
  ],
  'hi-Latn': [
    ['Audio MP3 Downloader', '/hinglish/pinterest-audio-downloader'],
    ['Photo Gallery Downloader', '/hinglish/pinterest-image-downloader'],
    ['GIF Downloader', '/hinglish/pinterest-gif-downloader'],
  ],
  ar: [
    ['تحميل الصوت (MP3)', '/ar/pinterest-audio-downloader'],
    ['تنزيل القصص (Stories)', '/ar/pinterest-story-downloader'],
    ['تنزيل الشرائح (Carousels)', '/ar/pinterest-carousel-downloader'],
    ['فتح رابط pin.it', '/ar/pin-it-link-expander'],
    ['زخرفة اسماء بنترست', '/ar/tools/pinterest-font-generator'],
  ],
};

  const extraLinks = localeExtraFooterLinks[locale] || [];
  const wpFooterLabel = (wordpressPluginCopy[locale] || wordpressPluginCopy.en).footerLabel;
  return <><footer className="mt-16 border-t border-white/10 bg-[#0A0A0C]"><div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14"><div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.1fr_2fr]"><div className="max-w-xs"><a href="/" className="flex w-fit items-center gap-2.5 text-lg font-bold tracking-tight text-white"><span aria-hidden="true" className="flex size-7 items-center justify-center rounded-lg bg-[#E60023] text-sm font-extrabold">K</span>KikPin</a><p className="mt-4 text-sm leading-relaxed text-zinc-400">{copy.description}</p><p className="mt-3 text-xs leading-relaxed text-zinc-500">{copy.maintainer} · <a href="mailto:support@kikpin.me" className="underline underline-offset-4 hover:text-zinc-300">support@kikpin.me</a></p><a href={trustpilotUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-200 hover:border-[#00B67A]/50"><span aria-hidden="true" className="text-[#00B67A]">★</span>{trustpilotLabel}</a><a href="https://newtool.site/item/kikpin?utm_source=kikpin.me" target="_blank" rel="nofollow noopener noreferrer" className="mt-4 inline-flex w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Featured on NewTool.site"><img src="https://newtool.site/badges/newtool-light.svg" alt="Featured on NewTool.site" width={160} height={54} loading="lazy" decoding="async" className="h-[54px] w-[160px]" /></a></div><div className="grid grid-cols-2 gap-8 sm:grid-cols-3">{groups.map((group) => <FooterGroup key={group.title} aria-label={group.title}><h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-300">{group.title}</h2><ul className="mt-4 grid gap-3">{group.links.map(([label, href]) => <li key={href}><a href={href} className="text-sm text-zinc-500 transition-colors hover:text-white">{label}</a></li>)}</ul></FooterGroup>)}</div></div><div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-xs">{extraLinks.map(([label, href]) => <a key={href} href={href} className="font-semibold text-zinc-400 underline-offset-4 hover:text-white hover:underline">{label}</a>)}<a href={WORDPRESS_PLUGIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-zinc-400 underline-offset-4 hover:text-white hover:underline"><WordPressIcon size={14} className="shrink-0 text-sky-400" />{wpFooterLabel}</a></div><div className="mx-auto mt-8 flex max-w-6xl justify-center px-4 sm:justify-start sm:px-6">
        <a href="https://launchbuff.com/products/kikpin-7vt64k" target="_blank" rel="nofollow noopener noreferrer" title="Featured on LaunchBuff">
          <img src="https://launchbuff.com/badge-featured-dark.svg" alt="Featured on LaunchBuff" width="256" height="80" loading="lazy" decoding="async" />
        </a>
      </div><div className="mt-4 flex flex-wrap items-center gap-4"><a href="https://findly.tools/kikpin?utm_source=kikpin&utm_medium=badge" target="_blank" rel="nofollow noopener noreferrer"><img src="https://findly.tools/badges/findly-tools-badge-light.svg" alt="Featured on Findly.tools" width="175" height="55" loading="lazy" decoding="async" /></a><a href="https://fazier.com/launches/kikpin.me" target="_blank" rel="nofollow noopener noreferrer"><img src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=dark" width="120" height="40" alt="Fazier badge" loading="lazy" decoding="async" /></a><a href="https://startupfa.me/s/kikpin?utm_source=kikpin.me" target="_blank" rel="nofollow noopener noreferrer"><img src="https://startupfa.me/badge?t=classic&theme=dark" alt="KikPin - Featured on Startup Fame" width="171" height="54" loading="lazy" decoding="async" /></a><a href="https://startupbenchmarks.com/product/kikpin" target="_blank" rel="nofollow noopener noreferrer"><img src="https://startupbenchmarks.com/assets/images/badge-dark.png" alt="Listed on Startup Benchmarks" width="265" height="54" loading="lazy" decoding="async" /></a><a href="https://tinytoolhub.com/tool/kikpin" target="_blank" rel="nofollow noopener noreferrer"><img src="https://tinytoolhub.com/assets/images/badge-dark.png" alt="Listed on Tiny Tool Hub" width="205" height="54" loading="lazy" decoding="async" /></a><a href="https://builtbyindies.com/products/kikpin?utm_source=badge&utm_medium=embed&utm_campaign=live" target="_blank" rel="nofollow noopener noreferrer" aria-label="BuiltByIndies" className="inline-flex max-w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><img src="https://builtbyindies.com/badge/7ddbf7ee-e392-438d-b865-4603fa9081e2.svg?theme=dark" alt="BuiltByIndies" width="250" height="60" loading="lazy" decoding="async" /></a><a href="https://agentlocker.ai/agent/kikpin" target="_blank" rel="nofollow noopener noreferrer"><img src="https://agentlocker.ai/static/img/badges/agentlocker-badge-dark.png" alt="Listed on AgentLocker — Kikpin" width="160" height="52" style={{ width: 160, height: 'auto' }} loading="lazy" decoding="async" /></a><a href="https://www.verifiedtools.info/tools/kikpin" target="_blank" rel="nofollow noopener noreferrer"><img src="https://www.verifiedtools.info/badge.svg" alt="Kikpin on Verified Tools — AI & SaaS tools directory" width="200" height="54" loading="lazy" decoding="async" /></a><a href="https://www.saashub.com/kikpin?utm_source=badge&utm_campaign=badge&utm_content=kikpin&badge_variant=color&badge_kind=approved" target="_blank" rel="nofollow noopener noreferrer" aria-label="KikPin badge on SaaSHub" className="inline-flex max-w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><img src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1" alt="KikPin badge" width="150" height="50" style={{ maxWidth: 150, height: 'auto' }} loading="lazy" decoding="async" /></a><a href="https://launchstag.com/p/kikpin" target="_blank" rel="nofollow noopener noreferrer" aria-label="Featured on Launchstag" className="inline-flex max-w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><img src="https://launchstag.com/badge-dark.svg" alt="Featured on Launchstag" width="198" height="62" loading="lazy" decoding="async" /></a><a href="https://swapfire.co/p/kikpin?ref=badge" target="_blank" rel="sponsored nofollow noopener noreferrer"><img src="https://swapfire.co/badge/kikpin.svg" alt="KikPin on Swapfire" width="231" height="44" loading="lazy" decoding="async" /></a><a href="https://launchigniter.com/product/kikpin?ref=badge-kikpin" target="_blank" rel="nofollow noopener noreferrer"><img src="https://launchigniter.com/api/badge/kikpin?theme=dark" alt="Featured on LaunchIgniter" width="212" height="55" loading="lazy" decoding="async" /></a></div><div className="mt-12 border-t border-white/10 pt-6"><p className="text-xs leading-relaxed text-zinc-500">{copy.copyright}</p><FooterLanguageGroup aria-label="Languages" className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">{languages.map((language) => <a key={language.code} lang={language.code} href={language.href} className="text-zinc-500 underline-offset-4 hover:text-white">{language.native}</a>)}</FooterLanguageGroup><p className="mt-4 text-xs leading-relaxed text-zinc-600">{copy.disclaimer}</p></div></div></footer><a href="/contact" aria-label={supportLabel} title={supportLabel} className="fixed bottom-5 right-5 z-40 inline-flex size-12 items-center justify-center rounded-full border border-[#E60023]/50 bg-[#E60023] text-white shadow-lg shadow-black/40 transition hover:scale-105 hover:bg-[#c9001f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><MessageCircle aria-hidden="true" className="size-5" /></a></>;
}
