/**
 * Root Layout — RAM Exchanges
 * Sets up global fonts, metadata, and the persistent nav/footer shell.
 */

import type { Metadata } from 'next';
import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: {
    template: '%s | RAM Exchanges',
    default: 'RAM Exchanges — Authentic Ethiopian Groceries Delivered',
  },
  description:
    'RAM Exchanges delivers authentic Ethiopian groceries and food products straight to your door in Milwaukee, WI and across the US. Sourced from nearly 10,000 farmers.',
  keywords: [
    'Ethiopian grocery',
    'Ethiopian food delivery',
    'Habesha food online',
    'injera delivery',
    'Milwaukee Ethiopian store',
    'authentic Ethiopian products',
    'RAM Exchanges',
  ],
  authors: [{ name: 'RAM Exchanges' }],
  creator: 'RAM Exchanges',
  metadataBase: new URL('https://ramexchanges.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ramexchanges.com',
    siteName: 'RAM Exchanges',
    title: 'RAM Exchanges — Authentic Ethiopian Groceries Delivered',
    description:
      'Bringing authentic Ethiopian flavors straight to your door. Sourced with care, delivered with love.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RAM Exchanges — Authentic Ethiopian Groceries Delivered',
    description:
      'Bringing authentic Ethiopian flavors straight to your door.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
