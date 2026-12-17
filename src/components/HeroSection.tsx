import { useEffect, useRef, useState } from 'react';
import { Code2, GitBranch, Palette } from 'lucide-react';
import {
  HERO_FOCUS_CARDS,
  HERO_PORTRAIT_ALT,
  HERO_PORTRAIT_URL,
  type FocusCardItem,
} from '../data/portfolioData';
import { useMotionTier, usePrefersReducedMotion } from '../hooks/useMotion';
import { useElementParallax, useScrollScrub } from '../hooks/useParallax';
import { Interactive3DCard } from './Interactive3DCard';
import { ResilientImage } from './ResilientImage';

function FocusIcon({ icon }: { icon: FocusCardItem['icon'] }) {
  switch (icon) {
    case 'palette':
      return <Palette className="w-5 h-5" />;
    case 'code':
      return <Code2 className="w-5 h-5" />;
    case 'account_tree':
      return <GitBranch className="w-5 h-5" />;
  }
}

const HERO_NAME_LINES = ['HAYKAL', 'FAJAR', 'SATRIANI'] as const;
const HERO_ROLES = [
  'UI/UX Designer',
  'Frontend Developer',
  'System Analyst',
] as const;

const CARD_FLOAT_TIMINGS = [
  { duration: '6.6s', delay: '0s' },
  { duration: '7.6s', delay: '0.8s' },
  { duration: '8.4s', delay: '1.5s' },
] as const;

