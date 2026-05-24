import type { NextConfig } from 'next';
import path from 'path';

/**
 * Next.js config — RAM Exchanges
 * Sets turbopack root to avoid false workspace warnings.
 */
const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
