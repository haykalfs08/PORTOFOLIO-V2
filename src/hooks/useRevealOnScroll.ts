import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './useMotion';

interface UseRevealOptions {
  once?: boolean;
}

export function useRevealOnScroll<T extends HTMLElement = HTMLElement>(
  threshold = 0.01,
  { once = false }: UseRevealOptions = {}
) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setIsVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) {
              observer.disconnect();
            }
          } else if (!once) {
            const rect = entry.boundingClientRect;
            // Reset only once safely offscreen so boundary edges never flicker
            if (rect.top > vh + 24 || rect.bottom < -24) {
              setIsVisible(false);
            }
          }
        }
      },
      { threshold, rootMargin: '0px 0px -12px 0px' }
    );

    observer.observe(el);

    const rafId = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= vh - 12 && rect.bottom >= 0) {
        setIsVisible(true);
        if (once) {
          observer.disconnect();
        }
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [threshold, once, reducedMotion]);

  return { ref, isVisible: reducedMotion ? true : isVisible };
}
