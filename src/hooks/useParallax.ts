import { useEffect, type RefObject } from 'react';

interface ScrollTask {
  isActive: () => boolean;
  read: () => void;
  /** Runs transform writes and returns true while still damping toward target */
  write: () => boolean;
}

const scrollTasks = new Set<ScrollTask>();
let sharedRafId = 0;
let listenersAttached = false;
let cachedMobileAmp =
  typeof window !== 'undefined' && window.innerWidth < 768 ? 0.45 : 1;

function updateViewportMetrics() {
  cachedMobileAmp = window.innerWidth < 768 ? 0.45 : 1;
  scheduleSharedScroll();
}

function flushScrollTasks() {
  sharedRafId = 0;
  // Batch all DOM geometry reads ONLY for active/visible tasks BEFORE any writes
  const activeTasks: ScrollTask[] = [];
  scrollTasks.forEach((task) => {
    if (task.isActive()) {
      task.read();
      activeTasks.push(task);
    }
  });

  let needsMoreFrames = false;
  for (let i = 0; i < activeTasks.length; i++) {
    if (activeTasks[i].write()) {
      needsMoreFrames = true;
    }
  }

  if (needsMoreFrames) {
    scheduleSharedScroll();
  }
}

function scheduleSharedScroll() {
  if (!sharedRafId) {
    sharedRafId = window.requestAnimationFrame(flushScrollTasks);
  }
}

function registerScrollTask(task: ScrollTask) {
  scrollTasks.add(task);
  if (!listenersAttached) {
    listenersAttached = true;
    cachedMobileAmp = window.innerWidth < 768 ? 0.45 : 1;
    window.addEventListener('scroll', scheduleSharedScroll, { passive: true });
    window.addEventListener('resize', updateViewportMetrics, { passive: true });
  }

  if (task.isActive()) {
    task.read();
    if (task.write()) {
      scheduleSharedScroll();
    }
  }

  return () => {
    scrollTasks.delete(task);
    if (scrollTasks.size === 0 && listenersAttached) {
      listenersAttached = false;
      if (sharedRafId) {
        window.cancelAnimationFrame(sharedRafId);
        sharedRafId = 0;
      }
      window.removeEventListener('scroll', scheduleSharedScroll);
      window.removeEventListener('resize', updateViewportMetrics);
    }
  };
}

interface PageParallaxOptions {
  /** Maximum vertical travel as a fraction of viewport height (default: 0.14 = ±7vh) */
  travelVh?: number;
}

/**
 * Applies smooth, GPU-composited vertical parallax to a full-bleed fixed background layer
 * using a shared read-then-write rAF batch.
 */
export function usePageParallax(
  ref: RefObject<HTMLElement | null>,
  { travelVh = 0.14 }: PageParallaxOptions = {}
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      el.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    let targetOffsetPx = 0;
    let currentOffsetPx = 0;
    let initialized = false;

    const unregister = registerScrollTask({
      isActive: () => true,
      read: () => {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        targetOffsetPx = (0.5 - progress) * travelVh * window.innerHeight;
      },
      write: () => {
        if (!initialized) {
          initialized = true;
          currentOffsetPx = targetOffsetPx;
        } else {
          currentOffsetPx += (targetOffsetPx - currentOffsetPx) * 0.16;
        }
        const diff = Math.abs(targetOffsetPx - currentOffsetPx);
        if (diff < 0.05) {
          currentOffsetPx = targetOffsetPx;
        }
        el.style.transform = `translate3d(0, ${currentOffsetPx.toFixed(1)}px, 0)`;
        return diff >= 0.05;
      },
    });

    const handleMotionChange = () => {
      if (mediaQuery.matches) {
        el.style.transform = 'translate3d(0, 0, 0)';
      } else {
        scheduleSharedScroll();
      }
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      unregister();
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, [ref, travelVh]);
}

interface ElementParallaxOptions {
  /** Ref to the container whose viewport position drives the parallax progress */
  containerRef: RefObject<HTMLElement | null>;
  /** Total pixel travel across viewport passage (positive moves downward on scroll down) */
  rangePx: number;
}

/**
 * Applies smooth damped GPU-composited vertical parallax only while the container is near/in viewport.
 */
