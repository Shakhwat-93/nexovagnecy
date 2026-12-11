'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { animate, createScope, stagger } from 'animejs';
import CornerFrame from '@/components/ui/CornerFrame';
import MagneticButton from '@/components/ui/MagneticButton';
import HeroVisual from '@/components/ui/HeroVisual';
import HeroProjectBackdrop from '@/components/ui/HeroProjectBackdrop';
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

  const line1Words = (settings.hero_line_1 || 'আমরা তৈরি করি আধুনিক').split(' ');
  const line2Words = (settings.hero_line_2 || 'ডিজিটাল অভিজ্ঞতা').split(' ');
  const line3Words = (settings.hero_line_3 || 'যা ব্র্যান্ডকে বদলে দেয়।').split(' ');

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 md:pt-32 md:pb-24 px-5 md:px-10 overflow-hidden"
      style={{ zIndex: 'var(--z-content)' }}
    >
      {/* Smoothly Gliding Real Client Projects Background with Readability Veil */}
      <HeroProjectBackdrop />

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-8 xl:col-span-7 bg-[var(--color-bg-base)]/65 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none rounded-3xl p-5 sm:p-7 lg:p-0">
          {/* Eyebrow */}
          <div className="hero-fade inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel mb-7">
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: 'var(--gradient-signature)' }}
            />
            <span className="text-xs font-semibold tracking-[0.06em] text-[var(--color-violet-deep)]">
              {settings.hero_eyebrow || 'ক্রিয়েটিভ ডিজিটাল স্টুডিও · বাংলাদেশ ও বিশ্বব্যাপী'}
            </span>
          </div>

          {/* Contrast Headline inside Design-Tool Corner Frame (Bengali matra-safe line heights) */}
          <CornerFrame className="mb-7 max-w-full">
            <h1 className="font-display tracking-[-0.01em] leading-[1.18]">
              {/* Thin / Regular Contrast Line */}
              <span className="block font-sans font-medium text-[clamp(1.65rem,3.4vw,2.75rem)] text-[var(--color-text-main)] mb-1">
                {line1Words.map((w, i) => (
                  <span key={`l1-${i}`} className="inline-block overflow-hidden align-bottom mr-[0.22em] py-0.5">
                    <span className="hero-word inline-block">{w}</span>
                  </span>
                ))}
              </span>

              {/* Heavy Signature Gradient Keyword — matra-safe padding */}
              <span className="block font-display font-extrabold text-[clamp(2.35rem,6.6vw,5.4rem)] leading-[1.16] py-1">
                {line2Words.map((w, i) => (
                  <span key={`l2-${i}`} className="inline-block overflow-hidden align-bottom mr-[0.18em] py-1">
                    <span className="hero-word inline-block text-gradient-nova">{w}</span>
                  </span>
                ))}
              </span>

              {/* Closing Line */}
              <span className="block font-display font-bold text-[clamp(1.75rem,3.8vw,3.2rem)] text-[var(--color-text-main)] mt-1">
                {line3Words.map((w, i) => (
                  <span key={`l3-${i}`} className="inline-block overflow-hidden align-bottom mr-[0.2em] py-0.5">
                    <span className="hero-word inline-block">{w}</span>
                  </span>
                ))}
              </span>
            </h1>
          </CornerFrame>

          {/* Subtitle */}
          <p className="hero-fade text-base md:text-lg text-[var(--color-text-muted)] max-w-xl leading-[1.75] mb-9">
            {settings.hero_subtitle}
          </p>

          {/* Magnetic CTAs */}
          <div className="hero-fade flex flex-wrap items-center gap-4">
            <MagneticButton href="#contact" variant="primary" className="text-sm md:text-base px-8 py-4">
              {settings.hero_cta_primary || 'প্রজেক্ট শুরু করুন'}
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton href="/demo" variant="glass" className="text-sm md:text-base px-8 py-4">
              <Play className="w-4 h-4 text-[var(--color-violet-hero)]" />
              {settings.hero_cta_secondary || 'আমাদের কাজ দেখুন'}
            </MagneticButton>
          </div>

          {/* Studio Tagline & Capabilities Strip */}
          <div className="hero-fade mt-12 pt-7 border-t border-[var(--color-glass-border)] flex flex-wrap items-center gap-x-7 gap-y-2.5 text-xs md:text-sm font-semibold text-[var(--color-text-muted)]">
            <span className="text-[var(--color-violet-deep)]">{settings.tagline || 'যেখানে প্রতিটি আইডিয়া পায় নতুন গতি।'}</span>
            <span>মোশন গ্রাফিক্স</span>
            <span>ওয়েব ডিজাইন</span>
            <span>সাস প্রোডাক্ট</span>
            <span>ডিজিটাল ব্র্যান্ডিং</span>
          </div>
        </div>

        {/* Right column: lightweight GPU-accelerated Luminous Violet Studio Visual */}
        <div className="lg:col-span-4 xl:col-span-5 flex flex-col items-center lg:items-end justify-center gap-8 pt-4 lg:pt-0">
          <HeroVisual />
          <a
            href="#services"
            className="hero-fade hidden lg:inline-flex glass-panel rounded-full px-4 py-2.5 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-violet-hero)] items-center gap-2 transition-colors"
          >
            <span>নিচে স্ক্রল করুন</span>
            <ArrowDown className="w-3.5 h-3.5 text-[var(--color-violet-hero)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
