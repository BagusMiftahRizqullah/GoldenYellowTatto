"use client";

import { useParams } from "next/navigation";
import { usePublicBlog } from "@/hooks/usePublicQueries";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";
import { resolveImageUrl } from "@/lib/media-utils";

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: blog, isLoading, isError } = usePublicBlog(slug);

  // ── Loading ─────────────────────────────────────────
  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#f4efed] pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4">
          <div className="animate-pulse space-y-6">
            <div className="h-10 bg-gray-200 dark:bg-[#2a2522] rounded w-3/4" />
            <div className="h-6 bg-gray-200 dark:bg-[#2a2522] rounded w-1/3" />
            <div className="aspect-video bg-gray-200 dark:bg-[#2a2522] rounded-xl" />
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 dark:bg-[#2a2522] rounded" />
              <div className="h-4 bg-gray-200 dark:bg-[#2a2522] rounded w-5/6" />
              <div className="h-4 bg-gray-200 dark:bg-[#2a2522] rounded w-4/6" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  // ── Error / Not Found ───────────────────────────────
  if (isError || !blog) {
    return (
      <main className="min-h-screen bg-[#f4efed] pt-24 pb-16 flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-4xl font-bold text-[#4a3b2f] dark:text-[#d5cfc9] mb-4">
            Blog Post Not Found
          </h1>
          <p className="text-[#6b5d4f] dark:text-[#a89984] mb-8">
            Sorry, the blog post you are looking for is unavailable or has not been published yet.
          </p>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#8b6b4f] text-white rounded-full hover:bg-[#6b4f3a] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  // ── Content ─────────────────────────────────────────
  return (
    <main className="min-h-screen bg-[#f4efed] pt-24 pb-16">
      <article className="max-w-3xl mx-auto px-4">
        {/* Back Link */}
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-[#000000] hover:text-[#6b4f3a] dark:text-[#c4a882] dark:hover:text-[#d5cfc9] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        {/* Header */}
        <header className="blog-header mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#000000] dark:text-[#d5cfc9] mb-4 leading-tight" style={{ color: "#000000" }}>
            {blog.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#000000] dark:text-[#a89984] mb-4" style={{ color: "#000000" }}>
            {blog.author?.name && (
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                {blog.author.name}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {new Date(blog.createdAt).toLocaleDateString("id-ID", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          {/* Categories */}
          {blog.categories && blog.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {blog.categories.map((catRel) => (
                <span
                  key={catRel.blogCategory.id}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-[#c4a882] dark:bg-[#c4a882] text-xs rounded-full"
                  style={{ color: "#000000" }}
                >
                  <Tag className="w-3 h-3" />
                  {catRel.blogCategory.name}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Cover Image */}
        {blog.coverImage && (
          <div className="relative aspect-video w-full mb-10 rounded-xl overflow-hidden">
            <Image
              src={resolveImageUrl(blog.coverImage, '/1tatoexample.webp')}
              alt={blog.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        )}

        {/* Excerpt */}
        {blog.excerpt && (
          <p className="text-lg text-black dark:text-[#c4a882] mb-8 leading-relaxed italic border-l-4 border-[#8b6b4f] pl-4">
            {blog.excerpt}
          </p>
        )}

        {/* Content */}
        <div
           className="blog-content prose prose-lg max-w-none prose-headings:text-black dark:prose-headings:text-[#d5cfc9] prose-p:text-black dark:prose-p:text-[#c4a882] prose-a:text-[#8b6b4f] dark:prose-a:text-[#c4a882] prose-strong:text-black dark:prose-strong:text-[#d5cfc9] prose-li:text-black dark:prose-li:text-[#c4a882] prose-img:rounded-xl"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </article>
    </main>
  );
}
