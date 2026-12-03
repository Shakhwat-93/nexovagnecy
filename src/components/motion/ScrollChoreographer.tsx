'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Silky 3D Perspective Scroll Choreography Engine (GPU-only transform3d + opacity).
 * Scrubbed with weighted inertia (scrub: 1.15) so every section's text, cards, and icons
 * glide into 3D space one by one as you scroll — zero WebGL lag, 60-120fps smooth.
 */
export default function ScrollChoreographer({ containerSelector = 'main' }: { containerSelector?: string }) {
  const reducedMotion = useReducedMotion();
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const root = document.querySelector(containerSelector);
    if (!root) return;

    const ctx = gsap.context(() => {
      // 1. Scrubbed Top Liquid-Amethyst Progress Hairline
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

      const mm = gsap.matchMedia();

      // Desktop & Tablet: Rich 3D perspective scroll-scrubbed choreography
      mm.add('(min-width: 768px)', () => {
        const sections = gsap.utils.toArray<HTMLElement>('[data-reveal-section]');

        sections.forEach((section) => {
          section.style.perspective = '1200px';

          const headings = section.querySelectorAll<HTMLElement>('[data-reveal-heading]');
          const items = section.querySelectorAll<HTMLElement>('[data-reveal-item]');
          const icons = section.querySelectorAll<HTMLElement>('[data-reveal-icon]');

          // Headings glide up with subtle 3D tilt-in
          if (headings.length > 0) {
            gsap.fromTo(
              headings,
              {
                y: 52,
                rotateX: 14,
                opacity: 0,
                transformOrigin: '50% 100%',
              },
              {
                y: 0,
                rotateX: 0,
                opacity: 1,
                ease: 'power2.out',
                stagger: 0.12,
                scrollTrigger: {
                  trigger: section,
                  start: 'top 92%',
                  end: 'top 52%',
                  scrub: 1.05,
                },
              }
            );
          }

          // Cards arrive ONE BY ONE in 3D perspective space, scrubbed smoothly to scroll
          if (items.length > 0) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: items[0].parentElement || section,
                start: 'top 92%',
                end: items.length > 6 ? 'center 52%' : 'bottom 78%',
                scrub: 1.15,
              },
            });

            tl.fromTo(
              items,
              {
                y: 78,
                z: -90,
                rotateX: 18,
                rotateY: (i: number) => (i % 2 === 0 ? -6 : 6),
                scale: 0.91,
                opacity: 0,
                transformOrigin: '50% 80%',
                force3D: true,
              },
              {
                y: 0,
                z: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                opacity: 1,
                duration: 1,
                stagger: { each: 0.22, amount: Math.min(1.6, items.length * 0.22) },
                ease: 'power3.out',
                force3D: true,
              }
            );
          }

          // Icons bloom into 3D space with a crisp rotation as their cards settle
          if (icons.length > 0) {
            gsap.fromTo(
              icons,
              {
                scale: 0.5,
                rotateZ: -20,
                rotateY: 38,
                opacity: 0,
                force3D: true,
              },
              {
                scale: 1,
                rotateZ: 0,
                rotateY: 0,
                opacity: 1,
                stagger: { each: 0.16, amount: Math.min(1.2, icons.length * 0.16) },
                ease: 'back.out(1.4)',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 84%',
                  end: 'center 56%',
                  scrub: 1.1,
                },
              }
            );
          }
        });

        // Showreel Theater: Cinematic 3D tilt-flat & depth zoom on scroll
        const scrubFrames = gsap.utils.toArray<HTMLElement>('[data-scrub-scale]');
        scrubFrames.forEach((frame) => {
          gsap.fromTo(
            frame,
            {
              scale: 0.88,
              y: 64,
              rotateX: 14,
              opacity: 0.45,
              transformPerspective: 1200,
              transformOrigin: '50% 80%',
            },
            {
              scale: 1,
              y: 0,
              rotateX: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: frame,
                start: 'top 92%',
                end: 'top 32%',
                scrub: 1.15,
              },
            }
          );
        });
      });

      // Mobile (< 768px): Lighter, crisp one-by-one smooth scroll reveals (no heavy 3D tilt)
      mm.add('(max-width: 767px)', () => {
        const items = gsap.utils.toArray<HTMLElement>(
          '[data-reveal-heading], [data-reveal-item], [data-scrub-scale]'
        );
        items.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 36, scale: 0.96, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                end: 'top 64%',
                scrub: 0.85,
              },
            }
          );
        });
      });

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
