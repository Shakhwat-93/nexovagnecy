'use client';

import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  url: string;
}

export default function FloatingWhatsApp({ url }: FloatingWhatsAppProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nexova on WhatsApp"
      data-cursor="magnetic"
      className="fixed bottom-5 right-5 md:bottom-7 md:right-7 btn-nova-primary rounded-full pl-4 pr-5 py-3 flex items-center gap-2.5 text-xs md:text-sm font-semibold"
      style={{ zIndex: 'var(--z-floating)' }}
    >
      <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
      <span>হোয়াটসঅ্যাপ</span>
    </a>
  );
}
