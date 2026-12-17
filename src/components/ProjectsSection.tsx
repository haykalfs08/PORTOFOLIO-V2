import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  type ProjectActionLink,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMotion';
import { useScrollScrub } from '../hooks/useParallax';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { Interactive3DCard } from './Interactive3DCard';
import { KineticHeading } from './KineticHeading';
import { LaptopMockup } from './LaptopMockup';
import { ProjectModal } from './ProjectModal';
import { ScrollPlusAccent } from './ScrollPlusAccent';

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

interface ProjectShowcaseRowProps {
  project: ProjectItem;
  isReversed: boolean;
  onSelect: (project: ProjectItem) => void;
}

function ProjectShowcaseRow({ project, isReversed, onSelect }: ProjectShowcaseRowProps) {
  const reducedMotion = usePrefersReducedMotion();
  const { ref: rowRef, isVisible } = useRevealOnScroll<HTMLElement>(0.02);
  const mediaScrubRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const gallery =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : [project.imageUrl];
  const currentImage = gallery[activeSlide] ?? project.imageUrl;

  useScrollScrub(mediaScrubRef, {
    containerRef: rowRef,
    scale: [0.96, 1],
    translateY: [18, 0],
    startVh: 0.95,
    endVh: 0.45,
  });

  const revealClass = reducedMotion
    ? ''
    : isVisible
      ? 'scroll-stagger-item'
      : 'opacity-0 translate-y-[16px]';

  const revealStyle = (delayMs: number) =>
    !reducedMotion && isVisible ? { animationDelay: `${delayMs}ms` } : undefined;

  return (
    <article
      ref={rowRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
    >
      <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : ''}`}>
        <div
          className={revealClass}
          style={revealStyle(0)}
        >
          <div ref={mediaScrubRef}>
            <Interactive3DCard
              maxTiltDeg={4}
              liftPx={4}
              imageParallaxPx={5}
              className="rounded-2xl"
            >
              <button
                type="button"
                onClick={() => onSelect(project)}
                aria-label={`Inspect ${project.title} mockup`}
                className="group relative z-[1] block w-full text-left rounded-2xl overflow-hidden glass-card p-4 sm:p-5 lg:p-6 mockup-frame cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              >
                <LaptopMockup
                  src={currentImage}
                  alt={project.imageAlt}
                  title={project.title}
                  kicker={project.kicker}
                  imageFit={project.imageFit}
                  backdropClass={project.imageBackdropClass}
                  hoverZoom
                  enableParallax
                  overlay={
                    <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-on-surface/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 ease-editorial flex items-end justify-between p-4 sm:p-5 pointer-events-none">
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-secondary-fixed">
                          {project.categoryLabel}
                        </p>
                        <p className="text-[17px] sm:text-[18px] font-bold text-white leading-tight mt-0.5">
                          {project.title}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-white text-[12px] font-semibold shadow-md">
                        Lihat Detail
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
                      </span>
                    </div>
                  }
                />
              </button>
            </Interactive3DCard>

            {gallery.length > 1 && (
              <div className="mt-3 flex items-center justify-center gap-2">
                <button
                  type="button"
                  aria-label={`Previous ${project.title} screenshot`}
                  onClick={() =>
                    setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)
                  }
                  className="btn-soft-glass w-7 h-7 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:text-primary cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-chip">
                  {gallery.map((imgSrc, idx) => (
                    <button
                      key={imgSrc}
                      type="button"
                      aria-label={`Show ${project.title} screenshot ${idx + 1}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === activeSlide
                          ? 'w-5 bg-primary'
                          : 'w-1.5 bg-primary/30 hover:bg-primary/60'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label={`Next ${project.title} screenshot`}
                  onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                  className="btn-soft-glass w-7 h-7 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:text-primary cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div
        className={`lg:col-span-5 ${
          isReversed ? 'lg:order-1' : ''
        }`}
      >
        <div className="flex flex-col items-start">
          <span
            className={`text-[11px] font-bold tracking-[0.1em] uppercase text-primary mb-2 ${revealClass}`}
            style={revealStyle(100)}
          >
            {project.kicker}
          </span>
          <div className="mb-4">
            <KineticHeading
              text={project.title}
              as="h3"
              isVisible={isVisible}
              className="text-[26px] md:text-[30px] font-bold text-on-surface leading-[1.2]"
              baseDelayMs={140}
              staggerMs={45}
            />
          </div>

        <div
          className={`flex flex-wrap gap-2 mb-5 ${revealClass}`}
          style={revealStyle(260)}
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full glass-chip text-on-secondary-fixed text-[12px] font-semibold whitespace-nowrap"
            >
              {tag}
            </span>
          ))}
        </div>

        <p
          className={`text-[15px] leading-[26px] text-on-surface-variant ${
            project.highlights || project.actions ? 'mb-6' : ''
          } ${revealClass}`}
          style={revealStyle(340)}
        >
          {project.description}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <div
            className={`grid grid-cols-2 gap-3 w-full mb-7 text-[13px] font-medium text-on-surface-variant ${revealClass}`}
            style={revealStyle(410)}
          >
            {project.highlights.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-[18px] h-[18px] text-primary shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        )}

        {project.actions && project.actions.length > 0 && (
          <div
            className={`flex flex-wrap items-center gap-3 ${revealClass}`}
            style={revealStyle(470)}
          >
            {project.actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  action.variant === 'primary'
                    ? 'group/btn btn-soft-glass inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container hover:scale-[1.03] whitespace-nowrap shrink-0 shadow-sm shadow-primary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
                    : 'group/btn btn-soft-glass inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card text-primary text-[13px] font-semibold hover:bg-white/90 hover:scale-[1.03] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
                }
              >
                {action.label}
                <ActionIcon icon={action.icon} />
              </a>
            ))}
          </div>
        )}
        </div>
      </div>
    </article>
  );
}

