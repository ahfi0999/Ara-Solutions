import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  // Image qualities in use: the default 75, and 90 for the certification badges (small text on them stays sharp).
  images: { qualities: [75, 90] },
  // Pin the project root for Turbopack (avoids picking up a lockfile from a parent folder).
  turbopack: { root: import.meta.dirname },
  // Keep old links from the previous website working.
  async redirects() {
    return [
      { source: '/services/training-placement/', destination: '/training-placement/', permanent: true },
      // The About Us page moved from /company/about/ to /about-us/ to match its menu name (3 Dec 2026). Our Approach
      // and Case Studies are parts of it.
      { source: '/company/about/', destination: '/about-us/', permanent: true },
      { source: '/company/approach/', destination: '/about-us/#our-approach', permanent: true },
      { source: '/company/case-studies/', destination: '/about-us/#case-studies', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
