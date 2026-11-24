'use client';

import type { CmsResponse } from '@/lib/cms/types';
import StudioBackground from '@/components/ui/StudioBackground';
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

interface NexovaExperienceProps {
  cms: CmsResponse;
}

export default function NexovaExperience({ cms }: NexovaExperienceProps) {
  const { data, settings } = cms;

  return (
    <div className="relative min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-main)] selection:bg-[var(--color-violet-hero)] selection:text-white">
      <StudioBackground />

      <Navbar
        brandName={settings.brand_name || 'Nexova'}
        ctaLabel={settings.hero_cta_primary || 'Start a Project'}
      />

      <main>
        <HeroSection settings={settings} />
        <ServicesSection services={data.services} />
        <div className="cv-section">
          <ShowreelSection settings={settings} />
        </div>
        <div className="cv-section">
          <WorkSection projects={data.projects} />
        </div>
        <div className="cv-section">
          <ProcessSection steps={data.process_steps} />
        </div>
        <div className="cv-section">
          <WhyNexovaSection items={data.why_nexova} />
        </div>
        <div className="cv-section">
          <PackagesSection packages={data.packages} />
        </div>
        <div className="cv-section">
          <TestimonialsSection testimonials={data.testimonials} />
        </div>
        <div className="cv-section">
          <ContactSection settings={settings} />
        </div>
      </main>

      <FooterSection settings={settings} />
      <FloatingWhatsApp url={settings.whatsapp_url || 'https://wa.me/8801540400247'} />
    </div>
  );
}
