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
  'Motion Graphics & Promo Videos',
  'Website Design & Development',
  'SaaS / Software Products',
  'Digital Services & Branding',
  'Multiple Services',
];

const BUDGET_OPTIONS = [
  'Under $500 / Starter',
  '$500 – $1,500',
  '$1,500 – $5,000',
  '$5,000+ / Custom SaaS',
  'Not sure yet — let’s discuss',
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
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please share at least a brief sentence about your project (10+ characters).');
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
        setError(json.error || 'Could not send message. Please try WhatsApp or Email directly.');
        return;
      }
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Network error — please reach out directly via WhatsApp or Email.');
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
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.11] mix-blend-multiply"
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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-violet-hero)] mb-4">
            START A PROJECT
          </p>
          <CornerFrame className="mb-6">
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-[0.96] tracking-[-0.025em] text-[var(--color-text-main)]">
              <span className="font-sans font-normal block text-2xl md:text-3xl mb-1">
                {settings.contact_headline_1 || 'Ready to Launch'}
              </span>
              <span className="text-gradient-nova">
                {settings.contact_headline_2 || 'SOMETHING NOVA?'}
              </span>
            </h2>
          </CornerFrame>

          <p className="text-sm md:text-base text-[var(--color-text-muted)] leading-relaxed mb-8">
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
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    WhatsApp Direct
                  </p>
                  <p className="text-sm font-bold text-[var(--color-text-main)]">{whatsappDisplay}</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-[var(--color-violet-hero)]">Chat →</span>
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
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Email Studio
                  </p>
                  <p className="text-sm font-bold text-[var(--color-text-main)] truncate">{emailAddr}</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-[var(--color-violet-hero)] shrink-0">Send →</span>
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
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Facebook Messenger
                  </p>
                  <p className="text-sm font-bold text-[var(--color-text-main)]">{messengerLabel}</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-[var(--color-violet-hero)]">Message →</span>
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
                  Inquiry Received
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] max-w-md mx-auto">
                  Thank you! Your project brief has been saved to Nexova&apos;s studio sheet. We&apos;ll get back to you shortly — or ping us directly on WhatsApp for a faster reply.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <MagneticButton onClick={() => setSubmitted(false)} variant="glass">
                    Send Another Brief
                  </MagneticButton>
                  <MagneticButton href={whatsappUrl} target="_blank" rel="noopener noreferrer" variant="primary">
                    Open WhatsApp
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl bg-white/85 border border-[var(--color-glass-border-strong)] px-4 py-3 text-sm text-[var(--color-text-main)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl bg-white/85 border border-[var(--color-glass-border-strong)] px-4 py-3 text-sm text-[var(--color-text-main)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-xl bg-white/85 border border-[var(--color-glass-border-strong)] px-4 py-3 text-sm text-[var(--color-text-main)]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-budget" className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl bg-white/85 border border-[var(--color-glass-border-strong)] px-4 py-3 text-sm text-[var(--color-text-main)]"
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
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
                    Project Details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, timeline, or references…"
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
                  {submitting ? 'Sending Brief…' : 'Send Project Brief'}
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
