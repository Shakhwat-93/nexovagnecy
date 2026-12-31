'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  FolderOpen,
  Play,
  Search,
  X,
} from 'lucide-react';
import {
  DEMO_SECTIONS,
  getDrivePreviewUrl,
  getDriveThumbnailUrl,
  getDriveViewUrl,
  type DemoVideo,
} from '@/lib/cms/demos';
import Navbar from '@/components/ui/Navbar';
import CornerFrame from '@/components/ui/CornerFrame';
import MagneticButton from '@/components/ui/MagneticButton';
import FooterSection from '@/components/sections/FooterSection';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import ScrollChoreographer from '@/components/motion/ScrollChoreographer';

interface DemoShowcaseProps {
  settings: Record<string, string>;
}

export default function DemoShowcase({ settings }: DemoShowcaseProps) {
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [activeVideo, setActiveVideo] = useState<{
    video: DemoVideo;
    sectionTitle: string;
  } | null>(null);
  const [useIframeFallback, setUseIframeFallback] = useState(false);
  const [playerLoading, setPlayerLoading] = useState(true);

  const openVideo = (video: DemoVideo, sectionTitle: string) => {
    setUseIframeFallback(false);
    setPlayerLoading(true);
    setActiveVideo({ video, sectionTitle });
  };

  const allVideos = useMemo(
    () =>
      DEMO_SECTIONS.flatMap((section) =>
        section.videos.map((video) => ({
          video,
          sectionTitle: section.title,
        }))
      ),
    []
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleSections = useMemo(() => {
    const base =
      selectedSection === 'all'
        ? DEMO_SECTIONS
        : DEMO_SECTIONS.filter((s) => s.id === selectedSection);

    if (!normalizedQuery) return base;

    return base
      .map((sec) => ({
        ...sec,
        videos: sec.videos.filter(
          (v) =>
            v.title.toLowerCase().includes(normalizedQuery) ||
            v.fileName.toLowerCase().includes(normalizedQuery) ||
            sec.title.toLowerCase().includes(normalizedQuery) ||
            sec.shortLabel.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((sec) => sec.videos.length > 0);
  }, [selectedSection, normalizedQuery]);

  const totalCount = allVideos.length;

  // Keyboard navigation inside the cinema modal
  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = allVideos.findIndex((item) => item.video.id === activeVideo.video.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % allVideos.length
            : (idx - 1 + allVideos.length) % allVideos.length;
        openVideo(allVideos[nextIdx].video, allVideos[nextIdx].sectionTitle);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeVideo, allVideos]);

  const navigateModal = (dir: 1 | -1) => {
    if (!activeVideo) return;
    const idx = allVideos.findIndex((item) => item.video.id === activeVideo.video.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + allVideos.length) % allVideos.length;
    openVideo(allVideos[nextIdx].video, allVideos[nextIdx].sectionTitle);
  };

  return (
    <div className="relative min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-main)] selection:bg-[var(--color-violet-hero)] selection:text-white">
      <ScrollChoreographer containerSelector="main" />

      <Navbar
        brandName={settings.brand_name || 'Nexova'}
        ctaLabel={settings.hero_cta_primary || 'প্রজেক্ট শুরু করুন'}
      />

      <main className="relative pt-28 md:pt-36 pb-20 px-5 md:px-10" style={{ zIndex: 'var(--z-content)' }}>
        <div className="max-w-7xl mx-auto">
          {/* Top Breadcrumb + Hero Header */}
          <div className="mb-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-violet-hero)] transition-colors mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              হোমপেজে ফিরে যান
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel mb-4">
                  <Film className="w-3.5 h-3.5 text-[var(--color-violet-hero)]" />
                  <span className="text-xs font-bold text-[var(--color-violet-deep)]">
                    নেক্সোভা হাব · {totalCount}টি লাইভ ডেমো
                  </span>
                </div>

                <CornerFrame>
                  <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.16]">
                    <span className="font-sans font-medium block text-xl sm:text-2xl mb-1 text-[var(--color-text-main)]">
                      আমাদের আসল কাজের
                    </span>
                    <span className="text-gradient-nova inline-block py-1">ডেমো শোরিল</span>
                  </h1>
                </CornerFrame>
              </div>

              <p className="text-sm md:text-base text-[var(--color-text-muted)] max-w-md leading-[1.75]">
                ক্যাটাগরি অনুযায়ী সাজানো নেক্সোভা হাবের প্রতিটি মোশন গ্রাফিক্স প্রোমো, রিলস ও কমার্শিয়াল ভিডিও দেখুন। যেকোনো ভিডিওতে ক্লিক করে সরাসরি ফুল কোয়ালিটিতে প্লে করুন।
              </p>
            </div>
          </div>

          {/* Sticky Category Filter & Search Bar */}
          <div className="sticky top-20 z-30 mb-12 py-3 -mx-2 px-2 space-y-2.5">
            <div className="glass-panel-strong rounded-2xl p-2 flex flex-col md:flex-row md:items-center gap-2">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar flex-1">
                <button
                  type="button"
                  onClick={() => setSelectedSection('all')}
                  className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedSection === 'all'
                      ? 'btn-nova-primary text-white'
                      : 'text-[var(--color-text-muted)] hover:text-white hover:bg-[var(--color-violet-subtle)]'
                  }`}
                >
                  সব ফোল্ডার ({totalCount})
                </button>
                {DEMO_SECTIONS.map((sec) => {
                  const active = selectedSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setSelectedSection(sec.id)}
                      className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'btn-nova-primary text-white'
                          : 'text-[var(--color-text-muted)] hover:text-white hover:bg-[var(--color-violet-subtle)]'
                      }`}
                    >
                      {sec.shortLabel} ({sec.videos.length})
                    </button>
                  );
                })}
              </div>

              {/* Instant Search Input */}
              <div className="relative md:w-56 shrink-0">
                <Search className="w-3.5 h-3.5 text-[var(--color-text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ডেমো খুঁজুন…"
                  aria-label="ডেমো ভিডিও খুঁজুন"
                  className="w-full rounded-xl bg-[var(--color-surface)] border border-[var(--color-glass-border)] pl-8 pr-3 py-2 text-xs text-[var(--color-text-main)] placeholder:text-[var(--color-text-subtle)] focus:border-[var(--color-violet-hero)]"
                />
              </div>
            </div>
          </div>

          {/* Folder-Wise Demo Sections */}
          <div className="space-y-20">
            {visibleSections.length === 0 ? (
              <div className="glass-panel-strong rounded-3xl p-12 text-center">
                <p className="text-sm text-[var(--color-text-muted)]">
                  &ldquo;{searchQuery}&rdquo; নামে কোনো ডেমো পাওয়া যায়নি। অন্য কোনো কিওয়ার্ড দিয়ে খুঁজুন।
                </p>
              </div>
            ) : null}
            {visibleSections.map((section) => {
              const showAllInSection =
                selectedSection !== 'all' ||
                Boolean(normalizedQuery) ||
                Boolean(expandedSections[section.id]);
              const displayedVideos = showAllInSection
                ? section.videos
                : section.videos.slice(0, 9);
              const hiddenCount = section.videos.length - displayedVideos.length;

              return (
              <section key={section.id} id={section.id} data-reveal-section className="scroll-mt-32">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[var(--color-glass-border)]" data-reveal-heading>
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span
                        className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-violet-deep)]"
                        style={{ background: 'var(--gradient-signature-soft)' }}
                      >
                        {section.badge}
                      </span>
                      <span className="text-xs font-semibold text-[var(--color-text-muted)] inline-flex items-center gap-1">
                        <FolderOpen className="w-3.5 h-3.5 text-[var(--color-violet-hero)]" />
                        {section.videos.length}টি ভিডিও
                      </span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.2] text-[var(--color-text-main)]">
                      {section.title}
                    </h2>
                    <p className="text-sm text-[var(--color-text-muted)] mt-1 max-w-2xl leading-[1.7]">
                      {section.subtitle}
                    </p>
                  </div>

                  <a
                    href={`https://drive.google.com/drive/folders/${section.driveFolderId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-xs font-semibold text-[var(--color-violet-hero)] hover:underline inline-flex items-center gap-1.5"
                  >
                    গুগল ড্রাইভে খুলুন <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Video Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedVideos.map((video) => (
                    <button
                      key={video.id}
                      type="button"
                      data-reveal-item
                      onClick={() => openVideo(video, section.title)}
                      className="group text-left glass-panel-strong rounded-[24px] overflow-hidden transition-transform duration-200 hover:-translate-y-1 cursor-pointer flex flex-col"
                    >
                      {/* Thumbnail Stage */}
                      <div className="relative aspect-video w-full overflow-hidden bg-[var(--color-surface)] border-b border-[var(--color-glass-border)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={getDriveThumbnailUrl(video.driveId)}
                          alt={video.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.src = '/media/nexova-logo.jpg';
                          }}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />

                        {/* Dark gradient veil + Play CTA */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1033]/55 via-[#1A1033]/10 to-transparent flex items-center justify-center">
                          <span
                            className="w-14 h-14 rounded-full flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-110"
                            style={{
                              background: 'var(--gradient-signature)',
                              boxShadow: 'var(--shadow-violet-glow)',
                            }}
                          >
                            <Play className="w-5 h-5 ml-0.5 fill-white" />
                          </span>
                        </div>

                        {/* Format & Size Pills */}
                        <div className="absolute top-3 left-3 flex items-center gap-1.5">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#12080B]/90 border border-[var(--color-glass-border-strong)] text-white">
                            {video.aspect}
                          </span>
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-[#090507]/80 text-[var(--color-text-muted)] backdrop-blur-sm">
                            {video.sizeMb}
                          </span>
                        </div>
                      </div>

                      {/* Card Meta */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-display text-lg font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-violet-hero)] transition-colors line-clamp-1">
                            {video.title}
                          </h3>
                          <p className="text-xs text-[var(--color-text-muted)] mt-1 truncate">
                            {video.fileName}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[var(--color-glass-border)] flex items-center justify-between text-xs font-semibold text-[var(--color-violet-hero)]">
                          <span>ডেমো দেখুন</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {hiddenCount > 0 ? (
                  <div className="mt-8 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSections((prev) => ({ ...prev, [section.id]: true }))
                      }
                      className="btn-nova-glass rounded-full px-7 py-3 text-xs md:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                    >
                      এই ফোল্ডারের আরও {hiddenCount}টি ভিডিও দেখুন
                      <ArrowUpRight className="w-4 h-4 text-[var(--color-violet-hero)]" />
                    </button>
                  </div>
                ) : null}
              </section>
              );
            })}
          </div>

          {/* Bottom Conversion Banner */}
          <div className="mt-24 glass-panel-strong rounded-[32px] p-8 md:p-12 text-center">
            <p className="text-xs font-bold tracking-[0.12em] text-[var(--color-violet-hero)] mb-3">
              কাজগুলো ভালো লেগেছে?
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-[1.2] text-[var(--color-text-main)] mb-4">
              আপনার ব্র্যান্ডের জন্য বানান{' '}
              <span className="text-gradient-nova inline-block py-1">ভাইরাল প্রোমো</span>
            </h2>
            <p className="text-sm md:text-base text-[var(--color-text-muted)] max-w-xl mx-auto leading-[1.75] mb-8">
              কোন ডেমো স্টাইলটি আপনার পছন্দ হয়েছে জানান — আমরা মাত্র ৳৯৯৯ থেকে প্রোমো ভিডিও, কাস্টম ওয়েবসাইট বা সাস সফটওয়্যার তৈরি করে দেবো।
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <MagneticButton
                href={settings.whatsapp_url || 'https://wa.me/8801540400247'}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                হোয়াটসঅ্যাপে অর্ডার করুন
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton href="/#contact" variant="glass">
                প্রজেক্ট ব্রিফ পাঠান
              </MagneticButton>
            </div>
          </div>
        </div>
      </main>

      <FooterSection settings={settings} />
      <FloatingWhatsApp url={settings.whatsapp_url || 'https://wa.me/8801540400247'} />

      {/* Cinema Lightbox Modal for Direct Mobile + Desktop Playback */}
      {activeVideo ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.video.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 bg-[#0B0205]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8"
          style={{ zIndex: 'var(--z-modal)' }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92svh] flex flex-col glass-panel-strong bg-white rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-2xl"
          >
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[var(--color-glass-border)] flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[var(--color-violet-hero)] truncate">
                  {activeVideo.sectionTitle} · {activeVideo.video.aspect}
                </p>
                <h3 className="font-display text-base sm:text-xl font-bold text-[var(--color-text-main)] truncate">
                  {activeVideo.video.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={getDriveViewUrl(activeVideo.video.driveId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full btn-nova-glass text-xs font-semibold whitespace-nowrap"
                >
                  ড্রাইভে খুলুন <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="ভিডিও প্লেয়ার বন্ধ করুন"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--color-surface)] hover:bg-[var(--color-violet-hero)] hover:text-white flex items-center justify-center text-[var(--color-text-main)] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Full-Bleed Responsive Player Stage (Direct Autoplay HTML5 Video -> Seamless Drive Embed Fallback) */}
            <div className="relative w-full bg-black flex items-center justify-center overflow-hidden">
              <div
                className={`relative w-full ${
                  activeVideo.video.aspect === '9:16'
                    ? 'max-w-[340px] aspect-[9/16] max-h-[58svh]'
                    : activeVideo.video.aspect === '1:1'
                      ? 'max-w-[520px] aspect-square max-h-[58svh]'
                      : 'aspect-video max-h-[62svh]'
                }`}
              >
                {playerLoading ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#100307] z-10 pointer-events-none">
                    <span className="w-9 h-9 rounded-full border-2 border-[var(--color-violet-hero)] border-t-transparent animate-spin" />
                    <span className="text-xs font-semibold text-[var(--color-text-muted)]">
                      ভিডিও প্লে হচ্ছে…
                    </span>
                  </div>
                ) : null}

                {!useIframeFallback ? (
                  <video
                    key={`vid-${activeVideo.video.driveId}`}
                    src={`https://drive.google.com/uc?export=download&id=${activeVideo.video.driveId}`}
                    poster={getDriveThumbnailUrl(activeVideo.video.driveId)}
                    controls
                    autoPlay
                    playsInline
                    preload="auto"
                    onCanPlay={() => setPlayerLoading(false)}
                    onPlaying={() => setPlayerLoading(false)}
                    onError={() => {
                      setUseIframeFallback(true);
                      setPlayerLoading(true);
                    }}
                    className="absolute inset-0 w-full h-full object-contain bg-black"
                  />
                ) : (
                  <iframe
                    key={`ifr-${activeVideo.video.driveId}`}
                    src={`${getDrivePreviewUrl(activeVideo.video.driveId)}?autoplay=1`}
                    title={activeVideo.video.title}
                    allow="autoplay; fullscreen; encrypted-media"
                    allowFullScreen
                    onLoad={() => setPlayerLoading(false)}
                    className="absolute inset-0 w-full h-full border-0 bg-black"
                  />
                )}
              </div>
            </div>

            {/* Clean Mobile-First Footer Controls */}
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-t border-[var(--color-glass-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <div className="grid grid-cols-2 sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateModal(-1)}
                  className="btn-nova-glass px-4 py-2.5 rounded-xl sm:rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" /> আগেরটি
                </button>
                <button
                  type="button"
                  onClick={() => navigateModal(1)}
                  className="btn-nova-glass px-4 py-2.5 rounded-xl sm:rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  পরেরটি <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <a
                href={`${settings.whatsapp_url || 'https://wa.me/8801540400247'}?text=${encodeURIComponent(
                  `হ্যালো নেক্সোভা! আমি আপনাদের /demo পেজে "${activeVideo.video.title}" ভিডিওটি দেখেছি এবং একই স্টাইলে একটি ভিডিও বানাতে চাই।`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-nova-primary w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                একই স্টাইলে অর্ডার করুন <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
