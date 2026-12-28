'use client';

import { useEffect, useRef } from 'react';
import { animate, createDrawable } from 'animejs';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProcessStepItem } from '@/lib/cms/types';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  steps: ProcessStepItem[];
}

export default function ProcessSection({ steps }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !pathRef.current) return;

    const drawable = createDrawable(pathRef.current);
    const anim = animate(drawable, {
      draw: ['0 0', '0 1'],
      ease: 'linear',
      autoplay: false,
      duration: 1000,
    });

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 72%',
      end: 'bottom 78%',
      scrub: 0.6,
      onUpdate: (self) => {
        anim.seek(self.progress * anim.duration);
      },
    });

    return () => {
      trigger.kill();
      anim.pause();
    };
  }, [reducedMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      data-reveal-section
      className="relative py-24 md:py-32 px-5 md:px-10"
      style={{ zIndex: 'var(--z-content)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16" data-reveal-heading>
          <p className="text-xs font-bold tracking-[0.08em] text-[var(--color-violet-hero)] mb-3">
            আমাদের সিক্রেট ওয়ার্কফ্লো
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.18] text-[var(--color-text-main)]">
            <span className="font-sans font-medium block text-xl md:text-2xl mb-1">
              সাধারণ আইডিয়া কীভাবে হয়
            </span>
            <span className="text-gradient-nova inline-block py-1">ভাইরাল ও প্রফিটেবল?</span>
          </h2>
        </div>

        <div className="relative">
          {/* Desktop Scroll-Driven Violet SVG Line-Draw */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 40"
            fill="none"
            preserveAspectRatio="none"
            className="hidden lg:block w-full h-10 mb-6"
          >
            <path
              d="M 24 20 L 1176 20"
              stroke="var(--color-violet-ring)"
              strokeWidth="2"
            />
            <path
              ref={pathRef}
              d="M 24 20 L 1176 20"
              stroke="url(#processGrad)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="processGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF4D64" />
                <stop offset="50%" stopColor="#FF1E3C" />
                <stop offset="100%" stopColor="#A3001E" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <div
                key={step.id}
                data-reveal-item
                className="relative glass-panel-strong rounded-3xl p-6 md:p-7 flex flex-col justify-between"
              >
                {/* Ring Node */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    data-reveal-icon
                    className="relative flex items-center justify-center w-11 h-11 rounded-full bg-[#140A0E] border-2 border-[var(--color-violet-hero)] shadow-xs"
                  >
                    <span className="font-display text-sm font-bold text-white">
                      {step.step_number || `0${idx + 1}`}
                    </span>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-lavender-accent)]" />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--color-text-main)] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--color-glass-border)]">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-violet-hero)]">
                    {step.deliverable_note}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
