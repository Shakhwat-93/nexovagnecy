'use client';

import { useEffect, useRef, useState } from 'react';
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

const HERO_STORIES = [
  {
    id: 'motion',
    label: 'মোশন ভিডিও',
    line1: 'আমরা তৈরি করি আধুনিক',
    keyword: 'মোশন গ্রাফিক্স ভিডিও',
    line3: 'যা আপনার ব্র্যান্ডকে বদলে দেয়।',
  },
  {
    id: 'web',
    label: 'সুপারফাস্ট ওয়েবসাইট',
    line1: 'আমরা তৈরি করি সুপারফাস্ট',
    keyword: 'নেক্সট-জেন ওয়েবসাইট',
    line3: 'যা ভিজিটরকে কাস্টমারে রূপান্তর করে।',
  },
  {
    id: 'saas',
    label: 'সাস ও সফটওয়্যার',
    line1: 'আমরা তৈরি করি স্কেলেবল',
    keyword: 'সাস ও সফটওয়্যার',
    line3: 'যা আপনার ব্যবসাকে অটোমেট করে।',
  },
];

export default function HeroSection({ settings }: HeroSectionProps) {
  const rootRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const reducedMotion = useReducedMotion();
  const [storyIdx, setStoryIdx] = useState(0);

  // Initial subtle entrance
  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const scope = createScope({ root: rootRef.current }).add(() => {
      animate('.hero-fade', {
        translateY: [18, 0],
        opacity: [0, 1],
        delay: stagger(75, { start: 120 }),
        duration: 650,
        ease: 'outExpo',
      });
    });
    return () => scope.revert();
  }, [reducedMotion]);

  // Smooth auto-cycle through Nexova's 3 signature superpowers
  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setStoryIdx((prev) => (prev + 1) % HERO_STORIES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  // Animate each story swap cleanly
  useEffect(() => {
    if (reducedMotion || !headlineRef.current) return;
    const anim = animate(headlineRef.current.querySelectorAll('.hero-swap-line'), {
      translateY: [22, 0],
      opacity: [0, 1],
      delay: stagger(70),
      duration: 620,
      ease: 'outExpo',
    });
    return () => {
      anim.pause();
    };
  }, [storyIdx, reducedMotion]);

  const active = HERO_STORIES[storyIdx];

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
          <div className="hero-fade inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel mb-6">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: 'var(--gradient-signature)' }}
            />
            <span className="text-xs font-semibold tracking-[0.04em] text-[var(--color-violet-deep)]">
              {settings.hero_eyebrow || 'ক্রিয়েটিভ ডিজিটাল স্টুডিও · বাংলাদেশ ও বিশ্বব্যাপী'}
            </span>
          </div>

          {/* Interactive Discipline Switcher Pills */}
          <div className="hero-fade flex flex-wrap items-center gap-2 mb-5">
            {HERO_STORIES.map((story, i) => {
              const isSelected = i === storyIdx;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setStoryIdx(i)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'btn-nova-primary text-white'
                      : 'glass-panel text-[var(--color-text-muted)] hover:text-[var(--color-violet-hero)]'
                  }`}
                >
                  {story.label}
                </button>
              );
            })}
          </div>

          {/* Rotating Contrast Headline inside Design-Tool Corner Frame */}
          <CornerFrame className="mb-7 max-w-full">
            <h1 ref={headlineRef} className="font-display tracking-[-0.01em] leading-[1.2]">
              <span className="hero-swap-line block font-sans font-medium text-[clamp(1.45rem,3vw,2.5rem)] text-[var(--color-text-main)] mb-1">
                {active.line1}
              </span>

              <span className="hero-swap-line block font-display font-extrabold text-[clamp(2.25rem,5.8vw,4.9rem)] leading-[1.18] text-gradient-nova py-1">
                {active.keyword}
              </span>

              <span className="hero-swap-line block font-display font-bold text-[clamp(1.5rem,3.3vw,2.75rem)] text-[var(--color-text-main)] mt-1">
                {active.line3}
              </span>
            </h1>
          </CornerFrame>

          {/* Curiosity-Driven Value Subtitle */}
          <p className="hero-fade text-base md:text-lg text-[var(--color-text-muted)] max-w-xl leading-[1.8] mb-9">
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
              ২৩৫+ ভিডিও ডেমো দেখুন
            </MagneticButton>
          </div>

          {/* Studio Highlights Strip */}
          <div className="hero-fade mt-11 pt-6 border-t border-[var(--color-glass-border)] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs md:text-sm font-semibold text-[var(--color-text-muted)]">
            <span className="text-[var(--color-violet-deep)]">
              মোশন ভিডিও · ৳৯৯৯
            </span>
            <span>সুপারফাস্ট ওয়েবসাইট · ৳২০,০০০</span>
            <span>কাস্টম সাস · ৳৩০,০০০+</span>
          </div>
        </div>

        {/* Right column: lightweight GPU-accelerated Luminous Violet Studio Visual */}
        <div className="lg:col-span-4 xl:col-span-5 flex flex-col items-center lg:items-end justify-center gap-8 pt-4 lg:pt-0">
          <HeroVisual />
          <a
            href="#services"
            className="hero-fade hidden lg:inline-flex glass-panel rounded-full px-4 py-2.5 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-violet-hero)] items-center gap-2 transition-colors"
          >
            <span>নিচে স্ক্রল করে দেখুন</span>
            <ArrowDown className="w-3.5 h-3.5 text-[var(--color-violet-hero)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
