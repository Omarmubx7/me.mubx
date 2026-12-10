import type { NextConfig } from 'next'

// Static export for Cloudflare Pages. Response headers live in public/_headers.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
}

export default nextConfig
