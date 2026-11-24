/**
 * Ultra-fast GPU-only Luminous White + Amethyst Studio Background.
 * Zero heavy SVG feTurbulence filters and zero blur-3xl repaints.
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

      {/* Luminous Amethyst Glass Glow (Top-Right — pure radial gradient, zero filter blur cost) */}
      <div
        className="absolute -right-[10%] top-[4%] w-[52vw] h-[52vw] max-w-[680px] max-h-[680px] rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(164, 100, 255, 0.24) 0%, rgba(115, 40, 232, 0.08) 42%, rgba(248, 246, 252, 0) 72%)',
        }}
      />

      {/* Secondary Ambient Light Pool (Bottom-Left) */}
      <div
        className="absolute -left-[10%] bottom-[4%] w-[56vw] h-[56vw] max-w-[720px] max-h-[720px] rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(199, 155, 255, 0.26) 0%, rgba(115, 40, 232, 0.06) 46%, rgba(248, 246, 252, 0) 72%)',
        }}
      />

      {/* Fine Architectural Grid */}
      <div className="absolute inset-0 studio-grid-bg opacity-60" />

      {/* Crisp Static Concentric Guide Rings (zero continuous paint cost) */}
      <svg
        viewBox="0 0 800 800"
        fill="none"
        className="absolute -right-[14%] top-[4%] w-[640px] h-[640px] md:w-[900px] md:h-[900px] opacity-65"
      >
        <circle cx="400" cy="400" r="360" stroke="var(--color-violet-hero)" strokeOpacity="0.1" strokeWidth="1" />
        <circle cx="400" cy="400" r="285" stroke="var(--color-violet-hero)" strokeOpacity="0.13" strokeWidth="1" strokeDasharray="6 10" />
        <circle cx="400" cy="400" r="205" stroke="var(--color-violet-deep)" strokeOpacity="0.09" strokeWidth="1" />
        <circle cx="760" cy="400" r="4" fill="var(--color-violet-hero)" fillOpacity="0.45" />
        <circle cx="115" cy="400" r="3.5" fill="var(--color-lavender-accent)" fillOpacity="0.7" />
      </svg>
    </div>
  );
}
