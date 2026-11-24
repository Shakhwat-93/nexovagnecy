import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const clashDisplay = localFont({
  src: [
    { path: '../../public/fonts/clash-display-500.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/clash-display-600.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/clash-display-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-clash-display',
  display: 'swap',
  preload: true,
});

const satoshi = localFont({
  src: [
    { path: '../../public/fonts/satoshi-400.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/satoshi-500.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/satoshi-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-satoshi',
  display: 'swap',
  preload: true,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nexova.studio';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Nexova — Creative Digital Agency | Motion, Web & SaaS Studio',
  description:
    'Nexova is a creative digital agency in Bangladesh serving local and international clients with motion graphics, website design & development, SaaS products, and digital branding.',
  keywords: [
    'Nexova',
    'creative digital agency Bangladesh',
    'motion graphics studio',
    'website design and development',
    'SaaS software development',
    'promo videos',
    'digital branding',
  ],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Nexova',
    title: 'Nexova — Where ideas go nova.',
    description:
      'Motion graphics, flagship websites, custom SaaS products, and digital brand systems crafted with studio precision.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Nexova Creative Digital Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexova — Where ideas go nova.',
    description:
      'Motion graphics, flagship websites, custom SaaS products, and digital brand systems.',
    images: ['/og-image.svg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Nexova',
    description:
      'Creative digital agency in Bangladesh serving local and international clients with motion graphics, website design & development, SaaS products, and digital services.',
    url: siteUrl,
    email: 'shakhwat.rasel989@gmail.com',
    telephone: '+8801540400247',
    areaServed: ['Bangladesh', 'Worldwide'],
    sameAs: ['https://wa.me/8801540400247', 'https://m.me/nexova'],
    serviceType: [
      'Motion Graphics & Promo Videos',
      'Website Design & Development',
      'SaaS / Software Products',
      'Digital Services',
    ],
  };

  return (
    <html lang="en" className={`${clashDisplay.variable} ${satoshi.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
