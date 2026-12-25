import type {NextConfig} from 'next'

const nextConfig: NextConfig = {
  env: {
    // Matches `sanity dev`: use the fastest styled-components CSS insertion in dev and prod.
    SC_DISABLE_SPEEDY: 'false',
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75],
    remotePatterns: [new URL('https://cdn.sanity.io/**')],
  },
}

export default nextConfig
