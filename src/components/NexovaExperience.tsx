'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CmsResponse } from '@/lib/cms/types';
import { novaScrollState } from '@/lib/motion/scrollState';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import StudioBackground from '@/components/ui/StudioBackground';
import Preloader from '@/components/ui/Preloader';
import CustomCursor from '@/components/ui/CustomCursor';
import Navbar from '@/components/ui/Navbar';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ShowreelSection from '@/components/sections/ShowreelSection';
import WorkSection from '@/components/sections/WorkSection';
import ProcessSection from '@/components/sections/ProcessSection';
import WhyNexovaSection from '@/components/sections/WhyNexovaSection';
import PackagesSection from '@/components/sections/PackagesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ContactSection from '@/components/sections/ContactSection';
import FooterSection from '@/components/sections/FooterSection';

gsap.registerPlugin(ScrollTrigger);

interface NexovaExperienceProps {
  cms: CmsResponse;
}

export default function NexovaExperience({ cms }: NexovaExperienceProps) {
  const reducedMotion = useReducedMotion();

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger global progress tracker
  useEffect(() => {
    const updateGlobalProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      novaScrollState.progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    if (reducedMotion) {
      window.addEventListener('scroll', updateGlobalProgress, { passive: true });
      updateGlobalProgress();
      return () => window.removeEventListener('scroll', updateGlobalProgress);
    }

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', () => {
      updateGlobalProgress();
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reducedMotion]);

  const { data, settings } = cms;

  return (
    <div className="relative min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-main)] selection:bg-[var(--color-violet-hero)] selection:text-white">
      <Preloader sceneReady={true} />
      <CustomCursor />
      <StudioBackground />

      <Navbar
        brandName={settings.brand_name || 'Nexova'}
        ctaLabel={settings.hero_cta_primary || 'Start a Project'}
      />

      <main>
        <HeroSection settings={settings} />
        <ServicesSection services={data.services} />
        <ShowreelSection settings={settings} />
        <WorkSection projects={data.projects} />
        <ProcessSection steps={data.process_steps} />
        <WhyNexovaSection items={data.why_nexova} />
        <PackagesSection packages={data.packages} />
        <TestimonialsSection testimonials={data.testimonials} />
        <ContactSection settings={settings} />
      </main>

      <FooterSection settings={settings} />
      <FloatingWhatsApp url={settings.whatsapp_url || 'https://wa.me/8801540400247'} />
    </div>
  );
}
