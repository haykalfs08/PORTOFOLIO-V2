import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  Layers,
  Target,
  UserCheck,
  Wrench,
  X,
} from 'lucide-react';
import type { ProjectActionLink, ProjectItem } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { LaptopMockup } from './LaptopMockup';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function ActionIcon({ icon }: { icon: ProjectActionLink['icon'] }) {
  const cls =
    'w-[18px] h-[18px] transition-transform duration-200 ease-editorial group-hover/btn:translate-x-0.5';
  switch (icon) {
    case 'download':
      return <Download className={cls} />;
    case 'open_in_new':
      return <ExternalLink className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
  }
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  const gallery =
    project?.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : project
        ? [project.imageUrl]
        : [];
  const currentImage = gallery[activeSlide] ?? project?.imageUrl ?? '';

  const modalContent = (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-on-surface/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            data-lenis-prevent
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl glass-card shadow-2xl p-6 sm:p-8 lg:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-1.5">
                  {project.kicker}
                </p>
                <h3
                  id="project-modal-title"
                  className="text-[24px] sm:text-[28px] font-bold text-on-surface"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="btn-soft-glass w-10 h-10 rounded-full bg-white/75 border border-white/90 text-on-surface-variant hover:text-primary hover:bg-white hover:scale-105 flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden glass-surface p-4 sm:p-5 mb-7">
              <LaptopMockup
                src={currentImage}
                alt={project.imageAlt}
                title={project.title}
                kicker={project.kicker}
                imageFit={project.imageFit}
                backdropClass={project.imageBackdropClass}
                loading="eager"
              />

              {gallery.length > 1 && (
                <div
                  className={`mt-2.5 grid gap-2 ${
                    gallery.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                  }`}
                >
                  {gallery.map((imgSrc, idx) => (
                    <button
                      key={imgSrc}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View ${project.title} screenshot ${idx + 1}`}
                      className={`relative aspect-[16/9] rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                        idx === activeSlide
                          ? 'border-primary ring-2 ring-primary/20'
                          : 'border-white/70 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${project.title} screen ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full ${
                          project.imageFit === 'contain'
                            ? `object-contain ${project.imageBackdropClass ?? 'bg-white/90'}`
                            : 'object-cover'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full glass-chip text-on-secondary-fixed text-[12px] font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-[15px] leading-[26px] text-on-surface-variant mb-5">
              {project.description}
            </p>

            <div className="p-5 rounded-xl glass-surface mb-6">
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-1.5">
                System Architecture &amp; Approach
              </p>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                {project.architectureSummary}
              </p>
            </div>

            {project.caseStudy && (
              <div className="flex flex-col gap-4 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl glass-surface">
                    <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-1.5">
                      <UserCheck className="w-4 h-4 shrink-0" />
                      <span>Role &amp; Contribution · {project.caseStudy.semester}</span>
                    </div>
                    <p className="text-[13px] font-bold text-on-surface mb-1">
                      {project.caseStudy.role}
                    </p>
                    <p className="text-[13px] leading-[21px] text-on-surface-variant">
                      {project.caseStudy.roleSummary}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl glass-surface flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-1.5">
                        <Wrench className="w-4 h-4 shrink-0" />
                        <span>Tech Stack &amp; Method</span>
                      </div>
                      <p className="text-[13px] leading-[21px] text-on-surface-variant">
                        {project.caseStudy.techAndMethod}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-outline-variant/30 text-[12px] font-semibold text-primary">
                      Status: {project.caseStudy.status}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl glass-surface">
                    <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-1.5">
                      <Layers className="w-4 h-4 shrink-0" />
                      <span>Problem &amp; Urgency</span>
                    </div>
                    <p className="text-[13px] leading-[21px] text-on-surface-variant">
                      {project.caseStudy.problemUrgency}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl glass-surface">
                    <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-1.5">
                      <Target className="w-4 h-4 shrink-0" />
                      <span>Why It Was Built</span>
                    </div>
                    <p className="text-[13px] leading-[21px] text-on-surface-variant">
                      {project.caseStudy.whyBuilt}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl glass-surface">
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-2.5">
                    Development Process
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.caseStudy.processSteps.map((step, idx) => (
                      <div key={step} className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-chip text-[12px] font-semibold text-on-surface">
                          <span className="text-primary font-bold">0{idx + 1}</span>
                          {step}
                        </span>
                        {idx < project.caseStudy!.processSteps.length - 1 && (
                          <ChevronRight className="w-3.5 h-3.5 text-primary/60 shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>

                  {project.caseStudy.evaluation && (
                    <div className="mt-3 pt-3 border-t border-outline-variant/30 text-[13px] leading-[21px] text-on-surface-variant">
                      <span className="font-bold text-on-surface">Evaluation &amp; Testing: </span>
                      {project.caseStudy.evaluation}
                    </div>
                  )}
                </div>
              </div>
            )}

            {project.highlights && project.highlights.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 text-[13px] font-medium text-on-surface-variant">
                {project.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="w-[18px] h-[18px] text-primary shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/30">
              <div className="flex flex-wrap items-center gap-3">
                {project.actions?.map((action) => (
                  <a
                    key={action.label}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      action.variant === 'primary'
                        ? 'group/btn btn-soft-glass inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container hover:scale-[1.03] whitespace-nowrap'
                        : 'group/btn btn-soft-glass inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-container-low text-primary border border-secondary-fixed text-[13px] font-semibold hover:bg-secondary-fixed/50 hover:scale-[1.03] whitespace-nowrap'
                    }
                  >
                    {action.label}
                    <ActionIcon icon={action.icon} />
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="btn-soft-glass px-5 py-2.5 rounded-lg text-[13px] font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
}
