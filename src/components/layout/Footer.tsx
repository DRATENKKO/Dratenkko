import { contactInfo, translations } from '../../data/constants';

interface FooterProps {
  language: string;
}

const builtWith = {
  es: 'Construido con React, TypeScript y Tailwind CSS.',
  en: 'Built with React, TypeScript and Tailwind CSS.',
  pt: 'Desenvolvido com React, TypeScript e Tailwind CSS.',
  it: 'Sviluppato con React, TypeScript e Tailwind CSS.',
} as const;

export const Footer = ({ language }: FooterProps) => {
  const t = translations;
  const year = new Date().getFullYear();
  const current = (['en', 'pt', 'it'].includes(language) ? language : 'es') as keyof typeof builtWith;

  return (
    <footer className="border-t border-stone-200 bg-[var(--color-paper)] py-10 text-stone-900 dark:border-slate-800 dark:text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-7 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end lg:px-10">
        <div>
          <p className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Sebastian Vargas Bermejo</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-stone-600 dark:text-slate-400">{t.footer.inclusion}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-stone-600 dark:text-slate-400 lg:items-end">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a className="whitespace-nowrap text-sky-800 underline-offset-4 hover:underline dark:text-sky-300" href={`mailto:${contactInfo.email}`}>Email</a>
            <a className="whitespace-nowrap text-sky-800 underline-offset-4 hover:underline dark:text-sky-300" href="https://github.com/Dratenkko" target="_blank" rel="noreferrer">GitHub</a>
            <a className="whitespace-nowrap text-sky-800 underline-offset-4 hover:underline dark:text-sky-300" href={contactInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <p>{builtWith[current]}</p>
          <p>{t.footer.copyright.replace('{year}', year.toString())}</p>
        </div>
      </div>
    </footer>
  );
};
