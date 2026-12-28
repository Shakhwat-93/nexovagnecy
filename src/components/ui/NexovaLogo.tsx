'use client';

import { useEffect, useId, useRef } from 'react';
import { animate, createDrawable } from 'animejs';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

interface NexovaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 38, title: 'text-[17px]', sub: 'text-[15px]', tag: 'text-[8px]', gap: 'gap-2.5' },
  md: { icon: 46, title: 'text-[21px]', sub: 'text-[19px]', tag: 'text-[9px]', gap: 'gap-3' },
  lg: { icon: 62, title: 'text-[28px]', sub: 'text-[25px]', tag: 'text-[10px]', gap: 'gap-4' },
};

/**
 * Official Obsidian + Glowing Crimson Red "Nexova Hub — Digital Services" Logo.
 * Rounded obsidian square badge with glowing red rim, stylized split crimson N,
 * and bold white stacked wordmark.
 */
export default function NexovaLogo({
  size = 'sm',
  showWordmark = true,
  showSubtitle = false,
  className = '',
}: NexovaLogoProps) {
  const uid = useId().replace(/:/g, '');
  const reducedMotion = useReducedMotion();
  const iconRef = useRef<SVGSVGElement>(null);
  const sheenRef = useRef<SVGPathElement>(null);

  const dims = SIZE_MAP[size];

  useEffect(() => {
    if (reducedMotion || !sheenRef.current) return;
    const sheenDrawable = createDrawable(sheenRef.current);
    const loopAnim = animate(sheenDrawable, {
      draw: ['0 0', '0.15 0.55', '0.85 1', '1 1'],
      opacity: [0, 0.95, 0.95, 0],
      duration: 2600,
      loop: true,
      loopDelay: 1800,
      ease: 'inOutSine',
    });
    return () => {
      loopAnim.pause();
    };
  }, [reducedMotion]);

  const handleMouseEnter = () => {
    if (reducedMotion || !iconRef.current) return;
    animate(iconRef.current, {
      scale: [1, 1.08, 1.03],
      duration: 420,
      ease: 'outElastic(1, 0.7)',
    });
  };

  return (
    <div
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
        className="shrink-0 will-change-transform drop-shadow-[0_0_16px_rgba(255,30,60,0.45)]"
      >
        <defs>
          <linearGradient id={`nx-bg-${uid}`} x1="10" y1="10" x2="110" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#160C10" />
            <stop offset="100%" stopColor="#090608" />
          </linearGradient>
          <linearGradient id={`nx-rim-${uid}`} x1="8" y1="8" x2="112" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF5A70" />
            <stop offset="50%" stopColor="#FF1E3C" />
            <stop offset="100%" stopColor="#99001A" />
          </linearGradient>
          <linearGradient id={`nx-red-${uid}`} x1="24" y1="22" x2="96" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF4F66" />
            <stop offset="52%" stopColor="#FF1E3C" />
            <stop offset="100%" stopColor="#D60626" />
          </linearGradient>
        </defs>

        {/* Rounded Obsidian Square Badge with Crimson Rim */}
        <rect
          x="6"
          y="6"
          width="108"
          height="108"
          rx="26"
          fill={`url(#nx-bg-${uid})`}
          stroke={`url(#nx-rim-${uid})`}
          strokeWidth="3.5"
        />

        {/* Stylized Split Crimson N — Left Stem + Diagonal Bar */}
        <path
          d="M28 92 V32 C28 26 35 23 39 28 L87 82 C91 86 88 94 82 94 H77 C74 94 71 92 69 90 L44 61 V90 C44 93 42 95 39 95 H31 C29 95 28 94 28 92 Z"
          fill={`url(#nx-red-${uid})`}
        />

        {/* Detached Upper-Right Crimson Pillar */}
        <path
          d="M74 26 H88 C91 26 93 28 93 31 V64 C93 68 88 70 85 67 L74 54 V26 Z"
          fill={`url(#nx-red-${uid})`}
        />

        {/* Animated Crimson Specular Sweep */}
        <path
          ref={sheenRef}
          d="M35 30 L84 84"
          stroke="#FFD6DC"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0"
        />
      </svg>

      {showWordmark ? (
        <span className="flex flex-col leading-[0.95] tracking-[-0.02em]">
          <span className={`font-display font-bold ${dims.title} text-white`}>
            Nexova
          </span>
          <span className={`font-display font-bold ${dims.sub} text-white`}>
            Hub
          </span>
          {showSubtitle ? (
            <span className={`${dims.tag} font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)] mt-1`}>
              Digital Services
            </span>
          ) : null}
        </span>
      ) : null}
    </div>
  );
}
