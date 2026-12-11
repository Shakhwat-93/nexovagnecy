'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import MagneticButton from './MagneticButton';
import NexovaLogo from './NexovaLogo';

interface NavbarProps {
  brandName: string;
  ctaLabel: string;
}

const NAV_LINKS = [
  { label: 'সার্ভিস', href: '/#services' },
  { label: 'ডেমো শোরিল', href: '/demo' },
  { label: 'কাজসমূহ', href: '/#work' },
  { label: 'কাজের ধাপ', href: '/#process' },
  { label: 'প্যাকেজ', href: '/#packages' },
  { label: 'যোগাযোগ', href: '/#contact' },
];

export default function Navbar({ brandName, ctaLabel }: NavbarProps) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 140 && y > lastY.current + 6 && !mobileOpen) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y < 80) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 px-4 md:px-8 pt-4 transition-transform duration-300 ease-out ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
      style={{ zIndex: 'var(--z-navbar)' }}
    >
      <nav
        aria-label="Primary Navigation"
        className={`max-w-7xl mx-auto rounded-full px-5 md:px-7 py-3 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'glass-panel-strong' : 'glass-panel'
        }`}
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center group"
          aria-label={`${brandName} Hub Home`}
        >
          <NexovaLogo size="sm" />
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--color-text-muted)]">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="hover:text-[var(--color-violet-hero)] transition-colors py-1"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <MagneticButton href="/#contact" variant="primary" className="!px-5 !py-2.5 !text-xs">
            {ctaLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center text-[var(--color-text-main)] hover:bg-[var(--color-violet-subtle)] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="lg:hidden max-w-7xl mx-auto mt-3 glass-panel-strong rounded-3xl p-6 space-y-3">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-base font-medium text-[var(--color-text-main)] hover:bg-[var(--color-violet-subtle)]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="btn-nova-primary w-full rounded-full py-3.5 text-sm font-semibold flex items-center justify-center gap-2"
            >
              {ctaLabel}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
