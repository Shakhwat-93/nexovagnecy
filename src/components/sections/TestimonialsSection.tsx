'use client';

import { Quote } from 'lucide-react';
import type { TestimonialItem } from '@/lib/cms/types';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const active = testimonials.filter((t) => t.active !== 'false');
  if (active.length === 0) return null;

  return (
    <section
      id="testimonials"
      data-reveal-section
      className="relative py-20 md:py-28 px-5 md:px-10"
      style={{ zIndex: 'var(--z-content)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12" data-reveal-heading>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-violet-hero)] mb-3">
              CLIENT VOICES
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-[1.02] text-[var(--color-text-main)]">
              Testimonials
            </h2>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            Placeholder slots — replace with verified client quotes in /admin
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {active.map((item) => {
            const isPlaceholder = item.is_placeholder === 'true';
            return (
              <figure
                key={item.id}
                data-reveal-item
                className="glass-panel rounded-3xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div data-reveal-icon>
                      <Quote className="w-7 h-7 text-[var(--color-violet-hero)] opacity-70" />
                    </div>
                    {isPlaceholder ? (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--color-surface)] text-[var(--color-violet-deep)]">
                        Placeholder Slot
                      </span>
                    ) : null}
                  </div>
                  <blockquote className="text-sm md:text-base text-[var(--color-text-main)] leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="pt-4 border-t border-[var(--color-glass-border)]">
                  <p className="font-display font-bold text-sm text-[var(--color-text-main)]">
                    {item.author_name}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {item.author_role}
                    {item.company ? ` · ${item.company}` : ''}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
