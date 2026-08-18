import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Project } from '../data/constants';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { HeroEditorial } from './sections/HeroEditorial';
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { GitHubStats } from './sections/GitHubStats';
import { Credentials } from './sections/Credentials';
import { Contact } from './sections/Contact';
import '../pro.css';

const ProjectModal = lazy(() => import('./ui/ProjectModal').then((module) => ({ default: module.ProjectModal })));

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('es');
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = savedTheme === null ? systemDark : savedTheme === 'true';
    setIsDarkMode(dark);
    document.documentElement.classList.toggle('dark', dark);
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) setLanguage(savedLanguage);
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

  return (
    <div className="portfolio-pro min-h-screen">
      <Navbar isDarkMode={isDarkMode} language={language} isMenuOpen={isMenuOpen} isLanguageMenuOpen={isLanguageMenuOpen} toggleDarkMode={toggleDarkMode} toggleLanguage={toggleLanguage} setIsMenuOpen={setIsMenuOpen} setIsLanguageMenuOpen={setIsLanguageMenuOpen} />
      <main id="main-content">
        <HeroEditorial language={language} />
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
    </div>
  );
};

export default Portfolio;
