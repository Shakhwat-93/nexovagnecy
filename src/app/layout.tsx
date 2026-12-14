import type { Metadata } from 'next';
import { Anek_Bangla, Hind_Siliguri } from 'next/font/google';
import { getSiteUrl } from '@/lib/seo/siteUrl';
import { FAQ_ITEMS } from '@/lib/seo/faq';
import './globals.css';

const anekBangla = Anek_Bangla({
  subsets: ['bengali', 'latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-bangla-display',
  display: 'swap',
  preload: true,
});

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-bangla-sans',
  display: 'swap',
  preload: true,
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Nexova Hub',
  title: {
    default: 'Nexova Hub (নেক্সোভা হাব) — Motion Designer, Website Development & SaaS Agency',
    template: '%s | Nexova Hub',
  },
  description:
    'Nexova Hub (নেক্সোভা হাব) is a premier creative digital agency in Bangladesh offering Motion Graphics & Promo Videos (৳999), Next.js Website Development & E-Commerce (৳20,000), and Custom SaaS Products (৳30,000+).',
  keywords: [
    'Nexova',
    'Nexova Hub',
    'Nexova Agency',
    'নেক্সোভা',
    'নেক্সোভা হাব',
    'Motion Designer',
    'Motion Designer Bangladesh',
    'Motion Graphics Agency Bangladesh',
    'Promo Video Maker Bangladesh',
    'Website Development',
    'Website Development Bangladesh',
    'Next.js Website Development',
    'E-Commerce Website Bangladesh',
    'SaaS Development Bangladesh',
    'Creative Digital Agency Bangladesh',
    'মোশন গ্রাফিক্স ভিডিও',
    'ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট',
    'সাস সফটওয়্যার ডেভেলপমেন্ট',
  ],
  authors: [{ name: 'Nexova Hub', url: siteUrl }],
  creator: 'Nexova Hub',
  publisher: 'Nexova Hub',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  icons: {
    icon: [
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/icon-48.png',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    alternateLocale: ['en_US'],
    url: siteUrl,
    siteName: 'Nexova Hub',
    title: 'Nexova Hub — Motion Designer, Website Development & SaaS Agency',
    description:
      'স্ক্রল থামানো মোশন গ্রাফিক্স ভিডিও (৳৯৯৯), সুপারফাস্ট Next.js ও ই-কমার্স ওয়েবসাইট ডেভেলপমেন্ট (৳২০,০০০) এবং কাস্টম সাস সফটওয়্যার (৳৩০,০০০+)। ৯৯+ লাইভ ডেমো দেখুন।',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Nexova Hub — Motion Designer, Website Development & SaaS Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexova Hub — Motion Designer, Website Development & SaaS Agency',
    description:
      'Motion Graphics & Promo Videos (৳999), Next.js Website Development (৳20,000), and Custom SaaS Products (৳30,000+) by Nexova Hub.',
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Nexova Hub',
        alternateName: ['Nexova', 'Nexova Agency', 'নেক্সোভা হাব', 'নেক্সোভা'],
        description:
          'Nexova Hub — Motion Designer, Promo Video Studio, Website Development & Custom SaaS Agency in Bangladesh.',
        inLanguage: ['bn-BD', 'en-US'],
      },
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${siteUrl}/#organization`,
        name: 'Nexova Hub',
        alternateName: ['Nexova', 'Nexova Agency', 'নেক্সোভা হাব'],
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/icon-512.png`,
          width: 512,
          height: 512,
        },
        image: `${siteUrl}/opengraph-image`,
        email: 'shakhwat.rasel989@gmail.com',
        telephone: '+8801540400247',
        priceRange: '৳999 - ৳30,000+',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dhaka',
          addressCountry: 'BD',
        },
        areaServed: ['Bangladesh', 'Worldwide'],
        sameAs: ['https://wa.me/8801540400247', 'https://m.me/nexova'],
        knowsAbout: [
          'Motion Design',
          'Motion Graphics',
          'Promo Video Production',
          'Website Development',
          'Next.js Development',
          'E-Commerce Development',
          'SaaS Development',
          'Digital Branding',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Nexova Hub Digital Agency Services',
          itemListElement: [
            {
              '@type': 'Offer',
              name: 'Motion Graphics & Promo Video (Up to 1m 30s)',
              price: '999',
              priceCurrency: 'BDT',
              description:
                'All-in-one promo video including professional script writing, studio voiceover, and custom motion graphics.',
            },
            {
              '@type': 'Offer',
              name: 'Custom & E-Commerce Website Development (Next.js + Database)',
              price: '20000',
              priceCurrency: 'BDT',
              description:
                'High-converting custom business and e-commerce website built with Next.js, Node.js, admin panel, and full database.',
            },
            {
              '@type': 'Offer',
              name: 'SaaS & Custom Software Product Development',
              price: '30000',
              priceCurrency: 'BDT',
              description:
                'Scalable SaaS platforms, dashboards, and custom web applications starting from ৳30,000.',
            },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <html lang="bn" className={`${anekBangla.variable} ${hindSiliguri.variable}`}>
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
