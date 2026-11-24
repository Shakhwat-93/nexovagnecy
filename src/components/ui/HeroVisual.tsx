'use client';

import { useEffect, useRef } from 'react';
import { Film, Globe, LayoutDashboard, Sparkles } from 'lucide-react';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

/**
 * Ultra-lightweight, 120fps GPU-composited Hero Studio Visual.
 * Features the official Nexova Hub Logo Animation framed inside a frosted-glass
 * studio showcase card over the Royal Violet focal disk + floating service badges.
 */
export default function HeroVisual() {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const el = stageRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 14;
      el.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion]);

  return (
    <div className="relative w-full max-w-[480px] aspect-square mx-auto flex items-center justify-center select-none">
      {/* Rotating Concentric Orbit Rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 460"
        fill="none"
        className="absolute inset-0 w-full h-full animate-orbit-slow pointer-events-none"
      >
        <circle cx="230" cy="230" r="222" stroke="var(--color-violet-hero)" strokeOpacity="0.16" strokeWidth="1.2" />
        <circle cx="230" cy="230" r="184" stroke="var(--color-violet-hero)" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="6 10" />
        <circle cx="452" cy="230" r="4.5" fill="var(--color-violet-hero)" />
        <circle cx="46" cy="230" r="3.5" fill="var(--color-lavender-accent)" />
      </svg>

      {/* Main Focal Royal Violet Disk */}
      <div
        ref={stageRef}
        className="relative w-[76%] h-[76%] rounded-full transition-transform duration-300 ease-out will-change-transform flex items-center justify-center"
        style={{
          background: 'var(--gradient-violet-disk)',
          boxShadow: '0 28px 70px -16px rgba(123, 47, 242, 0.42)',
        }}
      >
        {/* Center Studio Showcase Card playing the official Nexova Hub Logo Animation */}
        <div
          className="relative w-[88%] aspect-video rounded-[24px] p-2 bg-white/95 border border-[var(--color-glass-border-strong)] overflow-hidden"
          style={{ boxShadow: 'var(--shadow-lg)' }}
        >
          <div className="w-full h-full rounded-[16px] overflow-hidden bg-white">
            {reducedMotion ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src="/media/nexova-logo.jpg"
                alt="Nexova Hub Studio Logo"
                className="w-full h-full object-contain"
              />
            ) : (
              <video
                src="/media/nexova-logo-loop.mp4"
                poster="/media/nexova-logo.jpg"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-contain"
              />
            )}
          </div>
        </div>

        {/* Floating Glass Card 1 — Motion Graphics */}
        <div
          className="hidden sm:flex absolute -top-7 -left-10 glass-panel-strong rounded-2xl px-4 py-2.5 items-center gap-2.5 animate-float-gentle"
          style={{ animationDelay: '0s' }}
        >
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ background: 'var(--gradient-signature)' }}
          >
            <Film className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-violet-hero)]">
              Motion
            </p>
            <p className="text-xs font-semibold text-[var(--color-text-main)] whitespace-nowrap">
              Ads & Launch Reels
            </p>
          </div>
        </div>

        {/* Floating Glass Card 2 — Web Design */}
        <div
          className="hidden sm:flex absolute -top-4 -right-10 glass-panel-strong rounded-2xl px-4 py-2.5 items-center gap-2.5 animate-float-gentle"
          style={{ animationDelay: '-2.2s' }}
        >
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ background: 'var(--gradient-signature)' }}
          >
            <Globe className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-violet-hero)]">
              Web Studio
            </p>
            <p className="text-xs font-semibold text-[var(--color-text-main)] whitespace-nowrap">
              Flagship Websites
            </p>
          </div>
        </div>

        {/* Floating Glass Card 3 — SaaS */}
        <div
          className="hidden sm:flex absolute -bottom-6 -left-8 glass-panel-strong rounded-2xl px-4 py-2.5 items-center gap-2.5 animate-float-gentle"
          style={{ animationDelay: '-4.1s' }}
        >
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ background: 'var(--gradient-signature)' }}
          >
            <LayoutDashboard className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-violet-hero)]">
              SaaS
            </p>
            <p className="text-xs font-semibold text-[var(--color-text-main)] whitespace-nowrap">
              Custom Dashboards
            </p>
          </div>
        </div>

        {/* Floating Glass Card 4 — Brand Badge */}
        <div
          className="hidden sm:flex absolute -bottom-7 -right-6 glass-panel-strong rounded-2xl px-3.5 py-2 items-center gap-2 animate-float-gentle"
          style={{ animationDelay: '-1.4s' }}
        >
          <Sparkles className="w-3.5 h-3.5 text-[var(--color-violet-hero)]" />
          <span className="text-xs font-bold text-[var(--color-text-main)] whitespace-nowrap">
            Digital Brand Systems
          </span>
        </div>
      </div>
    </div>
  );
}
