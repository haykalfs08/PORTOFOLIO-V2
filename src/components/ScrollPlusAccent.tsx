import { type RefObject } from 'react';
import { Plus } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface ScrollPlusAccentProps {
  containerRef?: RefObject<HTMLElement | null>;
  className?: string;
}

export function ScrollPlusAccent({
  className = '',
}: ScrollPlusAccentProps) {
  const reducedMotion = usePrefersReducedMotion();
  const { ref, isVisible } = useRevealOnScroll<HTMLSpanElement>(0.1);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`inline-flex items-center justify-center transition-transform duration-700 ease-editorial ${
        reducedMotion || isVisible ? 'rotate-180' : 'rotate-0'
      } ${className}`}
    >
      <Plus className="w-3.5 h-3.5 text-primary shrink-0" />
    </span>
  );
}
