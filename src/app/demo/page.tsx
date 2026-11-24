import type { Metadata } from 'next';
import { getCmsContent } from '@/lib/cms/repository';
import DemoShowcase from '@/components/demo/DemoShowcase';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Demo Showreel — Nexova Hub | Motion Graphics & Promo Video Vault',
  description:
    'Watch Nexova Hub motion graphics demos, product commercials, academy promos, resort reels, and interior design videos directly in full quality.',
};

export default async function DemoPage() {
  const cms = await getCmsContent();
  return <DemoShowcase settings={cms.settings} />;
}
