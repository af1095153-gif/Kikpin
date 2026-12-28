import { ArrowLeft } from 'lucide-react';
import { InfoPageShell } from '../InfoPageShell';
import FAQStructuredData from '../FAQStructuredData';

const frameLabels = {
  en: { backHref: '/tools', back: 'All creator tools', howTo: 'How to Use', faq: 'Frequently Asked Questions' },
  es: { backHref: '/es', back: 'Volver al inicio', howTo: 'Cómo usar esta herramienta', faq: 'Preguntas frecuentes' },
  pt: { backHref: '/pt', back: 'Voltar ao início', howTo: 'Como usar esta ferramenta', faq: 'Perguntas frequentes' },
  fr: { backHref: '/fr', back: 'Retour à l’accueil', howTo: 'Comment utiliser cet outil', faq: 'Questions fréquentes' },
  de: { backHref: '/de', back: 'Zur Startseite', howTo: 'So nutzt du dieses Tool', faq: 'Häufige Fragen' },
  ru: { backHref: '/ru', back: 'На главную', howTo: 'Как пользоваться', faq: 'Частые вопросы' },
  hi: { backHref: '/hi', back: 'होम पेज पर जाएँ', howTo: 'उपयोग कैसे करें', faq: 'अक्सर पूछे जाने वाले सवाल' },
  'hi-Latn': { backHref: '/hinglish', back: 'Home par wapas jayein', howTo: 'Kaise Use Karein', faq: 'Aksar Poochhe Jaane Wale Sawal' },
  ar: { backHref: '/ar', back: 'جميع أدوات المبدعين', howTo: 'طريقة الاستخدام', faq: 'الأسئلة الشائعة' },
};

export function ToolPageFrame({ eyebrow, title, description, howTo, faqs, children, locale = 'en', showHowTo = true, showFaq = true, backHref, backLabel }) {
  const isArabic = locale === 'ar';
  const labels = frameLabels[locale] || frameLabels.en;
  return (
    <InfoPageShell eyebrow={eyebrow} title={title} description={description} locale={locale}>
      {showFaq && <FAQStructuredData faqs={faqs} />}
      <a href={backHref || labels.backHref} className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
        <ArrowLeft aria-hidden="true" className={`size-4 ${isArabic ? 'rotate-180' : ''}`} /> {backLabel || labels.back}
      </a>
      {children}
      {showHowTo && (
        <section aria-labelledby="how-to-use" className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7">
          <h2 id="how-to-use" className="text-xl font-bold text-white">{labels.howTo}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">{howTo}</p>
        </section>
      )}
      {showFaq && (
        <section aria-labelledby="tool-faqs">
          <h2 id="tool-faqs" className="text-xl font-bold text-white">{labels.faq}</h2>
          <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group py-4">
                <summary className="cursor-pointer list-none pr-8 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">{question}<span aria-hidden="true" className="float-right text-zinc-500 transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </InfoPageShell>
  );
}
