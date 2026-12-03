'use client';

import { DEMO_SECTIONS, getDriveThumbnailUrl } from '@/lib/cms/demos';

interface MarqueeCard {
  id: string;
  title: string;
  category: string;
  thumb: string;
  fallback: string;
}

const FALLBACKS = [
  '/media/scenes/hero-poster.jpg',
  '/media/scenes/services-poster.jpg',
  '/media/scenes/work-poster.jpg',
  '/media/scenes/showreel-poster.jpg',
];

function buildHeroRows(): [MarqueeCard[], MarqueeCard[], MarqueeCard[]] {
  // Pick a diverse mix of flagship projects across Featured, SaaS, Product, Academy & Travel
  const pool: MarqueeCard[] = [];
  let fIdx = 0;

  for (const sec of DEMO_SECTIONS) {
    for (const vid of sec.videos.slice(0, 4)) {
      pool.push({
        id: vid.id,
        title: vid.title,
        category: sec.shortLabel,
        thumb: getDriveThumbnailUrl(vid.driveId),
        fallback: FALLBACKS[fIdx++ % FALLBACKS.length],
      });
    }
  }

  const row1 = pool.slice(0, 7);
  const row2 = pool.slice(7, 14);
  const row3 = pool.slice(14, 21);

  return [row1, row2.length ? row2 : row1, row3.length ? row3 : row1];
}

const [ROW_1, ROW_2, ROW_3] = buildHeroRows();

function MarqueeTrack({
  items,
  animClass,
}: {
  items: MarqueeCard[];
  animClass: string;
}) {
  // Duplicate items once for seamless -50% infinite loop
  const track = [...items, ...items];

  return (
    <div className={`flex items-center gap-4 w-max ${animClass}`}>
      {track.map((item, idx) => (
        <div
          key={`${item.id}-${idx}`}
          className="relative w-[220px] sm:w-[260px] md:w-[300px] aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--color-glass-border)] bg-white/80 shadow-xs shrink-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.thumb}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = item.fallback;
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-gradient-to-t from-[#180E30]/75 via-[#180E30]/25 to-transparent flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-white truncate">
              {item.title}
            </span>
            <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-xs shrink-0">
              {item.category}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Pure GPU-accelerated Hero background showcasing Nexova's real client projects
 * gliding smoothly one after another behind a calibrated Luminous White veil
 * so foreground Hero typography stays razor-sharp and effortless to read.
 */
export default function HeroProjectBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Angled 3-Row Gliding Project Gallery */}
      <div className="absolute -inset-x-24 -inset-y-10 flex flex-col justify-center gap-4 -rotate-3 scale-[1.04] opacity-[0.34] md:opacity-[0.38]">
        <MarqueeTrack items={ROW_1} animClass="animate-marquee-left" />
        <MarqueeTrack items={ROW_2} animClass="animate-marquee-right" />
        <MarqueeTrack items={ROW_3} animClass="animate-marquee-left-slow" />
      </div>

      {/* Calibrated Luminous White + Soft Amethyst Readability Veil (stronger on left text zone) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(248, 246, 252, 0.96) 0%, rgba(248, 246, 252, 0.9) 38%, rgba(248, 246, 252, 0.58) 68%, rgba(248, 246, 252, 0.72) 100%)',
        }}
      />

      {/* Top & Bottom Edge Soft Fade into Page Base */}
      <div
        className="absolute inset-x-0 top-0 h-32"
        style={{
          background:
            'linear-gradient(180deg, var(--color-bg-base) 0%, rgba(248, 246, 252, 0) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-36"
        style={{
          background:
            'linear-gradient(0deg, var(--color-bg-base) 0%, rgba(248, 246, 252, 0) 100%)',
        }}
      />
    </div>
  );
}
