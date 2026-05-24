/**
 * Services Page — RAM Exchanges
 * Detailed breakdown of all services with rich visual cards.
 */

import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Discover the full range of services from RAM Exchanges — affordable Ethiopian groceries, wide product assortment, easy returns, and secure payments.',
};

const MAIN_SERVICES = [
  {
    icon: '💰',
    title: 'Affordable Quality Products',
    subtitle: 'Premium without the Premium Price',
    description:
      'We believe that authentic Ethiopian food should be available to every household, not just those who can afford import premiums. By working directly with farmers and cutting out unnecessary middlemen, we pass the savings directly to you.',
    features: [
      'Transparent, competitive pricing',
      'No hidden fees or surprise charges',
      'Bulk ordering options for families',
      'Seasonal deals and promotions',
    ],
    color: '#c9a84c',
  },
  {
    icon: '🛍️',
    title: 'Wide Assortment',
    subtitle: 'Everything Ethiopian, One Place',
    description:
      'From staple pantry ingredients to specialty items you can only find in Ethiopia — our catalog is built to be the most comprehensive source of authentic Ethiopian products available online in the United States.',
    features: [
      'Injera, teff, and heritage grains',
      'Spice blends: Berbere, Mitmita, and more',
      'Single-origin Ethiopian coffee',
      'Specialty oils, honeys, and condiments',
    ],
    color: '#2d6347',
  },
  {
    icon: '↩️',
    title: 'Easy Return Policy',
    subtitle: 'Shop Worry-Free',
    description:
      'Not 100% satisfied? We make returns and refunds straightforward and stress-free. Our customer-first approach means you never have to worry about being stuck with a product that doesn\'t meet your expectations.',
    features: [
      'Simple online return initiation',
      'Fast refund processing',
      'No restocking fees on qualifying returns',
      'Dedicated support team',
    ],
    color: '#8b6914',
  },
  {
    icon: '🔒',
    title: 'Secure Payments',
    subtitle: 'Your Financial Safety, Guaranteed',
    description:
      'Every transaction on the RAM Exchanges platform is protected by industry-standard encryption and security protocols. We handle your payment information with the same care we handle your food.',
    features: [
      'SSL-encrypted transactions',
      'Multiple payment methods accepted',
      'PCI-compliant processing',
      'Purchase protection guarantee',
    ],
    color: '#3a5a8a',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: '🔍',
    title: 'Browse & Select',
    description: 'Explore our full catalog of authentic Ethiopian products and add your favorites to your cart.',
  },
  {
    step: '02',
    icon: '📋',
    title: 'Place Your Order',
    description: 'Complete your order online or call us directly at (773) 997-0181 for personalized assistance.',
  },
  {
    step: '03',
    icon: '📦',
    title: 'We Prepare & Pack',
    description: 'Our team carefully inspects, packs, and labels your order to ensure everything arrives in perfect condition.',
  },
  {
    step: '04',
    icon: '🚚',
    title: 'Delivered to Your Door',
    description: 'Sit back and relax while we deliver your authentic Ethiopian groceries straight to your doorstep.',
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">

      {/* Page Hero */}
      <section
        className="relative py-28 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f2419 0%, #1a3a2a 60%, #24503a 100%)' }}
      >
        <div
          className="absolute top-1/2 left-1/3 -translate-y-1/2 w-80 h-80 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #c9a84c, transparent)', filter: 'blur(50px)' }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <pattern id="svc-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#c9a84c" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#svc-grid)" />
        </svg>

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-6"
            style={{ background: 'rgba(201,168,76,0.1)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
            What We Do
          </div>
          <h1
            className="text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our <span className="italic text-gold-gradient">Services</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto" style={{ fontWeight: 300 }}>
            Four core commitments that define everything we do — from the products we source to the
            way we handle your payment and process your return.
          </p>
        </div>
      </section>

      {/* Main services */}
      <section className="py-20 lg:py-28" style={{ background: '#fff' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-8">
            {MAIN_SERVICES.map((service, i) => (
              <div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-10 items-center p-8 lg:p-10 rounded-3xl border border-[#e8e0d0] hover:shadow-xl transition-all duration-300 ${
                  i % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
                style={{ background: 'var(--color-cream)' }}
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div
                    className="inline-block text-4xl p-4 rounded-2xl mb-5"
                    style={{ background: `${service.color}18` }}
                  >
                    {service.icon}
                  </div>
                  <div
                    className="text-xs uppercase tracking-widest font-semibold mb-2"
                    style={{ color: service.color }}
                  >
                    {service.subtitle}
                  </div>
                  <h2
                    className="text-3xl font-bold text-[#1a3a2a] mb-4"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {service.title}
                  </h2>
                  <p className="text-[#5a5a5a] text-base leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link
                    href="/order"
                    className="inline-flex items-center gap-2 text-sm font-semibold group"
                    style={{ color: service.color }}
                  >
                    Get started
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>

                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''} space-y-3`}>
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[#e8e0d0]"
                    >
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: `${service.color}20` }}
                      >
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={service.color} strokeWidth="3">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </div>
                      <span className="text-[#1a3a2a] text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        className="py-20 lg:py-28"
        style={{ background: 'linear-gradient(135deg, #0f2419 0%, #1a3a2a 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-4"
              style={{ background: 'rgba(201,168,76,0.1)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.2)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
              The Process
            </div>
            <h2
              className="text-4xl font-bold text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              How It Works
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <div
                key={step.step}
                className="relative"
              >
                {/* Connector line */}
                {i < HOW_IT_WORKS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 left-full w-full h-px -ml-3 z-0"
                    style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.4), transparent)' }}
                  />
                )}

                <div
                  className="relative z-10 rounded-2xl p-6 text-center h-full"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
                    style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.25)' }}
                  >
                    {step.icon}
                  </div>
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-2"
                    style={{ color: 'rgba(201,168,76,0.6)' }}
                  >
                    Step {step.step}
                  </div>
                  <h3
                    className="text-white font-bold text-base mb-2"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-white/45 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center" style={{ background: 'var(--color-cream)' }}>
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#1a3a2a] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Experience Authentic Ethiopian Food?
          </h2>
          <p className="text-[#5a5a5a] mb-8">Order online or contact us to get started today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="btn-gold inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold">
              Shop Now
            </Link>
            <Link href="/order" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold border border-[#1a3a2a]/30 text-[#1a3a2a] hover:bg-[#1a3a2a] hover:text-white hover:border-[#1a3a2a] transition-all duration-200">
              Order Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
