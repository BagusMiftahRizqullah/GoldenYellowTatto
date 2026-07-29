'use client';

import React, { useState, useMemo } from 'react';
import OptimizedImage from '@/components/ui/OptimizedImage';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { usePublicLandingPageSection, usePublicBlogs } from '@/hooks/usePublicQueries';
import type { Blog } from '@/lib/api-client';
import { resolveImageUrl } from '@/lib/media-utils';

// ────────────────────────────────────────────────────────────────
// Types
// ────────────────────────────────────────────────────────────────
interface CategoryItem {
  label: string;
  value: string;
  icon?: string;
  count?: number;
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

/** Blog yang sudah di-map ke bentuk yang siap ditampilkan */
interface DisplayBlog {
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

// ────────────────────────────────────────────────────────────────
// Utility
// ────────────────────────────────────────────────────────────────
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function calculateReadTime(content: string): string {
  const text = content.replace(/<[^>]*>/g, '');
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

// ────────────────────────────────────────────────────────────────
// Reusable Sub-components
// ────────────────────────────────────────────────────────────────
function resolveFont(font: string): string {
  return font === "font-serif" ? "serif" : "sans-serif";
}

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

function DateIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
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
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

// ────────────────────────────────────────────────────────────────
// Filter Popup Component (Mobile)
// ────────────────────────────────────────────────────────────────
function FilterPopup({
  isOpen,
  onClose,
  activeCategory,
  onSelectCategory,
  categories,
  totalPosts,
}: {
  isOpen: boolean;
  onClose: () => void;
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  categories: CategoryItem[];
  totalPosts: number;
}) {
  const [tab, setTab] = useState<'categories' | 'tags'>('categories');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[10000] flex items-center justify-center p-6 animate-[fadeIn_0.2s_ease]">
      <div className="bg-white rounded-2xl w-full max-w-[680px] h-[70vh] flex flex-col shadow-2xl animate-[popupSlideIn_0.25s_ease] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-center pt-5 px-6 pb-0 flex-shrink-0 relative">
          <div className="inline-flex bg-[#1a1512]/5 rounded-full p-1 gap-1">
            <button
              onClick={() => setTab('categories')}
              className={`px-7 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                tab === 'categories'
                  ? 'bg-[#ba8426] text-white shadow-md shadow-[#ba8426]/30'
                  : 'text-[#1a1512]/50 hover:text-[#1a1512]'
              }`}
            >
              Categories
            </button>
            <button
              onClick={() => setTab('tags')}
              className={`px-7 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                tab === 'tags'
                  ? 'bg-[#ba8426] text-white shadow-md shadow-[#ba8426]/30'
                  : 'text-[#1a1512]/50 hover:text-[#1a1512]'
              }`}
            >
              Tags
            </button>
          </div>
          <button
            onClick={onClose}
            className="absolute right-6 top-5 w-9 h-9 flex items-center justify-center bg-[#1a1512]/5 border-none rounded-full text-[#1a1512]/50 hover:bg-[#1a1512]/10 hover:text-[#1a1512] transition-all duration-150"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {tab === 'categories' && (
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => {
                    onSelectCategory(cat.value);
                    onClose();
                  }}
                  className={`flex items-center gap-4 p-5 bg-white border rounded-2xl text-left transition-all duration-200 hover:border-[#ba8426] hover:shadow-lg hover:shadow-[#ba8426]/5 hover:-translate-y-0.5 ${
                    activeCategory === cat.value
                      ? 'border-[#ba8426] bg-[#ba8426]/[0.04]'
                      : 'border-[#C4BCB3]/30'
                  }`}
                >
                  <div className="w-[72px] h-[72px] rounded-2xl bg-[#1a1512]/5 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-extrabold text-[#ba8426]">
                      {cat.label === 'All' ? '✦' : '#'}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                    <span className="font-semibold text-[1.0625rem] text-[#1a1512]">
                      {cat.label}
                    </span>
                    <span className="text-[0.8125rem] text-[#1a1512]/30 font-medium">
                      {cat.value === 'all'
                        ? `${totalPosts} posts`
                        : `${cat.count ?? 0} posts`}
                    </span>
                  </div>
                  {activeCategory === cat.value && (
                    <span className="text-[0.6875rem] font-bold text-white bg-[#ba8426] px-2.5 py-1 rounded-full absolute top-2.5 right-3">
                      Current
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}

          {tab === 'tags' && (
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Tattoo in Bali', color: '#f59e0b' },
                { label: 'Tattoo Care', color: '#ba8426' },
                { label: 'First Tattoo', color: '#10b981' },
                { label: 'Fine Line', color: '#3b82f6' },
                { label: 'Traditional', color: '#8b5cf6' },
                { label: 'Watercolor', color: '#ec4899' },
                { label: 'Japanese', color: '#ef4444' },
                { label: 'Minimalist', color: '#6366f1' },
              ].map((tag) => (
                <div
                  key={tag.label}
                  className="flex items-center gap-4 p-5 bg-white border border-[#C4BCB3]/30 rounded-2xl transition-all duration-200 hover:border-[#ba8426] hover:shadow-lg hover:shadow-[#ba8426]/5 hover:-translate-y-0.5 cursor-pointer"
                >
                  <div
                    className="w-[72px] h-[72px] rounded-2xl flex items-center justify-center text-white font-extrabold text-lg flex-shrink-0"
                    style={{ backgroundColor: tag.color }}
                  >
                    #
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                    <span className="font-semibold text-[1.0625rem] text-[#1a1512] truncate">
                      {tag.label}
                    </span>
                    <span className="text-[0.8125rem] text-[#1a1512]/30 font-medium">
                      posts
                    </span>
                  </div>
                  <ArrowRightIcon />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// Standard Blog Card
// ────────────────────────────────────────────────────────────────
function BlogCard({ post }: { post: DisplayBlog }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="group block h-full">
      <article className="flex flex-col h-full bg-white rounded-[20px] overflow-hidden border border-[#C4BCB3]/20 shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#1a1512]">
          <OptimizedImage
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            placeholderColor="#1a1512"
          />
          <div className="absolute top-3 left-3">
            <CategoryBadge>{post.category}</CategoryBadge>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
          {/* Meta row */}
          <div className="flex items-center gap-2 mb-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#1a1512]/35 font-sans">
              <ClockIcon />
              {post.readTime}
            </span>
            <span className="text-[10px] font-extrabold text-[#1a1512]/15">•</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#1a1512]/35 font-sans">
              <DateIcon />
              {post.date}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-[15px] md:text-base font-serif font-bold text-[#1a1512] leading-snug mb-2 group-hover:text-[#ba8426] transition-colors line-clamp-2">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-[11px] md:text-xs font-sans text-[#1a1512]/45 leading-relaxed mb-4 flex-1 line-clamp-2">
            {post.excerpt}
          </p>

          {/* Read more */}
          <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#ba8426] font-sans group-hover:tracking-[0.22em] transition-all duration-300 mt-auto">
            Read Article
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </article>
    </Link>
  );
}

// ────────────────────────────────────────────────────────────────
// Featured Side Card (for the right column)
// ────────────────────────────────────────────────────────────────
function FeaturedSideCard({ post }: { post: DisplayBlog }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="group block">
      <article className="flex items-stretch bg-white rounded-2xl overflow-hidden border border-[#C4BCB3]/20 shadow-sm hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 flex-1">
        {/* Thumbnail */}
        <div className="relative w-[120px] md:w-[140px] lg:w-[160px] flex-shrink-0 bg-[#1a1512] overflow-hidden">
          <OptimizedImage
            src={post.image}
            alt={post.title}
            fill
            sizes="160px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            placeholderColor="#1a1512"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center p-4 md:p-5 flex-1 min-w-0">
          <CategoryBadge>{post.category}</CategoryBadge>
          <h3 className="text-sm md:text-[15px] font-serif font-bold text-[#1a1512] leading-snug mt-2 mb-1.5 group-hover:text-[#ba8426] transition-colors line-clamp-2">
            {post.title}
          </h3>
          <div className="flex items-center gap-2 flex-wrap text-[10px] font-medium text-[#1a1512]/35 font-sans">
            <span className="inline-flex items-center gap-1">
              <ClockIcon />
              {post.readTime}
            </span>
            <span className="font-extrabold text-[#1a1512]/15">•</span>
            <span className="inline-flex items-center gap-1">
              <DateIcon />
              {post.date}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

// ────────────────────────────────────────────────────────────────
// Hero Blog Card (spans full grid width)
// ────────────────────────────────────────────────────────────────
function HeroBlogCard({ post }: { post: DisplayBlog }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="group block">
      <article className="grid grid-cols-1 md:grid-cols-2 bg-white rounded-[20px] overflow-hidden border border-[#C4BCB3]/20 shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
        {/* Image */}
        <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[360px] bg-[#1a1512] overflow-hidden m-2.5 rounded-[14px]">
          <OptimizedImage
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            placeholderColor="#1a1512"
          />
          <div className="absolute top-3 left-3">
            <CategoryBadge large>{post.category}</CategoryBadge>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center p-8 md:p-8 lg:p-10">
          <div className="flex items-center gap-2 mb-4 text-[13px] font-medium text-[#1a1512]/35 font-sans">
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon />
              {post.readTime}
            </span>
            <span className="font-extrabold text-[#1a1512]/15">•</span>
            <span className="inline-flex items-center gap-1.5">
              <DateIcon />
              {post.date}
            </span>
            {post.author && (
              <>
                <span className="font-extrabold text-[#1a1512]/15">•</span>
                <span>{post.author}</span>
              </>
            )}
          </div>

          <h3 className="text-[1.5rem] md:text-[1.8rem] lg:text-[2rem] font-serif font-bold text-[#1a1512] leading-tight mb-3 group-hover:text-[#ba8426] transition-colors line-clamp-3">
            {post.title}
          </h3>

          <p className="text-sm md:text-[15px] font-sans text-[#1a1512]/45 leading-relaxed mb-5 line-clamp-3">
            {post.excerpt}
          </p>

          <span className="inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#ba8426] font-sans group-hover:tracking-[0.22em] transition-all duration-300">
            Read Article
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </article>
    </Link>
  );
}

// ────────────────────────────────────────────────────────────────
// Main Page Component
// ────────────────────────────────────────────────────────────────
export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const { data: blogPageData } = usePublicLandingPageSection("page_blog") as { data: BlogPageData | null | undefined };
  const { data: blogsData, isLoading } = usePublicBlogs({ limit: 50 });

  // ── Transform Blog[] → DisplayBlog[] ──────────────────────────
  const blogPosts: DisplayBlog[] = useMemo(() => {
    if (!blogsData) return [];
    const blogs: Blog[] = Array.isArray(blogsData) ? blogsData : (blogsData as { blogs: Blog[] }).blogs ?? [];
    return blogs.map((blog: Blog) => {
      const categoryName =
        blog.categories && blog.categories.length > 0
          ? blog.categories[0].blogCategory.name
          : 'Uncategorized';
      return {
        slug: blog.slug,
        title: blog.title,
        excerpt: blog.excerpt || '',
        date: formatDate(blog.createdAt),
        category: categoryName,
        readTime: calculateReadTime(blog.content),
        image: resolveImageUrl(blog.coverImage, '/1tatoexample.webp'),
        author: blog.author?.name,
      };
    });
  }, [blogsData]);

  // ── Categories dinamis dari data ──────────────────────────────
  const categories: CategoryItem[] = useMemo(() => {
    const counts: Record<string, number> = {};
    blogPosts.forEach((p) => {
      counts[p.category] = (counts[p.category] ?? 0) + 1;
    });
    return [
      { label: 'All', value: 'all', count: blogPosts.length },
      ...Object.entries(counts)
        .sort(([, a], [, b]) => b - a)
        .map(([name, count]) => ({
          label: name,
          value: name,
          count,
        })),
    ];
  }, [blogPosts]);

  const pageTitle = blogPageData?.title || 'OUR BLOG';
  const pageDescription =
    blogPageData?.description ||
    'Stories, inspiration, tattoo care, and artistic insights from the Golden Yellow studio.';

  const featuredPost = useMemo(
    () => blogPosts[0] ?? null,
    [blogPosts],
  );

  // Sidebar posts (non-featured) for the right column — ambil index 1 & 2
  const sidePosts = useMemo(
    () => blogPosts.slice(1, 3),
    [blogPosts],
  );

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'all') return blogPosts;
    return blogPosts.filter((p) => p.category === activeCategory);
  }, [activeCategory, blogPosts]);

  // ── Loading state ─────────────────────────────────────────────
  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#f4efed] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-[#ba8426]/30 border-t-[#ba8426] rounded-full animate-spin" />
          <p className="text-sm font-sans text-[#1a1512]/40">Memuat artikel...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4efed] overflow-x-hidden">
      {/* ================================================================ */}
      {/* 1. HERO                                                          */}
      {/* ================================================================ */}
      <section className="relative h-[60vh] md:h-[75vh] min-h-[500px] flex items-center justify-center bg-[#0f0b0a] overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={'/hero-bg.webp'}
            alt={pageTitle}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40 scale-105"
            placeholderColor="#0f0b0a"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/70 via-[#0f0b0a]/40 to-[#0f0b0a]/80" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#ba8426]/10 via-transparent to-transparent" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ba8426]/[0.06] rounded-full blur-3xl pointer-events-none" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 text-center px-4 max-w-3xl mx-auto"
        >
          <motion.p
            variants={fadeUpVariant}
            style={{
              color: blogPageData?.titleColor ? `${blogPageData.titleColor}cc` : '#ba8426cc',
              fontFamily: resolveFont(blogPageData?.titleFont || 'font-sans'),
            }}
            className="text-[10px] md:text-[11px] font-extrabold tracking-[0.3em] uppercase mb-6"
          >
            Stories, Guides & Inspiration
          </motion.p>

          <motion.h1
            variants={fadeUpVariant}
            style={{
              color: blogPageData?.titleColor || '#F5EFE6',
              fontFamily: resolveFont(blogPageData?.titleFont || 'font-serif'),
            }}
            className="text-[2.8rem] sm:text-[3.5rem] md:text-[5rem] lg:text-[6rem] font-bold leading-[0.9] tracking-tight"
          >
            {pageTitle}
          </motion.h1>

          <motion.p
            variants={fadeUpVariant}
            style={{
              color: blogPageData?.descriptionColor || '#F5EFE68c',
              fontFamily: resolveFont(blogPageData?.descriptionFont || 'font-sans'),
            }}
            className="text-sm md:text-base italic mt-8 max-w-xl mx-auto leading-relaxed"
          >
            {pageDescription}
          </motion.p>
        </motion.div>

        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#f4efed] to-transparent pointer-events-none" />
      </section>

      {/* ================================================================ */}
      {/* 2. FEATURED POSTS — 3:2 Grid Layout                              */}
      {/* ================================================================ */}
      <section className="py-10 md:py-16 bg-[#f4efed] relative overflow-hidden">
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
          {/* Section header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariant}
            className="text-center mb-10"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="block w-8 h-px bg-[#ba8426]/60" />
              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#ba8426] font-sans">
                Featured Posts
              </p>
            </div>
          </motion.div>

          {featuredPost ? (
            /* Featured Grid: 3fr 2fr (left: main, right: 2 stacked) */
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5">
              {/* LEFT: Primary featured (large image overlay) */}
              <Link href={`/blogs/${featuredPost.slug}`} className="group block">
                <motion.article
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className="relative rounded-[20px] overflow-hidden bg-[#1a1512] min-h-[400px] hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
                >
                  {/* Background image */}
                  <OptimizedImage
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 lg:p-8 flex flex-col">
                    <div className="flex items-center gap-2 mb-3 text-[13px] font-medium text-white/70 font-sans">
                      <span className="inline-flex items-center gap-1.5">
                        <ClockIcon />
                        {featuredPost.readTime}
                      </span>
                      <span className="font-extrabold text-white/30">•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <DateIcon />
                        {featuredPost.date}
                      </span>
                    </div>

                    <h3 className="text-[1.5rem] md:text-[1.75rem] font-serif font-bold text-white leading-tight mb-2 group-hover:text-[#ba8426] transition-colors line-clamp-2">
                      {featuredPost.title}
                    </h3>

                    <p className="text-sm font-sans text-white/60 leading-relaxed line-clamp-2 mt-1.5 mb-4">
                      {featuredPost.excerpt}
                    </p>

                    <div className="flex items-center gap-2 text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#ba8426] font-sans pt-3 border-t border-white/10">
                      Read Article
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </motion.article>
              </Link>

              {/* RIGHT: 2 stacked side cards */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                variants={staggerContainer}
                className="flex flex-col gap-4"
              >
                {sidePosts.map((post) => (
                  <motion.div key={post.slug} variants={cardVariant}>
                    <FeaturedSideCard post={post} />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-sm font-sans text-[#1a1512]/40 py-16 font-serif italic"
            >
              Belum ada artikel yang tersedia.
            </motion.p>
          )}
        </div>
      </section>

      {/* ================================================================ */}
      {/* 3. ALL POSTS                                                      */}
      {/* ================================================================ */}
      <section className="py-10 md:py-20 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12">
          {/* Header with Filter */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3.5">
              <span className="block w-8 h-px bg-[#ba8426]/60" />
              <h2 className="text-[1.4rem] md:text-[1.8rem] font-serif font-bold text-[#1a1512]">
                All Posts
              </h2>
              <span className="block w-8 h-px bg-[#ba8426]/60 hidden md:block" />
            </div>

            {/* Desktop filter button */}
            <button
              onClick={() => setFilterOpen(true)}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-[#ba8426] text-white rounded-full text-sm font-semibold hover:bg-[#D4AF37] transition-colors duration-200 shadow-md shadow-[#ba8426]/30"
            >
              <FilterIcon />
              Filter
            </button>
          </div>

          {/* Mobile: browse tabs (pill-style) */}
          <div className="flex md:hidden items-center gap-1 bg-[#1a1512]/5 rounded-full p-1 mb-6 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat.value
                    ? 'bg-[#ba8426] text-white shadow-md shadow-[#ba8426]/30'
                    : 'text-[#1a1512]/50 hover:text-[#1a1512]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid: 3 columns. First card spans 2 cols as hero */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
            >
              {filteredPosts.map((post, index) => {
                // First post in the "all posts" section becomes a hero card spanning full width
                if (index === 0) {
                  return (
                    <motion.div
                      key={post.slug}
                      variants={cardVariant}
                      className="col-span-1 md:col-span-2 lg:col-span-3"
                    >
                      <HeroBlogCard post={post} />
                    </motion.div>
                  );
                }
                return (
                  <motion.div key={post.slug} variants={cardVariant}>
                    <BlogCard post={post} />
                  </motion.div>
                );
              })}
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

      {/* Filter Popup (Mobile) */}
      <FilterPopup
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        categories={categories}
        totalPosts={blogPosts.length}
      />

      {/* ================================================================ */}
      {/* 4. NEWSLETTER CTA                                                  */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28 bg-[#0f0b0a] border-y border-[#F5EFE6]/5 relative overflow-hidden">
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

      {/* Global keyframe styles */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popupSlideIn {
          from { opacity: 0; transform: translateY(12px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </main>
  );
}