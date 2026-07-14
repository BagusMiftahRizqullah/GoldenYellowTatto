'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

// ────────────────────────────────────────────────────────────────
// Types
// ────────────────────────────────────────────────────────────────
interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  author?: string;
  featured?: boolean;
}

interface CategoryItem {
  label: string;
  value: string;
}

interface BlogPageData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  primaryButtonText: string;
  primaryButtonLink: string;
}

// ────────────────────────────────────────────────────────────────
// Data
// ────────────────────────────────────────────────────────────────
const blogPosts: BlogPost[] = [
  {
    slug: 'memilih-gaya-tattoo-yang-tepat',
    title: 'Memilih Gaya Tattoo yang Tepat untuk Kepribadianmu',
    excerpt:
      'Dari fine line hingga traditional, setiap gaya tattoo membawa cerita berbeda. Temukan gaya yang paling mencerminkan dirimu dalam panduan lengkap ini.',
    date: '15 June 2026',
    category: 'Tattoo Styles',
    readTime: '6 min read',
    image: '/1tatoexample.webp',
    author: 'Bagus Miftah',
    featured: true,
  },
  {
    slug: 'perawatan-tattoo-baru',
    title: 'Perawatan Tattoo Baru: Panduan Lengkap Minggu Pertama',
    excerpt:
      'Perawatan yang tepat di minggu pertama sangat menentukan hasil akhir tattoomu. Ikuti langkah-langkah penting dari artist kami.',
    date: '02 June 2026',
    category: 'Tattoo Care',
    readTime: '8 min read',
    image: '/2tatoexample.webp',
    author: 'Maya Dewi',
  },
  {
    slug: 'sejarah-seni-tattoo-bali',
    title: 'Sejarah Seni Tattoo di Bali: Dari Ritual hingga Modern',
    excerpt:
      'Bali memiliki sejarah panjang dalam seni rajah tubuh. Jelajahi perjalanan tattoo Bali dari tradisi sakral hingga studio modern di Canggu.',
    date: '20 May 2026',
    category: 'Inspiration',
    readTime: '10 min read',
    image: '/3tatoexample.webp',
    author: 'Bagus Miftah',
  },
  {
    slug: 'mengatasi-rasa-sakit-saat-tattoo',
    title: 'Mengatasi Rasa Sakit Saat Sesi Tattoo: Tips dari Pro',
    excerpt:
      'Rasa sakit adalah bagian dari pengalaman tattoo, tapi ada banyak cara untuk mengelolanya. Simak tips dari artist berpengalaman kami.',
    date: '08 May 2026',
    category: 'Tattoo Care',
    readTime: '5 min read',
    image: '/4tatoexample.webp',
    author: 'Maya Dewi',
  },
  {
    slug: 'tren-tattoo-2026',
    title: 'Tren Tattoo 2026: Apa yang Akan Populer Tahun Ini?',
    excerpt:
      'Dari micro-realism hingga abstract watercolor, inilah prediksi tren tattoo yang akan mendominasi tahun 2026 di Bali dan dunia.',
    date: '22 April 2026',
    category: 'Tattoo Styles',
    readTime: '7 min read',
    image: '/5tatoexample.webp',
    author: 'Bagus Miftah',
  },
  {
    slug: 'konsultasi-tattoo-pertama',
    title: 'Konsultasi Tattoo Pertama: Apa yang Harus Kamu Persiapkan?',
    excerpt:
      'Pertama kali konsultasi tattoo? Jangan khawatir. Kami akan memandumu melalui seluruh proses dari ide hingga desain final.',
    date: '10 April 2026',
    category: 'Inspiration',
    readTime: '6 min read',
    image: '/6tatoexample.webp',
    author: 'Maya Dewi',
  },
];

const categories: CategoryItem[] = [
  { label: 'All', value: 'all' },
  { label: 'Tattoo Care', value: 'Tattoo Care' },
  { label: 'Inspiration', value: 'Inspiration' },
  { label: 'Tattoo Styles', value: 'Tattoo Styles' },
];

// ────────────────────────────────────────────────────────────────
// Reusable Sub-components
// ────────────────────────────────────────────────────────────────
function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-3">
      <span className="block w-8 h-px bg-[#ba8426]/50" />
      <span className="block w-1.5 h-1.5 rotate-45 bg-[#ba8426]/60" />
      <span className="block w-8 h-px bg-[#ba8426]/50" />
    </div>
  );
}

function CategoryBadge({
  children,
  large,
}: {
  children: React.ReactNode;
  large?: boolean;
}) {
  return (
    <span
      className={`inline-block bg-[#ba8426] text-white font-extrabold tracking-[0.15em] uppercase font-sans ${
        large
          ? 'text-[10px] px-4 py-1.5'
          : 'text-[9px] px-3 py-1'
      }`}
    >
      {children}
    </span>
  );
}

// ────────────────────────────────────────────────────────────────
// Animation Variants
// ────────────────────────────────────────────────────────────────
const fadeUpVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' as const },
  },
};

