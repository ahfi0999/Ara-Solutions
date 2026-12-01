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
      // Our Approach and Case Studies are now parts of the About Us page.
      { source: '/company/approach/', destination: '/company/about/#our-approach', permanent: true },
      { source: '/company/case-studies/', destination: '/company/about/#case-studies', permanent: true },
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
