'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import type { PackageItem } from '@/lib/cms/types';
import MagneticButton from '@/components/ui/MagneticButton';

interface PackagesSectionProps {
  packages: PackageItem[];
}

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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-violet-hero)] mb-3">
            ENGAGEMENT PACKAGES
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-[0.96] tracking-[-0.025em] text-[var(--color-text-main)] mb-4">
            <span className="font-sans font-normal block text-2xl md:text-3xl mb-1">
              Transparent Scopes,
            </span>
            <span className="text-gradient-nova">TAILORED VALUE</span>
          </h2>
          <p className="text-sm md:text-base text-[var(--color-text-muted)]">
            Every price and deliverable below is a placeholder you can update anytime from the Admin Panel or Google Sheets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {activePackages.map((pkg) => {
            const highlighted = pkg.highlighted === 'true';
            const features = (pkg.features || '')
              .split('|')
              .map((f) => f.trim())
              .filter(Boolean);

            return (
              <div
                key={pkg.id}
                data-reveal-item
                className={`rounded-[28px] p-7 md:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                  highlighted
                    ? 'glass-panel-strong ring-2 ring-[var(--color-violet-hero)]'
                    : 'glass-panel'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="font-display text-2xl font-bold text-[var(--color-text-main)]">
                      {pkg.name}
                    </h3>
                    {highlighted ? (
                      <span
                        className="text-[10px] font-bold uppercase tracking-widest text-white px-3 py-1 rounded-full"
                        style={{ background: 'var(--gradient-signature)' }}
                      >
                        Popular
                      </span>
                    ) : null}
                  </div>

                  <p className="text-sm text-[var(--color-text-muted)] mb-6">{pkg.subtitle}</p>

                  <div className="pb-6 mb-6 border-b border-[var(--color-glass-border)]">
                    <p className="font-display text-2xl md:text-3xl font-bold text-gradient-nova">
                      {pkg.price_placeholder}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">
                      {pkg.billing_note}
                    </p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--color-text-main)]">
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
                  className="w-full"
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
