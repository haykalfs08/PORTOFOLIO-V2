import { useEffect, useRef, useState, type RefObject } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return reduced;
}

export type MotionTier = 'desktop' | 'tablet' | 'mobile';

export function useMotionTier(): {
  tier: MotionTier;
  hasFinePointer: boolean;
  isTouchDevice: boolean;
} {
  const [state, setState] = useState<{
    tier: MotionTier;
    hasFinePointer: boolean;
    isTouchDevice: boolean;
  }>(() => {
    if (typeof window === 'undefined') {
      return { tier: 'desktop', hasFinePointer: true, isTouchDevice: false };
    }
    const w = window.innerWidth;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const tier: MotionTier = w >= 1024 ? 'desktop' : w >= 768 ? 'tablet' : 'mobile';
    return { tier, hasFinePointer: fine, isTouchDevice: !fine };
  });

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqTablet = window.matchMedia('(min-width: 768px)');
    const mqFine = window.matchMedia('(pointer: fine)');

    const sync = () => {
      const tier: MotionTier = mqDesktop.matches
        ? 'desktop'
        : mqTablet.matches
          ? 'tablet'
          : 'mobile';
      const fine = mqFine.matches;
      setState({ tier, hasFinePointer: fine, isTouchDevice: !fine });
    };

    sync();
    mqDesktop.addEventListener('change', sync);
    mqTablet.addEventListener('change', sync);
    mqFine.addEventListener('change', sync);
    return () => {
      mqDesktop.removeEventListener('change', sync);
      mqTablet.removeEventListener('change', sync);
      mqFine.removeEventListener('change', sync);
    };
  }, []);

  return state;
}

export function useIsDesktop(): boolean {
  const { tier } = useMotionTier();
  return tier !== 'mobile';
}

export function useCountUp(
  target: number,
  isActive: boolean,
  durationMs = 560
): number {
  const reducedMotion = usePrefersReducedMotion();
  const [value, setValue] = useState<number>(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }
    if (!isActive) {
      setValue(0);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, isActive, durationMs, reducedMotion]);

  return reducedMotion ? target : value;
}

export function useMagnetic<T extends HTMLElement = HTMLElement>(
  radiusPx = 80,
  strength = 0.24
) {
  const reducedMotion = usePrefersReducedMotion();
  const { tier, hasFinePointer } = useMotionTier();
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    const enabled = !reducedMotion && hasFinePointer && tier !== 'mobile';

    if (!el || !enabled) {
      if (el) {
        el.style.transform = '';
        el.style.transition = '';
      }
      return;
    }

    const effectiveStrength = tier === 'tablet' ? strength * 0.55 : strength;
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let active = false;

    const animate = () => {
      rafId = 0;
      const ease = active ? 0.16 : 0.11;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      if (!active && Math.abs(currentX) < 0.05 && Math.abs(currentY) < 0.05) {
        currentX = 0;
        currentY = 0;
        el.style.transform = 'translate3d(0px, 0px, 0px)';
        return;
      }

      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0px)`;
      rafId = window.requestAnimationFrame(animate);
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      // Measure distance from button bounding edges so wide CTAs still pull across an 80px halo
      const edgeDx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
      const edgeDy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
      const edgeDist = Math.hypot(edgeDx, edgeDy);

      if (edgeDist <= radiusPx) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const falloff = 1 - (edgeDist / radiusPx) * 0.45;
        targetX = Math.max(-14, Math.min(14, dx * effectiveStrength * falloff));
        targetY = Math.max(-10, Math.min(10, dy * effectiveStrength * falloff));
        active = true;
        schedule();
      } else if (active || targetX !== 0 || targetY !== 0) {
        active = false;
        targetX = 0;
        targetY = 0;
        schedule();
      }
    };

    const handleLeave = () => {
      active = false;
      targetX = 0;
      targetY = 0;
      schedule();
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      el.style.transform = '';
    };
  }, [radiusPx, strength, reducedMotion]);

  return ref;
}

export function useScrollLineProgress(
  containerRef: RefObject<HTMLElement | null>,
  lineRef: RefObject<HTMLElement | null>,
  onProgress?: (progress: number) => void
) {
  const reducedMotion = usePrefersReducedMotion();
  const cbRef = useRef(onProgress);
  cbRef.current = onProgress;

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    if (reducedMotion) {
      line.style.transform = 'scaleY(1)';
      cbRef.current?.(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.78;
      const end = vh * 0.25;
      const total = Math.max(1, rect.height + (start - end));
      const progress = Math.max(0, Math.min(1, (start - rect.top) / total));

      line.style.transform = `scaleY(${progress.toFixed(4)})`;
      cbRef.current?.(progress);
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [containerRef, lineRef, reducedMotion]);
}
