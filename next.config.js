/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  typescript: {
    ignoreBuildErrors: true,
  },
  turbopack: {},
  serverActions: {
    bodySizeLimit: '10mb',
  },
}

module.exports = nextConfig
