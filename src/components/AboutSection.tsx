import { useRef } from 'react';
import { ABOUT_METRICS, ABOUT_TAGS, type MetricItem } from '../data/portfolioData';
import { useCountUp, usePrefersReducedMotion } from '../hooks/useMotion';
import { useScrollScrub } from '../hooks/useParallax';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { KineticHeading } from './KineticHeading';
import { ScrollPlusAccent } from './ScrollPlusAccent';

const ABOUT_LEAD =
  'I am an Information Systems student who believes that technology is most meaningful when it actually solves real problems. My journey began out of curiosity about how digital systems can empower local businesses and communities.';

function MetricCounterCard({
  metric,
  idx,
  isVisible,
  revealClass,
  reducedMotion,
}: {
  metric: MetricItem;
  idx: number;
  isVisible: boolean;
  revealClass: string;
  reducedMotion: boolean;
}) {
  const numericMatch = metric.value.match(/\d+(\.\d+)?/);
  const rawNumber = numericMatch ? numericMatch[0] : '0';
  const decimalMatch = rawNumber.split('.')[1];
  const decimals = decimalMatch ? decimalMatch.length : 0;
  const scale = decimals > 0 ? Math.pow(10, decimals) : 1;
  const target = Math.round(parseFloat(rawNumber) * scale);
  const hasLeadingZero = decimals === 0 && rawNumber.startsWith('0');
  const suffix = numericMatch ? metric.value.slice(rawNumber.length) : '';
  const count = useCountUp(target, isVisible, 560);
  const formatted =
    decimals > 0
      ? `${(count / scale).toFixed(decimals)}${suffix}`
      : `${hasLeadingZero ? String(count).padStart(2, '0') : count}${suffix}`;

  return (
    <div
      className={`${
        idx === 0
          ? 'pr-4'
          : idx === 1
            ? 'px-4 border-l border-outline-variant/40'
            : 'pl-4 border-l border-outline-variant/40'
      } ${revealClass}`}
      style={!reducedMotion && isVisible ? { animationDelay: `${100 + idx * 90}ms` } : undefined}
    >
      <p className="text-[28px] md:text-[32px] font-extrabold text-primary leading-none tabular-nums">
        {formatted}
      </p>
      <p className="text-[13px] font-medium text-on-surface-variant mt-2">
        {metric.label}
      </p>
    </div>
  );
}

export function AboutSection() {
  const reducedMotion = usePrefersReducedMotion();
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0);
  const { ref: metricsRef, isVisible: metricsVisible } = useRevealOnScroll<HTMLDivElement>(0.05);
  const bentoRef = useRef<HTMLDivElement>(null);

  // Scroll-scrubbed Bento arrival (background stays static)
  useScrollScrub(bentoRef, {
    containerRef: ref,
    scale: [0.97, 1],
    translateY: [14, 0],
    startVh: 0.96,
    endVh: 0.45,
  });

  const revealClass = reducedMotion
    ? ''
    : isVisible
      ? 'scroll-stagger-item'
      : 'opacity-0 translate-y-[16px]';

  const metricsRevealClass = reducedMotion
    ? ''
    : metricsVisible
      ? 'scroll-stagger-item'
      : 'opacity-0 translate-y-[16px]';

  return (
    <section
      ref={ref}
      id="about"
      className="py-20 lg:py-28 bg-white/35 border-t border-white/60"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div
          ref={bentoRef}
          className="glass-surface rounded-2xl p-8 md:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <div
                className={`inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-3 ${revealClass}`}
                style={!reducedMotion && isVisible ? { animationDelay: '0ms' } : undefined}
              >
                <ScrollPlusAccent containerRef={ref} />
                <span>/ 01 ABOUT</span>
              </div>

              <div className="mb-10">
                <KineticHeading
                  text="A Student Thinking in Systems, Designing with Purpose."
                  isVisible={isVisible}
                  className="text-[30px] md:text-[38px] leading-[1.18] font-bold tracking-[-0.02em] text-on-surface [text-wrap:balance]"
                  baseDelayMs={80}
                  staggerMs={55}
                />
              </div>

              {/* Minimalist Metric Strip with Count-Up from 0 */}
              <div
                ref={metricsRef}
                className="grid grid-cols-3 pt-7 border-t border-outline-variant/40"
              >
                {ABOUT_METRICS.map((metric, idx) => (
                  <MetricCounterCard
                    key={metric.label}
                    metric={metric}
                    idx={idx}
                    isVisible={metricsVisible}
                    revealClass={metricsRevealClass}
                    reducedMotion={reducedMotion}
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5">
              <p
                className={`text-[17px] leading-[28px] font-medium text-on-surface ${revealClass}`}
                style={!reducedMotion && isVisible ? { animationDelay: '160ms' } : undefined}
              >
                {ABOUT_LEAD}
              </p>
              <p
                className={`text-[15px] leading-[26px] text-on-surface-variant ${revealClass}`}
                style={!reducedMotion && isVisible ? { animationDelay: '260ms' } : undefined}
              >
                With a background in system analysis and an interest in UI/UX and frontend
                development, I approach every project with a structured method — understanding the
                problem first, then designing an intuitive and impactful solution.
              </p>
              <p
                className={`text-[15px] leading-[26px] text-on-surface-variant ${revealClass}`}
                style={!reducedMotion && isVisible ? { animationDelay: '340ms' } : undefined}
              >
                I believe in the value of learning through doing. Every project is an opportunity to
                grow, experiment, and make a meaningful contribution to those around me.
              </p>

              <div
                className={`flex flex-wrap gap-2.5 pt-4 ${revealClass}`}
                style={!reducedMotion && isVisible ? { animationDelay: '410ms' } : undefined}
              >
                {ABOUT_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block px-3.5 py-1.5 rounded-full glass-chip text-on-secondary-fixed text-[12px] font-semibold hover:bg-secondary-fixed/70 hover:-translate-y-0.5 transition-all duration-200 ease-editorial whitespace-nowrap"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
