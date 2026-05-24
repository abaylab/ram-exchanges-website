'use client';

/**
 * Shop Page — RAM Exchanges
 * Full product catalog with category filtering and add-to-cart UI.
 */

import { useState } from 'react';
import Link from 'next/link';

type Category = 'All' | 'Meals' | 'Spices' | 'Coffee' | 'Grains' | 'Specialty';

interface Product {
  id: number;
  name: string;
  emoji: string;
  description: string;
  price: string;
  category: Category;
  badge?: string;
  badgeColor?: string;
  popular?: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    emoji: '🍞',
    name: 'Classic Combo Meal',
    description: 'A curated selection of traditional Ethiopian staples — injera, berbere spice, niter kibbeh, and more. Perfect for recreating authentic flavors at home.',
    price: '$49.99',
    category: 'Meals',
    badge: 'Best Seller',
    badgeColor: '#c9a84c',
    popular: true,
  },
  {
    id: 2,
    emoji: '🏠',
    name: 'Family Pizza Feast',
    description: 'Our largest bundle — everything your family needs for an authentic Ethiopian feast. Feeds four to six adults comfortably with variety and freshness.',
    price: '$89.99',
    category: 'Meals',
    badge: 'Family Size',
    badgeColor: '#2d6347',
  },
  {
    id: 3,
    emoji: '☕',
    name: 'Ethiopian Coffee Bundle',
    description: 'Single-origin Yirgacheffe and Sidama beans — the two crown jewels of Ethiopian coffee. Freshly roasted and vacuum-sealed for maximum freshness.',
    price: '$34.99',
    category: 'Coffee',
    badge: 'Premium',
    badgeColor: '#8b4513',
  },
  {
    id: 4,
    emoji: '🌶️',
    name: 'Berbere Spice Blend',
    description: 'The soul of Ethiopian cuisine. Our berbere is ground fresh from sun-dried chilis, spices, and herbs in the traditional Amhara style. Rich, fragrant, and complex.',
    price: '$14.99',
    category: 'Spices',
    badge: 'Authentic',
    badgeColor: '#9b3a3a',
  },
  {
    id: 5,
    emoji: '🌶️',
    name: 'Mitmita Powder',
    description: 'Ethiopia\'s fiery spice blend — bird\'s eye chili, cardamom, and cloves. Used in kitfo, tibs, and as a table condiment. Bold heat, unforgettable flavor.',
    price: '$12.99',
    category: 'Spices',
    badge: 'Hot & Spicy',
    badgeColor: '#b83a3a',
  },
  {
    id: 6,
    emoji: '🌿',
    name: 'Spice Collection Set',
    description: 'The complete Ethiopian spice toolkit: Berbere, Mitmita, Turmeric, Korerima (Ethiopian cardamom), and Rue herb. Ideal for the home chef exploring Ethiopian cuisine.',
    price: '$29.99',
    category: 'Spices',
    badge: 'New',
    badgeColor: '#4a7a3a',
  },
  {
    id: 7,
    emoji: '🌾',
    name: 'Teff & Grains Pack',
    description: 'Organic teff flour and heritage grains sourced from highland Ethiopian farms. Teff is the foundation of injera and one of the most nutrient-dense grains on earth.',
    price: '$24.99',
    category: 'Grains',
    badge: 'Organic',
    badgeColor: '#6b7a4a',
  },
  {
    id: 8,
    emoji: '🍯',
    name: 'Raw Ethiopian Honey',
    description: 'Unprocessed wildflower honey from traditional Ethiopian beekeepers in the forests of Tigray. Golden, fragrant, and rich with natural enzymes. A true delicacy.',
    price: '$19.99',
    category: 'Specialty',
    badge: 'Limited',
    badgeColor: '#b8600a',
  },
  {
    id: 9,
    emoji: '🫒',
    name: 'Niter Kibbeh (Spiced Butter)',
    description: 'Ethiopia\'s legendary clarified spiced butter — infused with onions, garlic, ginger, turmeric, and aromatic spices. The cornerstone of countless Ethiopian dishes.',
    price: '$16.99',
    category: 'Specialty',
    badge: 'Traditional',
    badgeColor: '#c9a84c',
    popular: true,
  },
  {
    id: 10,
    emoji: '🫘',
    name: 'Lentils & Legumes Mix',
    description: 'A carefully selected mix of split red lentils, chickpeas, and black-eyed peas — the building blocks of classic Ethiopian vegan dishes like misir wot and shiro.',
    price: '$18.99',
    category: 'Grains',
    badge: 'Vegan',
    badgeColor: '#2d6347',
  },
  {
    id: 11,
    emoji: '☕',
    name: 'Coffee Ceremony Kit',
    description: 'Everything you need for a traditional Ethiopian coffee ceremony: green beans to roast yourself, a jabena (clay pot), and incense — an experience, not just a drink.',
    price: '$54.99',
    category: 'Coffee',
    badge: 'Ceremonial',
    badgeColor: '#5a3a1a',
  },
  {
    id: 12,
    emoji: '🌱',
    name: 'Fenugreek & Herb Bundle',
    description: 'Dried fenugreek leaves, holy basil, rosemary, and sage — hand-picked and sun-dried using traditional Ethiopian methods. Essential for stews and marinades.',
    price: '$13.99',
    category: 'Specialty',
    badge: 'Herbal',
    badgeColor: '#3a6b3a',
  },
];

