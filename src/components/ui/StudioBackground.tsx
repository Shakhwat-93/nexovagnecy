/**
 * Obsidian Noir + Crimson Light-Beam Studio Background.
 * Recreates the exact diagonal scarlet light streaks, deep ruby glow pools,
 * and subtle red ember atmosphere of the new Nexova Hub brand identity.
 */
export default function StudioBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 'var(--z-bg-decor)' }}
    >
      {/* Top Radial Crimson Studio Pool */}
      <div
        className="absolute inset-x-0 top-0 h-[82vh]"
        style={{ background: 'var(--gradient-studio-pool)' }}
      />

      {/* Sweeping Diagonal Crimson Ribbon Beam 1 (exact brand-art feel) */}
      <div
        className="absolute -left-[25%] top-[18%] w-[150%] h-[220px] -rotate-[22deg] opacity-45"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(168, 8, 36, 0.22) 25%, rgba(255, 30, 60, 0.36) 52%, rgba(130, 4, 24, 0.2) 78%, transparent 100%)',
        }}
      />

      {/* Sweeping Diagonal Crimson Ribbon Beam 2 */}
      <div
        className="absolute -left-[20%] bottom-[12%] w-[145%] h-[160px] -rotate-[22deg] opacity-35"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255, 30, 60, 0.26) 35%, rgba(110, 4, 22, 0.16) 72%, transparent 100%)',
        }}
      />

      {/* Deep Ruby Ambient Glow (Top-Right) */}
      <div
        className="absolute -right-[12%] top-[2%] w-[52vw] h-[52vw] max-w-[700px] max-h-[700px] rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 30, 60, 0.22) 0%, rgba(130, 4, 26, 0.1) 44%, rgba(7, 5, 8, 0) 72%)',
        }}
      />

      {/* Deep Ruby Ambient Glow (Bottom-Left) */}
      <div
        className="absolute -left-[12%] bottom-[2%] w-[54vw] h-[54vw] max-w-[720px] max-h-[720px] rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(220, 16, 48, 0.2) 0%, rgba(90, 4, 18, 0.08) 46%, rgba(7, 5, 8, 0) 74%)',
        }}
      />

      {/* Fine Crimson Architectural Grid */}
      <div className="absolute inset-0 studio-grid-bg opacity-55" />

      {/* Crisp Concentric Studio Guide Rings + Floating Ember Dots */}
      <svg
        viewBox="0 0 800 800"
        fill="none"
        className="absolute -right-[14%] top-[4%] w-[640px] h-[640px] md:w-[900px] md:h-[900px] opacity-65"
      >
        <circle cx="400" cy="400" r="360" stroke="var(--color-violet-hero)" strokeOpacity="0.16" strokeWidth="1" />
        <circle cx="400" cy="400" r="285" stroke="var(--color-violet-hero)" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="6 10" />
        <circle cx="400" cy="400" r="205" stroke="var(--color-violet-light)" strokeOpacity="0.14" strokeWidth="1" />
        <circle cx="760" cy="400" r="4" fill="#FF1E3C" fillOpacity="0.85" />
        <circle cx="115" cy="400" r="3.5" fill="#FF6B7F" fillOpacity="0.8" />
        <circle cx="520" cy="140" r="2.5" fill="#FF4D64" fillOpacity="0.7" />
        <circle cx="240" cy="610" r="2" fill="#FF1E3C" fillOpacity="0.6" />
      </svg>
    </div>
  );
}
