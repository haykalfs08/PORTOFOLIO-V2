import { useEffect, useRef, type ReactNode } from 'react';
import { useMotionTier, usePrefersReducedMotion } from '../hooks/useMotion';

interface Interactive3DCardProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
  liftPx?: number;
  imageParallaxPx?: number;
}

/**
 * Lightweight Soft Glass 3D card wrapper.
 * - Desktop: perspective 3D tilt, dynamic radial spotlight, border illumination, optional inner image parallax
 * - Tablet: reduced 3D intensity (0.55x)
 * - Mobile / touch: touch-friendly press feedback only, zero mouse tracking
 * Zero React state updates on pointermove; all transform & spotlight updates run in rAF.
 */
export function Interactive3DCard({
  children,
  className = '',
  maxTiltDeg = 5.5,
  liftPx = 4,
  imageParallaxPx = 0,
}: Interactive3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { tier, hasFinePointer } = useMotionTier();

  const tiltEnabled = !reducedMotion && hasFinePointer && tier !== 'mobile';

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    if (!tiltEnabled) {
      el.style.transform = '';
      el.style.removeProperty('--spot-x');
      el.style.removeProperty('--spot-y');
      el.style.removeProperty('--img-px');
      el.style.removeProperty('--img-py');
      el.removeAttribute('data-tilting');
      return;
    }

    const scaleFactor = tier === 'tablet' ? 0.55 : 1;
    const effectiveTilt = maxTiltDeg * scaleFactor;
    const effectiveLift = liftPx * scaleFactor;
    const effectiveImgShift = imageParallaxPx * scaleFactor;

    let rafId = 0;
    let isHovered = false;
    let rect: DOMRect | null = null;

    let targetRx = 0;
    let targetRy = 0;
    let targetLift = 0;
    let targetImgX = 0;
    let targetImgY = 0;

    let currentRx = 0;
    let currentRy = 0;
    let currentLift = 0;
    let currentImgX = 0;
    let currentImgY = 0;

    const tick = () => {
      rafId = 0;
      const ease = isHovered ? 0.14 : 0.1;

      currentRx += (targetRx - currentRx) * ease;
      currentRy += (targetRy - currentRy) * ease;
      currentLift += (targetLift - currentLift) * ease;
      currentImgX += (targetImgX - currentImgX) * ease;
      currentImgY += (targetImgY - currentImgY) * ease;

      const settled =
        !isHovered &&
        Math.abs(currentRx) < 0.02 &&
        Math.abs(currentRy) < 0.02 &&
        Math.abs(currentLift) < 0.05;

      if (settled) {
        el.style.transform = '';
        el.style.setProperty('--img-px', '0px');
        el.style.setProperty('--img-py', '0px');
        el.removeAttribute('data-tilting');
        return;
      }

      el.style.transform = `perspective(960px) translate3d(0px, ${(-currentLift).toFixed(2)}px, 0px) rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;

      if (effectiveImgShift > 0) {
        el.style.setProperty('--img-px', `${currentImgX.toFixed(2)}px`);
        el.style.setProperty('--img-py', `${currentImgY.toFixed(2)}px`);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleEnter = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      rect = el.getBoundingClientRect();
      isHovered = true;
      el.setAttribute('data-tilting', 'true');
      targetLift = effectiveLift;
      schedule();
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (!rect) rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const normX = (relX - 0.5) * 2; // -1..1
      const normY = (relY - 0.5) * 2; // -1..1

      targetRy = normX * effectiveTilt;
      targetRx = -normY * effectiveTilt;
      targetLift = effectiveLift;

      if (effectiveImgShift > 0) {
        targetImgX = -normX * effectiveImgShift;
        targetImgY = -normY * effectiveImgShift;
      }

      el.style.setProperty('--spot-x', `${(relX * 100).toFixed(1)}%`);
      el.style.setProperty('--spot-y', `${(relY * 100).toFixed(1)}%`);
      schedule();
    };

    const handleLeave = () => {
      isHovered = false;
      rect = null;
      targetRx = 0;
      targetRy = 0;
      targetLift = 0;
      targetImgX = 0;
      targetImgY = 0;
      schedule();
    };

    el.addEventListener('pointerenter', handleEnter, { passive: true });
    el.addEventListener('pointermove', handleMove, { passive: true });
    el.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointerenter', handleEnter);
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
      el.style.transform = '';
      el.removeAttribute('data-tilting');
    };
  }, [tiltEnabled, tier, maxTiltDeg, liftPx, imageParallaxPx]);

  return (
    <div
      ref={cardRef}
      className={`card-3d-shell ${
        tiltEnabled ? '' : 'active:scale-[0.985] transition-transform duration-200 ease-editorial'
      } ${className}`}
    >
      {tiltEnabled && (
        <>
          <span aria-hidden="true" className="card-3d-spotlight" />
          <span aria-hidden="true" className="card-3d-border-glow" />
        </>
      )}
      {children}
    </div>
  );
}
