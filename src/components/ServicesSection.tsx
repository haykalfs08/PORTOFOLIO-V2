import { useRef } from 'react';
import {
  ArrowRight,
  Building2,
  Globe,
  LayoutDashboard,
  Package,
  PenTool,
} from 'lucide-react';
import { SERVICES_DATA, WORKFLOW_STEPS, type ServiceItem } from '../data/portfolioData';
import { useMagnetic, usePrefersReducedMotion } from '../hooks/useMotion';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { Interactive3DCard } from './Interactive3DCard';
import { KineticHeading } from './KineticHeading';
import { ScrollPlusAccent } from './ScrollPlusAccent';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const iconClass =
    'w-6 h-6 text-primary mb-4 block transition-transform duration-300 ease-editorial group-hover:scale-110 group-hover:-translate-y-0.5';
  switch (icon) {
    case 'business':
      return <Building2 className={iconClass} />;
    case 'web':
      return <Globe className={iconClass} />;
    case 'inventory_2':
      return <Package className={iconClass} />;
    case 'dashboard':
      return <LayoutDashboard className={iconClass} />;
    case 'design_services':
      return <PenTool className={iconClass} />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0);
  const magneticCtaRef = useMagnetic<HTMLAnchorElement>(80, 0.24);

  const revealClass = reducedMotion
    ? ''
    : isVisible
      ? 'scroll-stagger-item'
      : 'opacity-0 translate-y-[16px]';

  return (
    <section
      ref={ref}
      id="services"
      className="py-20 lg:py-28 bg-white/35 border-t border-white/60"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div
              className={`inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-2 ${revealClass}`}
              style={!reducedMotion && isVisible ? { animationDelay: '0ms' } : undefined}
            >
              <ScrollPlusAccent containerRef={ref} />
              <span>/ 04 SERVICES</span>
            </div>
            <KineticHeading
              text="Website Development Services"
              isVisible={isVisible}
              className="text-[30px] md:text-[38px] leading-[1.18] font-bold tracking-[-0.02em] text-on-surface"
              baseDelayMs={80}
              staggerMs={55}
            />
          </div>

          <div
            className={revealClass}
            style={!reducedMotion && isVisible ? { animationDelay: '160ms' } : undefined}
          >
            <a
              ref={magneticCtaRef}
              href="#contact"
              className="group btn-soft-glass inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-on-primary text-[12px] tracking-[0.06em] uppercase font-bold hover:bg-primary-container hover:scale-[1.03] shrink-0 whitespace-nowrap shadow-sm shadow-primary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              LET&apos;S BUILD YOUR WEBSITE
              <ArrowRight className="w-[18px] h-[18px] transition-transform duration-200 ease-editorial group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {SERVICES_DATA.map((service, idx) => (
            <div
              key={service.id}
              className={`${service.wide ? 'sm:col-span-2 lg:col-span-2' : ''} ${revealClass}`}
              style={!reducedMotion && isVisible ? { animationDelay: `${100 + idx * 80}ms` } : undefined}
            >
              <Interactive3DCard maxTiltDeg={5.5} liftPx={4} className="rounded-2xl h-full">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="group relative z-[1] w-full h-full text-left p-7 rounded-2xl glass-card cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <ServiceIcon icon={service.icon} />
                  <h3 className="text-[18px] font-bold text-on-surface mb-2">{service.title}</h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    {service.description}
                  </p>
                </button>
              </Interactive3DCard>
            </div>
          ))}
        </div>

        {/* Sleek Horizontal 6-Step Workflow Bar */}
        <div
          className={`p-7 md:p-9 rounded-2xl glass-surface ${revealClass}`}
          style={!reducedMotion && isVisible ? { animationDelay: '300ms' } : undefined}
        >
          <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-6">
            WORKFLOW
          </p>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {WORKFLOW_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className={`flex flex-col gap-1.5 ${revealClass}`}
                style={!reducedMotion && isVisible ? { animationDelay: `${360 + idx * 65}ms` } : undefined}
              >
                <span className="text-[11px] font-bold text-primary tabular-nums">
                  {item.step}
                </span>
                <span className="text-[14px] font-semibold text-on-surface">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
