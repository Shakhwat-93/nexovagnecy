'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'glass';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
  target,
  rel,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const baseClass =
    variant === 'primary'
      ? 'btn-nova-primary rounded-full px-7 py-3.5 text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer'
      : 'btn-nova-glass rounded-full px-7 py-3.5 text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer';

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        data-cursor="magnetic"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={`${baseClass} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-cursor="magnetic"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`${baseClass} ${className} disabled:opacity-60`}
    >
      {children}
    </button>
  );
}
