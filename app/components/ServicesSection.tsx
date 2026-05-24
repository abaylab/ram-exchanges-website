'use client';

/**
 * ServicesSection — RAM Exchanges
 * Four core service cards with hover effects and icon illustrations.
 */

import Link from 'next/link';
import { useEffect, useRef } from 'react';

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <circle cx="24" cy="24" r="22" stroke="#c9a84c" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d="M16 30l4-8 4 5 3-5 5 8" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 24c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Affordable Quality Products',
    description:
      'We believe authentic Ethiopian food should be accessible to everyone. Our pricing is transparent and competitive — premium quality without the premium markup.',
    tag: 'Value',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <rect x="8" y="8" width="14" height="14" rx="2" stroke="#c9a84c" strokeWidth="1.5" />
        <rect x="26" y="8" width="14" height="14" rx="2" stroke="#c9a84c" strokeWidth="1.5" />
        <rect x="8" y="26" width="14" height="14" rx="2" stroke="#c9a84c" strokeWidth="1.5" />
        <rect x="26" y="26" width="14" height="14" rx="2" stroke="#c9a84c" strokeWidth="1.5" />
      </svg>
    ),
    title: 'Wide Assortment',
    description:
      'From injera and teff to berbere spice blends, Ethiopian coffee, and specialty oils — our catalog covers the full breadth of Ethiopian culinary heritage.',
    tag: 'Variety',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M24 8l4 8 9 1.5-6.5 6 1.5 9-8-4.5-8 4.5 1.5-9-6.5-6 9-1.5z" stroke="#c9a84c" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M16 36l-4 4" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M32 36l4 4" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Easy Return Policy',
    description:
      'Not satisfied? No problem. Our straightforward return and refund process ensures you\'re never stuck with something that doesn\'t meet your expectations.',
    tag: 'Peace of Mind',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <rect x="8" y="16" width="32" height="22" rx="3" stroke="#c9a84c" strokeWidth="1.5" />
        <path d="M16 16v-4a8 8 0 0116 0v4" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="24" cy="27" r="3" fill="#c9a84c" opacity="0.5" />
        <path d="M24 30v3" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Secure Payments',
    description:
      'Shop with confidence. Our payment infrastructure uses industry-standard encryption to protect every transaction — your financial information is always safe.',
    tag: 'Security',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32"
      style={{ background: 'var(--color-cream)' }}
      id="services"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-4"
            style={{ background: 'rgba(26,58,42,0.06)', color: 'var(--color-forest-mid)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
            Why Choose RAM
          </div>
          <h2
            className="reveal text-4xl lg:text-5xl font-bold text-[#1a3a2a] mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            What Sets Us Apart
          </h2>
          <div className="section-divider" />
          <p className="reveal text-[#5a5a5a] text-base leading-relaxed mt-4">
            We&apos;ve built RAM Exchanges around four core promises — the same values
            that guide every product we source, pack, and deliver to your door.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className="reveal group relative bg-white rounded-2xl p-7 border border-[#e8e0d0] hover:border-[#c9a84c]/40 transition-all duration-400 hover:shadow-xl hover:-translate-y-1"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Tag */}
              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold mb-5"
                style={{
                  background: 'rgba(201,168,76,0.08)',
                  color: '#b8943d',
                }}
              >
                {service.tag}
              </div>

              {/* Icon */}
              <div className="mb-5 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              <h3
                className="text-lg font-bold text-[#1a3a2a] mb-3 leading-snug"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {service.title}
              </h3>
              <p className="text-[#5a5a5a] text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Hover accent line */}
              <div
                className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(90deg, #c9a84c, #e2c06e)' }}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a3a2a] hover:text-[#c9a84c] transition-colors duration-200 group"
          >
            View all services
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