interface HorizontalProjectGalleryProps {
  projects: ProjectItem[];
  onSelect: (project: ProjectItem) => void;
}

function HorizontalProjectGallery({ projects, onSelect }: HorizontalProjectGalleryProps) {
  const outerTrackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const reducedMotion = usePrefersReducedMotion();
  const { ref: galleryStickyRef, isVisible: galleryVisible } = useRevealOnScroll<HTMLDivElement>(0);

  const useStickyHorizontal = isDesktop && !reducedMotion;

  const galleryRevealClass = reducedMotion
    ? ''
    : galleryVisible
      ? 'scroll-stagger-item'
      : 'opacity-0 translate-y-[16px]';

  useEffect(() => {
    if (!useStickyHorizontal) {
      if (stripRef.current) stripRef.current.style.transform = 'none';
      return;
    }

    const outerEl = outerTrackRef.current;
    const viewportEl = viewportRef.current;
    const stripEl = stripRef.current;
    if (!outerEl || !viewportEl || !stripEl) return;

    let rafId = 0;
    let inRange = false;
    let targetProgress = 0;
    let currentProgress = 0;
    let initialized = false;
    let cachedMaxTranslate = Math.max(0, stripEl.scrollWidth - viewportEl.clientWidth);
    let cachedScrollable = Math.max(1, outerEl.offsetHeight - window.innerHeight);

    const recomputeBounds = () => {
      cachedMaxTranslate = Math.max(0, stripEl.scrollWidth - viewportEl.clientWidth);
      cachedScrollable = Math.max(1, outerEl.offsetHeight - window.innerHeight);
    };

    const updateHorizontalScroll = () => {
      rafId = 0;
      if (!inRange && initialized) return;

      const rect = outerEl.getBoundingClientRect();
      const stickyTop = 96;
      const passed = Math.max(0, Math.min(cachedScrollable, stickyTop - rect.top));
      targetProgress = passed / cachedScrollable;

      if (!initialized) {
        initialized = true;
        currentProgress = targetProgress;
      } else {
        currentProgress += (targetProgress - currentProgress) * 0.14;
      }

      const diff = Math.abs(targetProgress - currentProgress);
      if (diff < 0.0003) {
        currentProgress = targetProgress;
      }

      stripEl.style.transform = `translate3d(${(-currentProgress * cachedMaxTranslate).toFixed(2)}px, 0, 0)`;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${currentProgress.toFixed(4)})`;
      }

      if (diff >= 0.0003 && inRange) {
        rafId = window.requestAnimationFrame(updateHorizontalScroll);
      }
    };

    const schedule = () => {
      if (inRange && !rafId) {
        rafId = window.requestAnimationFrame(updateHorizontalScroll);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inRange = entry.isIntersecting;
          if (inRange) {
            schedule();
          }
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(outerEl);

    const resizeObserver = new ResizeObserver(() => {
      recomputeBounds();
      schedule();
    });
    resizeObserver.observe(viewportEl);
    resizeObserver.observe(stripEl);

    const handleResize = () => {
      recomputeBounds();
      schedule();
    };

    updateHorizontalScroll();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', handleResize);
    };
  }, [useStickyHorizontal, projects.length]);

  const scrollFallback = (dir: -1 | 1) => {
    viewportRef.current?.scrollBy({
      left: dir * 320,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div
      ref={outerTrackRef}
      className={`mt-24 pt-12 border-t border-white/60 ${
        useStickyHorizontal ? 'min-h-[170vh] relative' : ''
      }`}
    >
      <div
        ref={galleryStickyRef}
        className={useStickyHorizontal ? 'sticky top-24 py-4' : ''}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p
              className={`text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-1 ${galleryRevealClass}`}
            >
              HORIZONTAL PROJECT GALLERY
            </p>
            <KineticHeading
              text="Browse Works Side-by-Side"
              as="h3"
              isVisible={galleryVisible}
              className="text-[24px] md:text-[28px] font-bold text-on-surface"
              baseDelayMs={60}
              staggerMs={50}
            />
          </div>

          {useStickyHorizontal ? (
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                Scroll to glide
              </span>
              <div className="w-28 h-1 rounded-full bg-primary/15 overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="w-full h-full bg-primary origin-left"
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Scroll gallery left"
                onClick={() => scrollFallback(-1)}
                className="btn-soft-glass w-9 h-9 rounded-full glass-card flex items-center justify-center text-on-surface hover:text-primary hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll gallery right"
                onClick={() => scrollFallback(1)}
                className="btn-soft-glass w-9 h-9 rounded-full glass-card flex items-center justify-center text-on-surface hover:text-primary hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={viewportRef}
          className={
            useStickyHorizontal
              ? 'overflow-hidden py-2'
              : 'overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth'
          }
        >
          <div
            ref={stripRef}
            className="flex gap-6 w-max"
          >
            {projects.map((project, idx) => (
              <div
                key={`gallery-${project.id}`}
                className={`shrink-0 w-[315px] sm:w-[410px] snap-start ${galleryRevealClass}`}
                style={
                  !reducedMotion && galleryVisible
                    ? { animationDelay: `${80 + idx * 75}ms` }
                    : undefined
                }
              >
                <Interactive3DCard
                  maxTiltDeg={4.5}
                  liftPx={4}
                  imageParallaxPx={4}
                  className="rounded-2xl h-full"
                >
                  <button
                    type="button"
                    onClick={() => onSelect(project)}
                    className="group relative z-[1] w-full h-full text-left glass-card rounded-2xl p-4 sm:p-5 flex flex-col gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <LaptopMockup
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      title={project.title}
                      imageFit={project.imageFit}
                      backdropClass={project.imageBackdropClass}
                      compact
                      hoverZoom
                      enableParallax
                      overlay={
                        <div className="absolute inset-0 bg-gradient-to-t from-on-surface/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-editorial flex items-end justify-between p-3 pointer-events-none">
                          <span className="text-[12px] font-bold text-white truncate pr-2">
                            {project.title}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white shrink-0">
                            Lihat Detail
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
                          </span>
                        </div>
                      }
                    />
                    <div className="flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-primary">
                          {project.categoryLabel}
                        </span>
                        <span className="text-[10px] font-bold text-primary/80 tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <h4 className="text-[17px] font-bold text-on-surface mt-1">
                        {project.title}
                      </h4>
                      <p className="text-[13px] leading-[20px] text-on-surface-variant line-clamp-2 mt-1.5">
                        {project.architectureSummary}
                      </p>
                    </div>
                  </button>
                </Interactive3DCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { ref: headerRef, isVisible: headerVisible } = useRevealOnScroll<HTMLDivElement>(0.02);

  const visibleProjects =
    activeCategory === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === activeCategory);

  const headerReveal = reducedMotion
    ? ''
    : headerVisible
      ? 'scroll-stagger-item'
      : 'opacity-0 translate-y-[16px]';

  return (
    <section
      ref={sectionRef}
      id="works"
      className="py-20 lg:py-28 bg-white/35 border-t border-white/60"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 lg:mb-20"
        >
          <div>
            <div
              className={`inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-2 ${headerReveal}`}
              style={!reducedMotion && headerVisible ? { animationDelay: '0ms' } : undefined}
            >
              <ScrollPlusAccent containerRef={sectionRef} />
              <span>/ 03 PROJECTS</span>
            </div>
            <KineticHeading
              text="Real-World Projects Built"
              isVisible={headerVisible}
              className="text-[30px] md:text-[38px] leading-[1.18] font-bold tracking-[-0.02em] text-on-surface"
              baseDelayMs={80}
              staggerMs={55}
            />
          </div>

          {/* Interactive Filter Tabs with Animated Active Indicator */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-xl glass-surface self-start md:self-auto ${headerReveal}`}
            style={!reducedMotion && headerVisible ? { animationDelay: '120ms' } : undefined}
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-[12px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : 'projects-filter-pill'}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-white/90 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-24 lg:gap-32"
          >
            {visibleProjects.map((project, index) => {
              const isReversed =
                activeCategory === 'all' ? Boolean(project.reversed) : index % 2 === 1;
              return (
                <ProjectShowcaseRow
                  key={project.id}
                  project={project}
                  isReversed={isReversed}
                  onSelect={setSelectedProject}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>

        <HorizontalProjectGallery projects={PROJECTS_DATA} onSelect={setSelectedProject} />
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
