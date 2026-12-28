'use client';

import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { ProjectItem } from '@/lib/cms/types';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import ViewportVideo from '@/components/ui/ViewportVideo';

interface WorkSectionProps {
  projects: ProjectItem[];
}

const CATEGORIES = [
  { key: 'All', label: 'সবগুলো' },
  { key: 'Motion Video', label: 'মোশন ভিডিও' },
  { key: 'Website', label: 'ওয়েবসাইট' },
  { key: 'SaaS', label: 'সাস প্রোডাক্ট' },
  { key: 'Digital', label: 'ডিজিটাল' },
];

const CATEGORY_LABEL_MAP: Record<string, string> = {
  'Motion Video': 'মোশন ভিডিও',
  Website: 'ওয়েবসাইট',
  SaaS: 'সাস প্রোডাক্ট',
  Digital: 'ডিজিটাল',
};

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
            <p className="text-xs font-bold tracking-[0.08em] text-[var(--color-violet-hero)] mb-3">
              আমাদের নির্বাচিত কাজসমূহ
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.18] text-[var(--color-text-main)]">
              <span className="font-sans font-medium block text-xl md:text-2xl mb-1">
                প্রতিটি প্রজেক্টেই
              </span>
              <span className="text-gradient-nova inline-block py-1">স্টুডিওর নিজস্ব স্বাক্ষর</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="প্রজেক্ট ক্যাটাগরি ফিল্টার">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'btn-nova-primary text-white'
                      : 'glass-panel text-[var(--color-text-muted)] hover:text-[var(--color-violet-hero)]'
                  }`}
                >
                  {cat.label}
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

                  {/* Specular crimson sheen on hover */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 20%, rgba(255, 30, 60, 0.24), transparent 65%)',
                    }}
                  />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#12080B]/90 border border-[var(--color-glass-border-strong)] text-white shadow-xs">
                      {CATEGORY_LABEL_MAP[project.category] || project.category}
                    </span>
                    {isPlaceholder ? (
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[var(--color-violet-hero)] text-white">
                        স্লট রেডি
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
                        target={project.live_url.startsWith('/') ? undefined : '_blank'}
                        rel={project.live_url.startsWith('/') ? undefined : 'noopener noreferrer'}
                        className="text-xs font-semibold text-[var(--color-violet-hero)] inline-flex items-center gap-1 hover:underline"
                      >
                        সব দেখুন <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-[var(--color-text-muted)] inline-flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-[var(--color-violet-hero)]" />
                        অ্যাডমিন থেকে পরিবর্তনযোগ্য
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
