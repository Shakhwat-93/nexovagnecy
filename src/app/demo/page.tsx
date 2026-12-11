import type { Metadata } from 'next';
import { getCmsContent } from '@/lib/cms/repository';
import DemoShowcase from '@/components/demo/DemoShowcase';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'ডেমো শোরিল — নেক্সোভা হাব | ৯৯+ মোশন গ্রাফিক্স ও প্রোমো ভিডিও ভল্ট',
  description:
    'নেক্সোভা হাবের আসল মোশন গ্রাফিক্স ডেমো, প্রোডাক্ট কমার্শিয়াল, সাস প্রোমো, একাডেমি অ্যাড, ট্রাভেল ও ইন্টেরিয়র ডিজাইন ভিডিও সরাসরি দেখুন।',
};

export default async function DemoPage() {
  const cms = await getCmsContent();
  return <DemoShowcase settings={cms.settings} />;
}