export function useElementParallax(
  targetRef: RefObject<HTMLElement | null>,
  { containerRef, rangePx }: ElementParallaxOptions
) {
  useEffect(() => {
    const target = targetRef.current;
    const container = containerRef.current;
    if (!target || !container) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      target.style.transform = '';
      return;
    }

    let inRange = true;
    let targetOffsetPx = 0;
    let currentOffsetPx = 0;
    let lastWrittenOffsetPx = Number.NaN;
    let initialized = false;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inRange = entry.isIntersecting;
          if (inRange) {
            scheduleSharedScroll();
          }
        }
      },
      { rootMargin: '240px 0px' }
    );
    observer.observe(container);

    const unregister = registerScrollTask({
      isActive: () => inRange,
      read: () => {
        const rect = container.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        if (rect.top > vh + 120) {
          targetOffsetPx = -rangePx;
          return;
        }
        if (rect.bottom < -120) {
          targetOffsetPx = rangePx;
          return;
        }
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        targetOffsetPx = -clamped * rangePx;
      },
      write: () => {
        if (!initialized) {
          initialized = true;
          currentOffsetPx = targetOffsetPx;
        } else {
          currentOffsetPx += (targetOffsetPx - currentOffsetPx) * 0.16;
        }

        const diff = Math.abs(targetOffsetPx - currentOffsetPx);
        if (diff < 0.05) {
          currentOffsetPx = targetOffsetPx;
        }

        if (Math.abs(currentOffsetPx - lastWrittenOffsetPx) >= 0.04) {
          lastWrittenOffsetPx = currentOffsetPx;
          const scaled = currentOffsetPx * cachedMobileAmp;
          if (Math.abs(scaled) < 0.05) {
            target.style.transform = '';
          } else {
            target.style.transform = `translate3d(0, ${scaled.toFixed(2)}px, 0)`;
          }
        }

        return diff >= 0.05;
      },
    });

    const handleMotionChange = () => {
      if (mediaQuery.matches) {
        target.style.transform = '';
      } else {
        scheduleSharedScroll();
      }
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      observer.disconnect();
      unregister();
      mediaQuery.removeEventListener('change', handleMotionChange);
      target.style.transform = '';
    };
  }, [targetRef, containerRef, rangePx]);
}

interface ScrollScrubOptions {
  containerRef: RefObject<HTMLElement | null>;
  translateY?: [number, number];
  translateX?: [number, number];
  scale?: [number, number];
  rotateDeg?: [number, number];
  /** Viewport anchor start (0=top, 1=bottom, default 0.95) and end (default 0.25) */
  startVh?: number;
  endVh?: number;
}

/**
 * Scroll-scrubbed damped GPU transform interpolator gated by IntersectionObserver
 * so offscreen sections perform zero layout reads or style writes during scroll.
 */
export function useScrollScrub(
  targetRef: RefObject<HTMLElement | null>,
  {
    containerRef,
    translateY = [0, 0],
    translateX = [0, 0],
    scale = [1, 1],
    rotateDeg = [0, 0],
    startVh = 0.95,
    endVh = 0.3,
  }: ScrollScrubOptions
) {
  useEffect(() => {
    const target = targetRef.current;
    const container = containerRef.current;
    if (!target || !container) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      target.style.transform = '';
      return;
    }

    let inRange = true;
    let targetProgress = 0;
    let currentProgress = 0;
    let lastWrittenProgress = -1;
    let lastWrittenAmp = -1;
    let initialized = false;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inRange = entry.isIntersecting;
          if (inRange) {
            scheduleSharedScroll();
          }
        }
      },
      { rootMargin: '260px 0px' }
    );
    observer.observe(container);

    const unregister = registerScrollTask({
      isActive: () => inRange,
      read: () => {
        const rect = container.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        if (rect.top > vh + 160) {
          targetProgress = 0;
          return;
        }
        if (rect.bottom < -160) {
          targetProgress = 1;
          return;
        }
        const startY = vh * startVh;
        const endY = vh * endVh;
        const raw = (startY - rect.top) / Math.max(1, startY - endY);
        targetProgress = easeOutCubic(Math.max(0, Math.min(1, raw)));
      },
      write: () => {
        if (!initialized) {
          initialized = true;
          currentProgress = targetProgress;
        } else {
          currentProgress += (targetProgress - currentProgress) * 0.18;
        }

        const diff = Math.abs(targetProgress - currentProgress);
        if (diff < 0.0004) {
          currentProgress = targetProgress;
        }

        const amp = cachedMobileAmp;

        if (
          Math.abs(currentProgress - lastWrittenProgress) >= 0.0002 ||
          amp !== lastWrittenAmp
        ) {
          lastWrittenProgress = currentProgress;
          lastWrittenAmp = amp;

          const tx = lerp(translateX[0], translateX[1], currentProgress) * amp;
          const ty = lerp(translateY[0], translateY[1], currentProgress) * amp;
          const sc = lerp(scale[0], scale[1], currentProgress);
          const rot = lerp(rotateDeg[0], rotateDeg[1], currentProgress);

          if (
            Math.abs(tx) < 0.04 &&
            Math.abs(ty) < 0.04 &&
            Math.abs(sc - 1) < 0.0004 &&
            Math.abs(rot) < 0.04
          ) {
            target.style.transform = '';
          } else {
            target.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0px) scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
          }
        }

        return diff >= 0.0004;
      },
    });

    const handleMotionChange = () => {
      if (mediaQuery.matches) {
        target.style.transform = '';
      } else {
        scheduleSharedScroll();
      }
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      observer.disconnect();
      unregister();
      mediaQuery.removeEventListener('change', handleMotionChange);
      target.style.transform = '';
    };
  }, [
    targetRef,
    containerRef,
    translateY[0],
    translateY[1],
    translateX[0],
    translateX[1],
    scale[0],
    scale[1],
    rotateDeg[0],
    rotateDeg[1],
    startVh,
    endVh,
  ]);
}
