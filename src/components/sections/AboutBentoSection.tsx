'use client';

import { ArrowUpRight, Film, Sparkles, Zap } from 'lucide-react';
import Link from 'next/link';
import ViewportVideo from '@/components/ui/ViewportVideo';

/**
 * Editorial 3-Column "About / Why Nexova" Bento Showcase
 * Matches the clean white-canvas + 3-card asymmetric Bento architecture.
 */
export default function AboutBentoSection() {
  return (
    <section id="about" data-reveal-section className="py-20 md:py-28 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">
        {/* Centered Editorial Headline with Inline Icon Badges */}
        <div className="text-center max-w-3xl mx-auto mb-14" data-reveal-heading>
          <p className="text-xs font-bold tracking-[0.12em] text-[var(--color-violet-hero)] mb-4">
            • আমাদের সম্পর্কে
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.24] text-[var(--color-text-main)]">
            একটি ক্রিয়েটিভ ডিজিটাল পার্টনার যা আপনার ব্র্যান্ডকে করে{' '}
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FF1E3C]/20 border border-[#FF1E3C]/40 text-[#FF5C74] align-middle mx-1">
              <Sparkles className="w-4 h-4" />
            </span>{' '}
            আরও শক্তিশালী{' '}
            <span className="text-[var(--color-text-subtle)] font-semibold">এবং</span>{' '}
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FF1E3C] text-white align-middle mx-1">
              <Zap className="w-4 h-4" />
            </span>{' '}
            <span className="text-gradient-nova">সুপারফাস্ট</span>
          </h2>
        </div>

        {/* 3-Column Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {/* Column 1: Atmospheric Tall Visual Card with Live Motion Scene */}
          <div
            data-reveal-item
            className="relative rounded-[26px] overflow-hidden min-h-[340px] flex flex-col justify-between p-5 border border-[var(--color-glass-border)] shadow-sm"
            style={{ background: 'var(--gradient-cta-card)' }}
          >
            <div className="absolute inset-0 opacity-45">
              <ViewportVideo
                src="/media/scenes/services-scene.mp4"
                poster="/media/scenes/services-poster.jpg"
                alt="Nexova Motion Studio"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-widest text-white/90 bg-black/25 backdrop-blur-md px-3 py-1 rounded-full">
                NEXOVA HUB
              </span>
              <Link
                href="/demo"
                aria-label="ডেমো দেখুন"
                className="w-9 h-9 rounded-full bg-white text-[#1A0308] flex items-center justify-center hover:scale-105 transition-transform"
              >
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative z-10 rounded-2xl bg-[#1A0308]/88 border border-white/15 backdrop-blur-md p-5 text-white shadow-md">
              <p className="font-display text-3xl font-extrabold text-[#FF4B64] leading-none mb-1.5">
                ২৩৫+
              </p>
              <p className="text-xs font-medium text-white/80 leading-relaxed">
                আসল মোশন গ্রাফিক্স, প্রোমো ভিডিও ও কমার্শিয়াল ডেমো — ৯টি আলাদা ইন্ডাস্ট্রি ক্যাটাগরিতে।
              </p>
            </div>
          </div>

          {/* Column 2: Clean Soft-Lavender Craftsmanship Card */}
          <div
            data-reveal-item
            className="rounded-[26px] bg-[var(--color-surface)] border border-[var(--color-glass-border)] p-7 flex flex-col justify-between min-h-[340px]"
          >
            <div>
              <p className="text-xs font-semibold text-[var(--color-text-muted)] mb-2">
                ইন-হাউস স্টুডিও স্ট্যান্ডার্ড
              </p>
              <p className="font-display text-5xl font-extrabold text-[var(--color-text-main)] tracking-tight">
                ১০০%
              </p>
              <p className="text-xs font-semibold text-[var(--color-violet-hero)] mt-1">
                কাস্টম ডিজাইন · কোনো রেডিমেড টেমপ্লেট নয়
              </p>
            </div>

            <div className="pt-8">
              <div className="flex items-center -space-x-2 mb-4">
                {['MG', 'WEB', 'SAAS', 'UI'].map((tag, i) => (
                  <span
                    key={tag}
                    className={`w-9 h-9 rounded-full text-[10px] font-bold flex items-center justify-center border-2 border-[var(--color-surface)] ${
                      i % 2 === 0
                        ? 'bg-[#330712] text-white'
                        : 'bg-[#FF1E3C] text-white'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-xs md:text-sm text-[var(--color-text-muted)] leading-[1.75]">
                &ldquo;প্রফেশনাল স্ক্রিপ্ট ও ভয়েসওভার থেকে শুরু করে ৬০ এফপিএস মোশন গ্রাফিক্স এবং Next.js ওয়েবসাইট — প্রতিটি কাজ নিখুঁত কোয়ালিটিতে ডেলিভারি দিই।&rdquo;
              </p>
            </div>
          </div>

          {/* Column 3: Vibrant Royal Violet Stat Card + Deep Obsidian Tech Bar */}
          <div data-reveal-item className="flex flex-col gap-4 min-h-[340px]">
            <div
              className="flex-1 rounded-[26px] p-7 text-white flex flex-col justify-between shadow-md"
              style={{ background: 'var(--gradient-signature)' }}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-white/80">
                    অল-ইন-ওয়ান প্রোমো ভিডিও
                  </p>
                  <Film className="w-4 h-4 text-[#FFD6DE]" />
                </div>
                <p className="font-display text-5xl font-extrabold tracking-tight text-white">
                  ৳৯৯৯
                </p>
              </div>
              <p className="text-xs text-white/85 leading-relaxed mt-4">
                সর্বোচ্চ ১ মিনিট ৩০ সেকেন্ডের ভিডিও — স্ক্রিপ্ট, স্টুডিও ভয়েসওভার এবং কাস্টম মোশন গ্রাফিক্স সবসহ।
              </p>
            </div>

            <div className="rounded-[22px] bg-[#24050D] border border-[var(--color-glass-border)] text-white px-6 py-5 flex items-center justify-between gap-3 shadow-sm">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF7A8E]">
                  আধুনিক টেকনোলজি
                </p>
                <p className="text-xs text-white/75 mt-0.5">ওয়েব ও সাস স্ট্যাক</p>
              </div>
              <p className="font-display text-base sm:text-lg font-bold text-white whitespace-nowrap">
                Next.js · Node.js
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
