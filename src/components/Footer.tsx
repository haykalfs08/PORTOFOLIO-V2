import { usePrefersReducedMotion } from '../hooks/useMotion';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home', active: true },
  { href: '#about', label: 'About Me', active: false },
  { href: '#works', label: 'Works', active: false },
  { href: '#services', label: 'Services', active: false },
  { href: '#contact', label: 'Contact', active: false },
] as const;

export function Footer() {
  const reducedMotion = usePrefersReducedMotion();
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.02);

  const revealClass = reducedMotion
    ? ''
    : isVisible
      ? 'scroll-stagger-item'
      : 'opacity-0 translate-y-[16px]';

  return (
    <footer
      ref={ref}
      className="w-full bg-white/88 border-t border-white/80"
    >
      <div
        className={`flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-6 lg:px-12 py-10 w-full gap-6 ${revealClass}`}
      >
        <div className="flex flex-col items-center md:items-start">
          <span className="text-[18px] font-bold text-on-surface">Haykal Fajar Satriani</span>
          <span className="text-[13px] text-on-surface-variant mt-0.5">
            Information Systems · UI/UX · Frontend
          </span>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-7">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-[13px] pb-0.5 transition-all duration-200 ease-editorial whitespace-nowrap hover:-translate-y-0.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:ease-editorial ${
                link.active
                  ? 'text-primary font-semibold hover:text-primary-container'
                  : 'font-medium text-on-surface-variant hover:text-primary'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-[13px] text-on-surface-variant">© 2025 Portfolio. All rights reserved.</p>
      </div>
    </footer>
  );
}
