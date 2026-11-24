import type { ReactNode } from 'react';

interface CornerFrameProps {
  children: ReactNode;
  className?: string;
}

/**
 * Design-tool selection-box corner-bracket frame with small violet ring nodes.
 */
export default function CornerFrame({ children, className = '' }: CornerFrameProps) {
  return (
    <div className={`relative inline-block px-5 py-4 md:px-7 md:py-5 ${className}`}>
      {/* Top-Left Bracket + Ring Node */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-[1.5px] border-l-[1.5px]"
        style={{ borderColor: 'var(--color-violet-hero)' }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[3px] -left-[3px] w-2 h-2 rounded-full bg-[var(--color-bg-base)] border-[1.5px]"
        style={{ borderColor: 'var(--color-violet-hero)' }}
      />

      {/* Top-Right Bracket + Ring Node */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-4 h-4 border-t-[1.5px] border-r-[1.5px]"
        style={{ borderColor: 'var(--color-violet-hero)' }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[3px] -right-[3px] w-2 h-2 rounded-full bg-[var(--color-bg-base)] border-[1.5px]"
        style={{ borderColor: 'var(--color-violet-hero)' }}
      />

      {/* Bottom-Left Bracket + Ring Node */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-4 h-4 border-b-[1.5px] border-l-[1.5px]"
        style={{ borderColor: 'var(--color-violet-hero)' }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[3px] -left-[3px] w-2 h-2 rounded-full bg-[var(--color-bg-base)] border-[1.5px]"
        style={{ borderColor: 'var(--color-violet-hero)' }}
      />

      {/* Bottom-Right Bracket + Ring Node */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b-[1.5px] border-r-[1.5px]"
        style={{ borderColor: 'var(--color-violet-hero)' }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[3px] -right-[3px] w-2 h-2 rounded-full bg-[var(--color-bg-base)] border-[1.5px]"
        style={{ borderColor: 'var(--color-violet-hero)' }}
      />

      {children}
    </div>
  );
}
