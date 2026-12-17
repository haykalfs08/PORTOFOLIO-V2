import { Lock } from 'lucide-react';
import type { ReactNode } from 'react';
import { ResilientImage } from './ResilientImage';

interface LaptopMockupProps {
  src: string;
  alt: string;
  title: string;
  kicker?: string;
  browserUrl?: string;
  imageFit?: 'cover' | 'contain';
  backdropClass?: string;
  compact?: boolean;
  hoverZoom?: boolean;
  enableParallax?: boolean;
  loading?: 'lazy' | 'eager';
  overlay?: ReactNode;
}

export function LaptopMockup({
  src,
  alt,
  title,
  kicker,
  browserUrl,
  imageFit = 'cover',
  backdropClass = 'bg-white',
  compact = false,
  hoverZoom = false,
  enableParallax = false,
  loading = 'lazy',
  overlay,
}: LaptopMockupProps) {
  const slugUrl =
    browserUrl ??
    `${title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}.app`;

  return (
    <div className="w-full select-none">
      {/* Screen Lid Assembly */}
      <div className="px-[2.4%]">
        <div
          className={`relative bg-gradient-to-b from-[#2a3340] via-[#1c232d] to-[#141922] ring-1 ring-white/80 shadow-[0_18px_36px_-14px_rgba(18,28,39,0.28)] ${
            compact
              ? 'rounded-t-[13px] rounded-b-[4px] p-[6px] pt-[9px] pb-[7px]'
              : 'rounded-t-[18px] rounded-b-[5px] p-[8px] sm:p-[10px] pt-[12px] sm:pt-[14px] pb-[9px] sm:pb-[11px]'
          }`}
        >
          {/* Subtle top webcam dot */}
          <div
            aria-hidden="true"
            className={`absolute left-1/2 -translate-x-1/2 rounded-full bg-[#3a4556] ring-1 ring-white/15 ${
              compact ? 'top-[3px] w-1 h-1' : 'top-[4.5px] sm:top-[5px] w-1.5 h-1.5'
            }`}
          />

          {/* Inner Screen Display */}
          <div
            className={`relative overflow-hidden ${backdropClass} ring-1 ring-black/25 ${
              compact ? 'rounded-[6px]' : 'rounded-[8px]'
            }`}
          >
            {/* Minimal Browser Top Chrome */}
            <div
              aria-hidden="true"
              className={`flex items-center justify-between border-b border-slate-200/80 bg-[#f8fafc] px-2.5 ${
                compact ? 'h-4' : 'h-5 sm:h-6'
              }`}
            >
              <div className="flex items-center gap-1 shrink-0">
                <span
                  className={`${compact ? 'w-1.5 h-1.5' : 'w-2 h-2'} rounded-full bg-[#ff5f57]/90`}
                />
                <span
                  className={`${compact ? 'w-1.5 h-1.5' : 'w-2 h-2'} rounded-full bg-[#febc2e]/90`}
                />
                <span
                  className={`${compact ? 'w-1.5 h-1.5' : 'w-2 h-2'} rounded-full bg-[#28c840]/90`}
                />
              </div>

              <div
                className={`flex items-center justify-center gap-1 rounded bg-white/90 border border-slate-200/80 px-2 text-slate-500 font-medium truncate ${
                  compact
                    ? 'text-[8px] max-w-[140px] py-[0.5px]'
                    : 'text-[9px] sm:text-[10px] max-w-[200px] sm:max-w-[260px] py-[1px]'
                }`}
              >
                <Lock className={compact ? 'w-2 h-2 shrink-0' : 'w-2.5 h-2.5 shrink-0'} />
                <span className="truncate">{slugUrl}</span>
              </div>

              <div className={compact ? 'w-5' : 'w-8'} />
            </div>

            {/* Viewport Content */}
            <div
              className={`relative overflow-hidden ${
                imageFit === 'contain' ? 'aspect-[16/9]' : 'aspect-[16/9.6]'
              } ${backdropClass}`}
            >
              <div
                className="w-full h-full"
                style={
                  enableParallax
                    ? {
                        transform:
                          imageFit === 'contain'
                            ? 'translate3d(var(--img-px, 0px), var(--img-py, 0px), 0px)'
                            : 'translate3d(var(--img-px, 0px), var(--img-py, 0px), 0px) scale(1.02)',
                      }
                    : undefined
                }
              >
                <ResilientImage
                  src={src}
                  alt={alt}
                  fallbackTitle={title}
                  fallbackSubtitle={kicker}
                  loading={loading}
                  className={`w-full h-full transition-transform duration-500 ease-editorial ${
                    imageFit === 'contain' ? 'object-contain object-top' : 'object-cover object-top'
                  } ${
                    hoverZoom
                      ? imageFit === 'contain'
                        ? 'group-hover:scale-[1.015]'
                        : 'group-hover:scale-[1.04]'
                      : ''
                  }`}
                />
              </div>

              {overlay}
            </div>
          </div>
        </div>
      </div>

      {/* Metallic Laptop Base / Deck */}
      <div aria-hidden="true" className="relative w-full">
        <div
          className={`w-full bg-gradient-to-b from-[#f3f6fb] via-[#dce5f2] to-[#b8c4d6] border-t border-white shadow-[0_10px_22px_-8px_rgba(18,28,39,0.26)] ${
            compact
              ? 'h-[6px] rounded-t-[2px] rounded-b-[10px]'
              : 'h-[9px] sm:h-[11px] rounded-t-[2px] rounded-b-[14px]'
          }`}
        >
          {/* Thumb opening notch */}
          <div
            className={`mx-auto rounded-b-md bg-gradient-to-b from-[#8f9db0] to-[#b5c1d2] ${
              compact ? 'w-9 h-[2.5px]' : 'w-12 sm:w-16 h-[3.5px]'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
