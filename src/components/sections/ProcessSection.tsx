'use client';

import { FileText, Layers, Rocket, Sparkles } from 'lucide-react';
import type { ProcessStepItem } from '@/lib/cms/types';

interface ProcessSectionProps {
  steps: ProcessStepItem[];
}

const STEP_ICONS = [FileText, Sparkles, Layers, Rocket];

/**
 * Clean 4-Step Editorial Process Grid (matches reference "From raw concept to retail-ready").
 */
export default function ProcessSection({ steps }: ProcessSectionProps) {
  return (
    <section id="process" data-reveal-section className="py-20 md:py-28 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14" data-reveal-heading>
          <p className="text-xs font-bold tracking-[0.12em] text-[var(--color-violet-hero)] mb-3">
            • কীভাবে আমরা কাজ করি
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] text-[var(--color-text-main)]">
            প্রথম আইডিয়া থেকে{' '}
            <span className="text-gradient-nova">নিখুঁত লঞ্চ পর্যন্ত।</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            const isAccent = idx === 1;

            return (
              <div
                key={step.id}
                data-reveal-item
                className="rounded-[24px] bg-[var(--color-surface)] border border-[var(--color-glass-border)] p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      data-reveal-icon
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isAccent
                          ? 'bg-[var(--color-violet-hero)] text-white shadow-sm'
                          : 'bg-[#2C0711] text-[var(--color-violet-hero)] border border-[var(--color-glass-border)]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-display text-xs font-bold text-[var(--color-text-subtle)]">
                      {step.step_number || `০${idx + 1}`}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[var(--color-text-main)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-[1.75]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-3.5 border-t border-[var(--color-glass-border)]">
                  <span className="text-[11px] font-bold text-[var(--color-violet-hero)]">
                    {step.deliverable_note}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
