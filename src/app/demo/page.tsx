import type { Metadata } from 'next';
import { getCmsContent } from '@/lib/cms/repository';
import DemoShowcase from '@/components/demo/DemoShowcase';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Demo Showreel — 235+ Motion Graphics & Promo Videos',
  description:
    'Watch 235+ real Nexova Hub motion graphics demos across SaaS, Product, Academy, Travel Agency, Digital Product, Interior Design, Healthcare, and Resort reels.',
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
