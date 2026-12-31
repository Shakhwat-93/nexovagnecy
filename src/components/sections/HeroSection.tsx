'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Film,
  Globe,
  Menu,
  Play,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import NexovaLogo from '@/components/ui/NexovaLogo';
import ViewportVideo from '@/components/ui/ViewportVideo';

interface HeroSectionProps {
  settings: Record<string, string>;
}

const NAV_LINKS = [
  { label: 'সার্ভিস', href: '/#catalog' },
  { label: 'ডেমো শোরিল', href: '/demo' },
  { label: 'আমাদের সম্পর্কে', href: '/#about' },
  { label: 'কাজের ধাপ', href: '/#process' },
  { label: 'প্যাকেজ', href: '/#packages' },
];

const CAROUSEL_CARDS = [
  {
    id: 'card-brand',
    badge: 'ব্র্যান্ডিং',
    title: 'ডিজিটাল ব্র্যান্ড সিস্টেম',
    price: 'কাস্টম স্কোপ',
    image: '/media/project-digital.svg',
    isVideo: false,
    dark: true,
  },
  {
    id: 'card-web',
    badge: 'NEXT.JS',
    title: 'কাস্টম ওয়েবসাইট',
    price: '৳২০,০০০ থেকে',
    image: '/media/project-web.svg',
    isVideo: false,
    dark: false,
  },
  {
    id: 'card-motion',
    badge: 'সবচেয়ে জনপ্রিয়',
    title: 'মোশন গ্রাফিক্স ভিডিও',
    price: '৳৯৯৯ / ভিডিও',
    image: '/media/scenes/hero-poster.jpg',
    video: '/media/scenes/hero-scene.mp4',
    isVideo: true,
    dark: true,
  },
  {
    id: 'card-saas',
    badge: 'FULL-STACK',
    title: 'সাস ও ড্যাশবোর্ড',
    price: '৳৩০,০০০+ থেকে',
    image: '/media/project-saas.svg',
    isVideo: false,
    dark: false,
  },
  {
    id: 'card-ecom',
    badge: 'ই-কমার্স',
    title: 'অ্যাড ও প্রোডাক্ট রিল',
    price: '২৩৫+ লাইভ ডেমো',
    image: '/media/scenes/work-poster.jpg',
    video: '/media/scenes/work-motion-scene.mp4',
    isVideo: true,
    dark: true,
  },
];

const TRUST_STRIP = [
  { icon: Film, label: 'মোশন ভিডিও · ৳৯৯৯' },
  { icon: Globe, label: 'Next.js ওয়েবসাইট · ৳২০,০০০' },
  { icon: Cpu, label: 'সাস ও সফটওয়্যার · ৳৩০,০০০+' },
  { icon: Play, label: '২৩৫+ লাইভ ভিডিও ডেমো' },
  { icon: Zap, label: 'সুপারফাস্ট ডেলিভারি' },
  { icon: ShieldCheck, label: 'বাংলাদেশ ও বিশ্বব্যাপী' },
];

