'use client';

import type { CmsResponse } from '@/lib/cms/types';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import ScrollChoreographer from '@/components/motion/ScrollChoreographer';
import HeroSection from '@/components/sections/HeroSection';
import AboutBentoSection from '@/components/sections/AboutBentoSection';
import CatalogSection from '@/components/sections/CatalogSection';
import ProcessSection from '@/components/sections/ProcessSection';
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

      <main>
        <HeroSection settings={settings} />
        <AboutBentoSection />
        <CatalogSection />
        <ProcessSection steps={data.process_steps} />
        <FaqSection />
        <ContactSection settings={settings} />
      </main>

      <FooterSection settings={settings} />
      <FloatingWhatsApp url={settings.whatsapp_url || 'https://wa.me/8801540400247'} />
    </div>
  );
}
