/**
 * Home Page — RAM Exchanges
 * Assembles all home page sections: Hero → Services → About → Products → CTA → Contact
 */

import type { Metadata } from 'next';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import FeaturedProducts from './components/FeaturedProducts';
import CTABanner from './components/CTABanner';
import ContactSection from './components/ContactSection';

export const metadata: Metadata = {
  title: 'RAM Exchanges — Authentic Ethiopian Groceries Delivered',
  description:
    'RAM Exchanges delivers authentic Ethiopian groceries and food products straight to your door in Milwaukee, WI and across the US. Sourced from nearly 10,000 farmers.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <FeaturedProducts />
      <CTABanner />
      <ContactSection />
    </>
  );
}
