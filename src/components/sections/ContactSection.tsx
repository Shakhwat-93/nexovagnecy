'use client';

import { useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import CornerFrame from '@/components/ui/CornerFrame';
import MagneticButton from '@/components/ui/MagneticButton';
import ViewportVideo from '@/components/ui/ViewportVideo';

interface ContactSectionProps {
  settings: Record<string, string>;
}

const SERVICE_OPTIONS = [
  'মোশন গ্রাফিক্স ও প্রোমো ভিডিও (৳৯৯৯)',
  'কাস্টম ও ই-কমার্স ওয়েবসাইট (৳২০,০০০)',
  'সাস ও কাস্টম সফটওয়্যার (৳৩০,০০০+)',
  'ডিজিটাল ও ব্র্যান্ডিং সার্ভিস',
  'একাধিক সার্ভিস',
];

const BUDGET_OPTIONS = [
  '৳৯৯৯ — ১টি প্রোমো ভিডিও',
  '৳৫,০০০ – ৳১৫,০০০ (মাল্টি-ভিডিও / ব্র্যান্ডিং)',
  '৳২০,০০০ – ৳৩০,০০০ (ওয়েবসাইট / ই-কমার্স)',
  '৳৩০,০০০+ (সাস / কাস্টম সফটওয়্যার)',
  'আলোচনা করে ঠিক করবো',
];

export default function ContactSection({ settings }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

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
        setError(json.error || 'মেসেজ পাঠানো যায়নি। অনুগ্রহ করে সরাসরি হোয়াটসঅ্যাপে যোগাযোগ করুন।');
        return;
      }
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('নেটওয়ার্ক সমস্যা — অনুগ্রহ করে সরাসরি হোয়াটসঅ্যাপ বা ইমেইলে যোগাযোগ করুন।');
    } finally {
      setSubmitting(false);
    }
  };

  const emailAddr = settings.email || 'shakhwat.rasel989@gmail.com';
  const whatsappUrl = settings.whatsapp_url || 'https://wa.me/8801540400247';
  const whatsappDisplay = settings.whatsapp_display || '+880 1540-400247';
  const messengerUrl = settings.messenger_url || 'https://m.me/nexova';
  const messengerLabel = settings.messenger_label || 'Nexova on Messenger';

  return (
    <section
      id="contact"
      data-reveal-section
      className="relative py-24 md:py-32 px-5 md:px-10 overflow-hidden"
      style={{ zIndex: 'var(--z-content)' }}
    >
      {/* Dreamy Ambient Looping Motion Scene behind Contact CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.14] mix-blend-screen"
        style={{
          maskImage: 'radial-gradient(ellipse 75% 70% at 50% 50%, black 20%, transparent 76%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 50% 50%, black 20%, transparent 76%)',
        }}
      >
        <ViewportVideo
          src="/media/scenes/contact-ambient.mp4"
          className="w-full h-full object-cover scale-105"
        />
      </div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left CTA Column */}
        <div className="lg:col-span-5" data-reveal-heading>
          <p className="text-xs font-bold tracking-[0.08em] text-[var(--color-violet-hero)] mb-4">
            পরবর্তী বড় গল্পটা আপনার হোক
          </p>
          <CornerFrame className="mb-6">
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-[1.2] text-[var(--color-text-main)]">
              <span className="font-sans font-medium block text-xl md:text-2xl mb-1">
                {settings.contact_headline_1 || 'আপনার আইডিয়া কি'}
              </span>
              <span className="text-gradient-nova inline-block py-1">
                {settings.contact_headline_2 || 'ভাইরাল হওয়ার জন্য প্রস্তুত?'}
              </span>
            </h2>
          </CornerFrame>

          <p className="text-sm md:text-base text-[var(--color-text-muted)] leading-[1.75] mb-8">
            {settings.contact_subtitle}
          </p>

          {/* Direct Channels */}
          <div className="space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel-strong rounded-2xl p-4 flex items-center justify-between hover:border-[var(--color-violet-hero)] transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <span
                  data-reveal-icon
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                  style={{ background: 'var(--gradient-signature)' }}
                >
                  <MessageCircle className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[var(--color-text-muted)]">
                    সরাসরি হোয়াটসঅ্যাপ
                  </p>
                  <p className="text-sm font-bold text-[var(--color-text-main)]">{whatsappDisplay}</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-[var(--color-violet-hero)]">চ্যাট করুন →</span>
            </a>

            <a
              href={`mailto:${emailAddr}`}
              className="glass-panel-strong rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-[var(--color-violet-hero)] transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 shrink-0 rounded-xl bg-[var(--color-surface)] flex items-center justify-center text-[var(--color-violet-hero)]">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--color-text-muted)]">
                    ইমেইল স্টুডিও
                  </p>
                  <p className="text-sm font-bold text-[var(--color-text-main)] truncate">{emailAddr}</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-[var(--color-violet-hero)] shrink-0">পাঠান →</span>
            </a>

            <a
              href={messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel-strong rounded-2xl p-4 flex items-center justify-between hover:border-[var(--color-violet-hero)] transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[var(--color-surface)] flex items-center justify-center text-[var(--color-violet-hero)]">
                  <Send className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[var(--color-text-muted)]">
                    ফেসবুক মেসেঞ্জার
                  </p>
                  <p className="text-sm font-bold text-[var(--color-text-main)]">{messengerLabel}</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-[var(--color-violet-hero)]">মেসেজ →</span>
            </a>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7" data-reveal-item>
          <div className="glass-panel-strong rounded-[32px] p-7 md:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div
                  className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center text-white"
                  style={{ background: 'var(--gradient-signature)' }}
                >
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[var(--color-text-main)]">
                  আপনার মেসেজ পেয়েছি!
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] max-w-md mx-auto leading-[1.7]">
                  ধন্যবাদ! আপনার প্রজেক্টের তথ্য আমাদের স্টুডিওতে সংরক্ষিত হয়েছে। আমরা খুব দ্রুত যোগাযোগ করবো — অথবা আরও দ্রুত রিপ্লাই পেতে সরাসরি হোয়াটসঅ্যাপে নক দিন।
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <MagneticButton onClick={() => setSubmitted(false)} variant="glass">
                    আরেকটি মেসেজ পাঠান
                  </MagneticButton>
                  <MagneticButton href={whatsappUrl} target="_blank" rel="noopener noreferrer" variant="primary">
                    হোয়াটসঅ্যাপে চ্যাট করুন
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[var(--color-text-muted)] mb-2">
                      আপনার নাম *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="আপনার পূর্ণ নাম লিখুন"
                      className="w-full rounded-xl bg-[#13090D]/90 border border-[var(--color-glass-border-strong)] px-4 py-3 text-sm text-[var(--color-text-main)] placeholder:text-[var(--color-text-subtle)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[var(--color-text-muted)] mb-2">
                      ইমেইল ঠিকানা *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl bg-[#13090D]/90 border border-[var(--color-glass-border-strong)] px-4 py-3 text-sm text-[var(--color-text-main)] placeholder:text-[var(--color-text-subtle)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-semibold text-[var(--color-text-muted)] mb-2">
                      কোন সার্ভিস প্রয়োজন?
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-xl bg-[#13090D]/90 border border-[var(--color-glass-border-strong)] px-4 py-3 text-sm text-[var(--color-text-main)] placeholder:text-[var(--color-text-subtle)]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-budget" className="block text-xs font-semibold text-[var(--color-text-muted)] mb-2">
                      আনুমানিক বাজেট
                    </label>
                    <select
                      id="contact-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl bg-[#13090D]/90 border border-[var(--color-glass-border-strong)] px-4 py-3 text-sm text-[var(--color-text-main)] placeholder:text-[var(--color-text-subtle)]"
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
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[var(--color-text-muted)] mb-2">
                    প্রজেক্টের বিস্তারিত *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="আপনার প্রজেক্টের আইডিয়া, টাইমলাইন বা রেফারেন্স এখানে লিখুন…"
                    className="w-full rounded-xl bg-white/85 border border-[var(--color-glass-border-strong)] px-4 py-3 text-sm text-[var(--color-text-main)]"
                  />
                </div>

                {error ? (
                  <p role="alert" className="text-xs font-medium text-[var(--color-danger)] bg-[var(--color-danger-bg)] rounded-xl px-4 py-2.5">
                    {error}
                  </p>
                ) : null}

                <MagneticButton
                  type="submit"
                  variant="primary"
                  disabled={submitting}
                  className="w-full py-4 text-sm md:text-base"
                >
                  {submitting ? 'পাঠানো হচ্ছে…' : 'প্রজেক্ট ব্রিফ পাঠান'}
                  <Send className="w-4 h-4" />
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
