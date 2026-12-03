'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ServiceItem } from '@/lib/cms/types';
import { novaScrollState } from '@/lib/motion/scrollState';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import ViewportVideo from '@/components/ui/ViewportVideo';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  services: ServiceItem[];
}

export default function ServicesSection({ services }: ServicesSectionProps) {
  const activeServices = services.filter((s) => s.active !== 'false');
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    novaScrollState.activeServiceIndex = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || activeServices.length === 0) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: `+=${activeServices.length * 460}`,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const idx = Math.min(
            activeServices.length - 1,
            Math.floor(self.progress * activeServices.length)
          );
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
      return () => trigger.kill();
    });

    return () => mm.revert();
  }, [activeServices.length, reducedMotion]);

  if (activeServices.length === 0) return null;

  const current = activeServices[activeIndex] ?? activeServices[0];
  const deliverables = (current.deliverables || '')
    .split('|')
    .map((d) => d.trim())
    .filter(Boolean);

  return (
    <section
      id="services"
      ref={sectionRef}
      data-reveal-section
      className="relative py-24 lg:py-0 lg:min-h-screen flex items-center px-5 md:px-10"
      style={{ zIndex: 'var(--z-content)' }}
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left side leaves open stage for the orbiting 3D Service Panels on desktop */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div data-reveal-heading>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-violet-hero)] mb-3">
              WHAT WE DO
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-[0.98] tracking-[-0.02em] text-[var(--color-text-main)] mb-4">
              <span className="font-sans font-normal block text-2xl md:text-3xl mb-1">
                Four Disciplines,
              </span>
              <span className="text-gradient-nova">ONE NOVA STUDIO</span>
            </h2>
            <p className="text-sm md:text-base text-[var(--color-text-muted)] max-w-md leading-relaxed">
              Scroll or select a discipline to rotate the studio orbit and inspect deliverables.
            </p>
          </div>

          {/* Interactive Service Selector Pills */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-md" role="tablist" aria-label="Nexova Services">
            {activeServices.map((srv, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left px-4 py-3 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                    selected
                      ? 'btn-nova-primary text-white'
                      : 'glass-panel text-[var(--color-text-main)] hover:border-[var(--color-violet-hero)]'
                  }`}
                >
                  <span className="block opacity-75 text-[10px] tracking-widest uppercase mb-0.5">
                    {srv.badge || `0${idx + 1}`}
                  </span>
                  <span className="leading-snug">{srv.title}</span>
                </button>
              );
            })}
          </div>

          {/* Ambient Looping Studio Reel Preview Card */}
          <div className="hidden lg:block mt-6 max-w-md glass-panel-strong rounded-2xl p-2 overflow-hidden">
            <div className="relative h-36 rounded-xl overflow-hidden bg-[#140B29]">
              <ViewportVideo
                src="/media/scenes/services-scene.mp4"
                poster="/media/scenes/services-poster.jpg"
                alt="Nexova Studio Motion Preview"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1A1033]/55 via-transparent to-transparent flex items-end p-3.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/95">
                  Nexova In Motion · 60fps Craft
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Active Frosted Glass Service Card */}
        <div className="lg:col-span-7" data-reveal-item>
          <div
            role="tabpanel"
            className="glass-panel-strong rounded-[28px] p-7 md:p-10 transition-all duration-300"
          >
            <div className="flex items-center justify-between gap-4 mb-6">
              <span
                className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-violet-deep)]"
                style={{ background: 'var(--gradient-signature-soft)' }}
              >
                {current.badge}
              </span>
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(activeServices.length).padStart(2, '0')}
              </span>
            </div>

            <h3 className="font-display text-2xl md:text-4xl font-bold text-[var(--color-text-main)] tracking-tight mb-2">
              {current.title}
            </h3>
            <p className="text-sm md:text-base font-medium text-[var(--color-violet-hero)] mb-4">
              {current.tagline}
            </p>
            <p className="text-sm md:text-base text-[var(--color-text-muted)] leading-relaxed mb-7">
              {current.description}
            </p>

            {/* Deliverables Checklist */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {deliverables.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-2xl bg-white/65 border border-[var(--color-glass-border)] px-4 py-3 text-sm font-medium text-[var(--color-text-main)]"
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white"
                    style={{ background: 'var(--gradient-signature)' }}
                  >
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between pt-5 border-t border-[var(--color-glass-border)]">
              <span className="text-xs text-[var(--color-text-muted)]">
                Editable anytime from Google Sheets CMS
              </span>
              <a
                href="#contact"
                className="text-sm font-semibold text-[var(--color-violet-hero)] hover:text-[var(--color-violet-deep)] inline-flex items-center gap-1.5"
              >
                Inquire about this <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
