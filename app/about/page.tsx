/**
 * About Page — RAM Exchanges
 * Full editorial about page with brand story, values, and team section.
 */

import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about RAM Exchanges — our story, mission, and commitment to bringing authentic Ethiopian groceries to your door from nearly 10,000 farmers across the US.',
};

const VALUES = [
  {
    icon: '🌍',
    title: 'Cultural Heritage',
    description:
      'We are deeply rooted in Ethiopian culture and culinary tradition. Every product we carry represents centuries of agricultural knowledge and cooking wisdom passed down through generations.',
  },
  {
    icon: '🤝',
    title: 'Farmer Partnerships',
    description:
      'Our network of nearly 10,000 farmers is the backbone of RAM Exchanges. We work directly with growers across the United States to ensure the freshest, most authentic products reach your door.',
  },
  {
    icon: '🌱',
    title: 'Organic Whenever Possible',
    description:
      'We prioritize organically grown products and traditional farming methods. When you buy from RAM, you\'re choosing food free from unnecessary chemicals and additives.',
  },
  {
    icon: '📦',
    title: 'Handled with Care',
    description:
      'From the moment a product leaves the farm to the moment it arrives at your door, we maintain strict quality standards. Every package is inspected and handled with the care your family deserves.',
  },
  {
    icon: '❤️',
    title: 'Community First',
    description:
      'RAM Exchanges was built for the Ethiopian diaspora community — and the wider community of food lovers who want to explore authentic flavors. You are not just a customer; you are family.',
  },
  {
    icon: '🔒',
    title: 'Trust & Transparency',
    description:
      'We believe in total transparency — honest pricing, clear product information, and straightforward policies. No hidden fees, no surprises. Just authentic Ethiopian products delivered right.',
  },
];

