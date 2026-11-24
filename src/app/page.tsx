import NexovaExperience from '@/components/NexovaExperience';
import { getCmsContent } from '@/lib/cms/repository';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const cms = await getCmsContent();
  return <NexovaExperience cms={cms} />;
}
