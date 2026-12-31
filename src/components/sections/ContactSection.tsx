'use client';

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';

interface ContactSectionProps {
  settings: Record<string, string>;
}

const SERVICE_OPTIONS = [
  { label: 'মোশন গ্রাফিক্স ও প্রোমো ভিডিও (৳৯৯৯)', price: '৳৯৯৯ / ভিডিও', timeline: '২–৩ দিন' },
  { label: 'কাস্টম ও ই-কমার্স ওয়েবসাইট (৳২০,০০০)', price: '৳২০,০০০ থেকে', timeline: '৭–১৪ দিন' },
  { label: 'সাস ও কাস্টম সফটওয়্যার (৳৩০,০০০+)', price: '৳৩০,০০০+ থেকে', timeline: 'কাস্টম স্কোপ' },
  { label: 'ডিজিটাল ও ব্র্যান্ডিং সার্ভিস', price: 'কাস্টম কোট', timeline: '৩–৭ দিন' },
];

const BUDGET_OPTIONS = [
  '৳৯৯৯ — ১টি প্রোমো ভিডিও',
  '৳৫,০০০ – ৳১৫,০০০ (মাল্টি-ভিডিও / ব্র্যান্ডিং)',
  '৳২০,০০০ – ৳৩০,০০০ (ওয়েবসাইট / ই-কমার্স)',
  '৳৩০,০০০+ (সাস / কাস্টম সফটওয়্যার)',
  'আলোচনা করে ঠিক করবো',
];

/**
 * Giant Rounded Full-Width Royal Violet Contact & Quote Card
 * Exact reference architecture: Left white editorial copy + translucent summary box,
 * Right crisp pure-white floating form card wired to /api/contact (Google Sheets).
 */
