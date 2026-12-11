'use client';

import { ArrowUpRight, Check, Cpu, Film, Globe, Sparkles } from 'lucide-react';
import type { PackageItem } from '@/lib/cms/types';
import MagneticButton from '@/components/ui/MagneticButton';

interface PackagesSectionProps {
  packages: PackageItem[];
}

const PACKAGE_ICONS = [Film, Globe, Cpu];

export default function PackagesSection({ packages }: PackagesSectionProps) {
  const activePackages = packages.filter((p) => p.active !== 'false');
  if (activePackages.length === 0) return null;

  return (
    <section
      id="packages"
      data-reveal-section
      className="relative py-24 md:py-32 px-5 md:px-10"
      style={{ zIndex: 'var(--z-content)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16" data-reveal-heading>
          <p className="text-xs font-bold tracking-[0.08em] text-[var(--color-violet-hero)] mb-3">
            কোনো লুকানো চার্জ নেই · স্বচ্ছ প্যাকেজ
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.18] text-[var(--color-text-main)] mb-4">
            <span className="font-sans font-medium block text-xl md:text-2xl mb-1">
              বিশ্বমানের কাজ,
            </span>
            <span className="text-gradient-nova inline-block py-1">সাধ্যের ভেতর প্রাইসিং</span>
          </h2>
          <p className="text-sm md:text-base text-[var(--color-text-muted)] leading-[1.8]">
            মাত্র ৳৯৯৯ টাকায় স্ক্রিপ্ট + ভয়েসওভার + মোশন ভিডিও, ৳২০,০০০ টাকায় সুপারফাস্ট Next.js ওয়েবসাইট এবং ৳৩০,০০০+ থেকে কাস্টম সাস সফটওয়্যার।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {activePackages.map((pkg, idx) => {
            const highlighted = pkg.highlighted === 'true';
            const Icon = PACKAGE_ICONS[idx % PACKAGE_ICONS.length];
            const features = (pkg.features || '')
              .split('|')
              .map((f) => f.trim())
              .filter(Boolean);

            return (
              <div
                key={pkg.id}
                data-reveal-item
                className={`relative rounded-[30px] p-7 md:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5 ${
                  highlighted
                    ? 'glass-panel-strong ring-2 ring-[var(--color-violet-hero)] shadow-[0_28px_70px_-18px_rgba(115,40,232,0.28)]'
                    : 'glass-panel-strong'
                }`}
              >
                <div>
                  {/* Card Top Row: Icon + Badge */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      data-reveal-icon
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0"
                      style={{
                        background: 'var(--gradient-signature)',
                        boxShadow: 'var(--shadow-violet-glow)',
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    {highlighted ? (
                      <span
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white px-3.5 py-1.5 rounded-full"
                        style={{ background: 'var(--gradient-signature)' }}
                      >
                        <Sparkles className="w-3 h-3" />
                        সবচেয়ে জনপ্রিয়
                      </span>
                    ) : (
                      <span
                        className="text-[11px] font-bold px-3 py-1 rounded-full text-[var(--color-violet-deep)]"
                        style={{ background: 'var(--gradient-signature-soft)' }}
                      >
                        {idx === 1 ? 'বেস্ট ভ্যালু' : 'কাস্টম স্কোপ'}
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-display text-2xl md:text-[26px] font-bold text-[var(--color-text-main)] leading-tight mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-6">
                    {pkg.subtitle}
                  </p>

                  {/* Highlighted Liquid-Amethyst Price Showcase Block */}
                  <div
                    className="rounded-2xl p-5 mb-7 border relative overflow-hidden"
                    style={{
                      background: highlighted
                        ? 'var(--gradient-signature)'
                        : 'var(--gradient-signature-soft)',
                      borderColor: highlighted
                        ? 'rgba(255, 255, 255, 0.25)'
                        : 'var(--color-glass-border-strong)',
                      boxShadow: highlighted ? 'var(--shadow-violet-glow)' : 'var(--shadow-xs)',
                    }}
                  >
                    <p
                      className={`font-display text-4xl md:text-[44px] font-bold tracking-tight leading-none ${
                        highlighted ? 'text-white' : 'text-gradient-nova'
                      }`}
                    >
                      {pkg.price_placeholder}
                    </p>
                    <p
                      className={`text-xs font-semibold mt-2 ${
                        highlighted ? 'text-white/85' : 'text-[var(--color-violet-deep)]'
                      }`}
                    >
                      {pkg.billing_note}
                    </p>
                  </div>

                  {/* Deliverables Checklist */}
                  <ul className="space-y-3.5 mb-8">
                    {features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm font-medium text-[var(--color-text-main)]">
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white"
                          style={{ background: 'var(--gradient-signature)' }}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <MagneticButton
                  href="#contact"
                  variant={highlighted ? 'primary' : 'glass'}
                  className="w-full py-3.5"
                >
                  {pkg.cta_label || 'Start a Project'}
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