const TIMELINE = [
  {
    year: '2023',
    title: 'Founded in Milwaukee',
    description:
      'RAM Exchanges was founded in Milwaukee, Wisconsin with a simple mission: make authentic Ethiopian groceries accessible to everyone in the US.',
  },
  {
    year: '2023',
    title: 'First Farmer Partnerships',
    description:
      'Within months of launch, we established partnerships with farmers across multiple states, building the network that powers our catalog today.',
  },
  {
    year: '2024',
    title: 'Nationwide Delivery',
    description:
      'We expanded our delivery footprint to serve customers across the entire United States, bringing Ethiopian flavors to every corner of the country.',
  },
  {
    year: '2024',
    title: '10,000 Farmer Milestone',
    description:
      'Our farmer partner network grew to nearly 10,000 — a testament to the trust farmers place in RAM Exchanges and the demand we create for their products.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">

      {/* Page Hero */}
      <section
        className="relative py-28 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f2419 0%, #1a3a2a 60%, #24503a 100%)' }}
      >
        {/* Decorative elements */}
        <div
          className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #c9a84c, transparent)', filter: 'blur(60px)' }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <pattern id="about-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#c9a84c" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#about-grid)" />
        </svg>

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-6"
            style={{ background: 'rgba(201,168,76,0.1)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
            Our Story
          </div>
          <h1
            className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            About
            <span className="italic text-gold-gradient"> RAM Exchanges</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto" style={{ fontWeight: 300 }}>
            We started RAM Exchanges in 2023 with a clear purpose: to bridge the gap between
            Ethiopian farms and Ethiopian households across America.
          </p>
        </div>
      </section>

      {/* Story section */}
      <section className="py-20 lg:py-28" style={{ background: '#fff' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2
                className="text-3xl lg:text-4xl font-bold text-[#1a3a2a] leading-tight"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Born from a Love for
                <span className="italic text-[#c9a84c]"> Ethiopian Culture</span>
              </h2>
              <div className="w-14 h-0.5 rounded-full" style={{ background: 'linear-gradient(90deg, #c9a84c, #e2c06e)' }} />
              <p className="text-[#5a5a5a] text-base leading-relaxed">
                RAM Exchanges started with a simple observation: the Ethiopian diaspora in the
                United States was underserved. Finding authentic injera flour, fresh berbere, or
                single-origin Ethiopian coffee meant hours of searching, expensive import fees,
                or settling for inferior substitutes.
              </p>
              <p className="text-[#5a5a5a] text-base leading-relaxed">
                We decided to change that. Based in Milwaukee, Wisconsin, we spent 2023 building
                direct relationships with farmers and suppliers — people who grow and produce food
                the traditional way, with integrity and care.
              </p>
              <p className="text-[#5a5a5a] text-base leading-relaxed">
                Today, we source from nearly{' '}
                <strong className="text-[#1a3a2a]">10,000 farmers</strong> across the states,
                bringing you the freshest, most authentic Ethiopian products available online —
                delivered straight to your door.
              </p>
            </div>

            {/* Visual */}
            <div
              className="rounded-3xl p-10 relative overflow-hidden"
              style={{ background: 'linear-gradient(145deg, #1a3a2a, #0f2419)' }}
            >
              <div
                className="absolute inset-0 opacity-15"
                style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, rgba(201,168,76,0.5), transparent 60%)' }}
              />
              <div className="relative z-10 text-center">
                <div className="text-7xl mb-6">🇪🇹</div>
                <blockquote
                  className="text-white text-xl font-medium italic leading-relaxed mb-6"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  &ldquo;We bring the soul of Ethiopia straight to your door.&rdquo;
                </blockquote>
                <div className="border-t border-white/15 pt-6 grid grid-cols-3 gap-4">
                  {[
                    { val: '10K+', lbl: 'Farmers' },
                    { val: '2023', lbl: 'Founded' },
                    { val: '100%', lbl: 'Authentic' },
                  ].map(({ val, lbl }) => (
                    <div key={lbl} className="text-center">
                      <div className="text-2xl font-bold text-[#c9a84c] mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{val}</div>
                      <div className="text-white/40 text-xs uppercase tracking-wider">{lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values grid */}
      <section className="py-20 lg:py-28" style={{ background: 'var(--color-cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-4"
              style={{ background: 'rgba(26,58,42,0.06)', color: 'var(--color-forest-mid)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
              What We Stand For
            </div>
            <h2
              className="text-4xl font-bold text-[#1a3a2a] mb-3"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Core Values
            </h2>
            <div className="section-divider" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-6 border border-[#e8e0d0] hover:border-[#c9a84c]/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="text-3xl mb-4">{value.icon}</div>
                <h3
                  className="text-lg font-bold text-[#1a3a2a] mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {value.title}
                </h3>
                <p className="text-[#5a5a5a] text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-4"
              style={{ background: 'rgba(26,58,42,0.06)', color: 'var(--color-forest-mid)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
              Our Journey
            </div>
            <h2
              className="text-4xl font-bold text-[#1a3a2a]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              How We Got Here
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-8 top-0 bottom-0 w-px hidden sm:block"
              style={{ background: 'linear-gradient(180deg, #c9a84c, rgba(201,168,76,0.1))' }}
            />

            <div className="space-y-8">
              {TIMELINE.map((item, i) => (
                <div key={i} className="flex gap-6 items-start sm:pl-4">
                  {/* Year marker */}
                  <div
                    className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center flex-shrink-0 text-xs font-bold relative z-10"
                    style={{ background: 'linear-gradient(135deg, #1a3a2a, #24503a)', color: '#c9a84c', border: '2px solid rgba(201,168,76,0.3)' }}
                  >
                    {i + 1}
                  </div>

                  <div
                    className="flex-1 rounded-2xl p-6 border border-[#e8e0d0] hover:border-[#c9a84c]/30 transition-colors"
                    style={{ background: '#faf6ef' }}
                  >
                    <div
                      className="inline-block px-3 py-1 rounded-full text-xs font-bold text-[#c9a84c] mb-3"
                      style={{ background: 'rgba(201,168,76,0.1)' }}
                    >
                      {item.year}
                    </div>
                    <h3
                      className="text-lg font-bold text-[#1a3a2a] mb-2"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[#5a5a5a] text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        className="py-20 text-center"
        style={{ background: 'linear-gradient(135deg, #0f2419, #1a3a2a)' }}
      >
        <div className="max-w-xl mx-auto px-6">
          <h2
            className="text-3xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Taste the Difference
          </h2>
          <p className="text-white/55 mb-8 text-base">
            Experience authentic Ethiopian flavors sourced with integrity, delivered with care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="btn-gold inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold">
              Shop Now
            </Link>
            <Link href="/services" className="btn-outline inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold">
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
