"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { resolveImageUrl } from "@/lib/media-utils";

// ============================================================
// Komponen Pembantu (sama persis dengan blog detail page)
// ============================================================

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl md:text-2xl font-serif font-bold text-[#1A1A1A] tracking-wide leading-snug mt-14 mb-5 first:mt-0">
      {children}
    </h2>
  );
}

function BodyText({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[15px] md:text-base font-sans text-[#555] leading-relaxed md:leading-[1.85] mb-5">
      {children}
    </p>
  );
}

function TagPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-[10px] font-sans font-semibold tracking-[0.12em] uppercase text-[#1A1A1A]/55 bg-[#E4DED7]/50 px-3 py-1">
      {children}
    </span>
  );
}

// ============================================================
// Preview Data Interface
// ============================================================
interface PreviewData {
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  isEdit: boolean;
  slug: string;
}

// ============================================================
// Komponen Utama
// ============================================================
export default function BlogPreviewPage() {
  const [data, setData] = useState<PreviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("blogPreview");
      if (raw) {
        setData(JSON.parse(raw));
      }
    } catch {
      // ignore parse error
    } finally {
      setLoading(false);
    }
  }, []);

  // ==========================================
  // Loading State
  // ==========================================
  if (loading) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-[#C4BCB3] border-t-[#D4AF37] rounded-full animate-spin" />
      </main>
    );
  }

  // ==========================================
  // No Data State
  // ==========================================
  if (!data) {
    return (
      <main className="min-h-screen bg-white">
        <div className="container mx-auto px-4 lg:px-12 pt-24 md:pt-28 pb-0">
          <nav className="flex items-center gap-2 text-xs font-sans text-[#999] mb-8">
            <Link href="/" className="hover:text-[#1A1A1A] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blogs" className="hover:text-[#1A1A1A] transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-[#1A1A1A]/50">Preview</span>
          </nav>

          <div className="max-w-3xl mx-auto text-center py-16">
            <p className="text-lg text-[#1A1A1A]/60 mb-4">
              No preview data available.
            </p>
            <p className="text-sm text-[#999]">
              Please go back to the editor and click Preview again.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      {/* ============================================= */}
      {/* BREADCRUMB */}
      {/* ============================================= */}
      <div className="container mx-auto px-4 lg:px-12 pt-24 md:pt-28 pb-0">
        <nav className="flex items-center gap-2 text-xs font-sans text-[#999] mb-8">
          <Link href="/" className="hover:text-[#1A1A1A] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/blogs" className="hover:text-[#1A1A1A] transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-[#1A1A1A]/50 truncate max-w-[200px] md:max-w-xs">
            {data.title || "Untitled"}
          </span>
        </nav>
      </div>

      {/* ============================================= */}
      {/* FEATURED IMAGE */}
      {/* ============================================= */}
      {data.coverImage && (
        <div className="container mx-auto px-4 lg:px-12 mb-10 md:mb-14">
          <div className="max-w-4xl mx-auto">
            <div className="w-full aspect-[16/9] md:aspect-[21/9] relative bg-[#E4DED7]">
              <OptimizedImage
                src={resolveImageUrl(data.coverImage, "/1tatoexample.webp")}
                alt={data.title}
                fill
                sizes="(max-width: 768px) 100vw, 80vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      )}

      {/* ============================================= */}
      {/* ARTICLE HEADER */}
      {/* ============================================= */}
      <div className="container mx-auto px-4 lg:px-12 mb-10">
        <div className="max-w-3xl mx-auto">
          {/* Kategori */}
          <div className="mb-4">
            <TagPill>Preview</TagPill>
          </div>

          {/* Judul */}
          <h1 className="text-[1.8rem] md:text-[2.5rem] lg:text-[3rem] font-serif font-bold text-[#000000] tracking-tight leading-tight mb-6">
            {data.title || "Untitled Blog"}
          </h1>

          {/* Meta row */}
          <div className="flex items-center gap-4 text-xs md:text-sm font-sans text-[#999] mb-8">
            <span>Draft Preview</span>
            <span className="text-[#C4BCB3]">•</span>
            <span>Preview Mode</span>
          </div>

          {/* Author */}
          <div className="flex items-center gap-4 border-t border-b border-[#E5E0DA] py-5 mb-10">
            <div className="w-10 h-10 rounded-full bg-[#D9D2C8] flex items-center justify-center text-[#1A1A1A]/50 text-xs font-sans font-bold shrink-0">
              GYT
            </div>
            <div>
              <p className="text-sm font-sans font-semibold text-[#1A1A1A]">
                Golden Yellow Tattoo
              </p>
              <p className="text-xs font-sans text-[#999]">
                Studio Tattoo Premium • Canggu, Bali
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================= */}
      {/* ARTICLE BODY */}
      {/* ============================================= */}
      <article className="container mx-auto px-4 lg:px-12 pb-16 md:pb-24">
        <div className="max-w-3xl mx-auto">
          {/* Excerpt (dalam blockquote style jika ada) */}
          {data.excerpt && (
            <div className="mt-8 mb-10 border-l-[3px] border-[#C4BCB3] pl-6 md:pl-8 py-2">
              <p className="text-[15px] md:text-base font-serif italic text-[#1A1A1A]/70 leading-relaxed md:leading-[1.85]">
                {data.excerpt}
              </p>
            </div>
          )}

          {/* Konten HTML dari RichTextEditor */}
          <div
            className="blog-content prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-[#1A1A1A] prose-headings:tracking-wide prose-h2:text-xl md:prose-h2:text-2xl prose-p:text-[15px] md:prose-p:text-base prose-p:font-sans prose-p:text-[#555] prose-p:leading-relaxed md:prose-p:leading-[1.85] prose-p:mb-5 prose-a:text-[#D4AF37] prose-img:max-w-full prose-img:my-8 prose-strong:text-[#1A1A1A] prose-ul:text-[#555] prose-ol:text-[#555]"
            dangerouslySetInnerHTML={{
              __html:
                data.content ||
                "<p style='color:#C4BCB3; font-style:italic;'>No content yet. Start writing your blog in the editor.</p>",
            }}
          />

          {/* Divider */}
          <hr className="border-[#E5E0DA] my-10" />

          {/* Navigasi */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#1A1A1A]/55 hover:text-[#1A1A1A] transition-colors font-sans"
            >
              ← Back to all articles
            </Link>

            <Link
              href="/booking"
              className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-3 px-7 transition-colors font-sans"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </article>

      {/* ============================================= */}
      {/* CTA BANNER (sama persis dengan halaman publik) */}
      {/* ============================================= */}
      <section className="py-16 md:py-20 bg-[#ede8e1]">
        <div className="container mx-auto px-4 lg:px-12 text-center">
          <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/40 mb-4 font-sans">
            Golden Yellow Tattoo • Canggu, Bali
          </p>
          <h2 className="text-[1.8rem] md:text-[2.3rem] font-serif font-bold text-[#1A1A1A] tracking-tight mb-4">
            Ready to start your <span className="italic font-normal">story</span>?
          </h2>
          <p className="text-sm md:text-base font-sans text-[#1A1A1A]/55 mb-8 max-w-md mx-auto leading-relaxed">
            Book a consultation with one of our artists and let's create
            something timeless together.
          </p>
          <Link
            href="/booking"
            className="inline-block bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-4 px-10 transition-colors font-sans"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}