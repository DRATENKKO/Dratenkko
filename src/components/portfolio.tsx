import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MessageSquareText } from 'lucide-react';
import { Project } from '../data/constants';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { HeroEditorial } from './sections/HeroEditorial';
import { VisitorReach } from './sections/VisitorReach';
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { GitHubStats } from './sections/GitHubStats';
import { Credentials } from './sections/Credentials';
import { Contact } from './sections/Contact';
import '../pro.css';

const InteractiveTerminal = lazy(() => import('./ui/InteractiveTerminal').then((module) => ({ default: module.InteractiveTerminal })));
const ProjectModal = lazy(() => import('./ui/ProjectModal').then((module) => ({ default: module.ProjectModal })));

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('es');
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [, setLogoPresses] = useState(0);
  const [showVisitorReach, setShowVisitorReach] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = savedTheme === null ? systemDark : savedTheme === 'true';
    setIsDarkMode(dark);
    document.documentElement.classList.toggle('dark', dark);
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) setLanguage(savedLanguage);
    setShowVisitorReach(sessionStorage.getItem('visitorReachUnlocked') === 'true');
  }, []);

  const toggleDarkMode = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('darkMode', String(next));
  };

  const toggleLanguage = (nextLanguage: string) => {
    setLanguage(nextLanguage);
    localStorage.setItem('language', nextLanguage);
    setIsLanguageMenuOpen(false);
  };

  const unlockEasterEggs = () => {
    setLogoPresses((current) => {
      const next = current + 1;
      if (next >= 5) {
        setShowVisitorReach(true);
        sessionStorage.setItem('visitorReachUnlocked', 'true');
      }
      return next >= 15 ? 0 : next;
    });
  };

  const assistantLabel = language === 'es' ? 'Pregúntame sobre mi experiencia' : language === 'pt' ? 'Pergunte sobre minha experiência' : language === 'it' ? 'Chiedi della mia esperienza' : 'Ask about my experience';

  return (
    <div className="portfolio-pro min-h-screen">
      <Navbar isDarkMode={isDarkMode} language={language} isMenuOpen={isMenuOpen} isLanguageMenuOpen={isLanguageMenuOpen} toggleDarkMode={toggleDarkMode} toggleLanguage={toggleLanguage} setIsMenuOpen={setIsMenuOpen} setIsLanguageMenuOpen={setIsLanguageMenuOpen} onLogoPress={unlockEasterEggs} />
      <main id="main-content">
        <HeroEditorial language={language} />
        {showVisitorReach && <VisitorReach language={language} />}
        <Experience language={language} />
        <Skills language={language} />
        <Projects language={language} onSelectProject={setSelectedProject} />
        <GitHubStats language={language} />
        <Credentials language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
      <AnimatePresence>
        {selectedProject && (
          <Suspense fallback={null}>
            <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} language={language} />
          </Suspense>
        )}
      </AnimatePresence>
      <button type="button" onClick={() => setIsAssistantOpen(true)} className="fixed bottom-5 right-4 z-50 inline-flex min-h-12 items-center gap-2 border border-stone-900 bg-stone-950 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_48px_rgba(12,10,9,0.24)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-stone-800 dark:border-white/20 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 sm:right-6" aria-label={assistantLabel}><MessageSquareText size={18} aria-hidden="true" /><span className="hidden sm:inline">{assistantLabel}</span></button>
      {isAssistantOpen && (
        <Suspense fallback={null}>
          <InteractiveTerminal language={language} isOpen={isAssistantOpen} onClose={() => setIsAssistantOpen(false)} />
        </Suspense>
      )}
    </div>
  );
};

export default Portfolio;
