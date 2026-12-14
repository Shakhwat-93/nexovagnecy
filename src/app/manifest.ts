import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nexova Hub — Creative Digital Agency',
    short_name: 'Nexova Hub',
    description:
      'Nexova Hub (নেক্সোভা হাব) — Motion Designer, Promo Video Production, Website Development & Custom SaaS Agency in Bangladesh.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8F6FC',
    theme_color: '#7328E8',
    icons: [
      {
        src: '/icon-48.png',
        sizes: '48x48',
        type: 'image/png',
      },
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
