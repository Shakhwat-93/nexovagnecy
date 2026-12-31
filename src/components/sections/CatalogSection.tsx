'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock, Layers, Play } from 'lucide-react';
import ViewportVideo from '@/components/ui/ViewportVideo';

interface CatalogItem {
  id: string;
  category: 'motion' | 'website' | 'saas' | 'digital';
  categoryLabel: string;
  badge: string;
  title: string;
  price: string;
  priceNote: string;
  description: string;
  spec1: string;
  spec2: string;
  image: string;
  video?: string;
  demoHref: string;
}

const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'cat-motion-promo',
    category: 'motion',
    categoryLabel: 'মোশন ভিডিও',
    badge: 'বেস্টসেলার',
    title: 'মোশন গ্রাফিক্স ও প্রোমো ভিডিও',
    price: '৳৯৯৯',
    priceNote: 'প্রতি ভিডিও',
    description:
      'স্ক্রিপ্ট, স্টুডিও ভয়েসওভার এবং কাস্টম ৬০ এফপিএস মোশন গ্রাফিক্স — ফেসবুক অ্যাড ও রিলসের জন্য পারফেক্ট।',
    spec1: 'সর্বোচ্চ ১ মি. ৩০ সে.',
    spec2: 'স্ক্রিপ্ট + ভয়েসওভার সহ',
    image: '/media/scenes/hero-poster.jpg',
    video: '/media/scenes/hero-scene.mp4',
    demoHref: '/demo',
  },
  {
    id: 'cat-ecom-web',
    category: 'website',
    categoryLabel: 'ওয়েবসাইট',
    badge: 'NEXT.JS',
    title: 'কাস্টম ই-কমার্স ওয়েবসাইট',
    price: '৳২০,০০০',
    priceNote: 'থেকে শুরু',
    description:
      'Next.js, Node.js ও সম্পূর্ণ ডাটাবেস দিয়ে তৈরি সুপারফাস্ট ই-কমার্স স্টোর, অ্যাডমিন প্যানেল ও অর্ডার ট্র্যাকিং।',
    spec1: 'ফুল ডাটাবেস + অ্যাডমিন',
    spec2: 'সুপারফাস্ট লোডিং',
    image: '/media/project-web.svg',
    demoHref: '#contact',
  },
  {
    id: 'cat-saas-product',
    category: 'saas',
    categoryLabel: 'সাস সফটওয়্যার',
    badge: 'কাস্টম স্কোপ',
    title: 'সাস ও কাস্টম সফটওয়্যার',
    price: '৳৩০,০০০+',
    priceNote: 'ফিচার অনুযায়ী',
    description:
      'রোল-বেজড ড্যাশবোর্ড, ইআরপি, ম্যানেজমেন্ট সফটওয়্যার এবং ক্লাউড-রেডি ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন।',
    spec1: 'Next.js + Node.js স্ট্যাক',
    spec2: 'সিকিউর ক্লাউড ডাটাবেস',
    image: '/media/project-saas.svg',
    demoHref: '#contact',
  },
  {
    id: 'cat-product-reels',
    category: 'motion',
    categoryLabel: 'মোশন ভিডিও',
    badge: '৫৫+ ডেমো',
    title: 'প্রোডাক্ট ও ই-কমার্স অ্যাড রিল',
    price: '৳৯৯৯',
    priceNote: 'প্রতি ভিডিও',
    description:
      'প্রোডাক্ট সেলস বাড়ানোর জন্য হাই-রিটেনশন ভার্টিক্যাল (9:16) ও স্কয়ার (1:1) কমার্শিয়াল অ্যাড ভিডিও।',
    spec1: '9:16 / 1:1 / 16:9 ফরম্যাট',
    spec2: 'সাউন্ড ডিজাইন সহ',
    image: '/media/scenes/work-poster.jpg',
    video: '/media/scenes/work-motion-scene.mp4',
    demoHref: '/demo#product',
  },
  {
    id: 'cat-agency-web',
    category: 'website',
    categoryLabel: 'ওয়েবসাইট',
    badge: 'SEO রেডি',
    title: 'ফ্ল্যাগশিপ বিজনেস ওয়েবসাইট',
    price: '৳২০,০০০',
    priceNote: 'থেকে শুরু',
    description:
      'ব্র্যান্ড অথরিটি ও লিড জেনারেশনের জন্য প্রিমিয়াম অ্যানিমেটেড কর্পোরেট বা এজেন্সি ওয়েবসাইট ও সিএমএস।',
    spec1: 'মোবাইল-ফার্স্ট রেসপনসিভ',
    spec2: 'গুগল এসইও অপ্টিমাইজড',
    image: '/media/project-web.svg',
    demoHref: '#contact',
  },
  {
    id: 'cat-brand-kit',
    category: 'digital',
    categoryLabel: 'ডিজিটাল',
    badge: 'স্টুডিও প্যাক',
    title: 'ডিজিটাল ব্র্যান্ড ও সোশ্যাল কিট',
    price: 'কাস্টম',
    priceNote: 'প্যাকেজ অনুযায়ী',
    description:
      'লোগো অ্যানিমেশন, ভিজ্যুয়াল আইডেন্টিটি গাইডলাইন এবং হাই-কনভার্টিং সোশ্যাল মিডিয়া ক্রিয়েটিভ সিস্টেম।',
    spec1: 'লোগো + ব্র্যান্ড গাইড',
    spec2: 'সোশ্যাল মিডিয়া ক্রিয়েটিভ',
    image: '/media/project-digital.svg',
    demoHref: '#contact',
  },
];

