import Link from 'next/link';
import { Mail, MessageCircle, Send } from 'lucide-react';
import NexovaLogo from '@/components/ui/NexovaLogo';

interface FooterSectionProps {
  settings: Record<string, string>;
}

export default function FooterSection({ settings }: FooterSectionProps) {
  const brand = settings.brand_name || 'Nexova';
  const email = settings.email || 'shakhwat.rasel989@gmail.com';
  const whatsappDisplay = settings.whatsapp_display || '+880 1540-400247';
  const whatsappUrl = settings.whatsapp_url || 'https://wa.me/8801540400247';
  const messengerUrl = settings.messenger_url || 'https://m.me/nexova';

  return (
    <footer
      className="relative px-5 md:px-10 pt-8 pb-12"
      style={{ zIndex: 'var(--z-content)' }}
    >
      <div className="max-w-7xl mx-auto glass-panel-strong rounded-3xl px-6 md:px-8 py-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Brand Row */}
        <div className="flex items-center gap-4">
          <NexovaLogo size="sm" showSubtitle />
          <p className="hidden sm:block text-xs text-[var(--color-text-muted)] pl-3 border-l border-[var(--color-glass-border)]">
            {settings.tagline || 'Where ideas go nova.'}
          </p>
        </div>

        {/* Contact Info Row */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs md:text-sm font-medium text-[var(--color-text-muted)]">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-1.5 hover:text-[var(--color-violet-hero)] transition-colors"
          >
            <Mail className="w-4 h-4 text-[var(--color-violet-hero)]" />
            <span>{email}</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[var(--color-violet-hero)] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[var(--color-violet-hero)]" />
            <span>{whatsappDisplay}</span>
          </a>
          <a
            href={messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[var(--color-violet-hero)] transition-colors"
          >
            <Send className="w-4 h-4 text-[var(--color-violet-hero)]" />
            <span>মেসেঞ্জার: {brand}</span>
          </a>
        </div>

        {/* Admin & Copyright */}
        <div className="flex items-center gap-4 text-xs text-[var(--color-text-muted)]">
          <Link
            href="/admin"
            className="font-semibold text-[var(--color-violet-hero)] hover:underline"
          >
            অ্যাডমিন প্যানেল
          </Link>
          <span>© {new Date().getFullYear()} {brand}</span>
        </div>
      </div>
    </footer>
  );
}
