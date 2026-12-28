/**
 * Moody Dark-Red Velvet Studio Background.
 * Balanced cinematic dark burgundy base (#160307) with rich glossy dark-crimson
 * silk light waves and subtle glowing red ember accents — matching the banner's exact vibe.
 */
export default function StudioBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{
        zIndex: 'var(--z-bg-decor)',
        background:
          'radial-gradient(ellipse 82% 70% at 16% 10%, #730417 0%, #3E030E 36%, #1D0308 70%, #100205 100%)',
      }}
    >
      {/* Top-Left Moody Glossy Crimson Sheen (exact banner upper-left focal glow) */}
      <div
        className="absolute -left-[10%] -top-[16%] w-[64vw] h-[58vh] rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(196, 10, 38, 0.48) 0%, rgba(120, 5, 24, 0.24) 46%, transparent 74%)',
        }}
      />

      {/* Right-Center Deep Ruby Ambient Glow */}
      <div
        className="absolute -right-[12%] top-[24%] w-[56vw] h-[56vw] max-w-[720px] max-h-[720px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(168, 8, 34, 0.34) 0%, rgba(92, 4, 18, 0.16) 46%, transparent 74%)',
        }}
      />

      {/* Bottom-Left Subtle Dark Wine Glow */}
      <div
        className="absolute -left-[12%] bottom-[-12%] w-[54vw] h-[48vh] rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(140, 8, 28, 0.28) 0%, rgba(72, 3, 14, 0.12) 48%, transparent 74%)',
        }}
      />

      {/* Glossy Sweeping Curved Dark-Crimson Silk Ribbons */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 w-full h-full opacity-75"
      >
        <defs>
          <linearGradient id="silkWave1" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#D60B2A" stopOpacity="0.34" />
            <stop offset="45%" stopColor="#8A041B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#260208" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silkWave2" x1="15%" y1="100%" x2="95%" y2="10%">
            <stop offset="0%" stopColor="#B80824" stopOpacity="0.24" />
            <stop offset="50%" stopColor="#E61C3C" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#3B020C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="glossArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF7A8E" stopOpacity="0" />
            <stop offset="50%" stopColor="#FF6B81" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FF7A8E" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M -120 -60 C 260 120, 620 420, 1560 760 L 1560 980 C 780 620, 260 320, -120 180 Z"
          fill="url(#silkWave1)"
        />
        <path
          d="M -100 680 C 340 440, 880 320, 1540 80 L 1540 260 C 920 480, 420 620, -100 860 Z"
          fill="url(#silkWave2)"
        />
        <path
          d="M -80 40 C 320 220, 740 480, 1520 790"
          stroke="url(#glossArc)"
          strokeWidth="1.8"
        />
        <path
          d="M -60 720 C 400 500, 900 360, 1500 130"
          stroke="url(#glossArc)"
          strokeWidth="1.3"
        />

        {/* Subtle Glowing Ember Sparks */}
        <circle cx="180" cy="240" r="2.2" fill="#FF7A8E" fillOpacity="0.7" />
        <circle cx="420" cy="680" r="2" fill="#FF4D64" fillOpacity="0.65" />
        <circle cx="890" cy="190" r="2.6" fill="#FF8C9E" fillOpacity="0.7" />
        <circle cx="1180" cy="540" r="2.2" fill="#FF3854" fillOpacity="0.65" />
        <circle cx="1310" cy="260" r="1.8" fill="#FFC2CC" fillOpacity="0.7" />
      </svg>

      {/* Fine Architectural Grid */}
      <div className="absolute inset-0 studio-grid-bg opacity-35" />
    </div>
  );
}
