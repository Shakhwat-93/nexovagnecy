'use client';

import { useId } from 'react';

interface NexovaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 34, title: 'text-[16px]', sub: 'text-[14px]', tag: 'text-[8px]', gap: 'gap-2.5' },
  md: { icon: 42, title: 'text-[20px]', sub: 'text-[17px]', tag: 'text-[9px]', gap: 'gap-3' },
  lg: { icon: 54, title: 'text-[26px]', sub: 'text-[22px]', tag: 'text-[10px]', gap: 'gap-3.5' },
};

/**
 * Clean Editorial Royal Violet Nexova Hub Logo.
 * variant="light" -> crisp white mark & wordmark (for inside Royal Violet hero/CTA cards)
 * variant="dark"  -> Royal Violet mark & dark obsidian wordmark (for white light canvas)
 */
export default function NexovaLogo({
  size = 'sm',
  variant = 'dark',
  showWordmark = true,
  showSubtitle = false,
  className = '',
}: NexovaLogoProps) {
  const uid = useId().replace(/:/g, '');
  const dims = SIZE_MAP[size];
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center ${dims.gap} select-none ${className}`}>
      <svg
        width={dims.icon}
        height={dims.icon}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={`nx-p-${uid}`} x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#FFFFFF' : '#8B46FF'} />
            <stop offset="100%" stopColor={isLight ? '#E9D5FF' : '#4C14B8'} />
          </linearGradient>
        </defs>

        <rect
          x="6"
          y="6"
          width="108"
          height="108"
          rx="26"
          fill={isLight ? 'rgba(255,255,255,0.16)' : `url(#nx-p-${uid})`}
          stroke={isLight ? 'rgba(255,255,255,0.35)' : 'none'}
          strokeWidth={isLight ? '3' : '0'}
        />

        <path
          d="M30 90 V34 C30 28 37 25 41 30 L85 80 C89 84 86 92 80 92 H76 C73 92 70 90 68 88 L45 62 V88 C45 91 43 93 40 93 H33 C31 93 30 92 30 90 Z"
          fill="#FFFFFF"
        />
        <path
          d="M73 28 H86 C89 28 91 30 91 33 V64 C91 68 86 70 83 67 L73 55 V28 Z"
          fill={isLight ? '#E9D5FF' : '#DDD6FE'}
        />
      </svg>

      {showWordmark ? (
        <span className="flex flex-col leading-[0.98] tracking-[-0.02em]">
          <span
            className={`font-display font-bold ${dims.title} ${
              isLight ? 'text-white' : 'text-[var(--color-violet-hero)]'
            }`}
          >
            Nexova
          </span>
          <span
            className={`font-display font-bold ${dims.sub} ${
              isLight ? 'text-white/90' : 'text-[var(--color-text-main)]'
            }`}
          >
            Hub
          </span>
          {showSubtitle ? (
            <span
              className={`${dims.tag} font-semibold uppercase tracking-[0.18em] mt-0.5 ${
                isLight ? 'text-white/75' : 'text-[var(--color-text-muted)]'
              }`}
            >
              Digital Services
            </span>
          ) : null}
        </span>
      ) : null}
    </div>
  );
}
