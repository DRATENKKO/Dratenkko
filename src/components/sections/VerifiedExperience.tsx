const copy = {
  eyebrow: { es: 'Trayectoria', en: 'Track record', pt: 'Trajetória', it: 'Percorso' },
  title: { es: 'Experiencia', en: 'Experience', pt: 'Experiência', it: 'Esperienza' },
} as const;

type Lang = 'es' | 'en' | 'pt' | 'it';

function lang(language: string): Lang {
  return ['en', 'pt', 'it'].includes(language) ? language as Lang : 'es';
}

export const VerifiedExperience = ({ language }: { language: string }) => {
  const current = lang(language);
  return (
    <section id="experiencia" className="bg-[#fbfaf7] py-24 text-stone-950 dark:bg-deep-ocean dark:text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="mb-12 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">{copy.eyebrow[current]}</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">{copy.title[current]}</h2>
        </header>
      </div>
    </section>
  );
};
