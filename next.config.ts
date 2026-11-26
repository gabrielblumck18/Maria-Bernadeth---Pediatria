import type { NextConfig } from 'next'

// NOTE: output: 'export' does not support runtime headers() in Next.js.
// Security headers are instead defined in vercel.json (Vercel) and
// public/_headers (Netlify). See those files for the full header list.

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
