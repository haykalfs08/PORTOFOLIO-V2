/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SectionTransition } from './components/SectionTransition';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { usePrefersReducedMotion } from './hooks/useMotion';

const TRACKED_SECTIONS = ['home', 'about', 'works', 'services'] as const;

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [prefilledSubject, setPrefilledSubject] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.88,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const anchorEase = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      const el = document.querySelector<HTMLElement>(hash);
      if (!el) return;

      e.preventDefault();
      if (hash === '#home') {
        lenis.scrollTo(0, { duration: 1.05, easing: anchorEase });
      } else {
        lenis.scrollTo(el, { offset: -64, duration: 1.05, easing: anchorEase });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const elements = TRACKED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectService = useCallback((serviceTitle: string) => {
    setPrefilledSubject(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(contactEl, { offset: -64 });
      } else {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const handleClearPrefill = useCallback(() => {
    setPrefilledSubject(null);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col text-on-surface">
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-surface"
      >
        <img
          src="/assets/aistudio/background_cf8bff9d.webp"
          alt=""
          className="w-full h-full object-cover object-center opacity-95"
        />
      </div>

      <Navbar activeSection={activeSection} />

      <main className="flex-1">
        <HeroSection />
        <SectionTransition>
          <AboutSection />
        </SectionTransition>
        <SectionTransition>
          <SkillsSection />
        </SectionTransition>
        <SectionTransition>
          <ProjectsSection />
        </SectionTransition>
        <SectionTransition>
          <ServicesSection onSelectService={handleSelectService} />
        </SectionTransition>
        <SectionTransition>
          <ContactSection
            prefilledSubject={prefilledSubject}
            onClearPrefill={handleClearPrefill}
          />
        </SectionTransition>
      </main>

      <Footer />
    </div>
  );
}
