'use client';

import { useEffect, useId, useRef } from 'react';
import { animate, createDrawable, createTimeline } from 'animejs';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

interface NexovaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  drawOnMount?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 36, title: 'text-[17px]', sub: 'text-[15px]', gap: 'gap-2.5' },
  md: { icon: 44, title: 'text-[21px]', sub: 'text-[19px]', gap: 'gap-3' },
  lg: { icon: 64, title: 'text-[30px]', sub: 'text-[26px]', gap: 'gap-4' },
};

/**
 * Animated "Nexova Hub" folded-ribbon N logo.
 * Uses Anime.js v4 for entrance ribbon draw, glossy sheen sweep, and hover micro-choreography.
 */
export default function NexovaLogo({
  size = 'sm',
  showWordmark = true,
  drawOnMount = false,
  className = '',
}: NexovaLogoProps) {
  const uid = useId().replace(/:/g, '');
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const strokeRef = useRef<SVGPathElement>(null);
  const sheenRef = useRef<SVGPathElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);
  const word1Ref = useRef<HTMLSpanElement>(null);
  const word2Ref = useRef<HTMLSpanElement>(null);

  const dims = SIZE_MAP[size];

  useEffect(() => {
    if (reducedMotion) return;

    const cleanups: Array<() => void> = [];

    // Entrance ribbon draw + wordmark reveal (used in Preloader / hero mounts)
    if (drawOnMount && strokeRef.current) {
      const drawable = createDrawable(strokeRef.current);
      const tl = createTimeline({ defaults: { ease: 'outExpo' } });
      tl.add(drawable, {
        draw: ['0 0', '0 1'],
        duration: 850,
      });
      if (word1Ref.current) {
        tl.add(
          word1Ref.current,
          { opacity: [0, 1], translateY: [10, 0], duration: 480 },
          '-=420'
        );
      }
      if (word2Ref.current) {
        tl.add(
          word2Ref.current,
          { opacity: [0, 1], translateY: [10, 0], duration: 480 },
          '-=360'
        );
      }
      cleanups.push(() => tl.pause());
    }

    // Subtle continuous specular light pulse along the diagonal N ribbon fold
    if (sheenRef.current) {
      const sheenDrawable = createDrawable(sheenRef.current);
      const loopAnim = animate(sheenDrawable, {
        draw: ['0 0', '0.15 0.55', '0.85 1', '1 1'],
        opacity: [0, 0.95, 0.95, 0],
        duration: 2800,
        loop: true,
        loopDelay: 1800,
        ease: 'inOutSine',
      });
      cleanups.push(() => loopAnim.pause());
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [drawOnMount, reducedMotion]);

  const handleMouseEnter = () => {
    if (reducedMotion || !iconRef.current) return;
    animate(iconRef.current, {
      scale: [1, 1.09, 1.03],
      rotate: [0, -4, 0],
      duration: 460,
      ease: 'outElastic(1, 0.7)',
    });
  };

  return (
    <div
      ref={rootRef}
      onMouseEnter={handleMouseEnter}
      className={`inline-flex items-center ${dims.gap} select-none ${className}`}
    >
      <svg
        ref={iconRef}
        width={dims.icon}
        height={dims.icon}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 will-change-transform drop-shadow-[0_6px_14px_rgba(123,47,242,0.22)]"
      >
        <defs>
          <linearGradient id={`nv-left-${uid}`} x1="16" y1="22" x2="40" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4A12B0" />
            <stop offset="52%" stopColor="#7B2FF2" />
            <stop offset="100%" stopColor="#5D1CD6" />
          </linearGradient>
          <linearGradient id={`nv-right-${uid}`} x1="82" y1="16" x2="104" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5A18CE" />
            <stop offset="55%" stopColor="#8A3FFC" />
            <stop offset="100%" stopColor="#4B12B5" />
          </linearGradient>
          <linearGradient id={`nv-diag-${uid}`} x1="18" y1="20" x2="102" y2="102" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A66BFF" />
            <stop offset="48%" stopColor="#7B2FF2" />
            <stop offset="100%" stopColor="#5A17CC" />
          </linearGradient>
          <linearGradient id={`nv-sheen-${uid}`} x1="16" y1="18" x2="104" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#DFD0FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Left Pillar with inner fold depth */}
        <path
          d="M16 32 C16 20 26 16 34 22 L40 27 L40 94 C40 100 35 104 29 104 L23 104 C18 104 16 100 16 94 Z"
          fill={`url(#nv-left-${uid})`}
        />
        {/* Left Inner Fold Shadow */}
        <path
          d="M16 44 C16 34 24 30 33 37 L40 44 L40 94 C40 100 35 104 29 104 L25 104 C28 100 29 94 29 86 L29 44 C29 38 22 36 16 44 Z"
          fill="#3B0F8C"
          fillOpacity="0.34"
        />

        {/* Right Pillar */}
        <path
          d="M80 24 C80 18 84 16 90 16 L97 16 C102 16 104 20 104 26 L104 88 C104 100 94 105 84 98 L80 94 Z"
          fill={`url(#nv-right-${uid})`}
        />
        {/* Right Inner Fold Highlight */}
        <path
          d="M93 26 C93 20 97 17 104 18 L104 78 C104 84 97 86 91 80 L93 26 Z"
          fill="#B79CFF"
          fillOpacity="0.32"
        />

        {/* Flowing Diagonal Ribbon connecting Left Top to Right Bottom */}
        <path
          d="M16 34 C16 20 29 13 40 22 L95 74 C101 80 104 84 104 90 C104 101 91 108 80 99 L26 47 C20 41 16 39 16 34 Z"
          fill={`url(#nv-diag-${uid})`}
        />

        {/* Crisp Ribbon Edge Highlight */}
        <path
          ref={strokeRef}
          d="M17 36 C19 25 29 21 38 29 L88 76 C95 82 101 81 103 75"
          stroke="#E5DAFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />

        {/* Animated Specular Sheen Sweep */}
        <path
          ref={sheenRef}
          d="M20 31 C24 22 33 21 41 28 L89 74 C96 81 101 83 102 89"
          stroke={`url(#nv-sheen-${uid})`}
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0"
        />
      </svg>

      {showWordmark ? (
        <span className="flex flex-col leading-[0.94] tracking-[-0.03em]">
          <span
            ref={word1Ref}
            className={`font-display font-bold ${dims.title} text-[var(--color-violet-hero)]`}
          >
            Nexova
          </span>
          <span
            ref={word2Ref}
            className={`font-display font-bold ${dims.sub} text-[var(--color-text-main)]`}
          >
            Hub
          </span>
        </span>
      ) : null}
    </div>
  );
}
