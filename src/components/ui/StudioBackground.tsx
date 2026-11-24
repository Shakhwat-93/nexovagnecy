'use client';

/**
 * Designed Luminous White Studio Background Layers:
 * - Soft radial lavender/white light pools
 * - 3.5% subtle marble-vein & noise grain SVG texture
 * - Fine architectural violet guide grid
 * - Slowly drifting concentric violet circle rings
 */
export default function StudioBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 'var(--z-bg-decor)' }}
    >
      {/* Top Radial Amethyst Light Pool */}
      <div
        className="absolute inset-x-0 top-0 h-[78vh]"
        style={{ background: 'var(--gradient-studio-pool)' }}
      />

      {/* Luminous Amethyst Glass Glow (Top-Right) */}
      <div
        className="absolute -right-[8%] top-[8%] w-[46vw] h-[46vw] max-w-[620px] max-h-[620px] rounded-full blur-3xl opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(164, 100, 255, 0.34) 0%, rgba(115, 40, 232, 0.14) 42%, rgba(248, 246, 252, 0) 72%)',
        }}
      />

      {/* Secondary Ambient Light Pool (Bottom-Left) */}
      <div
        className="absolute -left-[10%] bottom-[6%] w-[54vw] h-[54vw] max-w-[700px] max-h-[700px] rounded-full blur-3xl opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(199, 155, 255, 0.36) 0%, rgba(115, 40, 232, 0.1) 46%, rgba(248, 246, 252, 0) 72%)',
        }}
      />

      {/* Fine Architectural Grid */}
      <div className="absolute inset-0 studio-grid-bg opacity-65" />

      {/* Subtle Soft-Veined Marble / Noise Grain Overlay (~4% opacity) */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
        <filter id="nexovaMarbleGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#nexovaMarbleGrain)" />
      </svg>

      {/* Slowly Drifting Concentric Violet Guide Rings */}
      <div className="absolute -right-[14%] top-[4%] w-[640px] h-[640px] md:w-[920px] md:h-[920px] animate-orbit-slow opacity-70">
        <svg viewBox="0 0 800 800" fill="none" className="w-full h-full">
          <circle cx="400" cy="400" r="360" stroke="var(--color-violet-hero)" strokeOpacity="0.1" strokeWidth="1" />
          <circle cx="400" cy="400" r="285" stroke="var(--color-violet-hero)" strokeOpacity="0.13" strokeWidth="1" strokeDasharray="6 10" />
          <circle cx="400" cy="400" r="205" stroke="var(--color-violet-deep)" strokeOpacity="0.09" strokeWidth="1" />
          <circle cx="760" cy="400" r="4" fill="var(--color-violet-hero)" fillOpacity="0.45" />
          <circle cx="115" cy="400" r="3.5" fill="var(--color-lavender-accent)" fillOpacity="0.7" />
        </svg>
      </div>

      <div className="absolute -left-[18%] top-[48%] w-[520px] h-[520px] md:w-[740px] md:h-[740px] animate-orbit-reverse opacity-55">
        <svg viewBox="0 0 600 600" fill="none" className="w-full h-full">
          <circle cx="300" cy="300" r="270" stroke="var(--color-violet-hero)" strokeOpacity="0.09" strokeWidth="1" />
          <circle cx="300" cy="300" r="195" stroke="var(--color-violet-hero)" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="4 10" />
          <circle cx="300" cy="30" r="3.5" fill="var(--color-violet-hero)" fillOpacity="0.4" />
        </svg>
      </div>
    </div>
  );
}
