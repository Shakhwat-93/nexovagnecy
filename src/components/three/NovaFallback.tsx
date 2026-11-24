'use client';

export default function NovaFallback() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 'var(--z-bg-canvas)' }}
    >
      {/* Hero focal violet disk + subtle rings fallback for non-WebGL / reduced-motion */}
      <div
        className="absolute right-[-12%] md:right-[8%] top-[16%] w-[320px] h-[320px] md:w-[460px] md:h-[460px] rounded-full opacity-90"
        style={{
          background: 'var(--gradient-violet-disk)',
          boxShadow: 'var(--shadow-violet-glow)',
        }}
      />
      <div
        className="absolute right-[-18%] md:right-[4%] top-[11%] w-[420px] h-[420px] md:w-[580px] md:h-[580px] rounded-full border"
        style={{ borderColor: 'var(--color-violet-ring)' }}
      />
    </div>
  );
}
