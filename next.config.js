/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  typescript: {
    ignoreBuildErrors: true,
  },
  turbopack: {},
  async rewrites() {
    return [
      {
        source: '/:name.png',
        destination: '/:name.webp',
      },
    ]
  },
}

module.exports = nextConfig
