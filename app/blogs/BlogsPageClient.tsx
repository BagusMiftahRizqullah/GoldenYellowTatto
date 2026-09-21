'use client';

import React, { useState, useMemo } from 'react';
import OptimizedImage from '@/components/ui/OptimizedImage';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { usePublicBlogCategories, usePublicLandingPageSectionWithInitialData, usePublicBlogs } from '@/hooks/usePublicQueries';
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
  categorySlugs: string[];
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
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 }
  }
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
      <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#1a1512]/[0.07] bg-white shadow-[0_10px_35px_rgba(26,21,18,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#ba8426]/25 hover:shadow-[0_22px_55px_rgba(26,21,18,0.10)]">
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1512]">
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
        <div className="flex flex-1 flex-col p-6">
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
          <h3 className="mb-3 line-clamp-2 font-serif text-lg font-bold leading-snug text-[#1a1512] transition-colors group-hover:text-[#ba8426]">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="mb-5 line-clamp-3 flex-1 font-sans text-sm leading-relaxed text-[#1a1512]/50">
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
    <Link href={`/blogs/${post.slug}`} className="group block h-full">
      <article className="flex h-full flex-1 items-stretch overflow-hidden rounded-[24px] border border-[#1a1512]/[0.07] bg-white shadow-[0_10px_35px_rgba(26,21,18,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ba8426]/25 hover:shadow-lg">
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

function FeaturedPostsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.85fr)]" role="status" aria-label="Loading featured articles">
      <div className="min-h-[430px] animate-pulse overflow-hidden rounded-[28px] bg-[#1a1512]/10">
        <div className="flex h-full min-h-[430px] flex-col justify-end bg-gradient-to-t from-[#1a1512]/20 to-transparent p-8">
          <div className="mb-4 h-3 w-32 rounded-full bg-white/40" />
          <div className="mb-3 h-8 w-4/5 rounded bg-white/50" />
          <div className="h-4 w-3/5 rounded bg-white/30" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        {[0, 1].map((item) => (
          <div key={item} className="flex min-h-[205px] animate-pulse overflow-hidden rounded-[24px] border border-[#ba8426]/10 bg-white">
            <div className="w-2/5 bg-[#1a1512]/10" />
            <div className="flex flex-1 flex-col justify-center gap-3 p-5">
              <div className="h-3 w-20 rounded-full bg-[#ba8426]/20" />
              <div className="h-5 w-full rounded bg-[#1a1512]/10" />
              <div className="h-4 w-3/4 rounded bg-[#1a1512]/5" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading featured articles...</span>
    </div>
  );
}

function BlogGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading articles">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="animate-pulse overflow-hidden rounded-[24px] border border-[#ba8426]/10 bg-white">
          <div className="aspect-[16/10] bg-[#1a1512]/10" />
          <div className="space-y-3 p-6">
            <div className="h-3 w-24 rounded-full bg-[#ba8426]/20" />
            <div className="h-6 w-full rounded bg-[#1a1512]/10" />
            <div className="h-4 w-5/6 rounded bg-[#1a1512]/5" />
            <div className="h-3 w-28 rounded bg-[#ba8426]/10" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading articles...</span>
    </div>
  );
}

function BlogErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="mx-auto max-w-xl rounded-[28px] border border-[#ba8426]/15 bg-white px-6 py-12 text-center shadow-[0_18px_60px_rgba(26,21,18,0.06)]" role="alert">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ba8426]/10 text-xl text-[#ba8426]">!</span>
      <h2 className="mt-5 font-serif text-2xl font-bold text-[#1a1512]">We could not load the articles</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#1a1512]/55">Please check your connection and try again. You can also return later for the latest tattoo guides and studio stories.</p>
      <button type="button" onClick={onRetry} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#ba8426] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#9e7020]">Try Again</button>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// Main Page Component
// ────────────────────────────────────────────────────────────────
export default function BlogsPageClient({
  initialData,
}: {
  initialData: Record<string, unknown>;
}) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  // initialData diambil di server (app/blogs/page.tsx) agar teks hero sudah ada
  // di HTML pertama; daftar artikel tetap dimuat di client dengan skeleton-nya.
  const { data: blogPageData } = usePublicLandingPageSectionWithInitialData(
    "page_blog",
    initialData,
  ) as unknown as { data: BlogPageData | null | undefined };
  const queryParams = useMemo(() => ({ limit: 50 }), []);
  const { data: blogsData, isLoading, isFetching, isError, refetch } = usePublicBlogs(queryParams);
  const {
    data: blogCategories = [],
    isLoading: isCategoriesLoading,
    isFetching: isCategoriesFetching,
    isError: isCategoriesError,
    refetch: refetchCategories,
  } = usePublicBlogCategories();
  const showInitialLoading = (isLoading && !blogsData) || (isCategoriesLoading && blogCategories.length === 0);
  const hasFetchError = isError || isCategoriesError;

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
        categorySlugs: blog.categories?.map(({ blogCategory }) => blogCategory.slug) ?? [],
        readTime: calculateReadTime(blog.content),
        image: resolveImageUrl(blog.coverImage, '/1tatoexample.webp'),
        author: blog.author?.name,
      };
    });
  }, [blogsData]);

  // ── Categories dinamis dari data ──────────────────────────────
  const categories: CategoryItem[] = useMemo(() => {
    return [
      { label: 'All', value: 'all', count: blogPosts.length },
      ...blogCategories.map((category) => ({
        label: category.name,
        value: category.slug,
        count: category.publishedBlogCount ?? 0,
      })),
    ];
  }, [blogCategories, blogPosts.length]);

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
    return blogPosts.filter((post) => post.categorySlugs.includes(activeCategory));
  }, [activeCategory, blogPosts]);

  return (
    <main className="min-h-screen bg-[#f4efed] overflow-x-hidden">
      {(isFetching || isCategoriesFetching) && !showInitialLoading && (
        <div className="fixed inset-x-0 top-0 z-[10001] h-0.5 overflow-hidden bg-[#ba8426]/15" aria-label="Refreshing articles">
          <div className="h-full w-1/3 animate-[blogLoadingBar_1.2s_ease-in-out_infinite] bg-[#ba8426]" />
        </div>
      )}
      {/* ================================================================ */}
      {/* 1. HERO                                                          */}
      {/* ================================================================ */}
      <section className="relative flex h-[58vh] min-h-[460px] max-h-[680px] items-center justify-center overflow-hidden bg-[#0f0b0a]">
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

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-hero-fade">
          <p
            style={{
              color: blogPageData?.titleColor ? `${blogPageData.titleColor}cc` : '#ba8426cc',
              fontFamily: resolveFont(blogPageData?.titleFont || 'font-sans'),
            }}
            className="text-[10px] md:text-[11px] font-extrabold tracking-[0.3em] uppercase mb-6 animate-hero-fade-up"
          >
            Stories, Guides & Inspiration
          </p>

          <h1
            style={{
              color: blogPageData?.titleColor || '#F5EFE6',
              fontFamily: resolveFont(blogPageData?.titleFont || 'font-serif'),
            }}
            className="text-[2.8rem] sm:text-[3.5rem] md:text-[5rem] lg:text-[6rem] font-bold leading-[0.9] tracking-tight animate-hero-fade-up [animation-delay:80ms]"
          >
            {pageTitle}
          </h1>

          <p
            style={{
              color: blogPageData?.descriptionColor || '#F5EFE68c',
              fontFamily: resolveFont(blogPageData?.descriptionFont || 'font-sans'),
            }}
            className="text-sm md:text-base italic mt-8 max-w-xl mx-auto leading-relaxed animate-hero-fade-up [animation-delay:160ms]"
          >
            {pageDescription}
          </p>

          {blogPageData?.primaryButtonText && blogPageData?.primaryButtonLink && (
            <div className="mt-8 animate-hero-fade-up [animation-delay:240ms]">
              <Link href={blogPageData.primaryButtonLink} className="inline-flex items-center gap-2 rounded-full border border-[#ba8426]/40 bg-[#ba8426]/10 px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5EFE6] transition-colors hover:bg-[#ba8426]">
                {blogPageData.primaryButtonText}
                <ArrowRightIcon />
              </Link>
            </div>
          )}
        </div>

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

          {showInitialLoading ? (
            <FeaturedPostsSkeleton />
          ) : hasFetchError ? (
            <BlogErrorState onRetry={() => void Promise.all([refetch(), refetchCategories()])} />
          ) : featuredPost ? (
            /* Featured Grid: 3fr 2fr (left: main, right: 2 stacked) */
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.85fr)]">
              {/* LEFT: Primary featured (large image overlay) */}
              <Link href={`/blogs/${featuredPost.slug}`} className="group block">
                <motion.article
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className="relative min-h-[430px] overflow-hidden rounded-[28px] bg-[#1a1512] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl lg:min-h-[500px]"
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
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2"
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
              No articles are available yet.
            </motion.p>
          )}
        </div>
      </section>

      {/* ================================================================ */}
      {/* 3. ALL POSTS                                                      */}
      {/* ================================================================ */}
      <section className="py-10 md:py-20 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="block h-px w-8 bg-[#ba8426]/60" />
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#ba8426]">Explore the archive</p>
              </div>
              <h2 className="font-serif text-[1.8rem] font-bold leading-none text-[#1a1512] md:text-[2.35rem]">More stories</h2>
            </div>
            {!showInitialLoading && !hasFetchError && (
              <p className="text-xs font-medium text-[#1a1512]/45">{blogPosts.length} published {blogPosts.length === 1 ? 'article' : 'articles'}</p>
            )}
          </div>

          {/* Category navigation */}
          {!showInitialLoading && !hasFetchError && <nav aria-label="Filter articles by category" className="mb-8 flex items-center gap-2 overflow-x-auto border-y border-[#1a1512]/[0.07] py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                aria-pressed={activeCategory === cat.value}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
                  activeCategory === cat.value
                    ? 'bg-[#1a1512] text-[#F5EFE6] shadow-md'
                    : 'bg-white text-[#1a1512]/60 ring-1 ring-[#1a1512]/[0.08] hover:text-[#ba8426] hover:ring-[#ba8426]/30'
                }`}
              >
                {cat.label}
                <span className={`text-[10px] ${activeCategory === cat.value ? 'text-[#ba8426]' : 'text-[#1a1512]/30'}`}>{cat.count ?? 0}</span>
              </button>
            ))}
          </nav>}

          {showInitialLoading ? (
            <BlogGridSkeleton />
          ) : !hasFetchError ? (
            <>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={staggerContainer}
                  className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                >
                  {filteredPosts.map((post) => (
                    <motion.div key={post.slug} variants={cardVariant}>
                      <BlogCard post={post} />
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {filteredPosts.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-[24px] border border-dashed border-[#ba8426]/25 bg-white/50 px-6 py-16 text-center">
                  <p className="font-serif text-lg italic text-[#1a1512]/50">
                    No articles found in this category.
                  </p>
                </motion.div>
              )}
            </>
          ) : null}
        </div>
      </section>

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
        @keyframes blogLoadingBar {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(420%); }
        }
      `}</style>
    </main>
  );
}
