'use client';

import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

interface PreloaderProps {
  sceneReady: boolean;
}

export default function Preloader({ sceneReady }: PreloaderProps) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(20);
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const exitingRef = useRef(false);

  const dismiss = () => {
    setProgress(100);
  };

  useEffect(() => {
    if (reducedMotion) {
      setDone(true);
      return;
    }

    const startTime = Date.now();
    const minDisplayMs = 1900; // Let the official logo animation shine briefly

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(99, Math.round((elapsed / minDisplayMs) * 100));
      setProgress((prev) => Math.max(prev, pct));
      if (elapsed >= minDisplayMs && sceneReady) {
        setProgress(100);
        clearInterval(interval);
      }
    }, 60);

    const safety = setTimeout(() => {
      setProgress(100);
    }, 2600);

    return () => {
      clearInterval(interval);
      clearTimeout(safety);
    };
  }, [sceneReady, reducedMotion]);

  useEffect(() => {
    if (progress < 100 || exitingRef.current || !overlayRef.current) return;
    exitingRef.current = true;

    const anim = animate(overlayRef.current, {
      opacity: [1, 0],
      translateY: [0, -24],
      duration: 460,
      ease: 'outExpo',
      onComplete: () => setDone(true),
    });

    return () => {
      anim.pause();
    };
  }, [progress]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-label="Loading Nexova Hub Studio"
      className="fixed inset-0 flex flex-col items-center justify-center bg-white px-6"
      style={{ zIndex: 'var(--z-preloader)' }}
    >
      <div className="flex flex-col items-center gap-6 w-full max-w-md">
        {/* Official Nexova Hub Animated Logo Intro */}
        <div className="w-full max-w-[340px] aspect-video rounded-3xl overflow-hidden bg-white">
          <video
            src="/media/nexova-logo-loop.mp4"
            poster="/media/nexova-logo.jpg"
            autoPlay
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="w-full max-w-[260px] space-y-2.5">
          <div className="w-full h-[3px] rounded-full bg-[var(--color-surface)] overflow-hidden">
            <div
              className="h-full rounded-full transition-[transform] duration-150 origin-left"
              style={{
                background: 'var(--gradient-signature)',
                transform: `scaleX(${progress / 100})`,
              }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            <span>Nexova Hub Studio</span>
            <button
              type="button"
              onClick={dismiss}
              className="hover:text-[var(--color-violet-hero)] transition-colors cursor-pointer"
            >
              Skip →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
