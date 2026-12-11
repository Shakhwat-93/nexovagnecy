'use client';

import { Film, Globe, Layers, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import type { WhyNexovaItem } from '@/lib/cms/types';

interface WhyNexovaSectionProps {
  items: WhyNexovaItem[];
}

const ICON_MAP: Record<string, typeof Sparkles> = {
  Sparkles,
  Film,
  Globe,
  Zap,
  ShieldCheck,
  Layers,
};

export default function WhyNexovaSection({ items }: WhyNexovaSectionProps) {
  return (
    <section
      id="why-nexova"
      data-reveal-section
      className="relative py-24 md:py-32 px-5 md:px-10"
      style={{ zIndex: 'var(--z-content)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14" data-reveal-heading>
          <p className="text-xs font-bold tracking-[0.08em] text-[var(--color-violet-hero)] mb-3">
            কেন আধুনিক ব্র্যান্ডগুলো নেক্সোভাকে বেছে নেয়?
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.18] text-[var(--color-text-main)]">
            <span className="font-sans font-medium block text-xl md:text-2xl mb-1">
              অন্যান্য এজেন্সির সাথে
            </span>
            <span className="text-gradient-nova inline-block py-1">আমাদের পার্থক্য কোথায়?</span>
          </h2>
        </div>

        {/* Frosted-Glass Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {items.map((item) => {
            const Icon = ICON_MAP[item.icon] || Sparkles;
            const isWide = item.span === 'wide';

            return (
              <div
                key={item.id}
                data-reveal-item
                className={`group glass-panel-strong rounded-3xl p-7 md:p-8 transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between ${
                  isWide ? 'md:col-span-3' : 'md:col-span-2'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    data-reveal-icon
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-105"
                    style={{ background: 'var(--gradient-signature)' }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-violet-hero)]">
                    {item.accent_label}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-[var(--color-text-main)] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
