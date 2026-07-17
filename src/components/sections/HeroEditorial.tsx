import { ArrowDownRight, ArrowUpRight, Github, Linkedin, MapPin, MessageCircle, ShieldCheck, TerminalSquare } from 'lucide-react';
import { contactInfo, translations } from '../../data/constants';

interface Props { language: string }
type Lang = 'es' | 'en' | 'pt' | 'it';

const stack = ['.NET', 'Python', 'React', 'TypeScript', 'Flutter', 'PostgreSQL'];

const copy = {
  role: {
    es: 'Desarrollador Full Stack · Chile',
    en: 'Full Stack Developer · Chile',
    pt: 'Desenvolvedor Full Stack · Chile',
    it: 'Sviluppatore Full Stack · Cile',
  },
  statement: {
    es: 'Ayudo a pymes y equipos a pasar de una idea desordenada a una web, app o automatización que se pueda usar y vender.',
    en: 'I build clear digital products: websites, applications and automations that turn complex ideas into useful experiences.',
    pt: 'Ajudo negócios e equipes a transformar ideias confusas em sites, apps e automações úteis e vendáveis.',
    it: 'Aiuto aziende e team a trasformare idee confuse in siti, app e automazioni utili e vendibili.',
  },
  projects: { es: 'Ver proyectos', en: 'View projects', pt: 'Ver projetos', it: 'Vedi progetti' },
  talk: { es: 'Conversemos', en: "Let's talk", pt: 'Vamos conversar', it: 'Parliamone' },
  whatsapp: { es: 'Hablemos por WhatsApp', en: 'Talk on WhatsApp', pt: 'Falar no WhatsApp', it: 'Parliamo su WhatsApp' },
  available: {
    es: 'Disponible para nuevas oportunidades',
    en: 'Available for new opportunities',
    pt: 'Disponível para novas oportunidades',
    it: 'Disponibile per nuove opportunità',
  },
  quote: {
    es: 'Productos digitales claros, sistemas que ordenan y código que se mantiene.',
    en: 'Useful products, clear interfaces, and code prepared to last.',
    pt: 'Produtos úteis, interfaces claras e código preparado para durar.',
    it: 'Prodotti utili, interfacce chiare e codice pronto a durare.',
  },
  assistantTitle: {
    es: 'Asistente SVB',
    en: 'SVB assistant',
    pt: 'Assistente SVB',
    it: 'Assistente SVB',
  },
  assistantText: {
    es: 'Responde solo sobre mi experiencia y proyectos publicados.',
    en: 'Answers only about my published experience and projects.',
    pt: 'Responde apenas sobre minha experiência e projetos publicados.',
    it: 'Risponde solo sulla mia esperienza e sui progetti pubblicati.',
  },
  productTitle: {
    es: 'Enfoque de producto',
    en: 'Product-minded',
    pt: 'Foco em produto',
    it: 'Mentalità di prodotto',
  },
  productText: {
    es: 'Automatización, backend y frontends limpios, con foco en producto y experiencias que se entienden.',
    en: 'Automation, backend, and clean frontends with a product focus and easy-to-understand experiences.',
    pt: 'Automação, backend e frontends limpos para equipes que precisam avançar.',
    it: 'Automazione, backend e frontend puliti per team che devono avanzare.',
  },
} as const;

function lang(language: string): Lang {
  return ['en', 'pt', 'it'].includes(language) ? language as Lang : 'es';
}

