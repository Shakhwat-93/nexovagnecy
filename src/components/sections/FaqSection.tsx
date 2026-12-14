'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/seo/faq';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      data-reveal-section
      className="relative py-20 md:py-28 px-5 md:px-10"
      style={{ zIndex: 'var(--z-content)' }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12" data-reveal-heading>
          <p className="text-xs font-bold tracking-[0.08em] text-[var(--color-violet-hero)] mb-3">
            সাধারণ প্রশ্নোত্তর · FAQ
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-[1.2] text-[var(--color-text-main)]">
            জানতে চাওয়া <span className="text-gradient-nova inline-block py-1">গুরুত্বপূর্ণ প্রশ্ন</span>
          </h2>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                data-reveal-item
                className="glass-panel-strong rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display text-base md:text-lg font-bold text-[var(--color-text-main)] leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[var(--color-violet-hero)] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen ? (
                  <div className="px-6 pb-5 text-sm md:text-base text-[var(--color-text-muted)] leading-[1.8] border-t border-[var(--color-glass-border)] pt-4">
                    {item.a}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
