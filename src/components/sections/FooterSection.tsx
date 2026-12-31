import Link from 'next/link';
import NexovaLogo from '@/components/ui/NexovaLogo';

interface FooterSectionProps {
  settings: Record<string, string>;
}

/**
 * Clean Minimal 3-Column Editorial Footer (matches reference architecture).
 */
export default function FooterSection({ settings }: FooterSectionProps) {
  const email = settings.email || 'shakhwat.rasel989@gmail.com';
  const whatsappUrl = settings.whatsapp_url || 'https://wa.me/8801540400247';
  const whatsappDisplay = settings.whatsapp_display || '+880 1540-400247';
  const messengerUrl = settings.messenger_url || 'https://m.me/nexova';

  return (
    <footer className="mt-10 border-t border-[var(--color-glass-border)] bg-[#160308]">
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="md:col-span-5">
          <NexovaLogo size="sm" variant="dark" showSubtitle />
          <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-[1.75] mt-4 max-w-sm">
            নেক্সোভা হাব — বাংলাদেশের প্রিমিয়াম ক্রিয়েটিভ ডিজিটাল এজেন্সি। মোশন গ্রাফিক্স প্রোমো ভিডিও, Next.js ও ই-কমার্স ওয়েবসাইট, সাস সফটওয়্যার এবং ব্র্যান্ড সিস্টেম।
          </p>
        </div>

        {/* Services Column */}
        <div className="md:col-span-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-subtle)] mb-4">
            আমাদের সার্ভিস
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-[var(--color-text-muted)]">
            <li><Link href="/#catalog" className="hover:text-[var(--color-violet-hero)] transition-colors">মোশন গ্রাফিক্স ভিডিও (৳৯৯৯)</Link></li>
            <li><Link href="/#catalog" className="hover:text-[var(--color-violet-hero)] transition-colors">কাস্টম ও ই-কমার্স ওয়েবসাইট (৳২০,০০০)</Link></li>
            <li><Link href="/#catalog" className="hover:text-[var(--color-violet-hero)] transition-colors">সাস ও কাস্টম সফটওয়্যার (৳৩০,০০০+)</Link></li>
            <li><Link href="/#catalog" className="hover:text-[var(--color-violet-hero)] transition-colors">ডিজিটাল ও ব্র্যান্ডিং সার্ভিস</Link></li>
          </ul>
        </div>

        {/* Quick Links & Contact Column */}
        <div className="md:col-span-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-subtle)] mb-4">
            কুইক লিংক
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-[var(--color-text-muted)]">
            <li><Link href="/demo" className="hover:text-[var(--color-violet-hero)] transition-colors">২৩৫+ ডেমো শোরিল</Link></li>
            <li><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-violet-hero)] transition-colors">হোয়াটসঅ্যাপ: {whatsappDisplay}</a></li>
            <li><a href={`mailto:${email}`} className="hover:text-[var(--color-violet-hero)] transition-colors break-all">{email}</a></li>
            <li><a href={messengerUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-violet-hero)] transition-colors">মেসেঞ্জার: Nexova Hub</a></li>
            <li><Link href="/admin" className="font-bold text-[var(--color-violet-hero)] hover:underline">অ্যাডমিন প্যানেল</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[var(--color-glass-border)]">
        <div className="max-w-6xl mx-auto px-5 md:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-text-subtle)]">
          <span>© {new Date().getFullYear()} Nexova Hub. সর্বস্বত্ব সংরক্ষিত।</span>
          <span>বাংলাদেশ ও বিশ্বব্যাপী ক্রিয়েটিভ ডিজিটাল সার্ভিস</span>
        </div>
      </div>
    </footer>
  );
}
