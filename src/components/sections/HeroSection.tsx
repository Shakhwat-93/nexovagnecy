'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { animate, createScope, stagger } from 'animejs';
import CornerFrame from '@/components/ui/CornerFrame';
import MagneticButton from '@/components/ui/MagneticButton';
import HeroVisual from '@/components/ui/HeroVisual';
import ViewportVideo from '@/components/ui/ViewportVideo';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

interface HeroSectionProps {
  settings: Record<string, string>;
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const scope = createScope({ root: rootRef.current }).add(() => {
      animate('.hero-word', {
        translateY: ['110%', '0%'],
        opacity: [0, 1],
        delay: stagger(65, { start: 180 }),
        duration: 780,
        ease: 'outExpo',
      });
      animate('.hero-fade', {
        translateY: [20, 0],
        opacity: [0, 1],
        delay: stagger(80, { start: 420 }),
        duration: 680,
        ease: 'outExpo',
      });
    });

    return () => scope.revert();
  }, [reducedMotion]);

  const line1Words = (settings.hero_line_1 || 'We Craft Digital').split(' ');
  const line2Words = (settings.hero_line_2 || 'EXPERIENCES').split(' ');
  const line3Words = (settings.hero_line_3 || 'That Go Nova.').split(' ');

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 md:pt-32 md:pb-24 px-5 md:px-10 overflow-hidden"
      style={{ zIndex: 'var(--z-content)' }}
    >
      {/* Subtle Ambient Background Motion Scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.08] mix-blend-multiply"
        style={{
          maskImage: 'radial-gradient(ellipse 70% 70% at 68% 50%, black 25%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 68% 50%, black 25%, transparent 78%)',
        }}
      >
        <ViewportVideo
          src="/media/scenes/hero-scene.mp4"
          poster="/media/scenes/hero-poster.jpg"
          eager
          className="w-full h-full object-cover scale-110"
        />
      </div>

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-8 xl:col-span-7 bg-[var(--color-bg-base)]/65 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none rounded-3xl p-5 sm:p-7 lg:p-0">
          {/* Eyebrow */}
          <div className="hero-fade inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel mb-7">
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: 'var(--gradient-signature)' }}
            />
            <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-violet-deep)]">
              {settings.hero_eyebrow || 'CREATIVE DIGITAL STUDIO · BANGLADESH & WORLDWIDE'}
            </span>
          </div>

          {/* Contrast Headline inside Design-Tool Corner Frame */}
          <CornerFrame className="mb-7 max-w-full">
            <h1 className="font-display tracking-[-0.03em] leading-[0.94]">
              {/* Thin / Regular Contrast Line */}
              <span className="block font-sans font-normal text-[clamp(1.75rem,3.6vw,3.1rem)] text-[var(--color-text-main)] mb-1.5">
                {line1Words.map((w, i) => (
                  <span key={`l1-${i}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
                    <span className="hero-word inline-block">{w}</span>
                  </span>
                ))}
              </span>

              {/* Heavy Signature Gradient Keyword — gradient applied directly to each word span */}
              <span className="block font-display font-bold text-[clamp(2.05rem,7.8vw,6.4rem)] py-0.5">
                {line2Words.map((w, i) => (
                  <span key={`l2-${i}`} className="inline-block overflow-hidden align-bottom mr-[0.2em]">
                    <span className="hero-word inline-block text-gradient-nova">{w}</span>
                  </span>
                ))}
              </span>

              {/* Closing Line */}
              <span className="block font-display font-semibold text-[clamp(1.9rem,4.6vw,3.9rem)] text-[var(--color-text-main)] mt-1">
                {line3Words.map((w, i) => (
                  <span key={`l3-${i}`} className="inline-block overflow-hidden align-bottom mr-[0.22em]">
                    <span className="hero-word inline-block">{w}</span>
                  </span>
                ))}
              </span>
            </h1>
          </CornerFrame>

          {/* Subtitle */}
          <p className="hero-fade text-base md:text-lg text-[var(--color-text-muted)] max-w-xl leading-relaxed mb-9">
            {settings.hero_subtitle}
          </p>

          {/* Magnetic CTAs */}
          <div className="hero-fade flex flex-wrap items-center gap-4">
            <MagneticButton href="#contact" variant="primary" className="text-sm md:text-base px-8 py-4">
              {settings.hero_cta_primary || 'Start a Project'}
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton href="#work" variant="glass" className="text-sm md:text-base px-8 py-4">
              <Play className="w-4 h-4 text-[var(--color-violet-hero)]" />
              {settings.hero_cta_secondary || 'View Work'}
            </MagneticButton>
          </div>

          {/* Studio Tagline & Capabilities Strip */}
          <div className="hero-fade mt-12 pt-7 border-t border-[var(--color-glass-border)] flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
            <span className="text-[var(--color-violet-deep)]">{settings.tagline || 'Where ideas go nova.'}</span>
            <span>Motion Graphics</span>
            <span>Web Design</span>
            <span>SaaS Products</span>
            <span>Digital Branding</span>
          </div>
        </div>

        {/* Right column: lightweight GPU-accelerated Luminous Violet Studio Visual */}
        <div className="lg:col-span-4 xl:col-span-5 flex flex-col items-center lg:items-end justify-center gap-8 pt-4 lg:pt-0">
          <HeroVisual />
          <a
            href="#services"
            className="hero-fade hidden lg:inline-flex glass-panel rounded-full px-4 py-2.5 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-violet-hero)] items-center gap-2 transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5 text-[var(--color-violet-hero)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
