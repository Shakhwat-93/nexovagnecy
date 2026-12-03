'use client';

import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { ProjectItem } from '@/lib/cms/types';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import ViewportVideo from '@/components/ui/ViewportVideo';

interface WorkSectionProps {
  projects: ProjectItem[];
}

const CATEGORIES = ['All', 'Motion Video', 'Website', 'SaaS', 'Digital'];

export default function WorkSection({ projects }: WorkSectionProps) {
  const reducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const activeProjects = projects.filter((p) => p.active !== 'false');
  const filtered =
    selectedCategory === 'All'
      ? activeProjects
      : activeProjects.filter((p) => p.category === selectedCategory);

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section
      id="work"
      data-reveal-section
      className="relative py-24 md:py-32 px-5 md:px-10"
      style={{ zIndex: 'var(--z-content)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" data-reveal-heading>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-violet-hero)] mb-3">
              SELECTED WORK
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold leading-[0.96] tracking-[-0.025em] text-[var(--color-text-main)]">
              <span className="font-sans font-normal block text-2xl md:text-3xl mb-1">
                Showcase &
              </span>
              <span className="text-gradient-nova">PORTFOLIO SLOTS</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'btn-nova-primary text-white'
                      : 'glass-panel text-[var(--color-text-muted)] hover:text-[var(--color-violet-hero)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid with 3D Specular Hover Distortion */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filtered.map((project) => {
            const tags = (project.tags || '')
              .split('|')
              .map((t) => t.trim())
              .filter(Boolean);
            const isPlaceholder = project.is_placeholder === 'true';

            return (
              <article
                key={project.id}
                data-reveal-item
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
                className="group glass-panel-strong rounded-[28px] overflow-hidden transition-transform duration-300 ease-out will-change-transform flex flex-col"
              >
                {/* Visual Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface)] border-b border-[var(--color-glass-border)]">
                  {project.category === 'Motion Video' ? (
                    <ViewportVideo
                      src={project.video_url || '/media/scenes/work-motion-scene.mp4'}
                      poster="/media/scenes/work-poster.jpg"
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={project.thumbnail_url || '/media/project-web.svg'}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  )}

                  {/* Specular violet sheen on hover */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 20%, rgba(123, 47, 242, 0.16), transparent 65%)',
                    }}
                  />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/90 text-[var(--color-violet-deep)] shadow-xs">
                      {project.category}
                    </span>
                    {isPlaceholder ? (
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[var(--color-violet-hero)] text-white">
                        Placeholder Slot
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[var(--color-text-main)] mb-2 group-hover:text-[var(--color-violet-hero)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-5">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--color-glass-border)]">
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--color-surface)] text-[var(--color-text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.live_url ? (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[var(--color-violet-hero)] inline-flex items-center gap-1 hover:underline"
                      >
                        View Live <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-[var(--color-text-muted)] inline-flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-[var(--color-violet-hero)]" />
                        Editable in /admin
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
