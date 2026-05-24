'use client';

/**
 * HeroSection — RAM Exchanges
 * Full-viewport hero with animated gradient background, floating spice icons,
 * a scrolling product ticker, and a bold CTA pair.
 */

import Link from 'next/link';
import { useEffect, useRef } from 'react';

// Scrolling ticker items — highlight authentic product categories
const TICKER_ITEMS = [
  '🌿 Authentic Ethiopian Spices',
  '🍞 Fresh Injera & Bread',
  '☕ Ethiopian Coffee',
  '🫙 Traditional Berbere',
  '🌾 Teff & Grains',
  '🍯 Pure Honey',
  '🫒 Ethiopian Olive Oil',
  '🥜 Legumes & Lentils',
  '🌶️ Mitmita & Spice Blends',
  '🍵 Herbal Teas',
  '🛒 Free Delivery Available',
  '⭐ 10,000+ Farmer Partners',
];

// Stats for the hero strip
const HERO_STATS = [
  { value: '10,000+', label: 'Farmer Partners' },
  { value: '2023', label: 'Est. Year' },
  { value: '100%', label: 'Authentic Products' },
  { value: '24/7', label: 'Online Ordering' },
];

export default function HeroSection() {
  const tickerRef = useRef<HTMLDivElement>(null);

  // Duplicate ticker items for seamless loop
  const tickerContent = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: 'var(--gradient-hero)' }}
    >
      {/* Animated radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 60% 40%, rgba(201,168,76,0.08) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(36,80,58,0.6) 0%, transparent 60%)',
        }}
      />

      {/* Abstract geometric lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#c9a84c" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Floating decorative orbs */}
      <div
        className="absolute top-20 right-[10%] w-72 h-72 rounded-full opacity-10 pointer-events-none animate-float"
        style={{
          background:
            'radial-gradient(circle, #c9a84c 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute bottom-32 left-[5%] w-48 h-48 rounded-full opacity-8 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #2d6347 0%, transparent 70%)',
          filter: 'blur(30px)',
          animation: 'float 6s ease-in-out infinite reverse',
        }}
      />

      {/* Main hero content */}
      <div className="flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-12 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: Text content */}
            <div className="space-y-8">
              {/* Eyebrow tag */}
              <div
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#c9a84c]/30 text-xs font-medium tracking-[0.15em] uppercase"
                style={{ color: '#c9a84c', background: 'rgba(201,168,76,0.08)' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
                Milwaukee, Wisconsin · Est. 2023
              </div>

              {/* Main headline */}
              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08]"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Authentic
                <br />
                <span className="text-gold-gradient italic">Ethiopian</span>
                <br />
                Flavors,
                <br />
                <span className="text-white/70 font-normal">Delivered.</span>
              </h1>

              {/* Subheading */}
              <p
                className="text-white/60 text-lg leading-relaxed max-w-md"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
              >
                We bring the soul of Ethiopia straight to your door. Sourced from
                nearly{' '}
                <span className="text-[#c9a84c] font-medium">10,000 farmers</span>{' '}
                across the country — fresh, organic, and handled with care from
                farm to your family&apos;s table.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/shop"
                  className="btn-gold inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold"
                >
                  Shop Now
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/about"
                  className="btn-outline inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold"
                >
                  Our Story
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-6 pt-2">
                {[
                  { icon: '🔒', text: 'Secure Payments' },
                  { icon: '↩️', text: 'Easy Returns' },
                  { icon: '🌱', text: 'Organically Sourced' },
                ].map((badge) => (
                  <div
                    key={badge.text}
                    className="flex items-center gap-2 text-white/45 text-xs font-medium tracking-wide"
                  >
                    <span>{badge.icon}</span>
                    {badge.text}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Visual card stack */}
            <div className="relative hidden lg:flex justify-center items-center">
              {/* Central feature card */}
              <div
                className="relative z-10 rounded-3xl p-8 w-80"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(16px)',
                }}
              >
                {/* "Fresh" badge */}
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6"
                  style={{ background: 'rgba(201,168,76,0.15)', color: '#c9a84c' }}
                >
                  <span className="w-1.5 h-1.5 bg-[#c9a84c] rounded-full animate-pulse" />
                  Fresh & Organic
                </div>

                {/* Large spice icon */}
                <div className="text-7xl mb-4 animate-float">🌿</div>

                <h3
                  className="text-white text-xl font-bold mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Farm to Table
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  Every product traced back to its farm. Freshness you can taste,
                  quality you can trust.
                </p>

                {/* Rating strip */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#c9a84c">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-white/40 text-xs">Premium Quality</span>
                </div>
              </div>

              {/* Floating mini cards */}
              <div
                className="absolute top-4 -right-6 rounded-2xl p-4 w-40"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05))',
                  border: '1px solid rgba(201,168,76,0.25)',
                  backdropFilter: 'blur(12px)',
                  animation: 'float 5s ease-in-out infinite',
                }}
              >
                <div className="text-3xl mb-2">☕</div>
                <div className="text-white/80 text-xs font-semibold">Ethiopian Coffee</div>
                <div className="text-white/40 text-xs mt-0.5">Single Origin</div>
              </div>

              <div
                className="absolute bottom-4 -left-8 rounded-2xl p-4 w-40"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(36,80,58,0.6), rgba(15,36,25,0.8))',
                  border: '1px solid rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(12px)',
                  animation: 'float 7s ease-in-out infinite reverse',
                }}
              >
                <div className="text-3xl mb-2">🍞</div>
                <div className="text-white/80 text-xs font-semibold">Injera & Breads</div>
                <div className="text-white/40 text-xs mt-0.5">Traditional Recipe</div>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 rounded-2xl"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {HERO_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center ${
                  i < HERO_STATS.length - 1
                    ? 'border-r border-white/10 last:border-0'
                    : ''
                }`}
              >
                <div
                  className="text-2xl sm:text-3xl font-bold text-gold-gradient mb-1"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {stat.value}
                </div>
                <div className="text-white/45 text-xs uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom ticker tape */}
      <div
        className="py-3 border-t border-white/10"
        style={{ background: 'rgba(0,0,0,0.25)' }}
      >
        <div className="ticker-wrap">
          <div ref={tickerRef} className="ticker-track animate-ticker">
            {tickerContent.map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-3 px-8 text-sm font-medium whitespace-nowrap"
                style={{ color: 'rgba(201,168,76,0.85)' }}
              >
                {item}
                <span className="text-[#c9a84c]/30 font-light">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25 text-xs">
        <span className="tracking-widest uppercase text-[10px]">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}
