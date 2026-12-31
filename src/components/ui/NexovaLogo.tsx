'use client';

interface NexovaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  showSubtitle?: boolean;
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Nexova Hub Brand Logo — Glossy Crimson N inside dark obsidian squircle.
 */
export default function NexovaLogo({
  size = 'md',
  showText = true,
  showSubtitle = false,
  className = '',
}: NexovaLogoProps) {
  const iconDims =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-9 h-9';
  const titleSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-[17px]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none group ${className}`}>
      <span
        className={`relative ${iconDims} rounded-[10px] overflow-hidden shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 bg-[#120408] border border-[#FF1E3C]/65 shadow-[0_6px_18px_-4px_rgba(255,30,60,0.45)]`}
      >
        <svg viewBox="0 0 120 120" className="w-[78%] h-[78%]" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="nexova-crimson-n" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF5970" />
              <stop offset="52%" stopColor="#FF1E3C" />
              <stop offset="100%" stopColor="#C40424" />
            </linearGradient>
          </defs>
          <path
            d="M26 92 V32 C26 26 33 23 37 28 L87 82 C91 86 88 94 82 94 H76 C73 94 70 92 68 90 L42 61 V90 C42 93 40 95 37 95 H29 C27 95 26 94 26 92 Z"
            fill="url(#nexova-crimson-n)"
          />
          <path
            d="M74 26 H88 C91 26 93 28 93 31 V64 C93 68 88 70 85 67 L74 54 V26 Z"
            fill="#FF5C74"
          />
        </svg>
      </span>

      {showText && (
        <span className="flex flex-col leading-none">
          <span className={`font-display ${titleSize} font-extrabold tracking-tight text-white`}>
            Nexova{' '}
            <span className="text-[#FF4B64]">Hub</span>
          </span>
          {showSubtitle && (
            <span className="text-[9px] font-semibold uppercase tracking-[0.22em] mt-1 text-[#D9A7B2]">
              DIGITAL SERVICES
            </span>
          )}
        </span>
      )}
    </span>
  );
}
