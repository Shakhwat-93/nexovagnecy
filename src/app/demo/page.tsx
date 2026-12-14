import type { Metadata } from 'next';
import { getCmsContent } from '@/lib/cms/repository';
import DemoShowcase from '@/components/demo/DemoShowcase';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Demo Showreel — 99+ Motion Graphics & Promo Videos',
  description:
    'Watch 99+ real Nexova Hub motion graphics demos, promo videos, SaaS explainers, product commercials, academy ads, and travel reels.',
  alternates: {
    canonical: '/demo',
  },
  keywords: [
    'Nexova Hub Demo',
    'Nexova Showreel',
    'Motion Designer Portfolio Bangladesh',
    'Promo Video Demos',
    'Motion Graphics Reels Bangladesh',
  ],
};

export default async function DemoPage() {
  const cms = await getCmsContent();
  return <DemoShowcase settings={cms.settings} />;
}
