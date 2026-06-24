import { motion } from 'framer-motion';
import { Heart, Star } from 'lucide-react';
import { translations } from '../../data/constants';

interface FooterProps {
  language: string;
}

type Lang = 'es' | 'en' | 'pt' | 'it';

const copy = {
  made: {
    es: 'Hecho con',
    en: 'Made with',
    pt: 'Feito com',
    it: 'Realizzato con',
  },
  using: {
    es: 'usando React + TypeScript + Tailwind CSS',
    en: 'using React + TypeScript + Tailwind CSS',
    pt: 'usando React + TypeScript + Tailwind CSS',
    it: 'usando React + TypeScript + Tailwind CSS',
  },
  copyright: {
    es: '© {year} Sebastian Vargas B. Todos los derechos reservados.',
    en: '© {year} Sebastian Vargas B. All rights reserved.',
    pt: '© {year} Sebastian Vargas B. Todos os direitos reservados.',
    it: '© {year} Sebastian Vargas B. Tutti i diritti riservati.',
  },
  inclusion: {
    es: 'Candidato Ley de Inclusión Laboral N°21.015 - RND',
    en: 'Candidate under Chilean Labor Inclusion Law No. 21.015 - RND',
    pt: 'Candidato pela Lei Chilena de Inclusão Laboral N°21.015 - RND',
    it: 'Candidato secondo la Legge cilena di Inclusione Lavorativa N°21.015 - RND',
  },
} as const;

function lang(language: string): Lang {
  return ['en', 'pt', 'it'].includes(language) ? language as Lang : 'es';
}

export const Footer = ({ language }: FooterProps) => {
  const t = translations;
  const current = lang(language);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-[#f7f4ee] py-12 dark:border-slate-800 dark:bg-slate-950">
      <div className="container mx-auto space-y-6 px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-lg font-medium text-stone-700 dark:text-slate-300"
        >
          {(copy.copyright[current] || t.footer.copyright).replace('{year}', year.toString())}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 border border-amber-300 bg-amber-50 px-6 py-3 shadow-sm dark:border-amber-800/70 dark:bg-amber-950/30"
        >
          <Star className="h-6 w-6 text-amber-600 dark:text-amber-300" />
          <span className="text-base font-bold text-stone-900 dark:text-amber-100">
            {copy.inclusion[current]}
          </span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-2 text-sm text-stone-500 dark:text-slate-400"
        >
          {copy.made[current]} <Heart className="h-4 w-4 text-red-500" size={16} /> {copy.using[current]}
        </motion.p>
      </div>
    </footer>
  );
};
