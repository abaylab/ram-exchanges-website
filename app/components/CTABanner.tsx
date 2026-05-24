'use client';

/**
 * CTABanner — RAM Exchanges
 * Full-width mid-page call-to-action with rich dark background.
 */

import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function CTABanner() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal');
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0f2419 0%, #1a3a2a 50%, #24503a 100%)' }}
    >
      {/* Decorative blurs */}
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #c9a84c, transparent)', filter: 'blur(60px)' }}
      />
      <div
        className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2d6347, transparent)', filter: 'blur(40px)' }}
      />

      {/* Grid pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <defs>
          <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#c9a84c" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cta-grid)" />
      </svg>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <div
          className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-6"
          style={{ background: 'rgba(201,168,76,0.1)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.2)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
          Ready to Order?
        </div>

        <h2
          className="reveal text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Taste Ethiopia,
          <br />
          <span className="italic text-gold-gradient">Delivered to You.</span>
        </h2>

        <p className="reveal text-white/60 text-lg leading-relaxed max-w-xl mx-auto mb-10" style={{ fontWeight: 300 }}>
          Browse our full catalog of authentic Ethiopian groceries and place your
          order online or give us a call. We handle the rest — from our farms to
          your front door.
        </p>

        <div className="reveal flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            className="btn-gold inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold"
          >
            Shop Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <a
            href="tel:+17739970181"
            className="btn-outline inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.63a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.15a16 16 0 006 6l1.52-1.52a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            (773) 997-0181
          </a>
        </div>

        {/* Trust bar */}
        <div className="reveal mt-12 flex flex-wrap items-center justify-center gap-8">
          {[
            { icon: '🔒', label: 'Secure Checkout' },
            { icon: '🚚', label: 'Nationwide Delivery' },
            { icon: '↩️', label: 'Easy Returns' },
            { icon: '🌱', label: 'Organic Sourced' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 text-white/40 text-xs font-medium"
            >
              <span>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
