'use client';

/**
 * ContactSection — RAM Exchanges
 * Contact info + embedded order inquiry form.
 */

import { useState, useRef, useEffect, FormEvent } from 'react';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactSection() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: '',
    message: '',
  });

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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormState('submitting');

    // Simulate async submission — replace with real API call (e.g., Resend)
    await new Promise((r) => setTimeout(r, 1200));
    setFormState('success');
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-[#e8e0d0] bg-white text-[#1a1a1a] text-sm placeholder-[#aaa] focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/15 transition-all duration-200';

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32"
      style={{ background: '#fff' }}
      id="contact"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <div
            className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-4"
            style={{ background: 'rgba(26,58,42,0.06)', color: 'var(--color-forest-mid)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
            Get In Touch
          </div>
          <h2
            className="reveal text-4xl lg:text-5xl font-bold text-[#1a3a2a]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            We&apos;d Love to Hear From You
          </h2>
          <div className="section-divider" />
          <p className="reveal text-[#5a5a5a] text-base leading-relaxed mt-4">
            Have a question about an order, want to learn more about our products,
            or just want to say hello? Reach out — we typically respond within a
            few hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left: Contact info cards */}
          <div className="space-y-5">
            {/* Phone */}
            <div
              className="reveal flex items-start gap-4 p-6 rounded-2xl border border-[#e8e0d0] hover:border-[#c9a84c]/40 hover:shadow-md transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #1a3a2a, #24503a)' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.63a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.15a16 16 0 006 6l1.52-1.52a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest font-semibold text-[#c9a84c] mb-1">Call Us</div>
                <a
                  href="tel:+17739970181"
                  className="text-xl font-bold text-[#1a3a2a] hover:text-[#c9a84c] transition-colors"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  (773) 997-0181
                </a>
                <p className="text-[#5a5a5a] text-sm mt-1">Available during business hours</p>
              </div>
            </div>

            {/* Email */}
            <div
              className="reveal flex items-start gap-4 p-6 rounded-2xl border border-[#e8e0d0] hover:border-[#c9a84c]/40 hover:shadow-md transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #1a3a2a, #24503a)' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M2 7l10 7 10-7" />
                </svg>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest font-semibold text-[#c9a84c] mb-1">Email Us</div>
                <a
                  href="mailto:info@ramexchanges.com"
                  className="text-lg font-semibold text-[#1a3a2a] hover:text-[#c9a84c] transition-colors break-all"
                >
                  info@ramexchanges.com
                </a>
                <p className="text-[#5a5a5a] text-sm mt-1">We reply within a few hours</p>
              </div>
            </div>

            {/* Location */}
            <div
              className="reveal flex items-start gap-4 p-6 rounded-2xl border border-[#e8e0d0] hover:border-[#c9a84c]/40 hover:shadow-md transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #1a3a2a, #24503a)' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest font-semibold text-[#c9a84c] mb-1">Located In</div>
                <div className="text-lg font-semibold text-[#1a3a2a]">
                  Milwaukee, Wisconsin
                </div>
                <p className="text-[#5a5a5a] text-sm mt-1">United States — serving nationwide</p>
              </div>
            </div>

            {/* Online ordering note */}
            <div
              className="reveal rounded-2xl p-5"
              style={{ background: 'linear-gradient(135deg, rgba(26,58,42,0.04), rgba(201,168,76,0.04))', border: '1px solid rgba(201,168,76,0.15)' }}
            >
              <p className="text-[#1a3a2a] text-sm leading-relaxed">
                <span className="font-semibold">Prefer to order online?</span>{' '}
                Visit our{' '}
                <a
                  href="/shop"
                  className="text-[#c9a84c] hover:underline font-medium"
                >
                  Shop page
                </a>{' '}
                to browse and add items to your cart directly, or place a custom
                order by calling or emailing us.
              </p>
            </div>
          </div>

          {/* Right: Contact form */}
          <div
            className="reveal rounded-3xl p-8 border border-[#e8e0d0] shadow-sm"
            style={{ background: '#faf6ef' }}
          >
            <h3
              className="text-xl font-bold text-[#1a3a2a] mb-1"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Send Us a Message
            </h3>
            <p className="text-[#5a5a5a] text-sm mb-7">
              Fill in the form below and we&apos;ll get back to you soon.
            </p>

            {formState === 'success' ? (
              <div
                className="rounded-2xl p-8 text-center"
                style={{ background: 'rgba(26,58,42,0.06)' }}
              >
                <div className="text-4xl mb-3">🎉</div>
                <h4 className="text-[#1a3a2a] font-bold text-lg mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Message Sent!
                </h4>
                <p className="text-[#5a5a5a] text-sm">
                  Thanks for reaching out. We&apos;ll get back to you within a few
                  hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1a3a2a] uppercase tracking-wider mb-1.5">
                    Name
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
                  <label className="block text-xs font-semibold text-[#1a3a2a] uppercase tracking-wider mb-1.5">
                    Email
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

                <div>
                  <label className="block text-xs font-semibold text-[#1a3a2a] uppercase tracking-wider mb-1.5">
                    Topic
                  </label>
                  <select
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className={`${inputClass} appearance-none`}
                  >
                    <option value="">Select a topic...</option>
                    <option value="order">Place an Order</option>
                    <option value="inquiry">Product Inquiry</option>
                    <option value="return">Return / Refund</option>
                    <option value="wholesale">Wholesale Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a3a2a] uppercase tracking-wider mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us what you need..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="btn-gold w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {formState === 'submitting' ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