// ────────────────────────────────────────────────────────────────
// Blog Card (reusable)
// ────────────────────────────────────────────────────────────────
function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="group block h-full">
      <article className="flex flex-col h-full">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden mb-5 bg-[#1a1512]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* Gold border reveal on hover */}
          <div className="absolute inset-3 border border-[#ba8426]/0 group-hover:border-[#ba8426]/40 transition-colors duration-500 pointer-events-none" />
          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <CategoryBadge>{post.category}</CategoryBadge>
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span className="text-[10px] font-medium tracking-[0.1em] uppercase text-[#1a1512]/40 font-sans">
            {post.readTime}
          </span>
          <span className="text-[10px] font-extrabold text-[#1a1512]/20">
            •
          </span>
          <span className="text-[10px] font-medium tracking-[0.1em] uppercase text-[#1a1512]/40 font-sans">
            {post.date}
          </span>
          {post.author && (
            <>
              <span className="text-[10px] font-extrabold text-[#1a1512]/20">
                •
              </span>
              <span className="text-[10px] font-medium tracking-[0.1em] uppercase text-[#1a1512]/40 font-sans">
                {post.author}
              </span>
            </>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base md:text-lg font-serif font-bold text-[#1a1512] leading-tight mb-2 group-hover:text-[#ba8426] transition-colors line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-[12px] md:text-[13px] font-sans text-[#1a1512]/50 leading-relaxed mb-3 flex-1 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Read more */}
        <span className="text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#ba8426] font-sans group-hover:tracking-[0.25em] transition-all duration-300">
          Read Article →
        </span>
      </article>
    </Link>
  );
}

// ────────────────────────────────────────────────────────────────
// Main Page Component
// ────────────────────────────────────────────────────────────────
export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [blogPageData, setBlogPageData] = useState<BlogPageData | null>(null);

  useEffect(() => {
    fetch('/api/admin/landing-page/page_blog')
      .then((res) => res.json())
      .then((data) => setBlogPageData(data))
      .catch(() => {
        // fallback: biarkan null, akan gunakan default di render
      });
  }, []);

  const pageTitle = blogPageData?.title || 'OUR BLOG';
  const pageDescription =
    blogPageData?.description ||
    'Stories, inspiration, tattoo care, and artistic insights from the Golden Yellow studio.';
  const ctaText = blogPageData?.primaryButtonText || 'Book Consultation';
  const ctaLink = blogPageData?.primaryButtonLink || '/booking';

  const featuredPost = useMemo(
    () => blogPosts.find((p) => p.featured) || blogPosts[0],
    [],
  );

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'all') return blogPosts;
    return blogPosts.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-[#f4efed] overflow-x-hidden">
      {/* ================================================================ */}
      {/* 1. HERO                                                          */}
      {/* ================================================================ */}
      <section className="relative h-[55vh] md:h-[65vh] min-h-[450px] flex items-center justify-center bg-[#0f0b0a] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/hero-bg.webp"
          alt={pageTitle}
          fill
          className="object-cover opacity-40 scale-105"
          priority
          sizes="100vw"
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/70 via-[#0f0b0a]/50 to-[#0f0b0a]/85" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#ba8426]/10 via-transparent to-transparent" />

        {/* Gold radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ba8426]/[0.05] rounded-full blur-3xl pointer-events-none" />

        {/* Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 text-center px-4 max-w-3xl mx-auto"
        >
          <motion.p
            variants={fadeUpVariant}
            className="text-[10px] md:text-[11px] font-extrabold tracking-[0.3em] uppercase text-[#ba8426]/80 mb-6 font-sans"
          >
            Stories, Guides & Inspiration
          </motion.p>

          <motion.h1
            variants={fadeUpVariant}
            style={{ color: blogPageData?.titleColor || '#F5EFE6' }}
            className={`text-[2.8rem] sm:text-[3.5rem] md:text-[5rem] lg:text-[6rem] font-bold leading-[0.9] tracking-tight ${
              blogPageData?.titleFont === 'font-sans' ? 'font-sans' : 'font-serif'
            }`}
          >
            {pageTitle}
          </motion.h1>

          <motion.p
            variants={fadeUpVariant}
            style={{ color: blogPageData?.descriptionColor || undefined }}
            className={`text-sm md:text-base italic mt-6 max-w-xl mx-auto leading-relaxed ${
              blogPageData?.descriptionFont === 'font-serif'
                ? 'font-serif'
                : 'font-sans'
            } ${
              blogPageData?.descriptionColor
                ? ''
                : 'text-[#F5EFE6]/55'
            }`}
          >
            {pageDescription}
          </motion.p>
        </motion.div>

        {/* Gradient transition */}
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#f4efed] to-transparent pointer-events-none" />
      </section>

      {/* ================================================================ */}
      {/* 2. FEATURED ARTICLE                                               */}
      {/* ================================================================ */}
      <section className="py-16 md:py-24 bg-[#f4efed] relative overflow-hidden">
        {/* Paper texture */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
          }}
        />

        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariant}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="block w-8 h-px bg-[#ba8426]/60" />
              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#ba8426] font-sans">
                Featured
              </p>
            </div>
          </motion.div>

          <Link href={`/blogs/${featuredPost.slug}`} className="group block">
            <motion.article
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="flex flex-col lg:flex-row items-stretch bg-[#faf7f3] border border-[#C4BCB3]/20 shadow-xl shadow-[#1a1512]/5 overflow-hidden"
            >
              {/* Image */}
              <div className="w-full lg:w-7/12 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#1a1512]">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  className="object-cover transition-transform duration-800 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1a1512]/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <CategoryBadge large>{featuredPost.category}</CategoryBadge>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-5/12 flex flex-col justify-center p-8 md:p-12 lg:p-14">
                <GoldDivider />

                <h2 className="text-[1.4rem] md:text-[1.8rem] lg:text-[2rem] font-serif font-bold text-[#1a1512] leading-tight mt-3 mb-4 group-hover:text-[#ba8426] transition-colors">
                  {featuredPost.title}
                </h2>

                <p className="text-sm md:text-[15px] font-sans text-[#1a1512]/55 leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-3 mb-6 text-[10px] font-medium tracking-[0.1em] uppercase text-[#1a1512]/40 font-sans">
                  <span>{featuredPost.author}</span>
                  <span className="font-extrabold text-[#1a1512]/20">•</span>
                  <span>{featuredPost.date}</span>
                  <span className="font-extrabold text-[#1a1512]/20">•</span>
                  <span>{featuredPost.readTime}</span>
                </div>

                <span className="inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#ba8426] font-sans group-hover:tracking-[0.25em] transition-all duration-300">
                  Read Article
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </div>
            </motion.article>
          </Link>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 3. BLOG CATEGORIES                                                */}
      {/* ================================================================ */}
      <section className="py-10 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center flex-wrap gap-2 md:gap-3"
            role="tablist"
            aria-label="Blog categories"
          >
            {categories.map((cat) => (
              <button
                key={cat.value}
                role="tab"
                aria-selected={activeCategory === cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`text-[10px] md:text-[11px] font-extrabold tracking-[0.12em] uppercase px-5 py-2.5 transition-all duration-300 font-sans border ${
                  activeCategory === cat.value
                    ? 'bg-[#ba8426] border-[#ba8426] text-white'
                    : 'bg-transparent border-[#C4BCB3]/30 text-[#1a1512]/50 hover:border-[#ba8426]/50 hover:text-[#1a1512]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 4. LATEST ARTICLES                                                */}
      {/* ================================================================ */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUpVariant}
            className="text-center mb-14 md:mb-18"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="block w-8 h-px bg-[#ba8426]/60" />
              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#ba8426] font-sans">
                Latest Articles
              </p>
            </div>
            <h2 className="text-[1.6rem] md:text-[2.2rem] font-serif font-bold text-[#1a1512]">
              Fresh from the{' '}
              <span className="italic font-normal text-[#ba8426]">Journal</span>
            </h2>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
            >
              {filteredPosts.map((post) => (
                <motion.div key={post.slug} variants={cardVariant}>
                  <BlogCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredPosts.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-sm font-sans text-[#1a1512]/40 py-20 font-serif italic"
            >
              No articles found in this category.
            </motion.p>
          )}
        </div>
      </section>

      {/* ================================================================ */}
      {/* 5. NEWSLETTER CTA                                                  */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28 bg-[#0f0b0a] border-y border-[#F5EFE6]/5 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 border-l border-t border-[#ba8426]/10 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 border-r border-b border-[#ba8426]/10 pointer-events-none" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#ba8426]/[0.03] rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center max-w-xl mx-auto"
          >
            <motion.p
              variants={fadeUpVariant}
              className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#F5EFE6]/40 mb-4 font-sans"
            >
              Never Miss a Story
            </motion.p>

            <motion.h2
              variants={fadeUpVariant}
              className="text-[1.8rem] md:text-[2.6rem] font-serif font-bold text-[#F5EFE6] leading-tight mb-4"
            >
              Stay{' '}
              <span className="italic font-normal text-[#ba8426]">Inspired</span>
            </motion.h2>

            <motion.p
              variants={fadeUpVariant}
              className="text-sm md:text-[15px] font-sans text-[#F5EFE6]/45 leading-relaxed mb-8"
            >
              Subscribe to receive the latest articles, tattoo care tips, and
              studio updates delivered directly to your inbox.
            </motion.p>

            <GoldDivider />

            <motion.form
              variants={fadeUpVariant}
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 mt-4"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                className="flex-1 bg-transparent border border-[#F5EFE6]/15 px-5 py-4 text-sm font-sans text-[#F5EFE6] placeholder-[#F5EFE6]/25 outline-none focus:border-[#ba8426]/70 transition-colors duration-400"
              />
              <button
                type="submit"
                className="bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] font-extrabold uppercase tracking-[0.15em] px-10 py-4 transition-colors duration-300 font-sans flex-shrink-0"
              >
                Subscribe
              </button>
            </motion.form>

            <motion.p
              variants={fadeUpVariant}
              className="text-[10px] font-sans text-[#F5EFE6]/25 mt-5"
            >
              No spam. Unsubscribe anytime.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}