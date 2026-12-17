import { useLayoutEffect, useRef, useState } from 'react';
import { Layers, User } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  variant?: 'portrait' | 'mockup';
  disableSkeleton?: boolean;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  variant = 'mockup',
  disableSkeleton = false,
  loading = 'lazy',
  fetchPriority = 'auto',
  width,
  height,
}: ResilientImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useLayoutEffect(() => {
    setHasError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError) {
    if (variant === 'portrait') {
      return (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-[420px] rounded-2xl bg-gradient-to-b from-surface-container-low via-surface-container-lowest to-secondary-fixed/40 border border-outline-variant/40 flex flex-col items-center justify-center p-8 text-center"
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
            <User className="w-9 h-9" />
          </div>
          <p className="text-[16px] font-bold text-on-surface">Haykal Fajar Satriani</p>
          <p className="text-[12px] text-on-surface-variant mt-1">
            Information Systems · UI/UX &amp; Frontend
          </p>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full aspect-[16/10] rounded-lg bg-gradient-to-br from-surface-container-low via-surface-container-lowest to-secondary-fixed/40 border border-outline-variant/30 flex flex-col items-center justify-center p-6 text-center"
      >
        <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
          <Layers className="w-6 h-6" />
        </div>
        {fallbackTitle && (
          <p className="text-[15px] font-bold text-on-surface">{fallbackTitle}</p>
        )}
        {fallbackSubtitle && (
          <p className="text-[12px] text-on-surface-variant mt-1 max-w-xs">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  if (variant === 'portrait' || disableSkeleton) {
    return (
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-500 ease-editorial ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    );
  }

  return (
    <div className="relative w-full h-full">
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-xl skeleton-surface border border-white/70"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-[opacity,transform] duration-500 ease-editorial ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