export default function HeroSection({ settings }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(2);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Gentle auto-advance on the fanned hero carousel
  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CAROUSEL_CARDS.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const shift = (dir: -1 | 1) => {
    setActiveIndex((prev) => (prev + dir + CAROUSEL_CARDS.length) % CAROUSEL_CARDS.length);
  };

  return (
    <section id="hero" className="relative pt-3 sm:pt-5 px-3 sm:px-5 md:px-7">
      {/* Giant Rounded Royal Violet Atmospheric Hero Card (matches reference architecture) */}
      <div
        className="relative max-w-[1440px] mx-auto rounded-[28px] md:rounded-[36px] overflow-hidden text-white"
        style={{
          backgroundImage: `url('/media/hero-violet-sky.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        {/* Subtle readability scrim at top so white headline is razor-sharp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(48, 12, 118, 0.56) 0%, rgba(76, 20, 180, 0.22) 52%, rgba(255, 255, 255, 0.14) 100%)',
          }}
        />

        {/* Integrated Clean Top Navbar Inside Rounded Hero */}
        <header className="relative z-20 px-5 sm:px-8 md:px-12 pt-5 md:pt-7 flex items-center justify-between gap-4">
          <Link href="/" aria-label="Nexova Hub Home">
            <NexovaLogo size="sm" variant="light" />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8 text-xs font-semibold tracking-wide text-white/85">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-white transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              className="rounded-full px-5 py-2.5 text-xs font-bold bg-[#E9D5FF] text-[#1E0A3C] hover:bg-white transition-colors inline-flex items-center gap-1.5 shadow-sm"
            >
              {settings.hero_cta_primary || 'প্রজেক্ট শুরু করুন'}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            className="lg:hidden w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* Mobile Menu Drawer */}
        {mobileOpen ? (
          <div className="lg:hidden relative z-30 mx-4 mt-3 rounded-2xl bg-[#1A0938]/95 backdrop-blur-xl border border-white/15 p-5 space-y-2.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 px-3 rounded-xl text-sm font-semibold text-white/90 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 w-full rounded-full py-3 text-xs font-bold bg-[#E9D5FF] text-[#1E0A3C] flex items-center justify-center gap-1.5"
            >
              প্রজেক্ট শুরু করুন <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : null}

        {/* Centered Editorial Hero Headline + Subtitle + Dual Pills */}
        <div className="relative z-10 text-center max-w-3xl mx-auto px-5 pt-10 sm:pt-14 md:pt-16 pb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/14 border border-white/20 backdrop-blur-md text-[11px] font-semibold text-white/95 mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#E9D5FF]" />
            <span>{settings.hero_eyebrow || 'ক্রিয়েটিভ ডিজিটাল স্টুডিও · বাংলাদেশ ও বিশ্বব্যাপী'}</span>
          </div>

          <h1 className="font-display font-extrabold text-[clamp(2.2rem,5.4vw,4.35rem)] leading-[1.14] tracking-[-0.015em] text-white mb-5">
            আমরা তৈরি করি আধুনিক মোশন ভিডিও ও সুপারফাস্ট ওয়েবসাইট
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-white/85 max-w-2xl mx-auto leading-[1.75] mb-8">
            মোশন গ্রাফিক্স প্রোমো ভিডিও (৳৯৯৯), Next.js কাস্টম ও ই-কমার্স ওয়েবসাইট (৳২০,০০০) এবং স্কেলেবল সাস সফটওয়্যার (৳৩০,০০০+) — এক ছাদের নিচে স্টুডিও-মানের কাজ।
          </p>

          {/* Centered Dual Pill CTAs (exact reference contrast pairing) */}
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/demo"
              className="rounded-full px-6 py-3 text-xs sm:text-sm font-bold bg-[#140A29]/65 hover:bg-[#140A29]/85 border border-white/20 text-white backdrop-blur-md transition-all inline-flex items-center gap-2"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              ২৩৫+ ডেমো দেখুন
            </Link>

            <a
              href="#contact"
              className="rounded-full px-7 py-3 text-xs sm:text-sm font-bold bg-[#E9D5FF] hover:bg-white text-[#1E0A3C] transition-all inline-flex items-center gap-2 shadow-md"
            >
              প্রজেক্ট শুরু করুন
              <span className="w-5 h-5 rounded-full bg-[#1E0A3C] text-white inline-flex items-center justify-center">
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </a>
          </div>
        </div>

        {/* Fanned 3D Interactive Showcase Carousel (exact reference signature centerpiece) */}
        <div className="relative z-10 px-4 sm:px-10 pb-10 md:pb-14 pt-2">
          <div className="relative max-w-5xl mx-auto flex items-center justify-center min-h-[250px] sm:min-h-[290px]">
            {/* Left Arrow */}
            <button
              type="button"
              onClick={() => shift(-1)}
              aria-label="আগের কার্ড"
              className="absolute left-0 sm:left-2 z-30 w-10 h-10 rounded-full bg-[#140A29]/55 hover:bg-[#140A29]/85 border border-white/20 text-white flex items-center justify-center backdrop-blur-md cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Fanned Cards Stage */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 w-full overflow-hidden py-4 px-8">
              {CAROUSEL_CARDS.map((card, idx) => {
                const offset = idx - activeIndex;
                // Wrap offset into [-2..2]
                const wrapped =
                  offset > 2
                    ? offset - CAROUSEL_CARDS.length
                    : offset < -2
                      ? offset + CAROUSEL_CARDS.length
                      : offset;
                const abs = Math.abs(wrapped);
                const isCenter = wrapped === 0;

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      transform: `translate3d(${wrapped * 4}px, ${abs * 12}px, 0) scale(${
                        isCenter ? 1.06 : abs === 1 ? 0.93 : 0.82
                      }) rotate(${wrapped * 3.5}deg)`,
                      zIndex: 20 - abs * 5,
                      opacity: abs > 2 ? 0 : isCenter ? 1 : abs === 1 ? 0.92 : 0.78,
                    }}
                    className={`relative shrink-0 rounded-[22px] overflow-hidden text-left transition-all duration-500 ease-out cursor-pointer border ${
                      isCenter
                        ? 'w-[220px] sm:w-[250px] h-[230px] sm:h-[260px] shadow-2xl border-white/60'
                        : abs === 1
                          ? 'hidden sm:block w-[180px] md:w-[205px] h-[205px] md:h-[225px] shadow-lg border-white/35'
                          : 'hidden lg:block w-[165px] h-[190px] shadow-md border-white/25'
                    } ${card.dark ? 'bg-[#120E1D] text-white' : 'bg-white text-[#140E24]'}`}
                  >
                    {/* Card Visual */}
                    <div className="relative w-full h-[64%] overflow-hidden bg-[#1D1236]">
                      {card.isVideo && card.video && isCenter ? (
                        <ViewportVideo
                          src={card.video}
                          poster={card.image}
                          alt={card.title}
                          eager
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                      <span
                        className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          card.dark
                            ? 'bg-white/15 text-white backdrop-blur-md'
                            : 'bg-[#140E24] text-white'
                        }`}
                      >
                        {card.badge}
                      </span>
                    </div>

                    {/* Card Caption */}
                    <div className="p-3.5 flex flex-col justify-between h-[36%]">
                      <p className="font-display font-bold text-sm leading-tight truncate">
                        {card.title}
                      </p>
                      <p
                        className={`text-xs font-bold ${
                          card.dark ? 'text-[#D8B4FE]' : 'text-[var(--color-violet-hero)]'
                        }`}
                      >
                        {card.price}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={() => shift(1)}
              aria-label="পরের কার্ড"
              className="absolute right-0 sm:right-2 z-30 w-10 h-10 rounded-full bg-[#140A29]/55 hover:bg-[#140A29]/85 border border-white/20 text-white flex items-center justify-center backdrop-blur-md cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Carousel Dots + Caption */}
          <div className="mt-2 flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5">
              {CAROUSEL_CARDS.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={c.title}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    i === activeIndex ? 'w-6 bg-[#340B7E]' : 'w-1.5 bg-[#340B7E]/30'
                  }`}
                />
              ))}
            </div>
            <p className="text-[11px] font-semibold text-[#2E1065]/80">
              দেশি ও আন্তর্জাতিক ব্র্যান্ডের জন্য স্টুডিও-মানের প্রোডাকশন · Nexova Hub
            </p>
          </div>
        </div>
      </div>

      {/* Clean Capabilities Trust Strip right below Hero card */}
      <div className="max-w-7xl mx-auto py-7 px-3 border-b border-[var(--color-glass-border)]">
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-x-6 gap-y-3 text-xs font-semibold text-[var(--color-text-muted)]">
          {TRUST_STRIP.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="inline-flex items-center gap-2">
                <Icon className="w-3.5 h-3.5 text-[var(--color-violet-hero)]" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