function RoleTypewriter({ reducedMotion }: { reducedMotion: boolean }) {
  const [typedRole, setTypedRole] = useState<string>(HERO_ROLES[0]);

  useEffect(() => {
    if (reducedMotion) {
      setTypedRole(HERO_ROLES[0]);
      return;
    }

    let roleIdx = 0;
    let charIdx = HERO_ROLES[0].length;
    let isDeleting = true;
    let timeoutId = 0;

    const step = () => {
      const current = HERO_ROLES[roleIdx];
      if (isDeleting) {
        charIdx -= 1;
        setTypedRole(current.slice(0, Math.max(0, charIdx)));
        if (charIdx <= 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % HERO_ROLES.length;
          timeoutId = window.setTimeout(step, 240);
        } else {
          timeoutId = window.setTimeout(step, 42);
        }
      } else {
        charIdx += 1;
        setTypedRole(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          isDeleting = true;
          timeoutId = window.setTimeout(step, 1750);
        } else {
          timeoutId = window.setTimeout(step, 68);
        }
      }
    };

    timeoutId = window.setTimeout(step, 1600);
    return () => window.clearTimeout(timeoutId);
  }, [reducedMotion]);

  return (
    <span className="inline-flex items-center min-h-[26px] px-3 py-0.5 rounded-full glass-chip text-[11px] font-bold tracking-[0.06em] uppercase text-primary">
      <span>{typedRole}</span>
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block w-[2px] h-3.5 bg-primary animate-caret"
        />
      )}
    </span>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ringParallaxRef = useRef<HTMLDivElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const portraitTiltRef = useRef<HTMLDivElement>(null);
  const ringMouseRef = useRef<HTMLDivElement>(null);
  const line0ScrollRef = useRef<HTMLSpanElement>(null);
  const line1ScrollRef = useRef<HTMLSpanElement>(null);
  const line2ScrollRef = useRef<HTMLSpanElement>(null);
  const subtitleScrollRef = useRef<HTMLDivElement>(null);

  const reducedMotion = usePrefersReducedMotion();
  const { tier, hasFinePointer } = useMotionTier();
  const [headingVisible, setHeadingVisible] = useState(reducedMotion);

  // First-paint hero sequence + bidirectional replay when scrolling back to Hero
  useEffect(() => {
    if (reducedMotion) {
      setHeadingVisible(true);
      return;
    }

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    let timerId = 0;
    let firstMountReveal = true;

    const triggerReveal = () => {
      if (firstMountReveal) {
        firstMountReveal = false;
        window.clearTimeout(timerId);
        timerId = window.setTimeout(() => {
          setHeadingVisible(true);
        }, 60);
      } else {
        setHeadingVisible(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            triggerReveal();
          } else {
            const rect = entry.boundingClientRect;
            if (rect.bottom < -40 || rect.top > vh + 40) {
              firstMountReveal = false;
              window.clearTimeout(timerId);
              setHeadingVisible(false);
            }
          }
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(sectionEl);

    const rafId = window.requestAnimationFrame(() => {
      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= vh && rect.bottom >= 0) {
        triggerReveal();
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      observer.disconnect();
    };
  }, [reducedMotion]);

  // Foreground scroll parallax & kinetic typographic drift (background image remains 100% static)
  useElementParallax(ringParallaxRef, { containerRef: sectionRef, rangePx: -24 });
  useElementParallax(portraitParallaxRef, { containerRef: sectionRef, rangePx: -12 });
  useScrollScrub(line0ScrollRef, {
    containerRef: sectionRef,
    translateX: [0, -24],
    startVh: 0.04,
    endVh: -0.55,
  });
  useScrollScrub(line1ScrollRef, {
    containerRef: sectionRef,
    translateX: [0, 12],
    startVh: 0.04,
    endVh: -0.55,
  });
  useScrollScrub(line2ScrollRef, {
    containerRef: sectionRef,
    translateX: [0, 28],
    startVh: 0.04,
    endVh: -0.55,
  });
  useScrollScrub(subtitleScrollRef, {
    containerRef: sectionRef,
    translateY: [0, -18],
    startVh: 0.04,
    endVh: -0.55,
  });

  // Mouse-follow 3D tilt + opposing depth parallax on Hero portrait (desktop & fine-pointer tablet only)
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const portraitEl = portraitTiltRef.current;
    const haloEl = ringMouseRef.current;

    const enabled = !reducedMotion && hasFinePointer && tier !== 'mobile';

    if (!sectionEl || !portraitEl || !enabled) {
      if (portraitEl) portraitEl.style.transform = '';
      if (haloEl) haloEl.style.transform = '';
      return;
    }

    const intensity = tier === 'tablet' ? 0.55 : 1;
    const maxTiltDeg = 4.5 * intensity;
    const maxShiftPx = 10 * intensity;

    let rafId = 0;
    let inside = false;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      rafId = 0;
      const ease = inside ? 0.1 : 0.075;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      if (!inside && Math.abs(currentX) < 0.004 && Math.abs(currentY) < 0.004) {
        currentX = 0;
        currentY = 0;
        portraitEl.style.transform = '';
        if (haloEl) haloEl.style.transform = '';
        return;
      }

      const rx = (-currentY * maxTiltDeg).toFixed(2);
      const ry = (currentX * maxTiltDeg).toFixed(2);
      const px = (currentX * maxShiftPx).toFixed(2);
      const py = (currentY * maxShiftPx).toFixed(2);

      portraitEl.style.transform = `perspective(1100px) translate3d(${px}px, ${py}px, 0px) rotateX(${rx}deg) rotateY(${ry}deg)`;

      if (haloEl) {
        const hpx = (-currentX * maxShiftPx * 0.55).toFixed(2);
        const hpy = (-currentY * maxShiftPx * 0.55).toFixed(2);
        haloEl.style.transform = `translate3d(${hpx}px, ${hpy}px, 0px)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = sectionEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      inside = true;
      schedule();
    };

    const handleLeave = () => {
      inside = false;
      targetX = 0;
      targetY = 0;
      schedule();
    };

    sectionEl.addEventListener('pointermove', handleMove, { passive: true });
    sectionEl.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      sectionEl.removeEventListener('pointermove', handleMove);
      sectionEl.removeEventListener('pointerleave', handleLeave);
      portraitEl.style.transform = '';
      if (haloEl) haloEl.style.transform = '';
    };
  }, [reducedMotion, hasFinePointer, tier]);

  const revealClass = reducedMotion
    ? ''
    : headingVisible
      ? 'scroll-stagger-item'
      : 'opacity-0 translate-y-[16px]';

  const revealStyle = (delayMs: number) =>
    !reducedMotion && headingVisible ? { animationDelay: `${delayMs}ms` } : undefined;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden bg-surface-container-low/45 pt-4 pb-0 md:pt-6 lg:pt-6"
    >
      {/* Subtle hero edge wash over preserved static fixed background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white/10 via-transparent to-white/45"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start min-h-[460px] lg:min-h-[500px]">
          {/* Left Column: Intro & Masked Oversized Typography */}
          <div className="lg:col-span-4 flex flex-col items-start justify-start z-10 pt-2 lg:pt-4 pb-2 lg:pb-10">
            <div
              className={`flex flex-wrap items-center gap-2.5 mb-3 ${revealClass}`}
              style={revealStyle(0)}
            >
              <p className="text-[16px] font-semibold text-primary tracking-wide">
                Hello, I&apos;m
              </p>
              <RoleTypewriter reducedMotion={reducedMotion} />
            </div>

            <h1 className="text-[46px] md:text-[58px] xl:text-[64px] leading-[1.0] font-black text-on-surface tracking-[-0.03em] uppercase mb-6">
              {HERO_NAME_LINES.map((line, index) => {
                const lineScrollRef =
                  index === 0 ? line0ScrollRef : index === 1 ? line1ScrollRef : line2ScrollRef;
                return (
                  <span
                    key={line}
                    ref={lineScrollRef}
                    className="block"
                  >
                    <span className="block overflow-hidden py-[0.04em] -my-[0.04em]">
                      <span
                        className={`block ${
                          reducedMotion
                            ? ''
                            : headingVisible
                              ? 'hero-line-reveal'
                              : 'opacity-0 translate-y-[105%]'
                        }`}
                        style={revealStyle(140 + index * 120)}
                      >
                        {line}
                      </span>
                    </span>
                  </span>
                );
              })}
            </h1>

            <div ref={subtitleScrollRef}>
              <p
                className={`text-[12px] leading-[22px] tracking-[0.14em] uppercase font-normal text-on-surface-variant max-w-sm ${revealClass}`}
                style={revealStyle(420)}
              >
                An Information Systems undergraduate focused on UI/UX Design, Frontend Development,
                and System Solutions for businesses and communities.
              </p>
            </div>
          </div>

          {/* Center Column: 3D Floating & Mouse-Interactive Natural Portrait */}
          <div className="lg:col-span-4 relative flex justify-center items-end self-end -mt-6 lg:-mt-10">
            <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div ref={ringParallaxRef}>
                <div
                  ref={ringMouseRef}
                  aria-hidden="true"
                  className="w-[290px] h-[290px] md:w-[350px] md:h-[350px] rounded-full border border-white/75 bg-white/15 backdrop-blur-md shadow-[0_8px_32px_rgba(0,97,147,0.07)]"
                />
              </div>
            </div>

            <div
              ref={portraitParallaxRef}
              className="relative z-10 w-full max-w-[390px] mx-auto flex justify-center items-end"
            >
              <div
                ref={portraitTiltRef}
                className="w-full flex justify-center"
              >
                <div
                  className={`w-full flex justify-center ${
                    reducedMotion ? '' : 'animate-float-profile'
                  }`}
                >
                  <div
                    className={`w-full flex justify-center ${
                      reducedMotion
                        ? ''
                        : headingVisible
                          ? 'hero-portrait-reveal'
                          : 'opacity-0 translate-y-[26px] scale-95'
                    }`}
                    style={revealStyle(320)}
                  >
                    <ResilientImage
                      src={HERO_PORTRAIT_URL}
                      alt={HERO_PORTRAIT_ALT}
                      variant="portrait"
                      loading="eager"
                      fetchPriority="high"
                      width={1087}
                      height={1446}
                      className="w-auto max-w-full h-[420px] lg:h-[480px] mx-auto object-contain object-bottom portrait-fade-mask"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Staggered Independent Floating 3D Glass Cards */}
          <div className="lg:col-span-4 flex flex-col justify-start gap-4 z-10 pt-2 lg:pt-4 pb-8 lg:pb-12">
            {HERO_FOCUS_CARDS.map((card, index) => {
              const floatTiming = CARD_FLOAT_TIMINGS[index % CARD_FLOAT_TIMINGS.length];
              return (
                <div
                  key={card.id}
                  className={revealClass}
                  style={revealStyle(420 + index * 85)}
                >
                  <div
                    className={reducedMotion ? '' : 'animate-float-card'}
                    style={
                      reducedMotion
                        ? undefined
                        : {
                            animationDuration: floatTiming.duration,
                            animationDelay: floatTiming.delay,
                          }
                    }
                  >
                    <Interactive3DCard
                      maxTiltDeg={6}
                      liftPx={4}
                      className={`rounded-2xl ${card.offsetRight ? 'lg:translate-x-3' : ''}`}
                    >
                      <a
                        href={card.targetSection}
                        className="group glass-card glass-hero-focus rounded-2xl p-4 lg:p-5 flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-primary relative z-[1]"
                      >
                        <div className="w-11 h-11 rounded-xl bg-white/85 border border-white/95 text-primary flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300 ease-editorial group-hover:scale-105 group-hover:-translate-y-0.5">
                          <FocusIcon icon={card.icon} />
                        </div>
                        <div>
                          <h3 className="text-[15px] font-bold text-on-surface leading-snug">
                            {card.title}
                          </h3>
                          <p className="text-[13px] text-on-surface-variant leading-snug mt-0.5">
                            {card.subtitle}
                          </p>
                        </div>
                      </a>
                    </Interactive3DCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
