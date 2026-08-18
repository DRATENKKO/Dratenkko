import { Database, ExternalLink, Github } from 'lucide-react';
import { projects, translations, Project } from '../../data/constants';

const getMediaUrl = (path: string | undefined): string => path ? `${import.meta.env.BASE_URL}${path}` : '';

interface ProjectsSectionProps {
  language: string;
  onSelectProject: (project: Project) => void;
}

export const Projects = ({ language, onSelectProject }: ProjectsSectionProps) => {
  const t = translations;

  return (
    <section id="proyectos" className="relative border-b border-stone-200 bg-[var(--color-paper-bright)] py-16 dark:border-slate-800 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <header className="mx-auto mb-12 max-w-7xl border-b border-stone-300 pb-7 dark:border-slate-700">
          <h2 className="text-4xl font-bold text-stone-950 dark:text-white sm:text-5xl md:text-6xl">
            {t.projects.title[language as keyof typeof t.projects.title]}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600 dark:text-slate-300 sm:text-lg">
            {t.projects.subtitle[language as keyof typeof t.projects.subtitle]}
          </p>
        </header>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const projectPeriod = project.period[language as keyof typeof project.period];
            return (
              <article key={project.id} className="group flex min-w-0 flex-col overflow-hidden border border-stone-300 bg-white dark:border-slate-700 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="project-card flex h-full min-w-0 flex-col text-left focus-visible:outline-offset-[-3px]"
                  aria-label={`${t.projects.viewProject[language as keyof typeof t.projects.viewProject]}: ${project.title}`}
                >
                  <figure className="relative aspect-[4/3] overflow-hidden border-b border-stone-200 bg-stone-100 dark:border-slate-700 dark:bg-slate-950">
                    {project.thumbnail ? (
                      <img
                        src={getMediaUrl(project.thumbnail)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width="640"
                        height="480"
                        className="h-full w-full object-cover"
                      />
                    ) : project.videoUrl ? (
                      <video
                        src={getMediaUrl(project.videoUrl)}
                        className="h-full w-full object-cover"
                        muted
                        playsInline
                        controls
                        preload="metadata"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center text-sm text-stone-500 dark:text-slate-400">{project.type}</div>
                    )}
                    <span className="absolute bottom-3 right-3 border border-stone-300 bg-[var(--color-paper)] px-3 py-1.5 text-xs font-semibold text-stone-800 dark:border-slate-600 dark:text-slate-100">
                      {project.type}
                    </span>
                  </figure>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-xl font-bold leading-tight text-stone-950 dark:text-white sm:text-2xl">{project.title}</h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-stone-600 dark:text-slate-300 sm:text-base">
                      {project.shortDescription[language as keyof typeof project.shortDescription]}
                    </p>

                    <div className="mt-4 flex min-w-0 items-center gap-2 text-xs sm:text-sm">
                      <Database size={14} className="shrink-0 text-sky-700 dark:text-sky-300" aria-hidden="true" />
                      <span className="truncate font-semibold text-stone-800 dark:text-slate-100">{project.company}</span>
                      <span className="text-stone-300 dark:text-slate-600" aria-hidden="true">/</span>
                      <span className="truncate text-stone-500 dark:text-slate-400">{project.role}</span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-semibold text-stone-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-4 border-t border-stone-200 pt-5 text-xs text-stone-500 dark:border-slate-700 dark:text-slate-400">
                      <span>{projectPeriod.split('—')[0].trim()}</span>
                      <span className="font-semibold text-sky-700 dark:text-sky-300">{t.projects.viewProject[language as keyof typeof t.projects.viewProject]}</span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-7xl text-left">
          <a href="https://github.com/Dratenkko" target="_blank" rel="noopener noreferrer" className="pro-cta inline-flex min-h-12 items-center gap-2 border border-stone-400 px-5 py-3 text-sm font-semibold text-stone-900 dark:border-slate-600 dark:text-slate-100">
            <Github size={18} aria-hidden="true" />
            {language === 'en' ? 'More projects on GitHub' : language === 'pt' ? 'Mais projetos no GitHub' : language === 'it' ? 'Altri progetti su GitHub' : 'Más proyectos en GitHub'}
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
