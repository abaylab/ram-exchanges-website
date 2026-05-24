'use client';

/**
 * Order Page — RAM Exchanges
 * Contact/order form page with multiple ordering channels.
 */

import { useState, FormEvent } from 'react';
import Link from 'next/link';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function OrderPage() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: '',
    message: '',
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    await new Promise((r) => setTimeout(r, 1400));
    setFormState('success');
  };

  const inputClass =
    'w-full px-4 py-3.5 rounded-xl border border-[#e8e0d0] bg-white text-[#1a1a1a] text-sm placeholder-[#aaa] focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/15 transition-all duration-200';

  return (
    <div className="pt-20">
      {/* Page Hero */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f2419 0%, #1a3a2a 60%, #24503a 100%)' }}
      >
        <div
          className="absolute top-1/2 right-1/4 -translate-y-1/2 w-72 h-72 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #c9a84c, transparent)', filter: 'blur(50px)' }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <pattern id="order-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#c9a84c" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#order-grid)" />
        </svg>

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-6"
            style={{ background: 'rgba(201,168,76,0.1)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
            Place an Order
          </div>
          <h1
            className="text-5xl lg:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Order <span className="italic text-gold-gradient">Ethiopian</span>
            <br />Products
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-xl mx-auto" style={{ fontWeight: 300 }}>
            Order Us to enjoy authentic Ethiopian products delivered straight to your door. Fill out
            the form below or contact us directly.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 lg:py-28" style={{ background: 'var(--color-cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Left: Ordering channels */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2
                  className="text-2xl font-bold text-[#1a3a2a] mb-3"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  How to Order
                </h2>
                <p className="text-[#5a5a5a] text-sm leading-relaxed">
                  Choose your preferred way to place an order with us. We&apos;re here
                  to make the process as smooth as possible.
                </p>
              </div>

              {/* Online shop */}
              <div
                className="rounded-2xl p-6 border border-[#c9a84c]/25 hover:shadow-md transition-all duration-300"
                style={{ background: 'rgba(201,168,76,0.05)' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg" style={{ background: 'rgba(201,168,76,0.12)' }}>
                    🛒
                  </div>
                  <h3 className="font-bold text-[#1a3a2a] text-sm" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Shop Online
                  </h3>
                </div>
                <p className="text-[#5a5a5a] text-sm mb-4">
                  The fastest way to order. Browse our full catalog and checkout securely in minutes.
                </p>
                <Link href="/shop" className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold">
                  Visit Shop
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              {/* Phone */}
              <div
                className="rounded-2xl p-6 border border-[#e8e0d0] bg-white hover:border-[#c9a84c]/30 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg" style={{ background: 'rgba(26,58,42,0.06)' }}>
                    📞
                  </div>
                  <h3 className="font-bold text-[#1a3a2a] text-sm" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Call Us
                  </h3>
                </div>
                <p className="text-[#5a5a5a] text-sm mb-3">
                  Speak directly with our team to place a custom order or get product recommendations.
                </p>
                <a
                  href="tel:+17739970181"
                  className="font-bold text-[#1a3a2a] hover:text-[#c9a84c] transition-colors text-base"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  (773) 997-0181
                </a>
              </div>

              {/* Email */}
              <div
                className="rounded-2xl p-6 border border-[#e8e0d0] bg-white hover:border-[#c9a84c]/30 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg" style={{ background: 'rgba(26,58,42,0.06)' }}>
                    ✉️
                  </div>
                  <h3 className="font-bold text-[#1a3a2a] text-sm" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Email Us
                  </h3>
                </div>
                <p className="text-[#5a5a5a] text-sm mb-3">
                  Send us your order details or inquiries and we&apos;ll respond within a few hours.
                </p>
                <a
                  href="mailto:info@ramexchanges.com"
                  className="font-semibold text-[#1a3a2a] hover:text-[#c9a84c] transition-colors text-sm break-all"
                >
                  info@ramexchanges.com
                </a>
              </div>

              {/* Location note */}
              <div className="text-[#5a5a5a] text-xs leading-relaxed flex items-start gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mt-0.5 flex-shrink-0">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Milwaukee, Wisconsin, United States — serving customers nationwide.
              </div>
            </div>

            {/* Right: Order form */}
            <div
              className="lg:col-span-3 rounded-3xl p-8 border border-[#e8e0d0] shadow-sm"
              style={{ background: '#fff' }}
            >
              <h2
                className="text-2xl font-bold text-[#1a3a2a] mb-1"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Order Request Form
              </h2>
              <p className="text-[#5a5a5a] text-sm mb-8">
                Fill in your details and we&apos;ll get your order ready.
              </p>

              {formState === 'success' ? (
                <div
                  className="rounded-2xl p-10 text-center"
                  style={{ background: 'rgba(26,58,42,0.04)' }}
                >
                  <div className="text-5xl mb-4">🎉</div>
                  <h3
                    className="text-2xl font-bold text-[#1a3a2a] mb-3"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Order Request Received!
                  </h3>
                  <p className="text-[#5a5a5a] mb-6 text-sm leading-relaxed max-w-sm mx-auto">
                    Thank you! We&apos;ve received your request and will contact you within a few hours
                    to confirm your order.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link href="/shop" className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold">
                      Browse More Products
                    </Link>
                    <button
                      onClick={() => { setFormState('idle'); setForm({ name: '', email: '', phone: '', topic: '', message: '' }); }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium border border-[#e8e0d0] text-[#5a5a5a] hover:border-[#1a3a2a] hover:text-[#1a3a2a] transition-all"
                    >
                      Place Another Order
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-[#1a3a2a] uppercase tracking-wider mb-2">
                        Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1a3a2a] uppercase tracking-wider mb-2">
                        Email <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1a3a2a] uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1a3a2a] uppercase tracking-wider mb-2">
                      Order Type
                    </label>
                    <select
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Select order type...</option>
                      <option value="classic-combo">Classic Combo Meal</option>
                      <option value="family-feast">Family Pizza Feast</option>
                      <option value="coffee">Ethiopian Coffee Bundle</option>
                      <option value="spices">Spice Collection</option>
                      <option value="teff">Teff &amp; Grains Pack</option>
                      <option value="honey">Raw Ethiopian Honey</option>
                      <option value="custom">Custom Order</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1a3a2a] uppercase tracking-wider mb-2">
                      Order Details / Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Describe what you'd like to order, quantities, any special requests, or your delivery address..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="btn-gold w-full py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {formState === 'submitting' ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        Submitting Order...
                      </>
                    ) : (
                      <>
                        Submit Order Request
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                      </>
                    )}
                  </button>

                  <p className="text-[#aaa] text-xs text-center leading-relaxed">
                    By submitting you agree to be contacted regarding your order.
                    We&apos;ll never share your information with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
