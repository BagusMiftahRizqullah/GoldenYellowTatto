import React from "react";
import Link from "next/link";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    slug: "memilih-gaya-tattoo-yang-tepat",
    title: "Memilih Gaya Tattoo yang Tepat untuk Kepribadianmu",
    excerpt:
      "Dari fine line hingga traditional, setiap gaya tattoo membawa cerita berbeda. Temukan gaya yang paling mencerminkan dirimu dalam panduan lengkap ini.",
    date: "15 June 2026",
    category: "Guide",
    readTime: "6 min read",
    image: "/1tatoexample.png",
  },
  {
    slug: "perawatan-tattoo-baru",
    title: "Perawatan Tattoo Baru: Panduan Lengkap Minggu Pertama",
    excerpt:
      "Perawatan yang tepat di minggu pertama sangat menentukan hasil akhir tattoomu. Ikuti langkah-langkah penting dari artist kami.",
    date: "02 June 2026",
    category: "Aftercare",
    readTime: "8 min read",
    image: "/2tatoexample.png",
  },
  {
    slug: "sejarah-seni-tattoo-bali",
    title: "Sejarah Seni Tattoo di Bali: Dari Ritual hingga Modern",
    excerpt:
      "Bali memiliki sejarah panjang dalam seni rajah tubuh. Jelajahi perjalanan tattoo Bali dari tradisi sakral hingga studio modern di Canggu.",
    date: "20 May 2026",
    category: "Culture",
    readTime: "10 min read",
    image: "/3tatoexample.png",
  },
  {
    slug: "mengatasi-rasa-sakit-saat-tattoo",
    title: "Mengatasi Rasa Sakit Saat Sesi Tattoo: Tips dari Pro",
    excerpt:
      "Rasa sakit adalah bagian dari pengalaman tattoo, tapi ada banyak cara untuk mengelolanya. Simak tips dari artist berpengalaman kami.",
    date: "08 May 2026",
    category: "Tips",
    readTime: "5 min read",
    image: "/4tatoexample.png",
  },
  {
    slug: "tren-tattoo-2026",
    title: "Tren Tattoo 2026: Apa yang Akan Populer Tahun Ini?",
    excerpt:
      "Dari micro-realism hingga abstract watercolor, inilah prediksi tren tattoo yang akan mendominasi tahun 2026 di Bali dan dunia.",
    date: "22 April 2026",
    category: "Trends",
    readTime: "7 min read",
    image: "/5tatoexample.png",
  },
  {
    slug: "konsultasi-tattoo-pertama",
    title: "Konsultasi Tattoo Pertama: Apa yang Harus Kamu Persiapkan?",
    excerpt:
      "Pertama kali konsultasi tattoo? Jangan khawatir. Kami akan memandumu melalui seluruh proses dari ide hingga desain final.",
    date: "10 April 2026",
    category: "Guide",
    readTime: "6 min read",
    image: "/6tatoexample.png",
  },
];

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-[#ede8e1] pt-20 md:pt-24">
      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-[#E4DED7] border-b border-[#C4BCB3]/30">
        <div className="container mx-auto px-4 lg:px-12 text-center">
          <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/50 mb-6 font-sans">
            Stories, Guides & Inspiration
          </p>
          <h1 className="text-[3rem] md:text-[4.5rem] lg:text-[5.5rem] font-serif font-bold text-[#1A1A1A] tracking-tight leading-none">
            THE <span className="italic font-normal">blog</span>
          </h1>
          <p className="text-xl md:text-2xl font-serif font-medium text-[#1A1A1A]/70 mt-8 max-w-2xl mx-auto leading-relaxed">
            Insights from our artists, tattoo care guides, and stories from the
            world of ink and art.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className="group block"
              >
                <article className="flex flex-col h-full">
                  {/* Image */}
                  <div className="aspect-[4/3] bg-[#D9D2C8] overflow-hidden mb-6 relative">
                    <div
                      role="img"
                      aria-label={post.title}
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{ backgroundImage: `url('${post.image}')` }}
                    />
                  </div>

                  {/* Meta */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1A1A1A]/50 font-sans">
                      {post.category}
                    </span>
                    <span className="text-[10px] font-extrabold text-[#1A1A1A]/20">•</span>
                    <span className="text-[10px] font-medium tracking-[0.1em] uppercase text-[#1A1A1A]/40 font-sans">
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-lg md:text-xl font-serif font-bold text-[#1A1A1A] tracking-wide leading-tight mb-3 group-hover:text-[#1A1A1A]/70 transition-colors">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-sm font-sans text-[#1A1A1A]/60 leading-relaxed mb-4 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Date */}
                  <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#1A1A1A]/40 font-sans">
                    {post.date}
                  </p>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 md:py-20 bg-[#DFD8CF] border-t border-[#C4BCB3]/30">
        <div className="container mx-auto px-4 lg:px-12 text-center">
          <h2 className="text-[1.8rem] md:text-[2.5rem] font-serif font-bold text-[#1A1A1A] tracking-tight mb-4">
            Stay <span className="italic font-normal">inspired</span>
          </h2>
          <p className="text-sm md:text-base font-sans text-[#1A1A1A]/70 mb-8 max-w-md mx-auto">
            Subscribe to receive the latest articles, tattoo tips, and studio
            updates directly to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-transparent border border-[#C4BCB3] px-4 py-3.5 text-sm font-sans text-[#1A1A1A] placeholder-[#1A1A1A]/40 outline-none focus:border-[#1A1A1A] transition-colors"
            />
            <button
              type="submit"
              className="bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-3.5 px-8 transition-colors font-sans"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}