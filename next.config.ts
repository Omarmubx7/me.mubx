import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  // Enable static export for Cloudflare Pages
  output: 'export',
  
  trailingSlash: false,
  compress: true, // Enable Gzip/Brotli
  webpack: (config, { isServer }) => {
    console.log(`[MUBX] Configuring Webpack for framer (isServer: ${isServer})`);

    // Fix for Framer imports in Next.js
    config.resolve.alias = {
      ...config.resolve.alias,
      'framer': require.resolve('./src/lib/framer-mock.ts'),
    };

    return config;
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
    unoptimized: true, // Required for static export on Cloudflare Pages
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()'
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin'
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; connect-src 'self' https://*.supabase.co https://raw.githack.com https://raw.githubusercontent.com https://market-assets.fra1.cdn.digitaloceanspaces.com https://*.framer.com https://*.framerusercontent.com https://vercel.live https://*.vercel.live https://vitals.vercel-insights.com https://va.vercel-scripts.com; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://assets.calendly.com https://*.framer.com https://*.framerusercontent.com https://vercel.live https://*.vercel.live https://va.vercel-scripts.com; style-src 'self' 'unsafe-inline' https://assets.calendly.com https://fonts.googleapis.com; img-src 'self' blob: data: https://assets.calendly.com https://*.framer.com https://*.framerusercontent.com; font-src 'self' data: https://r2cdn.perplexity.ai https://fonts.googleapis.com https://fonts.gstatic.com; object-src 'none'; base-uri 'self'; form-action 'self' https://*.supabase.co; frame-ancestors 'none'; frame-src https://calendly.com https://vercel.live https://*.vercel.live; upgrade-insecure-requests"
          }
        ]
      },
      // Aggressive caching for static assets. Production only: in `next dev` the chunk
      // filenames never change, so an immutable year-long cache serves stale chunks against
      // fresh HTML and crashes hydration ("Lazy element type must resolve to a class or function").
      ...(isProd
        ? [
                {
                  source: '/_next/static/:path*',
                  headers: [
                    {
                      key: 'Cache-Control',
                      value: 'public, max-age=31536000, immutable',
                    },
                  ],
                },
                {
                  source: '/images/:path*',
                  headers: [
                    {
                      key: 'Cache-Control',
                      value: 'public, max-age=31536000, immutable',
                    },
                  ],
                },
                {
                  source: '/fonts/:path*',
                  headers: [
                    {
                      key: 'Cache-Control',
                      value: 'public, max-age=31536000, immutable',
                    },
                  ],
                },
        ]
        : []),
    ]
  },
  // Optimize production builds
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  experimental: {
    urlImports: ['https://framer.com/m/', 'https://framerusercontent.com/'],
  },
};

export default nextConfig;
