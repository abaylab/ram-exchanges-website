'use client';

/**
 * Navbar — RAM Exchanges
 * Sticky transparent-to-solid nav with mobile drawer.
 * Nav items match original site: About Us, Services, Order Us, Shop Now
 */

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/order', label: 'Order Us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.classList.toggle('mobile-nav-open', mobileOpen);
    return () => document.body.classList.remove('mobile-nav-open');
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0f2419]/95 backdrop-blur-md shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 group"
              onClick={() => setMobileOpen(false)}
            >
              {/* Monogram mark */}
              <div className="w-10 h-10 rounded-full flex items-center justify-center border border-[#c9a84c]/60 group-hover:border-[#c9a84c] transition-colors duration-300"
                style={{ background: 'linear-gradient(135deg, #1a3a2a, #24503a)' }}>
                <span
                  className="text-base font-bold tracking-tight"
                  style={{ fontFamily: 'Playfair Display, serif', color: '#c9a84c' }}
                >
                  R
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="text-xl font-bold text-white tracking-wide"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  RAM
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#c9a84c] font-medium">
                  Exchanges
                </span>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="link-underline text-sm font-medium text-white/80 hover:text-white transition-colors duration-200 tracking-wide uppercase"
                  style={{ letterSpacing: '0.08em', fontSize: '0.8rem' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Link
                href="/shop"
                className="btn-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold"
              >
                <span>Shop Now</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 focus:outline-none"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileOpen ? 'opacity-0 scale-x-0' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black transition-opacity duration-500 ${
            mobileOpen ? 'opacity-60' : 'opacity-0'
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer panel */}
        <div
          className={`absolute top-0 right-0 bottom-0 w-72 flex flex-col transition-transform duration-500 ease-in-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{ background: 'linear-gradient(180deg, #0f2419 0%, #1a3a2a 100%)' }}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
            <span
              className="text-lg font-bold text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Menu
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="text-white/60 hover:text-white transition-colors"
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Drawer links */}
          <nav className="flex flex-col px-6 py-8 gap-1">
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-white/80 hover:text-white hover:bg-white/8 transition-all duration-200 font-medium tracking-wide text-sm uppercase"
                style={{
                  transitionDelay: mobileOpen ? `${i * 60}ms` : '0ms',
                  letterSpacing: '0.08em',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile CTA */}
          <div className="px-6 mt-auto pb-10">
            <Link
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className="btn-gold block text-center px-6 py-3.5 rounded-full font-semibold text-sm w-full"
            >
              Shop Now
            </Link>
            <div className="mt-6 flex items-center gap-3 text-white/50 text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.63a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.15a16 16 0 006 6l1.52-1.52a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              <span>(773) 997-0181</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
