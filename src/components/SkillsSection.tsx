import { Code2, Database, GitBranch, Lightbulb, Palette } from 'lucide-react';
import { SKILLS_DATA, type SkillCardItem } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { Interactive3DCard } from './Interactive3DCard';
import { KineticHeading } from './KineticHeading';
import { ScrollPlusAccent } from './ScrollPlusAccent';

function SkillIcon({ icon, featured }: { icon: SkillCardItem['icon']; featured?: boolean }) {
  const iconClass = featured ? 'w-6 h-6' : 'w-5 h-5';
  switch (icon) {
    case 'code':
      return <Code2 className={iconClass} />;
    case 'palette':
      return <Palette className={iconClass} />;
    case 'account_tree':
      return <GitBranch className={iconClass} />;
    case 'database':
      return <Database className={iconClass} />;
    case 'lightbulb':
      return <Lightbulb className={iconClass} />;
  }
}

export function SkillsSection() {
  const reducedMotion = usePrefersReducedMotion();
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0);

  const revealClass = reducedMotion
    ? ''
    : isVisible
      ? 'scroll-stagger-item'
      : 'opacity-0 translate-y-[16px]';

  return (
    <section
      ref={ref}
      id="skills"
      className="py-20 lg:py-28 bg-surface/25 border-t border-white/50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div
              className={`inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-2 ${revealClass}`}
              style={!reducedMotion && isVisible ? { animationDelay: '0ms' } : undefined}
            >
              <ScrollPlusAccent containerRef={ref} />
              <span>/ 02 SKILLS &amp; EXPERTISE</span>
            </div>
            <KineticHeading
              text="Skills & Main Focus."
              isVisible={isVisible}
              className="text-[30px] md:text-[38px] leading-[1.18] font-bold tracking-[-0.02em] text-on-surface"
              baseDelayMs={80}
              staggerMs={55}
            />
          </div>

          <p
            className={`max-w-md text-[14px] leading-[22px] text-on-surface-variant ${revealClass}`}
            style={!reducedMotion && isVisible ? { animationDelay: '140ms' } : undefined}
          >
            Primary focus on <span className="font-semibold text-on-surface">Frontend Development</span>{' '}
            and <span className="font-semibold text-on-surface">UI/UX Design</span>, supported by
            System Analysis and Digital Product Development.
          </p>
        </div>

        {/* Responsive Hierarchy:
            - Mobile: 1 column
            - Tablet (md): 2 primary cards -> 1 full-width supporting card -> 2 complementary cards
            - Desktop (lg): 2 dominant primary cards (3+3) -> 3 supporting & complementary cards (2+2+2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SKILLS_DATA.map((skill, idx) => {
            const isPrimary = skill.tier === 'primary';
            const isSupporting = skill.tier === 'supporting';

            const spanClass = isPrimary
              ? 'md:col-span-1 lg:col-span-3'
              : isSupporting
                ? 'md:col-span-2 lg:col-span-2'
                : 'md:col-span-1 lg:col-span-2';

            return (
              <div
                key={skill.id}
                className={`${spanClass} ${revealClass}`}
                style={
                  !reducedMotion && isVisible
                    ? { animationDelay: `${120 + idx * 85}ms` }
                    : undefined
                }
              >
                <Interactive3DCard
                  maxTiltDeg={isPrimary ? 5 : 4.5}
                  liftPx={isPrimary ? 5 : 3}
                  className="rounded-2xl h-full"
                >
                  <div
                    className={`group ${
                      isPrimary ? 'p-8 lg:p-9' : 'p-7'
                    } glass-card glass-card-hover rounded-2xl flex flex-col h-full relative z-[1] ${
                      isPrimary ? 'border-white/95 shadow-md shadow-primary/5' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div
                        className={`${
                          isPrimary ? 'w-12 h-12' : 'w-10 h-10'
                        } rounded-xl bg-white/85 border border-white/95 text-primary flex items-center justify-center shadow-xs transition-transform duration-300 ease-editorial group-hover:scale-110 group-hover:-translate-y-0.5 shrink-0`}
                      >
                        <SkillIcon icon={skill.icon} featured={isPrimary} />
                      </div>

                      <span
                        className={`text-[10px] font-bold tracking-[0.12em] uppercase pt-1 ${
                          isPrimary
                            ? 'text-primary'
                            : isSupporting
                              ? 'text-secondary'
                              : 'text-on-surface-variant/80'
                        }`}
                      >
                        {skill.tierLabel}
                      </span>
                    </div>

                    <h3
                      className={`${
                        isPrimary ? 'text-[21px] lg:text-[22px] mb-2.5' : 'text-[18px] mb-2'
                      } font-bold text-on-surface tracking-[-0.01em]`}
                    >
                      {skill.title}
                    </h3>

                    <p
                      className={`text-[14px] leading-[23px] text-on-surface-variant flex-grow ${
                        isPrimary ? 'mb-7 max-w-lg' : 'mb-6'
                      }`}
                    >
                      {skill.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/60">
                      {skill.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`${
                            isPrimary
                              ? 'px-3 py-1 text-[12px] text-on-secondary-fixed'
                              : 'px-2.5 py-1 text-[11px] text-on-surface-variant'
                          } rounded-full glass-chip font-semibold whitespace-nowrap transition-colors duration-200 group-hover:border-primary-fixed`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Interactive3DCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
