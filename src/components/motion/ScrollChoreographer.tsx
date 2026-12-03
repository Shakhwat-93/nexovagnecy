'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide Scroll Choreography Engine (following site-motion-excellence-director & motion-director):
 * - Top 2px liquid-amethyst scrubbed reading progress bar (GPU scaleX only)
 * - Section-by-section beat sequence:
 *     1. Primary Move: [data-reveal-heading] glides up smoothly
 *     2. Secondary Support: [data-reveal-item] cascades with 65ms stagger
 * - Scrubbed depth scale on showcase frames ([data-scrub-scale]) on desktop
 * - Strict GPU-only properties (transform + opacity) & full prefers-reduced-motion bypass
 */
export default function ScrollChoreographer({ containerSelector = 'main' }: { containerSelector?: string }) {
  const reducedMotion = useReducedMotion();
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const root = document.querySelector(containerSelector);
    if (!root) return;

    const ctx = gsap.context(() => {
      // 1. Scrubbed Top Reading Progress Bar (transform: scaleX only)
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.25,
            },
          }
        );
      }

      // 2. Section-by-Section Beat Sequence Reveals
      const sections = gsap.utils.toArray<HTMLElement>('[data-reveal-section]');
      sections.forEach((section) => {
        const headings = section.querySelectorAll<HTMLElement>('[data-reveal-heading]');
        const items = section.querySelectorAll<HTMLElement>('[data-reveal-item]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });

        if (headings.length > 0) {
          tl.fromTo(
            headings,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        }

        if (items.length > 0) {
          tl.fromTo(
            items,
            { y: 28, opacity: 0, scale: 0.975 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.64,
              stagger: { each: 0.065, amount: Math.min(0.45, items.length * 0.065) },
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            headings.length > 0 ? '-=0.44' : 0
          );
        }
      });

      // 3. Desktop-Only Scrubbed Depth Scale on Key Visual Frames (e.g., Showreel Theater)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const scrubFrames = gsap.utils.toArray<HTMLElement>('[data-scrub-scale]');
        scrubFrames.forEach((frame) => {
          gsap.fromTo(
            frame,
            { scale: 0.93, y: 34, opacity: 0.65 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top 90%',
                end: 'top 38%',
                scrub: 0.7,
              },
            }
          );
        });
      });

      // Refresh ScrollTrigger once fonts/images settle
      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, [reducedMotion, containerSelector]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[3px] pointer-events-none"
      style={{ zIndex: 'calc(var(--z-navbar) + 10)' }}
    >
      <div
        ref={progressBarRef}
        className="w-full h-full origin-left will-change-transform"
        style={{
          background: 'var(--gradient-signature)',
          transform: 'scaleX(0)',
        }}
      />
    </div>
  );
}
