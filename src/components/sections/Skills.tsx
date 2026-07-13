import { motion } from 'framer-motion';
import { Award, Code2, Globe2, Wrench, Zap } from 'lucide-react';
import { languageSkills, skills, translations } from '../../data/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SkillsSectionProps {
  language: string;
}

const copy = {
  badge: { es: 'Stack de trabajo', en: 'Working stack', pt: 'Stack de trabalho', it: 'Stack di lavoro' },
  languageIntro: {
    es: 'Comunicación para equipos técnicos, documentación y clientes internacionales.',
    en: 'Communication for technical teams, documentation, and international clients.',
    pt: 'Comunicação para equipes técnicas, documentação e clientes internacionais.',
    it: 'Comunicazione per team tecnici, documentazione e clienti internazionali.',
  },
  certifications: { es: 'Certificaciones', en: 'Certifications', pt: 'Certificações', it: 'Certificazioni' },
} as const;

const categories = {
  languages: {
    icon: Code2,
    titleKey: 'languages' as const,
    iconClass: 'bg-sky-700 text-white',
    barClass: 'bg-sky-600',
    chipClass: 'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800/70 dark:bg-sky-950/40 dark:text-sky-200',
  },
  frameworks: {
    icon: Zap,
    titleKey: 'frameworks' as const,
    iconClass: 'bg-emerald-700 text-white',
    barClass: 'bg-emerald-600',
    chipClass: 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200',
  },
  tools: {
    icon: Wrench,
    titleKey: 'tools' as const,
    iconClass: 'bg-amber-700 text-white',
    barClass: 'bg-amber-600',
    chipClass: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200',
  },
};

function getText<T extends Readonly<Record<string, string>>>(value: T, language: string) {
  return value[language as keyof T] || value.es || Object.values(value)[0];
}

function getLevelLabel(level: number, language: string): string {
  if (level >= 90) {
    if (language === 'en') return 'Advanced';
    if (language === 'pt') return 'Avançado';
    if (language === 'it') return 'Avanzato';
    return 'Avanzado';
  }
  if (level >= 75) {
    if (language === 'en') return 'Proficient';
    if (language === 'pt') return 'Proficiente';
    if (language === 'it') return 'Competente';
    return 'Competente';
  }
  if (language === 'en') return 'Intermediate';
  if (language === 'pt') return 'Intermediário';
  if (language === 'it') return 'Intermedio';
  return 'Intermedio';
}

const getSkillIcon = (skillName: string) => {
  const iconUrls: Record<string, string> = {
    Python: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/python.svg',
    'C#/.NET': 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/csharp.svg',
    Java: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/java.svg',
    SQL: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/postgresql.svg',
    TypeScript: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/typescript.svg',
    Dart: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/dart.svg',
    Django: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/django.svg',
    Flutter: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/flutter.svg',
    Angular: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/angular.svg',
    Ionic: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/ionic.svg',
    '.NET Core': 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/dotnet.svg',
    React: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/react.svg',
    Docker: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/docker.svg',
    Selenium: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/selenium.svg',
    Git: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/git.svg',
    PostgreSQL: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/postgresql.svg',
    MongoDB: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/mongodb.svg',
  };
  return iconUrls[skillName] || null;
};

