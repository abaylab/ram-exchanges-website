'use client';

/**
 * FeaturedProducts — RAM Exchanges
 * Product showcase grid with hover reveal and shop CTA.
 */

import Link from 'next/link';
import { useEffect, useRef } from 'react';

const PRODUCTS = [
  {
    emoji: '🍞',
    name: 'Classic Combo Meal',
    description: 'A carefully curated selection of traditional Ethiopian staples — injera, spice blends, and more.',
    badge: 'Best Seller',
    badgeColor: '#c9a84c',
    price: '$49.99',
  },
  {
    emoji: '🏠',
    name: 'Family Pizza Feast',
    description: 'Everything your family needs for an authentic Ethiopian feast — feeds four to six people comfortably.',
    badge: 'Family Size',
    badgeColor: '#2d6347',
    price: '$89.99',
  },
  {
    emoji: '☕',
    name: 'Ethiopian Coffee Bundle',
    description: 'Single-origin Ethiopian Yirgacheffe and Sidama beans, freshly roasted and ready to brew.',
    badge: 'Premium',
    badgeColor: '#8b6914',
    price: '$34.99',
  },
  {
    emoji: '🌶️',
    name: 'Spice Collection',
    description: 'Berbere, Mitmita, Niter Kibbeh — the complete toolkit for authentic Ethiopian home cooking.',
    badge: 'New',
    badgeColor: '#9b3a3a',
    price: '$29.99',
  },
  {
    emoji: '🌾',
    name: 'Teff & Grains Pack',
    description: 'Organic teff flour and heritage grains sourced directly from Ethiopian highland farms.',
    badge: 'Organic',
    badgeColor: '#4a7a3a',
    price: '$24.99',
  },
  {
    emoji: '🍯',
    name: 'Raw Ethiopian Honey',
    description: 'Unprocessed wildflower honey from traditional Ethiopian beekeepers. Pure, raw, extraordinary.',
    badge: 'Limited',
    badgeColor: '#b8600a',
    price: '$19.99',
  },
];

export default function FeaturedProducts() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal');
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32"
      style={{ background: 'var(--color-cream)' }}
      id="shop"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-4"
              style={{ background: 'rgba(26,58,42,0.06)', color: 'var(--color-forest-mid)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
              Fresh Arrivals
            </div>
            <h2
              className="reveal text-4xl lg:text-5xl font-bold text-[#1a3a2a]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Products
            </h2>
            <div className="w-14 h-0.5 rounded-full mt-3 reveal" style={{ background: 'linear-gradient(90deg, #c9a84c, #e2c06e)' }} />
          </div>
          <Link
            href="/shop"
            className="reveal inline-flex items-center gap-2 text-sm font-semibold text-[#1a3a2a] hover:text-[#c9a84c] transition-colors group whitespace-nowrap"
          >
            View all products
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Products grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product, i) => (
            <div
              key={product.name}
              className="reveal group bg-white rounded-2xl overflow-hidden border border-[#e8e0d0] hover:border-[#c9a84c]/40 hover:shadow-xl transition-all duration-400 hover:-translate-y-1"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {/* Product image area */}
              <div
                className="relative h-44 flex items-center justify-center"
                style={{ background: 'linear-gradient(145deg, #f5ede0, #ede5d5)' }}
              >
                {/* Badge */}
                <div
                  className="absolute top-4 left-4 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white"
                  style={{ background: product.badgeColor }}
                >
                  {product.badge}
                </div>

                {/* Emoji icon */}
                <span className="text-7xl group-hover:scale-110 transition-transform duration-400">
                  {product.emoji}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="text-lg font-bold text-[#1a3a2a] mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {product.name}
                </h3>
                <p className="text-[#5a5a5a] text-sm leading-relaxed mb-4">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <span
                    className="text-xl font-bold text-gold-gradient"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {product.price}
                  </span>
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border border-[#1a3a2a]/20 text-[#1a3a2a] hover:bg-[#1a3a2a] hover:text-white hover:border-[#1a3a2a] transition-all duration-200"
                  >
                    Add to Cart
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
