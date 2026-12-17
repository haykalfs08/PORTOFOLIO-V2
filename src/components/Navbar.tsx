import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { useMagnetic, usePrefersReducedMotion } from '../hooks/useMotion';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const magneticCtaRef = useMagnetic<HTMLAnchorElement>(80, 0.24);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-header">
      <div className="flex justify-end md:justify-between items-center gap-8 max-w-7xl mx-auto px-6 lg:px-12 py-4 w-full">

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group relative text-[13px] pb-1.5 transition-colors duration-200 ease-editorial whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'font-medium text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : 'navbar-active-underline'}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-primary rounded-full"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-primary/50 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-editorial origin-center"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            ref={magneticCtaRef}
            href="#contact"
            className="btn-soft-glass inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary text-on-primary text-[11px] tracking-[0.12em] uppercase font-bold hover:bg-primary-container hover:scale-[1.03] shadow-sm shadow-primary/25 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            LET&apos;S TALK
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Toggle Menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="btn-soft-glass md:hidden inline-flex items-center justify-center p-2.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-primary"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden glass-surface px-6 pb-6 pt-2 border-t border-white/60"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    className={`py-2 text-[14px] transition-colors ${
                      isActive
                        ? 'text-primary font-semibold'
                        : 'font-medium text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