export const Skills = ({ language }: SkillsSectionProps) => {
  const t = translations;
  const reducedMotion = useReducedMotion();

  return (
    <section id="habilidades" className="relative overflow-hidden border-y border-stone-200 bg-[#fbfaf7] py-20 dark:border-slate-800 dark:bg-slate-950 sm:py-28">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(41,37,36,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(41,37,36,0.04)_1px,transparent_1px)] bg-[size:42px_42px] dark:bg-[linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)]" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 border border-stone-300 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-600 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300">
            <Zap size={15} className="text-amber-600 dark:text-amber-300" aria-hidden="true" />
            {getText(copy.badge, language)}
          </div>
          <h2 className="text-4xl font-bold text-stone-950 dark:text-white sm:text-5xl md:text-6xl">
            {t.skills.title[language as keyof typeof t.skills.title]}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-stone-600 dark:text-slate-300 sm:text-lg">
            {t.skills.subtitle[language as keyof typeof t.skills.subtitle]}
          </p>
          <div className="mx-auto mt-8 h-1 w-24 bg-stone-900 dark:bg-white" />
        </motion.div>

        <div className="mx-auto max-w-6xl space-y-14">
          {Object.entries(categories).map(([categoryKey, categoryData], catIndex) => (
            <motion.div
              key={categoryKey}
              initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.12 }}
            >
              <div className="mb-6 flex items-center gap-3">
                <div className={`grid h-11 w-11 place-items-center ${categoryData.iconClass}`}>
                  <categoryData.icon size={22} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-stone-950 dark:text-white sm:text-3xl">
                  {t.skills[categoryData.titleKey][language as keyof typeof t.skills.languages]}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {skills
                  .filter((skill) => skill.category === categoryKey)
                  .map((skill, index) => {
                    const iconUrl = getSkillIcon(skill.name);
                    const levelLabel = getLevelLabel(skill.level, language);
                    return (
                      <motion.div
                        key={skill.name}
                        initial={reducedMotion ? {} : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.045 }}
                        whileHover={reducedMotion ? {} : { y: -4 }}
                        className="border border-stone-200 bg-white p-4 shadow-[0_14px_38px_rgba(41,37,36,0.06)] dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="mb-3 flex justify-center">
                          {iconUrl ? (
                            <img src={iconUrl} alt={skill.name} loading="lazy" className="h-10 w-10 object-contain" />
                          ) : (
                            <div className={`grid h-10 w-10 place-items-center ${categoryData.iconClass}`}>
                              <categoryData.icon size={20} aria-hidden="true" />
                            </div>
                          )}
                        </div>
                        <h4 className="mb-3 text-center text-sm font-bold text-stone-950 dark:text-white sm:text-base">{skill.name}</h4>
                        <div
                          role="progressbar"
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${skill.name} - ${levelLabel}`}
                          className="h-2 overflow-hidden bg-stone-200 dark:bg-slate-800"
                        >
                          <motion.div
                            initial={reducedMotion ? { width: `${skill.level}%` } : { width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.1 + index * 0.04 }}
                            className={`h-full ${categoryData.barClass}`}
                          />
                        </div>
                        <p className="mt-2 text-center text-xs font-semibold text-stone-500 dark:text-slate-400">{levelLabel}</p>
                      </motion.div>
                    );
                  })}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-20 max-w-5xl"
        >
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center border border-stone-300 bg-white text-sky-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300">
              <Globe2 size={24} aria-hidden="true" />
            </div>
            <h3 className="text-3xl font-bold text-stone-950 dark:text-white">
              {t.skills.languageSkills[language as keyof typeof t.skills.languageSkills]}
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-stone-600 dark:text-slate-300">
              {getText(copy.languageIntro, language)}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {languageSkills.map((langSkill, index) => (
              <motion.article
                key={langSkill.code}
                initial={reducedMotion ? {} : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={reducedMotion ? {} : { y: -3 }}
                className="overflow-hidden border border-stone-200 bg-white shadow-[0_18px_48px_rgba(41,37,36,0.08)] dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start gap-5 border-b border-stone-200 bg-[#f6f2ea] p-5 dark:border-slate-800 dark:bg-slate-950">
                  <div className="h-14 w-20 overflow-hidden border border-stone-300 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
                    <img
                      src={`${import.meta.env.BASE_URL}${langSkill.flagImage}`}
                      alt={getText(langSkill.region, language)}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-slate-400">
                      {getText(langSkill.region, language)}
                    </p>
                    <h4 className="mt-1 text-xl font-bold text-stone-950 dark:text-white">
                      {getText(langSkill.language, language)}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-sky-700 dark:text-sky-300">
                      {getText(langSkill.level, language)}
                    </p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm leading-6 text-stone-600 dark:text-slate-300">
                    {getText(langSkill.description, language)}
                  </p>

                  {langSkill.certifications && (
                    <div className="mt-5">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">
                        {getText(copy.certifications, language)}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {langSkill.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="inline-flex items-center gap-1.5 border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-800 dark:border-sky-800/70 dark:bg-sky-950/40 dark:text-sky-200"
                          >
                            <Award size={12} aria-hidden="true" />
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
