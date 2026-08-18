import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { type Project } from '../../data/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const getAssetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  language: string;
}

export const ProjectModal = ({ project, onClose, language }: ProjectModalProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isEnglish = language === 'en';

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    modalRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>('a[href], button, video[controls], [tabindex]:not([tabindex="-1"])');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [onClose]);

  useEffect(() => {
    if (!emblaApi) return;
    const updateIndex = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on('select', updateIndex);
    updateIndex();
    return () => {
      emblaApi.off('select', updateIndex);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const localizedDescription = project.fullDescription[language as keyof typeof project.fullDescription];
  const localizedAchievements = project.achievements[language as keyof typeof project.achievements];

  return (
    <motion.div
      className="project-dialog-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0.12 : 0.22 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={modalRef}
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
        transition={{ duration: reducedMotion ? 0.12 : 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        <header className="project-dialog__header">
          <div>
            <h2 id="project-modal-title">{project.title}</h2>
            <p className="project-dialog__meta">{project.company} / {project.period.replace(/[—–]/g, ' / ')}</p>
          </div>
          <button type="button" className="project-dialog__close" onClick={onClose} aria-label={isEnglish ? 'Close project' : 'Cerrar proyecto'}>
            <X aria-hidden="true" size={20} />
          </button>
        </header>

        <div className="project-dialog__body">
          {project.videoUrl && (
            <video className="project-dialog__video" controls controlsList="nodownload" preload="metadata" poster={getAssetUrl(project.thumbnail)}>
              <source src={getAssetUrl(project.videoUrl)} type="video/mp4" />
              {isEnglish ? 'Your browser does not support video.' : 'Tu navegador no admite video.'}
            </video>
          )}

          <section className="project-dialog__section">
            <h3>{project.role}</h3>
            <p>{localizedDescription}</p>
          </section>

          <section className="project-dialog__section">
            <h3>{isEnglish ? 'Technologies' : 'Tecnologías'}</h3>
            <ul className="technology-list">
              {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </section>

          <section className="project-dialog__section">
            <h3>{isEnglish ? 'Work completed' : 'Trabajo realizado'}</h3>
            <p>{localizedAchievements}</p>
          </section>

          {project.images.length > 0 && (
            <section className="project-dialog__section" aria-labelledby="gallery-title">
              <h3 id="gallery-title">{isEnglish ? 'Project images' : 'Imágenes del proyecto'}</h3>
              <div ref={emblaRef} className="project-dialog__carousel">
                <div className="project-dialog__track">
                  {project.images.map((image) => (
                    <figure className="project-dialog__slide" key={image.url}>
                      <img
                        className="project-dialog__image"
                        src={getAssetUrl(image.url)}
                        alt={image.caption[language as keyof typeof image.caption]}
                        loading="lazy"
                        decoding="async"
                        width="1280"
                        height="800"
                      />
                      <figcaption className="gallery-caption">{image.caption[language as keyof typeof image.caption]}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              {project.images.length > 1 && (
                <div className="gallery-footer">
                  <span className="gallery-count">{selectedIndex + 1} / {project.images.length}</span>
                  <div className="gallery-controls">
                    <button type="button" className="gallery-control" onClick={scrollPrev} aria-label={isEnglish ? 'Previous image' : 'Imagen anterior'}>
                      <ChevronLeft aria-hidden="true" size={18} /><span>{isEnglish ? 'Previous' : 'Anterior'}</span>
                    </button>
                    <button type="button" className="gallery-control" onClick={scrollNext} aria-label={isEnglish ? 'Next image' : 'Imagen siguiente'}>
                      <span>{isEnglish ? 'Next' : 'Siguiente'}</span><ChevronRight aria-hidden="true" size={18} />
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
