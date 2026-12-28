/**
 * Glossy Crimson Silk-Wave Studio Background.
 * Recreates the exact vibrant glossy scarlet waves, luminous ruby depth,
 * specular light ribbons, and ember sparks of the Nexova Hub brand banner
 * with 100% GPU vector sharpness and zero image-load delay.
 */
export default function StudioBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{
        zIndex: 'var(--z-bg-decor)',
        background:
          'radial-gradient(ellipse 85% 75% at 18% 12%, #B8041E 0%, #6A0314 38%, #34030B 72%, #1E0207 100%)',
      }}
    >
      {/* Top-Left Vibrant Glossy Scarlet Pool (matches banner upper-left sheen) */}
      <div
        className="absolute -left-[10%] -top-[14%] w-[68vw] h-[64vh] rounded-full opacity-85"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 24, 52, 0.62) 0%, rgba(196, 6, 34, 0.32) 45%, transparent 74%)',
        }}
      />

      {/* Right-Center Glossy Ruby Highlight Pool */}
      <div
        className="absolute -right-[10%] top-[24%] w-[58vw] h-[58vw] max-w-[760px] max-h-[760px] rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(235, 16, 46, 0.44) 0%, rgba(145, 4, 26, 0.2) 46%, transparent 74%)',
        }}
      />

      {/* Bottom-Left Warm Crimson Glow */}
      <div
        className="absolute -left-[12%] bottom-[-10%] w-[58vw] h-[52vh] rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(210, 12, 42, 0.38) 0%, rgba(110, 4, 20, 0.16) 48%, transparent 74%)',
        }}
      />

      {/* Glossy Sweeping Curved Silk-Light Ribbons (exact banner wave geometry) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 w-full h-full opacity-90"
      >
        <defs>
          <linearGradient id="silkWave1" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#FF3352" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#D80624" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#5C0010" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silkWave2" x1="15%" y1="100%" x2="95%" y2="10%">
            <stop offset="0%" stopColor="#FF1E3C" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#FF6B81" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#8A0018" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="glossArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF9AA8" stopOpacity="0" />
            <stop offset="50%" stopColor="#FF8899" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#FF9AA8" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Wide sweeping glossy scarlet ribbon from top-left across center */}
        <path
          d="M -120 -60 C 260 120, 620 420, 1560 760 L 1560 980 C 780 620, 260 320, -120 180 Z"
          fill="url(#silkWave1)"
        />

        {/* Secondary glossy crimson cross-wave */}
        <path
          d="M -100 680 C 340 440, 880 320, 1540 80 L 1540 260 C 920 480, 420 620, -100 860 Z"
          fill="url(#silkWave2)"
        />

        {/* Crisp Specular Glass Highlight Arcs */}
        <path
          d="M -80 40 C 320 220, 740 480, 1520 790"
          stroke="url(#glossArc)"
          strokeWidth="2.2"
        />
        <path
          d="M -60 720 C 400 500, 900 360, 1500 130"
          stroke="url(#glossArc)"
          strokeWidth="1.6"
        />

        {/* Subtle Glowing Ember Sparks */}
        <circle cx="180" cy="240" r="2.6" fill="#FF8C9E" fillOpacity="0.85" />
        <circle cx="420" cy="680" r="2.2" fill="#FF5A70" fillOpacity="0.75" />
        <circle cx="890" cy="190" r="3" fill="#FFA4B2" fillOpacity="0.8" />
        <circle cx="1180" cy="540" r="2.5" fill="#FF4D64" fillOpacity="0.75" />
        <circle cx="1310" cy="260" r="2" fill="#FFD0D8" fillOpacity="0.8" />
        <circle cx="640" cy="460" r="2.2" fill="#FF7A8E" fillOpacity="0.65" />
      </svg>

      {/* Fine Architectural Grid */}
      <div className="absolute inset-0 studio-grid-bg opacity-40" />
    </div>
  );
}
