'use client';

import { useEffect, useRef } from 'react';
import { Film, Globe, LayoutDashboard, Sparkles } from 'lucide-react';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import ViewportVideo from './ViewportVideo';

/**
 * Ultra-lightweight, 120fps GPU-composited Hero Studio Visual.
 * Plays a seamless 1:1 looping highlight scene from Nexova's official showreel
 * framed inside a frosted-glass studio card over the Liquid Amethyst focal disk.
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
    <div className="relative w-full max-w-[490px] aspect-square mx-auto flex items-center justify-center select-none">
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

      {/* Main Focal Crimson Laser Disk */}
      <div
        ref={stageRef}
        className="relative w-[80%] h-[80%] rounded-full transition-transform duration-300 ease-out will-change-transform flex items-center justify-center"
        style={{
          background: 'var(--gradient-violet-disk)',
          boxShadow: '0 28px 80px -12px rgba(255, 30, 60, 0.52)',
        }}
      >
        {/* Center Square Studio Showcase Card playing Nexova Showreel Scene in seamless loop */}
        <div
          className="relative w-[78%] aspect-square rounded-[26px] p-2 bg-[#12080B]/95 border border-[var(--color-glass-border-strong)] overflow-hidden"
          style={{ boxShadow: 'var(--shadow-lg)' }}
        >
          <div className="relative w-full h-full rounded-[19px] overflow-hidden bg-[#090507]">
            <ViewportVideo
              src="/media/scenes/hero-scene.mp4"
              poster="/media/scenes/hero-poster.jpg"
              alt="Nexova Hub Showreel Highlight"
              eager
              className="w-full h-full object-cover"
            />
            <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#12080B]/85 border border-[var(--color-glass-border-strong)] backdrop-blur-md text-[10px] font-bold text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-violet-hero)] animate-pulse" />
              লাইভ রিল
            </span>
          </div>
        </div>

        {/* Floating Glass Card 1 — Motion Graphics */}
        <div
          className="hidden sm:flex absolute -top-6 -left-10 glass-panel-strong rounded-2xl px-3.5 py-2.5 items-center gap-2.5 animate-float-gentle"
          style={{ animationDelay: '0s' }}
        >
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ background: 'var(--gradient-signature)' }}
          >
            <Film className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[10px] font-bold text-[var(--color-violet-hero)]">
              মোশন গ্রাফিক্স
            </p>
            <p className="text-xs font-semibold text-[var(--color-text-main)] whitespace-nowrap">
              অ্যাড ও প্রোমো রিলস
            </p>
          </div>
        </div>

        {/* Floating Glass Card 2 — Web Design */}
        <div
          className="hidden sm:flex absolute top-[12%] -right-12 glass-panel-strong rounded-2xl px-3.5 py-2.5 items-center gap-2.5 animate-float-gentle"
          style={{ animationDelay: '-2.2s' }}
        >
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ background: 'var(--gradient-signature)' }}
          >
            <Globe className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[10px] font-bold text-[var(--color-violet-hero)]">
              ওয়েব স্টুডিও
            </p>
            <p className="text-xs font-semibold text-[var(--color-text-main)] whitespace-nowrap">
              কাস্টম ও ই-কমার্স
            </p>
          </div>
        </div>

        {/* Floating Glass Card 3 — SaaS */}
        <div
          className="hidden sm:flex absolute -bottom-5 -left-8 glass-panel-strong rounded-2xl px-3.5 py-2.5 items-center gap-2.5 animate-float-gentle"
          style={{ animationDelay: '-4.1s' }}
        >
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ background: 'var(--gradient-signature)' }}
          >
            <LayoutDashboard className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[10px] font-bold text-[var(--color-violet-hero)]">
              সাস সফটওয়্যার
            </p>
            <p className="text-xs font-semibold text-[var(--color-text-main)] whitespace-nowrap">
              কাস্টম ড্যাশবোর্ড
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
            ডিজিটাল ব্র্যান্ড সিস্টেম
          </span>
        </div>
      </div>
    </div>
  );
}