export default function ContactSection({ settings }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0].label);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const selectedMeta =
    SERVICE_OPTIONS.find((s) => s.label === service) || SERVICE_OPTIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('অনুগ্রহ করে আপনার নাম লিখুন।');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('অনুগ্রহ করে একটি সঠিক ইমেইল দিন।');
      return;
    }
    if (message.trim().length < 10) {
      setError('অনুগ্রহ করে আপনার প্রজেক্ট সম্পর্কে অন্তত এক লাইন লিখুন।');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, service, budget, message }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'মেসেজ পাঠানো যায়নি। সরাসরি হোয়াটসঅ্যাপে নক দিন।');
        return;
      }
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('নেটওয়ার্ক সমস্যা — সরাসরি হোয়াটসঅ্যাপ বা ইমেইলে যোগাযোগ করুন।');
    } finally {
      setSubmitting(false);
    }
  };

  const emailAddr = settings.email || 'shakhwat.rasel989@gmail.com';
  const whatsappUrl = settings.whatsapp_url || 'https://wa.me/8801540400247';
  const whatsappDisplay = settings.whatsapp_display || '+880 1540-400247';

  return (
    <section id="contact" data-reveal-section className="py-12 md:py-20 px-3 sm:px-5 md:px-7">
      <div
        className="relative max-w-6xl mx-auto rounded-[28px] md:rounded-[36px] overflow-hidden p-6 sm:p-10 md:p-12 text-white"
        style={{
          backgroundImage: `url('/media/hero-crimson-studio.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid rgba(255, 80, 108, 0.3)',
        }}
      >
        {/* Deep Glossy Crimson Atmospheric Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(44, 3, 12, 0.9) 0%, rgba(140, 4, 28, 0.78) 55%, rgba(28, 3, 9, 0.92) 100%)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Editorial Headline + Translucent Summary Card */}
          <div className="lg:col-span-5" data-reveal-heading>
            <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD6DE] bg-white/12 px-3 py-1 rounded-full mb-5">
              দ্রুত কোটেশন · ২৪ ঘণ্টা রেসপন্স
            </span>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.18] text-white mb-4">
              আপনার পরবর্তী প্রজেক্ট শুরু করতে প্রস্তুত?
            </h2>

            <p className="text-sm text-white/80 leading-[1.75] mb-7">
              প্রোমো ভিডিও, সুপারফাস্ট ই-কমার্স ওয়েবসাইট কিংবা কাস্টম সাস প্রোডাক্ট — আপনার চাহিদা জানান, আমাদের স্টুডিও টিম ২৪ ঘণ্টার মধ্যে সম্পূর্ণ প্ল্যান ও প্রাইসিং পাঠাবে।
            </p>

            {/* Translucent Summary Box (exact reference detail) */}
            <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md p-4 space-y-2.5 text-xs mb-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-white/70">সিলেক্ট করা সার্ভিস</span>
                <span className="font-bold text-white truncate max-w-[60%] text-right">
                  {selectedMeta.label.split('(')[0].trim()}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-white/70">সম্ভাব্য ডেলিভারি</span>
                <span className="font-bold text-white">{selectedMeta.timeline}</span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/15">
                <span className="text-white/70">প্রাইস রেঞ্জ</span>
                <span className="font-display text-sm font-extrabold text-[#FF7A8E]">
                  {selectedMeta.price}
                </span>
              </div>
            </div>

            {/* Direct Contact Strip */}
            <div className="space-y-2.5 text-xs">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <span>
                  <span className="block text-[10px] text-white/65">সরাসরি হোয়াটসঅ্যাপ</span>
                  <span className="font-bold">{whatsappDisplay}</span>
                </span>
              </a>

              <a
                href={`mailto:${emailAddr}`}
                className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] text-white/65">ইমেইল স্টুডিও</span>
                  <span className="font-bold truncate block">{emailAddr}</span>
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Elevated Dark-Crimson Floating Form Card */}
          <div className="lg:col-span-7" data-reveal-item>
            <div className="rounded-[24px] bg-[#1A040A]/95 border border-[var(--color-glass-border-strong)] text-[var(--color-text-main)] p-6 sm:p-8 shadow-2xl backdrop-blur-md">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div
                    className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center text-white"
                    style={{ background: 'var(--gradient-signature)' }}
                  >
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[var(--color-text-main)]">
                    আপনার মেসেজ পেয়েছি!
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] max-w-md mx-auto leading-[1.7]">
                    ধন্যবাদ! আপনার প্রজেক্টের তথ্য আমাদের গুগল শিটে সংরক্ষিত হয়েছে। খুব দ্রুত আমরা আপনার সাথে যোগাযোগ করবো।
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-nova-glass rounded-full px-5 py-2.5 text-xs font-bold cursor-pointer"
                    >
                      আরেকটি মেসেজ পাঠান
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-nova-primary rounded-full px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      হোয়াটসঅ্যাপে চ্যাট করুন <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-[11px] font-bold text-[var(--color-text-muted)] mb-1.5">
                        আপনার নাম *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="আপনার পূর্ণ নাম"
                        className="w-full rounded-xl bg-[#2A0610] border border-[var(--color-glass-border)] focus:border-[var(--color-violet-hero)] px-4 py-3 text-sm text-white placeholder:text-[var(--color-text-subtle)] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-[11px] font-bold text-[var(--color-text-muted)] mb-1.5">
                        ইমেইল ঠিকানা *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl bg-[#2A0610] border border-[var(--color-glass-border)] focus:border-[var(--color-violet-hero)] px-4 py-3 text-sm text-white placeholder:text-[var(--color-text-subtle)] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-service" className="block text-[11px] font-bold text-[var(--color-text-muted)] mb-1.5">
                        সার্ভিস সিলেক্ট করুন *
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl bg-[#2A0610] border border-[var(--color-glass-border)] focus:border-[var(--color-violet-hero)] px-4 py-3 text-sm text-white placeholder:text-[var(--color-text-subtle)] transition-colors"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt.label} value={opt.label}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-budget" className="block text-[11px] font-bold text-[var(--color-text-muted)] mb-1.5">
                        আনুমানিক বাজেট
                      </label>
                      <select
                        id="contact-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full rounded-xl bg-[#2A0610] border border-[var(--color-glass-border)] focus:border-[var(--color-violet-hero)] px-4 py-3 text-sm text-white placeholder:text-[var(--color-text-subtle)] transition-colors"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[11px] font-bold text-[var(--color-text-muted)] mb-1.5">
                      প্রজেক্টের বিস্তারিত *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="আপনার আইডিয়া, টাইমলাইন বা পছন্দের ডেমো রেফারেন্স লিখুন…"
                      className="w-full rounded-xl bg-[#2A0610] border border-[var(--color-glass-border)] focus:border-[var(--color-violet-hero)] px-4 py-3 text-sm text-white placeholder:text-[var(--color-text-subtle)] transition-colors"
                    />
                  </div>

                  {error ? (
                    <p role="alert" className="text-xs font-semibold text-[var(--color-danger)] bg-[var(--color-danger-bg)] rounded-xl px-4 py-2.5">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-nova-primary rounded-full py-3.5 text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? 'পাঠানো হচ্ছে…' : 'প্রজেক্ট ব্রিফ পাঠান'}
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
