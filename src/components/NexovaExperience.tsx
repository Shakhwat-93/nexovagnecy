'use client';

import type { CmsResponse } from '@/lib/cms/types';
import StudioBackground from '@/components/ui/StudioBackground';
import Navbar from '@/components/ui/Navbar';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import ScrollChoreographer from '@/components/motion/ScrollChoreographer';
import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ShowreelSection from '@/components/sections/ShowreelSection';
import WorkSection from '@/components/sections/WorkSection';
import ProcessSection from '@/components/sections/ProcessSection';
import WhyNexovaSection from '@/components/sections/WhyNexovaSection';
import PackagesSection from '@/components/sections/PackagesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FaqSection from '@/components/sections/FaqSection';
import ContactSection from '@/components/sections/ContactSection';
import FooterSection from '@/components/sections/FooterSection';

interface NexovaExperienceProps {
  cms: CmsResponse;
}

export default function NexovaExperience({ cms }: NexovaExperienceProps) {
  const { data, settings } = cms;

  return (
    <div className="relative min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-main)] selection:bg-[var(--color-violet-hero)] selection:text-white">
      <ScrollChoreographer containerSelector="main" />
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
        <FaqSection />
        <ContactSection settings={settings} />
      </main>

      <FooterSection settings={settings} />
      <FloatingWhatsApp url={settings.whatsapp_url || 'https://wa.me/8801540400247'} />
    </div>
  );
}
