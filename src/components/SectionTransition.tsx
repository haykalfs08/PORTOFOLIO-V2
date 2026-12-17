import { type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface SectionTransitionProps {
  children: ReactNode;
}

export function SectionTransition({ children }: SectionTransitionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0);

  if (reducedMotion) {
    return <div>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-600 ease-editorial ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3.5'
      }`}
    >
      {children}
    </div>
  );
}
