import { usePrefersReducedMotion } from '../hooks/useMotion';

interface KineticHeadingProps {
  text: string;
  isVisible: boolean;
  as?: 'h2' | 'h3';
  className?: string;
  baseDelayMs?: number;
  staggerMs?: number;
}

export function KineticHeading({
  text,
  isVisible,
  as = 'h2',
  className = '',
  baseDelayMs = 60,
  staggerMs = 55,
}: KineticHeadingProps) {
  const reducedMotion = usePrefersReducedMotion();
  const Tag = as;
  const words = text.split(' ');

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag aria-label={text} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom py-[0.06em] -my-[0.06em] mr-[0.26em] last:mr-0"
        >
          <span
            className={`inline-block ${
              isVisible ? 'heading-mask-reveal' : 'opacity-0 translate-y-[105%]'
            }`}
            style={
              isVisible
                ? { animationDelay: `${baseDelayMs + idx * staggerMs}ms` }
                : undefined
            }
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
