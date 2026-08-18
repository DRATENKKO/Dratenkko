import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experience, translations } from '../../data/constants';

interface ExperienceSectionProps {
  language: string;
}

export const Experience = ({ language }: ExperienceSectionProps) => {
  const t = translations;

  return (
    <section id="experiencia" className="border-b border-stone-200 bg-[var(--color-paper-warm)] py-16 dark:border-slate-800 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="mb-12 border-b border-stone-300 pb-7 dark:border-slate-700">
          <h2 className="text-4xl font-bold text-stone-950 dark:text-white sm:text-5xl md:text-6xl">
            {t.experience.title[language as keyof typeof t.experience.title]}
          </h2>
        </header>

        <div className="divide-y divide-stone-300 border-y border-stone-300 dark:divide-slate-700 dark:border-slate-700">
          {experience.map((exp, index) => (
            <article key={`${exp.company}-${index}`} className="grid min-w-0 gap-5 py-8 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-10 sm:py-10">
              <div className="text-sm text-stone-600 dark:text-slate-300">
                <p className="flex items-center gap-2 font-semibold text-stone-700 dark:text-slate-200">
                  <Calendar size={15} aria-hidden="true" />
                  {exp.period[language as keyof typeof exp.period]}
                </p>
                <p className="mt-3 flex items-center gap-2">
                  <MapPin size={15} aria-hidden="true" /> Chile
                </p>
              </div>

              <div className="min-w-0">
                <div className="flex items-start gap-3">
                  <Briefcase size={20} className="mt-1 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-sky-700 dark:text-sky-300">{exp.company}</p>
                    <h3 className="mt-2 text-2xl font-bold leading-tight text-stone-950 dark:text-white sm:text-3xl">{exp.role}</h3>
                  </div>
                </div>
                <p className="mt-5 max-w-3xl text-base leading-7 text-stone-600 dark:text-slate-300">
                  {exp.description[language as keyof typeof exp.description]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
