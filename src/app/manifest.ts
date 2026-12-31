import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nexova Hub — মোশন ডিজাইনার, ওয়েবসাইট ডেভেলপমেন্ট ও সাস এজেন্সি',
    short_name: 'Nexova Hub',
    description:
      'নেক্সোভা হাব (Nexova Hub) — মোশন গ্রাফিক্স প্রোমো ভিডিও, কাস্টম ওয়েবসাইট ডেভেলপমেন্ট ও সাস সফটওয়্যার স্টুডিও।',
    start_url: '/',
    display: 'standalone',
    background_color: '#120307',
    theme_color: '#FF1E3C',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
