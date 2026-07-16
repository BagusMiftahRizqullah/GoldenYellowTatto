/**
 * 🚀 Golden Yellow Tattoo — Next.js Configuration
 *
 * Optimasi untuk:
 * - Core Web Vitals (LCP, INP, CLS)
 * - TTFB rendah
 * - CDN & caching header
 * - Image optimization
 * - Bundle analysis
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  // ─── Docker Deployment ─────────────────────────
  output: "standalone",

  // ─── TypeScript ────────────────────────────────
  // ⚠️ ignoreBuildErrors: true hanya sementara.
  // Setelah semua type error fix, set false untuk type-safety.
  typescript: {
    ignoreBuildErrors: true,
  },

  // ─── Turbopack ─────────────────────────────────
  turbopack: {},

  // ─── Image Optimization ────────────────────────
  images: {
    // Format modern: WebP & AVIF (AVIF ~30% lebih kecil dari WebP)
    formats: ["image/avif", "image/webp"],
    // Minimum Cache TTL: 1 jam (revalidate via query param atau revalidateTag)
    minimumCacheTTL: 3600,
    // Device sizes untuk responsive images
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920],
    // Image sizes untuk layout fill
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Remote patterns untuk image dari Minio/S3
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "**.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "**.minio.io",
      },
      // Fallback untuk development
      {
        protocol: "http",
        hostname: "localhost",
      },
    ],
  },

  // ─── Compression ───────────────────────────────
  // Next.js otomatis menggunakan gzip & brotli di production.
  // Tidak perlu konfigurasi tambahan.

  // ─── Experimental Features ─────────────────────
  experimental: {
    // Optimasi CSS: menghapus unused CSS per-halaman.
    // Sangat efektif untuk Tailwind karena hanya include class yang dipakai.
    // ⚠️ Dinonaktifkan sementara karena membutuhkan modul 'critters' yang tidak terinstal.
    // optimizeCss: true,

    // Optimasi package imports: bundle hanya fungsi yang dipakai
    // dari library besar seperti date-fns, lodash, dsb.
    optimizePackageImports: [
      "@tanstack/react-query",
      "date-fns",
      "lucide-react",
      "@tiptap/react",
      "@tiptap/starter-kit",
      "framer-motion",
    ],

    // PPR (Partial Prerendering) — hybrid static + dynamic rendering.
    // ⚠️ Setelah Next.js 15 stable, aktifkan ini:
    // ppr: "incremental",

    // React 19 optimizations
    // ⚠️ Set true jika sudah menggunakan React Compiler
    // reactCompiler: true,
  },

  // ─── Caching Headers ───────────────────────────
  // Headers ini diterapkan via next.config, tapi untuk kontrol
  // lebih granular, gunakan headers() di layout atau middleware.
  // Headers statis yang aman untuk semua route:
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|woff2|mp4|webm)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:all*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  // ─── Powered By Header ─────────────────────────
  // Hilangkan header X-Powered-By untuk security
  poweredByHeader: false,

  // ─── Compiler ──────────────────────────────────
  compiler: {
    // Hapus console.log di production
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },

  // ─── Modularize Imports (Next.js 13.5+) ────────
  // Tidak diperlukan karena sudah pakai optimizePackageImports di atas.
  // modularizeImports sudah deprecated di Next.js 15, digantikan optimizePackageImports.

  // ─── Webpack (hanya jika perlu custom) ─────────
  // Tidak diperlukan untuk optimasi dasar.
  // Gunakan @next/bundle-analyzer untuk analisis bundle:
  // const withBundleAnalyzer = require('@next/bundle-analyzer')({ enabled: process.env.ANALYZE === 'true' })
  // module.exports = withBundleAnalyzer(nextConfig)
};

module.exports = nextConfig;