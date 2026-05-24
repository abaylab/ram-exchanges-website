'use client';

/**
 * AboutSection — RAM Exchanges
 * Split layout: rich editorial text on left, visual card on right.
 */

import Link from 'next/link';
import { useEffect, useRef } from 'react';

const PILLARS = [
  {
    icon: '🌍',
    title: 'Rooted in Heritage',
    desc: 'Every product connects to centuries of Ethiopian culinary tradition.',
  },
  {
    icon: '🤝',
    title: 'Farmer Partnerships',
    desc: 'We source from nearly 10,000 farmers who share our values.',
  },
  {
    icon: '📦',
    title: 'Handled with Care',
    desc: 'From sourcing to packaging, we treat every item like family.',
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal');
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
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
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: '#fff' }}
      id="about"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #1a3a2a 0, #1a3a2a 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text */}
          <div className="space-y-7">
            <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest"
              style={{ background: 'rgba(26,58,42,0.06)', color: 'var(--color-forest-mid)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
              Our Story
            </div>

            <h2
              className="reveal text-4xl lg:text-5xl font-bold text-[#1a3a2a] leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Bringing Ethiopia&apos;s
              <br />
              <span className="italic text-[#c9a84c]">Finest Flavors</span>
              <br />
              to Your Door
            </h2>

            <div className="w-14 h-0.5 rounded-full reveal" style={{ background: 'linear-gradient(90deg, #c9a84c, #e2c06e)' }} />

            <p className="reveal text-[#5a5a5a] text-base leading-relaxed">
              RAM Exchanges was born in 2023 out of a deep love for Ethiopian
              culture and a frustration with the lack of accessible, authentic
              products for the diaspora community across the United States.
            </p>

            <p className="reveal text-[#5a5a5a] text-base leading-relaxed">
              Based in Milwaukee, Wisconsin, we&apos;ve built direct relationships
              with{' '}
              <span className="font-semibold text-[#1a3a2a]">
                nearly 10,000 farmers
              </span>{' '}
              who grow and cultivate ingredients the traditional way — organic
              whenever possible, always handled with the care and respect that
              Ethiopian cuisine deserves.
            </p>

            <p className="reveal text-[#5a5a5a] text-base leading-relaxed">
              When you shop with us, you&apos;re not just buying groceries — you&apos;re
              supporting a network of dedicated farmers, preserving a culinary
              heritage, and treating your family to the very best that Ethiopia
              has to offer.
            </p>

            <div className="reveal pt-2">
              <Link
                href="/about"
                className="btn-gold inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold"
              >
                Read Our Full Story
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right: Visual card */}
          <div className="relative">
            {/* Main card */}
            <div
              className="reveal rounded-3xl p-8 relative overflow-hidden"
              style={{ background: 'linear-gradient(145deg, #1a3a2a 0%, #0f2419 100%)' }}
            >
              {/* Pattern overlay */}
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 30% 30%, rgba(201,168,76,0.4), transparent 60%)',
                }}
              />

              {/* Heading */}
              <div className="relative z-10">
                <div className="text-5xl mb-4">🇪🇹</div>
                <h3
                  className="text-white text-2xl font-bold mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  The RAM Promise
                </h3>
                <p className="text-white/55 text-sm leading-relaxed mb-8">
                  Our three foundational commitments — the principles we never
                  compromise on.
                </p>

                <div className="space-y-5">
                  {PILLARS.map((pillar, i) => (
                    <div
                      key={pillar.title}
                      className="flex gap-4 items-start"
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: 'rgba(201,168,76,0.12)' }}
                      >
                        {pillar.icon}
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm mb-1">
                          {pillar.title}
                        </div>
                        <div className="text-white/50 text-xs leading-relaxed">
                          {pillar.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom stat row */}
                <div
                  className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4"
                >
                  <div className="text-center">
                    <div
                      className="text-3xl font-bold text-gold-gradient mb-1"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      10K+
                    </div>
                    <div className="text-white/40 text-xs">Farmer Partners</div>
                  </div>
                  <div className="text-center border-l border-white/10">
                    <div
                      className="text-3xl font-bold text-gold-gradient mb-1"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      2023
                    </div>
                    <div className="text-white/40 text-xs">Est. Milwaukee, WI</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating quote card */}
            <div
              className="reveal absolute -bottom-6 -right-6 w-56 rounded-2xl p-5 shadow-2xl"
              style={{
                background: '#fff',
                border: '1px solid rgba(201,168,76,0.25)',
              }}
            >
              <div className="flex items-start gap-2 mb-2">
                <div className="text-[#c9a84c] text-3xl leading-none mt-0.5">&ldquo;</div>
                <p className="text-[#1a3a2a] text-xs leading-relaxed font-medium italic">
                  We treat every customer like family.
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                  style={{ background: 'linear-gradient(135deg, #1a3a2a, #24503a)' }}
                >
                  <span style={{ color: '#c9a84c' }}>R</span>
                </div>
                <span className="text-[#5a5a5a] text-xs">RAM Exchanges Team</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
