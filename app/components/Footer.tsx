/**
 * Footer — RAM Exchanges
 * Rich three-column footer with brand, nav, and contact info.
 */

import Link from 'next/link';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/order', label: 'Order Us' },
  { href: '/shop', label: 'Shop Now' },
];

const SERVICES = [
  'Ethiopian Groceries',
  'Food Delivery',
  'Combo Meals',
  'Family Packages',
  'Easy Returns',
];

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0c1e15 0%, #080f0b 100%)' }}
    >
      {/* Top gold accent line */}
      <div
        className="h-px w-full"
        style={{ background: 'linear-gradient(90deg, transparent, #c9a84c 40%, #e2c06e 60%, transparent)' }}
      />

      {/* Decorative circles */}
      <div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #24503a, transparent)' }}
      />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-3 group mb-6">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center border border-[#c9a84c]/50"
                style={{ background: 'linear-gradient(135deg, #1a3a2a, #24503a)' }}
              >
                <span
                  className="text-base font-bold"
                  style={{ fontFamily: 'Playfair Display, serif', color: '#c9a84c' }}
                >
                  R
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  RAM
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#c9a84c] font-medium">
                  Exchanges
                </span>
              </div>
            </Link>

            <p className="text-white/55 text-sm leading-relaxed max-w-xs mb-6">
              Bringing authentic Ethiopian flavors straight to your door. Sourced
              from nearly 10,000 farmers, handled with care — from farm to your
              family&apos;s table.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <a
                href="tel:+17739970181"
                className="flex items-center gap-3 text-white/55 hover:text-[#c9a84c] transition-colors text-sm"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.63a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.15a16 16 0 006 6l1.52-1.52a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                (773) 997-0181
              </a>
              <a
                href="mailto:info@ramexchanges.com"
                className="flex items-center gap-3 text-white/55 hover:text-[#c9a84c] transition-colors text-sm"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M2 7l10 7 10-7" />
                </svg>
                info@ramexchanges.com
              </a>
              <div className="flex items-start gap-3 text-white/55 text-sm">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mt-0.5 flex-shrink-0">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Milwaukee, Wisconsin, United States
              </div>
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <h4
              className="text-white font-semibold text-sm uppercase tracking-[0.12em] mb-5"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-[#c9a84c] transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-[#c9a84c] transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div>
            <h4
              className="text-white font-semibold text-sm uppercase tracking-[0.12em] mb-5"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              What We Offer
            </h4>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li
                  key={service}
                  className="text-white/50 text-sm flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-[#c9a84c]/60 flex-shrink-0" />
                  {service}
                </li>
              ))}
            </ul>

            {/* Since badge */}
            <div
              className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#c9a84c]/20 text-xs text-[#c9a84c]/70"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
              Serving customers since 2023
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/8"
        >
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} RAM Exchanges&trade;. All rights reserved.
          </p>
          <p className="text-white/25 text-xs">
            Authentic Ethiopian Groceries &amp; Food Delivery
          </p>
        </div>
      </div>
    </footer>
  );
}
