/**
 * 404 Not Found — RAM Exchanges
 */

import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center text-center px-6"
      style={{ background: 'linear-gradient(135deg, #0f2419 0%, #1a3a2a 100%)' }}
    >
      <div className="max-w-md">
        <div className="text-8xl mb-6">🌿</div>
        <h1
          className="text-6xl font-bold text-white mb-3"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          404
        </h1>
        <h2
          className="text-xl font-semibold text-white/80 mb-4"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Page Not Found
        </h2>
        <p className="text-white/50 text-sm leading-relaxed mb-8">
          Looks like this page wandered off the farm. Let&apos;s get you back to the
          good stuff.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold">
            Go Home
          </Link>
          <Link href="/shop" className="btn-outline inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold">
            Visit Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
