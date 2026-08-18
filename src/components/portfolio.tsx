import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Globe2,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { experience, projects, skills, certificates, contactInfo, type Project } from '../data/constants';
import { ProjectModal } from './ui/ProjectModal';
import '../pro.css';

type Language = 'es' | 'en';

const copy = {
  es: {
    role: 'Analista programador y desarrollador full stack',
    intro: 'Construyo software que se entiende, se usa y se puede mantener.',
    introBody: 'Trabajo entre producto, backend y frontend. Esta es una selección de proyectos, experiencia y herramientas que forman parte de mi práctica.',
    selectedWork: 'Proyectos seleccionados',
    selectedWorkBody: 'Aplicaciones, automatizaciones y sistemas que he construido o mantenido.',
    details: 'Ver proyecto',
    experience: 'Trayectoria',
    experienceBody: 'Experiencia profesional en equipos y proyectos de distintos tamaños.',
    stack: 'Herramientas',
    stackBody: 'Tecnologías que uso en el trabajo diario.',
    credentials: 'Credenciales',
    credentialsBody: 'Formación y certificaciones que acompañan la práctica.',
    contact: 'Contacto',
    contactBody: 'Email, GitHub y LinkedIn. Respondo yo.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    language: 'Idioma',
    rights: 'Sebastian Vargas Bermejo',
    viewCertificate: 'Abrir certificado',
  },
  en: {
    role: 'Software analyst and full stack developer',
    intro: 'I build software that makes sense, gets used, and stays maintainable.',
    introBody: 'I work across product, backend, and frontend. This is a selection of projects, experience, and tools that are part of my practice.',
    selectedWork: 'Selected projects',
    selectedWorkBody: 'Applications, automations, and systems I have built or maintained.',
    details: 'View project',
    experience: 'Experience',
    experienceBody: 'Professional work across teams and projects of different sizes.',
    stack: 'Tools',
    stackBody: 'Technologies I use in my day-to-day work.',
    credentials: 'Credentials',
    credentialsBody: 'Education and certifications that support the practice.',
    contact: 'Contact',
    contactBody: 'Email, GitHub, and LinkedIn. I reply myself.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    language: 'Language',
    rights: 'Sebastian Vargas Bermejo',
    viewCertificate: 'Open certificate',
  },
} as const;

const getProjectImage = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const neutralSparedriveCopy = {
  title: 'Sparedrive, gestión de inventario automotriz',
  type: 'Inventory system',
  thumbnail: 'spare1.png',
  shortDescription: {
    es: 'Sistema web para catálogo y control de repuestos automotrices',
    en: 'Web system for auto parts catalog and inventory control',
    pt: 'Sistema web para catálogo e controle de peças automotivas',
    it: 'Sistema web per catalogo e inventario di ricambi auto',
  },
  fullDescription: {
    es: 'Sistema web para administrar catálogo, inventario, usuarios y documentos de un negocio de repuestos. Desarrollado con Django, Python, JavaScript y CSS propio, con un panel de administración y datos sincronizados.',
    en: 'Web system for managing a parts catalog, inventory, users, and business documents. Built with Django, Python, JavaScript, and custom CSS, with an administration panel and synchronized data.',
    pt: 'Sistema web para administrar catálogo, inventário, usuários e documentos de um negócio de peças. Desenvolvido com Django, Python, JavaScript e CSS próprio, com painel de administração e dados sincronizados.',
    it: 'Sistema web per gestire catalogo, inventario, utenti e documenti di un’attività di ricambi. Sviluppato con Django, Python, JavaScript e CSS personalizzato, con pannello di amministrazione e dati sincronizzati.',
  },
  achievements: {
    es: 'Catálogo organizado\nDocumentos electrónicos\nControl de inventario y usuarios',
    en: 'Organized catalog\nElectronic documents\nInventory and user control',
    pt: 'Catálogo organizado\nDocumentos eletrônicos\nControle de inventário e usuários',
    it: 'Catalogo organizzato\nDocumenti elettronici\nControllo di inventario e utenti',
  },
} as const;

const normalizeProject = (project: Project): Project => project.id === 'sparedrive'
  ? { ...project, ...neutralSparedriveCopy }
  : project;

const cleanPeriod = (period: string) => period
  .replace(/[—–]/g, ' / ')
  .replace(/\s+/g, ' ')
  .trim();

