'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Film, ArrowUpRight } from 'lucide-react';
import CornerFrame from '@/components/ui/CornerFrame';
import MagneticButton from '@/components/ui/MagneticButton';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

interface ShowreelSectionProps {
  settings: Record<string, string>;
}

export default function ShowreelSection({ settings }: ShowreelSectionProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoMissing, setVideoMissing] = useState(false);

  const videoUrl =
    !settings.showreel_video_url ||
    settings.showreel_video_url.includes('nexova-logo-animation') ||
    settings.showreel_video_url.includes('showreel.mp4')
      ? '/media/scenes/showreel-master.mp4'
      : settings.showreel_video_url;
  const posterUrl =
    !settings.showreel_poster_url || settings.showreel_poster_url.includes('nexova-logo')
      ? '/media/scenes/showreel-poster.jpg'
      : settings.showreel_poster_url;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    containerRef.current.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    if (!containerRef.current) return;
    containerRef.current.style.transform = 'perspective(1200px) rotateX(2deg) rotateY(-2deg)';
  };

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || videoMissing || reducedMotion) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            vid.play().then(() => setPlaying(true)).catch(() => {});
          } else {
            vid.pause();
            setPlaying(false);
          }
        });
      },
      { threshold: 0.45 }
    );
    io.observe(vid);
    return () => io.disconnect();
  }, [videoMissing, reducedMotion]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid || videoMissing) return;
    if (vid.paused) {
      vid.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  };

  return (
    <section
      id="showreel"
      data-reveal-section
      className="relative py-24 md:py-32 px-5 md:px-10"
      style={{ zIndex: 'var(--z-content)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12" data-reveal-heading>
          <p className="text-xs font-bold tracking-[0.08em] text-[var(--color-violet-hero)] mb-3">
            চোখে দেখে বিশ্বাস করুন · স্টুডিও শোরিল
          </p>
          <CornerFrame className="mb-5">
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-[1.22] text-[var(--color-text-main)]">
              {settings.showreel_title || 'একটি ভিডিওই বদলে দিতে পারে আপনার অ্যাডের রেজাল্ট'}
            </h2>
          </CornerFrame>
          <p className="text-sm md:text-base text-[var(--color-text-muted)] leading-[1.75] mb-6">
            {settings.showreel_subtitle}
          </p>
          <MagneticButton href="/demo" variant="primary">
            সব ২৩৫টি ভিডিও ডেমো দেখুন
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>

        {/* 3D-Tilted Glossy Studio Screen with Scrubbed Scroll Depth */}
        <div
          ref={containerRef}
          data-scrub-scale
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative rounded-[32px] p-3 md:p-4 glass-panel-strong transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: reducedMotion
              ? 'none'
              : 'perspective(1200px) rotateX(2deg) rotateY(-2deg)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <div className="relative aspect-video w-full rounded-[24px] overflow-hidden bg-[var(--color-surface)] border border-[var(--color-glass-border)]">
            <video
              ref={videoRef}
              src={videoUrl}
              poster={posterUrl}
              muted={muted}
              loop
              playsInline
              preload="none"
              onError={() => setVideoMissing(true)}
              className="w-full h-full object-cover"
            />

            {/* Controls & Status Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 flex items-center justify-between bg-gradient-to-t from-[#1A1033]/55 via-[#1A1033]/15 to-transparent">
              <div className="flex items-center gap-2.5 text-white">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-lavender-accent)]" />
                <span className="text-xs md:text-sm font-semibold">
                  {videoMissing ? 'শোরিল ভিডিও স্লট' : 'নেক্সোভা অফিসিয়াল মোশন রিল'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {!videoMissing ? (
                  <>
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={playing ? 'Pause showreel' : 'Play showreel'}
                      className="w-11 h-11 rounded-full bg-[#160A0F]/85 border border-[var(--color-glass-border-strong)] text-white hover:bg-[var(--color-violet-hero)] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={muted ? 'Unmute showreel' : 'Mute showreel'}
                      className="w-11 h-11 rounded-full bg-[#160A0F]/85 border border-[var(--color-glass-border-strong)] text-white hover:bg-[var(--color-violet-hero)] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#160A0F]/85 border border-[var(--color-glass-border-strong)] text-white px-3.5 py-1.5 text-xs font-semibold">
                    <Film className="w-3.5 h-3.5" />
                    Replace in /admin
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
