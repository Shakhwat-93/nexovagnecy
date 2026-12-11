import type { Metadata } from 'next';
import { Anek_Bangla, Hind_Siliguri } from 'next/font/google';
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nexova.studio';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'নেক্সোভা হাব — ক্রিয়েটিভ ডিজিটাল এজেন্সি | মোশন, ওয়েব ও সাস স্টুডিও',
  description:
    'নেক্সোভা হাব বাংলাদেশের একটি প্রিমিয়াম ক্রিয়েটিভ ডিজিটাল এজেন্সি। মোশন গ্রাফিক্স ও প্রোমো ভিডিও, কাস্টম ওয়েবসাইট ও ই-কমার্স, সাস সফটওয়্যার এবং ডিজিটাল ব্র্যান্ডিং সার্ভিস।',
  keywords: [
    'Nexova Hub',
    'নেক্সোভা হাব',
    'ক্রিয়েটিভ ডিজিটাল এজেন্সি বাংলাদেশ',
    'মোশন গ্রাফিক্স ভিডিও',
    'ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট',
    'সাস সফটওয়্যার ডেভেলপমেন্ট',
    'প্রোমো ভিডিও এজেন্সি',
  ],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    url: siteUrl,
    siteName: 'Nexova Hub',
    title: 'নেক্সোভা হাব — যেখানে আইডিয়া পায় নতুন গতি।',
    description:
      'মোশন গ্রাফিক্স, কাস্টম ও ই-কমার্স ওয়েবসাইট, সাস সফটওয়্যার এবং ডিজিটাল ব্র্যান্ড সিস্টেম — স্টুডিও মানের নিখুঁত কাজে।',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Nexova Hub Creative Digital Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'নেক্সোভা হাব — ক্রিয়েটিভ ডিজিটাল এজেন্সি',
    description:
      'মোশন গ্রাফিক্স, ফ্ল্যাগশিপ ওয়েবসাইট, কাস্টম সাস প্রোডাক্ট এবং ডিজিটাল ব্র্যান্ডিং।',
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
    name: 'Nexova Hub',
    description:
      'বাংলাদেশের প্রিমিয়াম ক্রিয়েটিভ ডিজিটাল এজেন্সি — মোশন গ্রাফিক্স, ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট, সাস সফটওয়্যার এবং ডিজিটাল সার্ভিস।',
    url: siteUrl,
    email: 'shakhwat.rasel989@gmail.com',
    telephone: '+8801540400247',
    areaServed: ['Bangladesh', 'Worldwide'],
    sameAs: ['https://wa.me/8801540400247', 'https://m.me/nexova'],
    serviceType: [
      'মোশন গ্রাফিক্স ও প্রোমো ভিডিও',
      'ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট',
      'সাস ও কাস্টম সফটওয়্যার প্রোডাক্ট',
      'ডিজিটাল ব্র্যান্ডিং সার্ভিস',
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