export const HeroEditorial = ({ language }: Props) => {
  const t = translations;
  const current = lang(language);

  return (
    <section id="inicio" className="relative overflow-hidden border-b border-stone-200 bg-[#f7f4ee] pt-24 dark:border-slate-800 dark:bg-slate-950 sm:pt-28">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(41,37,36,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(41,37,36,0.045)_1px,transparent_1px)] bg-[size:44px_44px] dark:bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)]" />
      <div className="absolute inset-y-0 right-0 hidden w-[39%] border-l border-stone-200 bg-[#ece6da] dark:border-slate-800 dark:bg-slate-900/70 lg:block" />

      <div className="relative mx-auto grid min-h-[calc(100svh-6rem)] max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.22fr_0.78fr] lg:px-10">
        <div className="max-w-4xl">
          <div className="mb-8 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-slate-400">
            <span>{copy.role[current]}</span>
            <span className="h-px w-10 bg-stone-300 dark:bg-slate-700" />
            <span className="flex items-center gap-1 normal-case tracking-normal"><MapPin size={14} /> Santiago</span>
          </div>

          <h1 className="font-serif text-[clamp(3.2rem,9vw,7.8rem)] font-semibold leading-[0.88] text-stone-950 dark:text-white">
            Sebastian<br />Vargas Bermejo
          </h1>

          <div className="mt-9 grid max-w-3xl gap-5 border-l-2 border-stone-900 pl-5 dark:border-white sm:grid-cols-2 sm:gap-10 sm:pl-7">
            <p className="text-lg font-semibold leading-7 text-stone-800 dark:text-slate-100">{t.hero.subtitle[language as keyof typeof t.hero.subtitle]}</p>
            <p className="text-base leading-7 text-stone-600 dark:text-slate-300">{copy.statement[current]}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {stack.map((item) => (
              <span key={item} className="border border-stone-300 bg-white/65 px-3 py-1.5 text-xs font-semibold text-stone-700 shadow-sm dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            {[
              ['+10', current === 'es' ? 'proyectos publicados' : 'published projects'],
              ['4', current === 'es' ? 'idiomas en el sitio' : 'site languages'],
                ['24h', current === 'es' ? 'respuesta habitual' : 'typical response time'],
            ].map(([value, label]) => (
              <div key={label} className="border border-stone-200 bg-white/70 px-4 py-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
                <p className="text-xl font-black text-stone-950 dark:text-white">{value}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500 dark:text-slate-400">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={contactInfo.whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_42px_rgba(5,150,105,0.24)] transition hover:-translate-y-0.5 hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500">
              <MessageCircle size={17} />{copy.whatsapp[current]}
            </a>
            <a href="#proyectos" className="inline-flex min-h-12 items-center justify-center gap-2 bg-stone-950 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_42px_rgba(41,37,36,0.18)] transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950">
              {copy.projects[current]}<ArrowDownRight size={17} />
            </a>
            <a href="#contacto" className="inline-flex min-h-12 items-center justify-center gap-2 border border-stone-300 bg-white/75 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:border-stone-500 hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-slate-500">
              {copy.talk[current]}<ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <aside className="lg:pl-12">
          <div className="border border-stone-300 bg-white/82 p-7 shadow-[0_30px_80px_rgba(41,37,36,0.12)] backdrop-blur dark:border-slate-700 dark:bg-slate-900/84">
            <p className="flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-slate-200">
              <span className="h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_18px_rgba(16,185,129,0.55)]" />
              {copy.available[current]}
            </p>

            <blockquote className="mt-9 font-serif text-3xl leading-snug text-stone-900 dark:text-white">
              {copy.quote[current]}
            </blockquote>

            <div className="mt-9 grid gap-4 border-y border-stone-200 py-6 dark:border-slate-700">
              <div className="flex items-start gap-3">
                <TerminalSquare size={20} className="mt-0.5 text-sky-700 dark:text-sky-300" />
                <div>
                  <p className="text-sm font-semibold text-stone-900 dark:text-white">{copy.assistantTitle[current]}</p>
                  <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-slate-300">{copy.assistantText[current]}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck size={20} className="mt-0.5 text-emerald-700 dark:text-emerald-300" />
                <div>
                  <p className="text-sm font-semibold text-stone-900 dark:text-white">{copy.productTitle[current]}</p>
                  <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-slate-300">{copy.productText[current]}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">SVB</p>
              <div className="flex gap-2">
                <a href="https://github.com/Dratenkko" className="grid h-11 w-11 place-items-center border border-stone-200 text-stone-700 transition hover:border-stone-500 hover:bg-stone-50 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800" aria-label="GitHub"><Github size={19} /></a>
                <a href="https://www.linkedin.com/in/svb404/" className="grid h-11 w-11 place-items-center border border-stone-200 text-stone-700 transition hover:border-stone-500 hover:bg-stone-50 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800" aria-label="LinkedIn"><Linkedin size={19} /></a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