const FILTERS = [
  { id: 'all', label: 'সবগুলো' },
  { id: 'motion', label: 'মোশন ভিডিও' },
  { id: 'website', label: 'ওয়েবসাইট' },
  { id: 'saas', label: 'সাস সফটওয়্যার' },
  { id: 'digital', label: 'ডিজিটাল' },
];

export default function CatalogSection() {
  const [filter, setFilter] = useState('all');

  const items =
    filter === 'all' ? CATALOG_ITEMS : CATALOG_ITEMS.filter((i) => i.category === filter);

  return (
    <section id="catalog" data-reveal-section className="py-20 md:py-28 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">
        {/* Header Row: Left Editorial Title + Right Filter Pills (exact reference pattern) */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          data-reveal-heading
        >
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-[var(--color-violet-hero)] mb-2.5">
              • সার্ভিস ও প্রাইসিং ক্যাটালগ
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.18] text-[var(--color-text-main)]">
              আপনার ব্র্যান্ডের জন্য রেডি।
              <span className="block text-[var(--color-text-subtle)] font-semibold mt-0.5">
                স্বচ্ছ ও সাধ্যের ভেতর প্রাইসিং।
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="সার্ভিস ফিল্টার">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#120E1D] text-white shadow-sm'
                      : 'bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Clean Editorial Cards Grid */}
        <div id="packages" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              data-reveal-item
              className="group rounded-[26px] bg-white border border-[var(--color-glass-border)] p-3.5 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                {/* Top Visual Box */}
                <div className="relative aspect-[16/11] w-full rounded-[20px] overflow-hidden bg-[var(--color-surface)] mb-4">
                  {item.video ? (
                    <ViewportVideo
                      src={item.video}
                      poster={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}

                  {/* Top-left Category Pill & Top-right Dark Badge (exact reference) */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/92 text-[#140E24] shadow-xs">
                    {item.categoryLabel}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#120E1D] text-white">
                    {item.badge}
                  </span>
                </div>

                {/* Card Copy & Price */}
                <div className="px-2">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display text-lg font-bold text-[var(--color-text-main)] leading-snug">
                      {item.title}
                    </h3>
                    <div className="text-right shrink-0">
                      <p className="font-display text-lg font-extrabold text-[var(--color-violet-hero)] leading-none">
                        {item.price}
                      </p>
                      <p className="text-[10px] font-medium text-[var(--color-text-subtle)] mt-0.5">
                        {item.priceNote}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--color-text-muted)] leading-[1.7] mb-4">
                    {item.description}
                  </p>

                  {/* 2 Spec Metadata Pills */}
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--color-text-muted)] py-3 border-t border-[var(--color-glass-border)] mb-3">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <Layers className="w-3.5 h-3.5 text-[var(--color-violet-hero)] shrink-0" />
                      <span className="truncate">{item.spec1}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 shrink-0">
                      <Clock className="w-3.5 h-3.5 text-[var(--color-violet-hero)] shrink-0" />
                      <span>{item.spec2}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Dual Bottom Actions (Light Pill + Dark Obsidian Pill + Accent Arrow) */}
              <div className="px-2 pb-1 flex items-center gap-2">
                <Link
                  href={item.demoHref}
                  className="flex-1 rounded-full py-2.5 px-3 text-xs font-bold bg-[var(--color-surface)] hover:bg-[#E7E2F6] text-[var(--color-text-main)] inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Play className="w-3 h-3 text-[var(--color-violet-hero)]" />
                  {item.demoHref.startsWith('/demo') ? 'ডেমো দেখুন' : 'বিস্তারিত'}
                </Link>
                <a
                  href="#contact"
                  className="flex-1 rounded-full py-2.5 px-3 text-xs font-bold btn-nova-dark inline-flex items-center justify-center gap-1.5"
                >
                  অর্ডার করুন
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Showreel Vault CTA Row */}
        <div className="mt-10 text-center">
          <Link
            href="/demo"
            className="btn-nova-primary rounded-full px-8 py-3.5 text-sm font-bold inline-flex items-center gap-2"
          >
            <Play className="w-4 h-4 fill-white" />
            সব ২৩৫টি ভিডিও ডেমো দেখুন (/demo)
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
