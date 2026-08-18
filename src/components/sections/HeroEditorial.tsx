import { ArrowDownRight, BriefcaseBusiness, Code2, FileDown, Github, Linkedin, MapPin } from 'lucide-react';
import { translations } from '../../data/constants';

interface Props { language: string }
type Lang = 'es' | 'en' | 'pt' | 'it';

const stack = ['.NET', 'Python', 'React', 'TypeScript', 'Flutter', 'PostgreSQL'];

const copy = {
  role: {
    es: 'Desarrollador Full Stack - Chile',
    en: 'Full Stack Developer - Chile',
    pt: 'Desenvolvedor Full Stack - Chile',
    it: 'Sviluppatore Full Stack - Cile',
  },
  statement: {
    es: 'Diseño y desarrollo aplicaciones web, automatizaciones y productos digitales con foco en claridad, rendimiento y mantenibilidad.',
    en: 'I design and build web applications, automations and digital products focused on clarity, performance and maintainability.',
    pt: 'Projeto e desenvolvo aplicações web, automações e produtos digitais com foco em clareza, desempenho e manutenção.',
    it: 'Progetto e sviluppo applicazioni web, automazioni e prodotti digitali con attenzione a chiarezza, prestazioni e manutenzione.',
  },
  projects: { es: 'Ver proyectos', en: 'View projects', pt: 'Ver projetos', it: 'Vedi progetti' },
  resume: { es: 'Descargar CV', en: 'Download CV', pt: 'Baixar CV', it: 'Scarica CV' },
  available: {
    es: 'Disponible para nuevas oportunidades',
    en: 'Available for new opportunities',
    pt: 'Disponível para novas oportunidades',
    it: 'Disponibile per nuove opportunità',
  },
  quote: {
    es: 'Software útil, interfaces claras y sistemas preparados para crecer.',
    en: 'Useful software, clear interfaces and systems prepared to grow.',
    pt: 'Software útil, interfaces claras e sistemas preparados para crescer.',
    it: 'Software utile, interfacce chiare e sistemi pronti a crescere.',
  },
  currentTitle: {
    es: 'Rol actual',
    en: 'Current role',
    pt: 'Função atual',
    it: 'Ruolo attuale',
  },
  currentText: {
    es: '.NET Developer en Serviphar.',
    en: '.NET Developer at Serviphar.',
    pt: '.NET Developer na Serviphar.',
    it: '.NET Developer presso Serviphar.',
  },
  practiceTitle: {
    es: 'Práctica',
    en: 'Practice',
    pt: 'Prática',
    it: 'Pratica',
  },
  practiceText: {
    es: 'Backend, frontend y automatización con criterio de producto.',
    en: 'Backend, frontend and automation with product judgement.',
    pt: 'Backend, frontend e automação com critério de produto.',
    it: 'Backend, frontend e automazione con criterio di prodotto.',
  },
} as const;

function lang(language: string): Lang {
  return ['en', 'pt', 'it'].includes(language) ? language as Lang : 'es';
}

export const HeroEditorial = ({ language }: Props) => {
  const t = translations;
  const current = lang(language);
  const resume = current === 'en' ? `${import.meta.env.BASE_URL}Resume.pdf` : `${import.meta.env.BASE_URL}CV.pdf`;

  return (
    <section id="inicio" className="relative overflow-hidden border-b border-stone-200 bg-[var(--color-paper)] pt-24 dark:border-slate-800 sm:pt-28">
      <div className="editorial-grid absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-y-0 right-0 hidden w-[39%] border-l border-stone-200 bg-[var(--color-paper-panel)] dark:border-slate-800 lg:block" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.22fr_0.78fr] lg:px-10 lg:py-24">
        <div className="max-w-4xl min-w-0">
          <div className="mb-8 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-stone-600 dark:text-slate-300">
            <span>{copy.role[current]}</span>
            <span className="h-px w-10 bg-stone-300 dark:bg-slate-700" aria-hidden="true" />
            <span className="flex items-center gap-1 normal-case tracking-normal"><MapPin size={14} aria-hidden="true" /> Santiago</span>
          </div>

          <h1 className="hero-name font-serif text-[clamp(3.1rem,8.4vw,7.25rem)] font-semibold leading-[0.9] text-stone-950 dark:text-white">
            Sebastian<br />Vargas Bermejo
          </h1>

          <div className="mt-9 grid max-w-3xl gap-5 border-l-2 border-stone-900 pl-5 dark:border-white sm:grid-cols-[0.8fr_1.2fr] sm:gap-10 sm:pl-7">
            <p className="text-lg font-semibold leading-7 text-stone-800 dark:text-slate-100">{t.hero.subtitle[language as keyof typeof t.hero.subtitle]}</p>
            <p className="text-base leading-7 text-stone-600 dark:text-slate-300">{copy.statement[current]}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2" aria-label="Tecnologías principales">
            {stack.map((item) => (
              <span key={item} className="border border-stone-300 bg-white/65 px-3 py-1.5 text-xs font-semibold text-stone-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#proyectos" className="pro-cta inline-flex min-h-12 items-center justify-center gap-2 bg-stone-950 px-6 py-3 text-sm font-semibold text-stone-50 dark:bg-slate-50 dark:text-slate-950">
              {copy.projects[current]}<ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a href={resume} download className="pro-cta inline-flex min-h-12 items-center justify-center gap-2 border border-stone-400 bg-transparent px-6 py-3 text-sm font-semibold text-stone-900 dark:border-slate-500 dark:text-slate-50">
              {copy.resume[current]}<FileDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside className="min-w-0 lg:pl-12" aria-label={copy.available[current]}>
          <div className="border border-stone-300 bg-white/82 p-7 shadow-[var(--shadow-hero)] dark:border-slate-700 dark:bg-slate-900/84 sm:p-8">
            <p className="text-sm font-semibold text-stone-700 dark:text-slate-200">{copy.available[current]}</p>

            <blockquote className="mt-8 font-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.16] text-stone-900 dark:text-white">
              {copy.quote[current]}
            </blockquote>

            <div className="mt-8 grid gap-5 border-y border-stone-200 py-6 dark:border-slate-700">
              <div className="flex items-start gap-3">
                <BriefcaseBusiness size={20} className="mt-0.5 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-stone-900 dark:text-white">{copy.currentTitle[current]}</p>
                  <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-slate-300">{copy.currentText[current]}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Code2 size={20} className="mt-0.5 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-stone-900 dark:text-white">{copy.practiceTitle[current]}</p>
                  <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-slate-300">{copy.practiceText[current]}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-600 dark:text-slate-300">SVB</p>
              <div className="flex gap-2">
                <a href="https://github.com/Dratenkko" target="_blank" rel="noreferrer" className="pro-icon-link grid h-11 w-11 place-items-center border border-stone-300 text-stone-700 dark:border-slate-700 dark:text-slate-200" aria-label="GitHub"><Github size={19} aria-hidden="true" /></a>
                <a href="https://www.linkedin.com/in/svb404/" target="_blank" rel="noreferrer" className="pro-icon-link grid h-11 w-11 place-items-center border border-stone-300 text-stone-700 dark:border-slate-700 dark:text-slate-200" aria-label="LinkedIn"><Linkedin size={19} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