const CATEGORIES: Category[] = ['All', 'Meals', 'Spices', 'Coffee', 'Grains', 'Specialty'];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [cart, setCart] = useState<number[]>([]);

  const filtered = activeCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  const addToCart = (id: number) => {
    setCart((prev) => [...prev, id]);
  };

  const isInCart = (id: number) => cart.includes(id);

  return (
    <div className="pt-20">
      {/* Page Hero */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f2419 0%, #1a3a2a 60%, #24503a 100%)' }}
      >
        <div
          className="absolute top-1/2 left-1/3 -translate-y-1/2 w-72 h-72 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #c9a84c, transparent)', filter: 'blur(50px)' }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <pattern id="shop-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#c9a84c" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#shop-grid)" />
        </svg>

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-6"
            style={{ background: 'rgba(201,168,76,0.1)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
            {PRODUCTS.length} Products Available
          </div>
          <h1
            className="text-5xl lg:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our <span className="italic text-gold-gradient">Shop</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-xl mx-auto" style={{ fontWeight: 300 }}>
            Authentic Ethiopian groceries sourced directly from farms. Browse our full catalog and
            add your favorites to your cart.
          </p>
        </div>
      </section>

      {/* Shop content */}
      <section className="py-16 lg:py-20" style={{ background: 'var(--color-cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          {/* Category filter */}
          <div className="flex flex-wrap gap-3 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'text-[#0f2419] shadow-md'
                    : 'bg-white text-[#5a5a5a] border border-[#e8e0d0] hover:border-[#c9a84c]/40 hover:text-[#1a3a2a]'
                }`}
                style={activeCategory === cat ? { background: 'linear-gradient(135deg, #c9a84c, #e2c06e)' } : {}}
              >
                {cat}
              </button>
            ))}

            {/* Cart indicator */}
            {cart.length > 0 && (
              <div
                className="ml-auto flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium"
                style={{ background: 'rgba(26,58,42,0.1)', color: '#1a3a2a' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                {cart.length} item{cart.length !== 1 ? 's' : ''} in cart
              </div>
            )}
          </div>

          {/* Products grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#e8e0d0] hover:border-[#c9a84c]/40 hover:shadow-xl transition-all duration-400 hover:-translate-y-1 flex flex-col"
              >
                {/* Image area */}
                <div
                  className="relative h-40 flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(145deg, #f5ede0, #ede5d5)' }}
                >
                  {product.badge && (
                    <div
                      className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white"
                      style={{ background: product.badgeColor }}
                    >
                      {product.badge}
                    </div>
                  )}
                  {product.popular && (
                    <div
                      className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(201,168,76,0.2)' }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="#c9a84c">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    </div>
                  )}
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-400">
                    {product.emoji}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <div
                    className="inline-block text-[10px] uppercase tracking-widest font-semibold mb-2"
                    style={{ color: '#b8943d' }}
                  >
                    {product.category}
                  </div>
                  <h3
                    className="font-bold text-[#1a3a2a] text-base mb-2 leading-snug"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {product.name}
                  </h3>
                  <p className="text-[#5a5a5a] text-xs leading-relaxed mb-4 flex-1">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between mt-auto">
                    <span
                      className="text-lg font-bold"
                      style={{
                        fontFamily: 'Playfair Display, serif',
                        background: 'linear-gradient(135deg, #c9a84c, #e2c06e)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {product.price}
                    </span>
                    <button
                      onClick={() => addToCart(product.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                        isInCart(product.id)
                          ? 'bg-[#1a3a2a] text-white'
                          : 'border border-[#1a3a2a]/20 text-[#1a3a2a] hover:bg-[#1a3a2a] hover:text-white hover:border-[#1a3a2a]'
                      }`}
                    >
                      {isInCart(product.id) ? (
                        <>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Added
                        </>
                      ) : (
                        <>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                          Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-4xl mb-3">🔍</div>
              <p className="text-[#5a5a5a]">No products in this category yet.</p>
            </div>
          )}

          {/* Cart summary / checkout nudge */}
          {cart.length > 0 && (
            <div
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 px-6 py-4 rounded-2xl shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #1a3a2a, #0f2419)', border: '1px solid rgba(201,168,76,0.3)' }}
            >
              <div className="text-white font-semibold text-sm">
                {cart.length} item{cart.length !== 1 ? 's' : ''} in cart
              </div>
              <Link
                href="/order"
                className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold"
              >
                Proceed to Order
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Reassurance strip */}
      <section className="py-12 border-t border-[#e8e0d0]" style={{ background: '#fff' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { icon: '🔒', title: 'Secure Payments', desc: 'SSL encrypted checkout' },
              { icon: '↩️', title: 'Easy Returns', desc: 'Hassle-free refunds' },
              { icon: '🌱', title: 'Organic Sourced', desc: 'Direct from farmers' },
              { icon: '🚚', title: 'Nationwide Delivery', desc: 'We ship anywhere in the US' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="text-2xl mt-0.5">{item.icon}</div>
                <div>
                  <div className="font-semibold text-[#1a3a2a] text-sm">{item.title}</div>
                  <div className="text-[#5a5a5a] text-xs mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