const Portfolio = () => {
  const [language, setLanguage] = useState<Language>('es');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const t = copy[language];

  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode');
    const savedLanguage = localStorage.getItem('language');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = savedTheme === null ? systemDark : savedTheme === 'true';
    const initialLanguage = savedLanguage === 'en' ? 'en' : 'es';
    setIsDarkMode(dark);
    setLanguage(initialLanguage);
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.lang = initialLanguage;
  }, []);

  const toggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('darkMode', String(next));
  };

  const toggleLanguage = () => {
    const next = language === 'es' ? 'en' : 'es';
    setLanguage(next);
    document.documentElement.lang = next;
    localStorage.setItem('language', next);
  };

  const projectList = useMemo(() => projects.slice(0, 6).map(normalizeProject), []);

  return (
    <div className="portfolio-pro">
      <a className="skip-link" href="#main-content">{language === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>

      <header className="nav-edge page-shell">
        <a href="#inicio" className="wordmark" aria-label="Sebastian Vargas Bermejo">SVB</a>
        <div className="nav-utilities">
          <button type="button" className="utility-button" onClick={toggleLanguage} aria-label={`${t.language}: ${language === 'es' ? 'English' : 'Español'}`}>
            <Globe2 aria-hidden="true" size={16} />
            <span>{language === 'es' ? 'EN' : 'ES'}</span>
          </button>
          <button type="button" className="utility-button utility-button--icon" onClick={toggleTheme} aria-label={isDarkMode ? 'Use light mode' : 'Use dark mode'}>
            {isDarkMode ? <Sun aria-hidden="true" size={17} /> : <Moon aria-hidden="true" size={17} />}
          </button>
          <a className="nav-email" href="mailto:sebavarber@proton.me"><Mail aria-hidden="true" size={16} /><span>{t.email}</span><ArrowUpRight className="nav-email-arrow" aria-hidden="true" size={15} /></a>
        </div>
      </header>

      <main id="main-content">
        <section id="inicio" className="hero-marquee page-shell" aria-labelledby="hero-title">
          <p className="hero-role">{t.role}</p>
          <h1 id="hero-title"><span>Sebastian</span><span>Vargas Bermejo</span></h1>
        </section>

        <section className="intro-band page-shell" aria-label={language === 'es' ? 'Perfil' : 'Profile'}>
          <p className="intro-statement">{t.intro}</p>
          <div className="intro-detail">
            <p>{t.introBody}</p>
            <a className="text-link" href="https://github.com/Dratenkko" target="_blank" rel="noreferrer">
              {language === 'es' ? 'Perfil en GitHub' : 'GitHub profile'} <ExternalLink aria-hidden="true" size={15} />
            </a>
          </div>
        </section>

        <section id="proyectos" className="section-block page-shell">
          <header className="section-heading">
            <h2>{t.selectedWork}</h2>
            <p>{t.selectedWorkBody}</p>
          </header>
          <div className="project-grid">
            {projectList.map((project, index) => (
              <button
                type="button"
                className={`project-entry project-entry--${(index % 4) + 1}`}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                aria-label={`${t.details}: ${project.title}`}
              >
                <span className="project-media">
                  <img
                    src={getProjectImage(project.thumbnail)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width="960"
                    height="640"
                  />
                </span>
                <span className="project-caption">
                  <span className="project-meta">{project.type}</span>
                  <strong>{project.title}</strong>
                  <span className="project-description">{project.shortDescription[language]}</span>
                  <span className="project-action">{t.details} <ArrowUpRight aria-hidden="true" size={15} /></span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="experiencia" className="section-block section-block--paper-2">
          <div className="page-shell">
            <header className="section-heading section-heading--compact">
              <h2>{t.experience}</h2>
              <p>{t.experienceBody}</p>
            </header>
            <div className="experience-list">
              {experience.map((item) => (
                <article className="experience-row" key={`${item.company}-${item.role}`}>
                  <p className="experience-period">{cleanPeriod(item.period)}</p>
                  <div className="experience-copy">
                    <h3>{item.role}</h3>
                    <p className="experience-company">{item.company}</p>
                    <p>{item.description[language]}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="herramientas" className="section-block page-shell">
          <header className="section-heading section-heading--compact">
            <h2>{t.stack}</h2>
            <p>{t.stackBody}</p>
          </header>
          <ul className="tool-index" aria-label={t.stack}>
            {skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}
          </ul>
        </section>

        <section id="credenciales" className="section-block page-shell credentials-layout">
          <header className="section-heading section-heading--compact">
            <h2>{t.credentials}</h2>
            <p>{t.credentialsBody}</p>
          </header>
          <div className="credential-list">
            {certificates.map((certificate) => (
              <a key={certificate.id} href={certificate.fileUrl} className="credential-row" target="_blank" rel="noreferrer">
                <span>
                  <strong>{certificate.title[language]}</strong>
                  <small>{certificate.issuer[language]} / {certificate.date}</small>
                </span>
                <span className="credential-action">{t.viewCertificate} <ExternalLink aria-hidden="true" size={15} /></span>
              </a>
            ))}
          </div>
        </section>

        <section id="contacto" className="contact-section page-shell">
          <div className="contact-intro">
            <h2>{t.contact}</h2>
            <p>{t.contactBody}</p>
          </div>
          <div className="contact-links">
            <a href="mailto:sebavarber@proton.me"><span>{t.email}</span><strong>sebavarber@proton.me</strong><ArrowUpRight aria-hidden="true" size={17} /></a>
            <a href={contactInfo.linkedin} target="_blank" rel="noreferrer"><span>{t.linkedin}</span><strong>/in/svb404</strong><ExternalLink aria-hidden="true" size={17} /></a>
            <a href="https://github.com/Dratenkko" target="_blank" rel="noreferrer"><span>{t.github}</span><strong>@Dratenkko</strong><ExternalLink aria-hidden="true" size={17} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer page-shell">
        <span>© {new Date().getFullYear()} {t.rights}</span>
        <span>{language === 'es' ? 'Portafolio personal' : 'Personal portfolio'}</span>
      </footer>

      <AnimatePresence>{selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} language={language} />}</AnimatePresence>
    </div>
  );
};

export default Portfolio;
