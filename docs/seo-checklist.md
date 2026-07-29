# 🚀 Golden Yellow Tattoo — SEO Implementation Checklist

> Diidentifikasi dari `GoldenYellowTattoo_Detailed_SEO_Report.pdf` — 27 Juli 2026

---

## 🔴 PRIORITAS P0 — HARUS DILAKUKAN PERTAMA (Minggu 1-2)

### 1. Konsolidasi Domain & Redirect (Days 1-3)

- [ ] Pilih canonical host: `https://goldenyellowtattoo.com` (non-www)
- [ ] Setup 301 redirect dari `www.goldenyellowtattoo.com` → `goldenyellowtattoo.com`
- [ ] Setup 301 redirect dari `http://` → `https://`
- [ ] Setup Cloudflare redirect rule (preserve path & query string, jangan forward ke homepage)
- [ ] Set `metadataBase` di Next.js ke `https://goldenyellowtattoo.com`
- [ ] Set canonical URL unik di setiap halaman (`alternates: { canonical: '/' }`)
- [ ] Konfirmasi Open Graph URL dan sitemap menggunakan host yang sama
- [ ] Verifikasi dengan `curl -I` untuk beberapa host & path (hanya satu redirect hop, final URL = 200)
- [ ] Konfirmasi `rel=canonical` sama dengan final URL
- [ ] Submit re-indexing final URLs di Google Search Console

### 2. Rendering & Indexability — SSR untuk Core Pages (Week 1-2)

- [ ] Pastikan halaman About, Artists, Portfolio, Studio, Blogs mengembalikan HTML lengkap dari server
- [ ] **Tidak ada** konten yang hanya menampilkan "Loading..." placeholder di initial HTML
- [ ] Gunakan Server Component + static generation untuk info studio statis
- [ ] Gunakan Server Component dengan `generateStaticParams` atau cached database fetch untuk profil artist
- [ ] Server-render halaman pertama portfolio; client-side filter hanya sebagai enhancement
- [ ] Server-render title, explanation, policy, trust content untuk halaman booking; hanya hydrate form-nya
- [ ] Render curated reviews dalam HTML; load external widget belakangan
- [ ] Setiap halaman harus memiliki dalam initial HTML: unique title, meta description, satu H1, minimal satu paragraf topik, primary image dengan width/height, internal links & booking CTA, structured data

### 3. NAP & Konsistensi Informasi Bisnis (Week 1)

- [ ] Konfirmasi dan finalisasi Nama Bisnis: **"Golden Yellow Tattoo"**
- [ ] Konfirmasi alamat fisik asli dan gunakan di seluruh platform
- [ ] Konfirmasi nomor telepon/WhatsApp utama
- [ ] Konfirmasi jam operasional (normal & holiday)
- [ ] Pastikan NAP konsisten di: website, Google Business Profile, Waze, media sosial, direktori, schema
- [ ] Hapus data Bekasi atau lokasi lama lainnya (kecuali dijelaskan dengan jelas)
- [ ] Update Google Business Profile:
  - [ ] Pilih kategori paling akurat (Tattoo shop)
  - [ ] Upload foto eksterior, interior, hygiene, artist, portfolio
  - [ ] Tambahkan booking & WhatsApp link dengan tracking parameters
- [ ] Mulai minta review dari pelanggan sungguhan setelah sesi selesai

---

## 🟠 PRIORITAS P1 — FASE KEDUA (Minggu 2-4)

### 4. On-Page SEO — Metadata Unik untuk Setiap Halaman (Week 2)

| URL | Target Keyword | Title | H1 |
|-----|---------------|-------|----|
| `/` | best tattoo studio Bali | Best Tattoo Studio in Bali \| Golden Yellow Tattoo | Custom Tattoo Studio in Bali |
| `/tattoo-bali` | tattoo Bali | Tattoo Bali \| Custom Tattoo Artists at Golden Yellow Tattoo | Tattoo Bali |
| `/fine-line-tattoo-bali` | fine line tattoo Bali | Fine Line Tattoo Bali \| Minimalist & Detailed Tattoos | Fine Line Tattoo Bali |
| `/realism-tattoo-bali` | realism tattoo Bali | Realism Tattoo Bali \| Portrait & Micro-Realism Artists | Realism Tattoo Bali |
| `/tattoo-seminyak` | tattoo Seminyak | Tattoo Seminyak Bali \| Golden Yellow Tattoo Studio | Tattoo Studio Serving Seminyak |
| `/tattoo-canggu` | tattoo Canggu | Tattoo Canggu Bali \| Custom Tattoo Artists | Tattoo Studio Serving Canggu |
| `/artists` | tattoo artists Bali | Tattoo Artists in Bali \| Fine Line, Realism & Traditional | Tattoo Artists in Bali |
| `/portfolio` | tattoo portfolio Bali | Tattoo Portfolio Bali \| Fine Line, Realism & Traditional | Tattoo Portfolio |
| `/studio` | tattoo studio Seminyak | Tattoo Studio in Seminyak Bali \| Hygiene & Comfort | Our Tattoo Studio |
| `/process` | tattoo process Bali | Tattoo Process in Bali \| Consultation to Aftercare | From Idea to Timeless Art |
| `/booking` | book tattoo Bali | Book a Tattoo Consultation in Bali \| Golden Yellow Tattoo | Book Your Tattoo Consultation |
| `/contact` | contact tattoo studio Bali | Contact Golden Yellow Tattoo \| Bali Studio Information | Contact Golden Yellow Tattoo |

- [ ] Tulis meta description unik untuk setiap halaman (1 keyword utama, mention style, lokasi, trust point, CTA)
- [ ] Hindari copy-paste deskripsi homepage ke halaman lain
- [ ] Tulis untuk click-through rate, bukan keyword density
- [ ] Perbaiki halaman `/bali-tattoo-prices` — perlu title & meta khusus

### 5. Artist & Portfolio sebagai Content Hub (Week 2-4)

- [ ] Buat halaman profil artist individual di `/artists/artist-name`:
  - [ ] Nama artist & foto portrait
  - [ ] Primary specialties
  - [ ] Years of experience & background
  - [ ] Design philosophy & preferred subjects
  - [ ] 8-20 selected works
  - [ ] Availability/booking guidance
  - [ ] Links ke halaman layanan relevan
  - [ ] Unique title, description, canonical, Person schema
- [ ] Buat halaman kategori portfolio yang indexable:
  - [ ] `/portfolio/fine-line` — technique, best placements, healing expectations, artist links
  - [ ] `/portfolio/realism` — portrait, animal, micro-realism, session requirements
  - [ ] `/portfolio/traditional` — bold linework, color, motifs, artist links
  - [ ] `/portfolio/blackwork` — style definition, scale, placement, artist links
  - [ ] `/portfolio/cover-up` — before/after examples, consultation requirements
- [ ] **Jangan** buat URL indexable untuk setiap kombinasi client-side filter
- [ ] Hanya buat category page jika punya unique content, enough work, dan genuine search purpose

### 6. Structured Data & Schema (Week 2-3)

- [ ] Tambahkan schema `Organization` di site-wide (layout.tsx)
- [ ] Tambahkan schema `LocalBusiness` / `TattooParlor` di homepage/contact (`@id`: `https://goldenyellowtattoo.com/#business`)
- [ ] Tambahkan schema `WebSite` dengan site name
- [ ] Tambahkan schema `BreadcrumbList` di internal pages
- [ ] Tambahkan schema `Person` di profil artist individual
- [ ] Tambahkan schema `Article` di blog posts
- [ ] Tambahkan schema `ImageObject` untuk key editorial images
- [ ] **JANGAN** publikasikan fake aggregate ratings atau self-created review scores di schema
- [ ] Ganti semua placeholder (telepon, alamat, postalCode, sameAs) dengan data asli

### 7. Homepage SEO Blueprint

- [ ] H1: "Custom Tattoo Studio in Bali"
- [ ] Struktur ulang homepage sesuai urutan:
  1. Hero — H1, one-sentence value proposition, primary booking CTA, secondary portfolio CTA
  2. Proof bar — years of experience, tattoo styles, hygiene standard, Google rating/verified review count
  3. Featured portfolio — curated work with links to portfolio categories
  4. Styles — fine line, realism, traditional, blackwork, custom, cover-up
  5. Artists — real names, specialties, profile links
  6. Why choose us — hygiene, consultation, custom design, location, aftercare
  7. Reviews — real customer quotes & link to Google reviews
  8. Process — consultation to aftercare with link to full process
  9. Location & contact — correct NAP, map, hours, WhatsApp
  10. FAQ & booking CTA — address final objections
- [ ] Tambahkan supporting copy: "Golden Yellow Tattoo creates custom fine line, realism, traditional, blackwork, and cover-up tattoos for local and international clients in Bali. Explore our artists and portfolio, then book a personal consultation."

---

## 🟡 PRIORITAS P2 — FASE KETIGA

### 8. Image SEO & Performance (Week 3-5)

- [ ] Gunakan AVIF dengan WebP fallback via Next.js Image
- [ ] Kurangi ukuran gambar source (jangan upload 6000px untuk display 800px)
- [ ] Berikan width & height akurat atau gunakan `fill` dengan aspect-ratio container
- [ ] Preload HANYA hero image yang menjadi LCP
- [ ] Lazy-load gambar portfolio below-the-fold
- [ ] Gunakan responsive `sizes` agar mobile tidak download asset desktop
- [ ] Gunakan nama file deskriptif & alt text natural (spesifik, bukan "tattoo bali tattoo bali best tattoo")
- [ ] Alt text harus deskriptif untuk aksesibilitas, bukan tempat keyword stuffing

### 9. Sitemap & Robots.txt

- [ ] Generate sitemap hanya berisi canonical, indexable URLs (returning 200)
- [ ] Exclude: www URLs, redirecting URLs, test pages, admin paths, empty archives
- [ ] Gunakan `lastModified` yang akurat (hanya ketika konten benar-benar berubah)
- [ ] `robots.ts`: Allow `/`, Disallow `/admin/`, `/api/`, `/preview/`
- [ ] Sitemap URL: `https://goldenyellowtattoo.com/sitemap.xml`
- [ ] Submit sitemap ke Google Search Console domain property

### 10. Internal Linking Architecture

- [ ] Tambahkan internal links di dalam paragraf, cards, artist profiles, FAQs (bukan hanya footer)
- [ ] Ikuti recommended topic flow:
  - Homepage → `/tattoo-bali` (anchor: "custom tattoo studio in Bali")
  - Homepage → `/artists` (anchor: "meet our Bali tattoo artists")
  - Tattoo Bali → `/fine-line-tattoo-bali` (anchor: "fine line tattoo in Bali")
  - Fine Line → `/artists/[artist]` (anchor: "fine line tattoo artist")
  - Realism → `/portfolio/realism` (anchor: "realism tattoo portfolio")
  - Tattoo Seminyak → `/contact` (anchor: "studio location and opening hours")
  - Tattoo Canggu → `/booking` (anchor: "book a tattoo consultation")
  - Process → aftercare content
  - Pricing → `/booking` (anchor: "request a tattoo quote")
- [ ] Gunakan anchor text deskriptif natural — hindari "Click here" berulang

### 11. Content & Keyword Strategy (Month 2)

- [ ] Buat 8 artikel pertama:
  1. [ ] How Much Does a Tattoo Cost in Bali?
  2. [ ] Fine Line Tattoo Bali: What to Expect Before Booking
  3. [ ] Tattoo Aftercare in Bali's Tropical Climate
  4. [ ] Can You Swim or Surf After Getting a Tattoo?
  5. [ ] How to Choose the Right Tattoo Artist in Bali
  6. [ ] First Tattoo Guide for Travelers Visiting Bali
  7. [ ] Cover-Up Tattoos in Bali: What Can Be Fixed?
  8. [ ] Seminyak vs Canggu: Where Should You Book Your Tattoo?
- [ ] Kualitas artikel: foto studio asli, kutipan artist, jawab pertanyaan di awal, daftar isi (untuk long guides), internal links, author & reviewed-by info
- [ ] Update dates hanya ketika konten benar-benar direview

### 12. Core Web Vitals & Next.js Performance (Week 3-5)

- [ ] Target: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (75th percentile)
- [ ] Keep root layout & navigasi server-rendered
- [ ] Kurangi client components hanya ke bagian interaktif
- [ ] Dynamic import untuk heavy gallery/lightbox modules (`ssr: false`)
- [ ] Defer Google review widgets, maps, chat, social embeds (setelah core content)
- [ ] Optimasi font dengan `next/font` dan limited weights
- [ ] Gunakan route-level caching & revalidation
- [ ] Paginate atau virtualize galeri sangat besar, tapi keep server-rendered initial page
- [ ] Monitor real-user data di Search Console, bukan hanya Lighthouse

### 13. Status Code & Crawl Hygiene

- [ ] Halaman dihapus dengan pengganti → 301 ke halaman terdekat
- [ ] Halaman dihapus tanpa pengganti → 404 atau 410
- [ ] Halaman temporarily unavailable → 503 dengan `Retry-After`
- [ ] Route kosong/unfinished → noindex sementara atau hapus dari navigasi
- [ ] Filtered portfolio URL tanpa konten unik → canonical ke main category atau block indexing

---

## 🟢 PRIORITAS P3 — FASE KEEMPAT (Bulan 3)

### 14. Backlinks, Citations & Authority (Month 3)

- [ ] Outreach ke Bali travel & lifestyle guides
- [ ] Hotel, hostel, villa, concierge, wedding-vendor resources
- [ ] Local event atau art publications
- [ ] Tattoo artist interviews & portfolio features
- [ ] Guest collaborations dengan fotografer, fashion brands, musisi
- [ ] Tattoo conventions & guest-artist announcements
- [ ] Direktori tattoo Indonesia & internasional dengan editorial standards
- [ ] Buat linkable assets:
  - [ ] High-quality guide to tattoo aftercare in tropical climates
  - [ ] Visual guide comparing tattoo styles
  - [ ] Bali tattoo planning checklist for travelers
  - [ ] Original artist interview series
  - [ ] Before-and-after cover-up case studies
  - [ ] Downloadable tattoo preparation & aftercare card
- [ ] **HINDARI**: paid link farms, automated blog-comment links, sitewide footer-link exchanges, bulk high-DA links, fake reviews

### 15. Analytics, Events & KPI Tracking

- [ ] Setup Google Search Console domain property
- [ ] Setup Google Analytics 4
- [ ] Setup Google Tag Manager (jika diperlukan)
- [ ] Setup GA4 conversion events:
  - [ ] `click_whatsapp` — User membuka WhatsApp ✅ key event
  - [ ] `click_call` — User tap nomor telepon ✅ key event
  - [ ] `submit_booking` — Booking request selesai ✅ key event
  - [ ] `submit_contact` — Contact form selesai ✅ key event
  - [ ] `view_artist` — Artist profile dilihat
  - [ ] `view_portfolio_category` — Portfolio category dilihat
  - [ ] `click_directions` — Map/directions dibuka ✅ key event
  - [ ] `view_pricing` — Pricing content dilihat
- [ ] Buat SEO KPI dashboard dengan metrik:
  - [ ] Indexed canonical pages (weekly)
  - [ ] Non-indexed reason categories (weekly)
  - [ ] Impressions for main keyword cluster (weekly/monthly)
  - [ ] Average position by page (monthly)
  - [ ] Organic bookings & WhatsApp clicks (monthly)
  - [ ] Google reviews count (monthly)
  - [ ] Core Web Vitals (monthly)
  - [ ] Referring domains (monthly)

### 16. Google Business Profile — Tindakan Lanjutan

- [ ] Publish short updates tentang artist availability atau karya baru
- [ ] Minta review dari pelanggan setelah sesi selesai (gunakan template pesan yang disarankan)
- [ ] Balas setiap review baru secara natural & spesifik

---

## 📋 YANG TIDAK BOLEH DILAKUKAN

- ❌ Jangan buat puluhan city pages untuk area tanpa lokasi fisik
- ❌ Jangan stuff "tattoo Bali" ke setiap heading & image
- ❌ Jangan beli bulk backlinks atau automated directory links
- ❌ Jangan gunakan meta keywords tag (Google tidak menggunakannya)
- ❌ Jangan publish artikel AI-generated tanpa original studio experience, artist input, real photos, review
- ❌ Jangan publikasikan fake aggregate ratings atau self-created review scores di schema

---

## ⏱️ ROADMAP RINGKASAN

| Fase | Waktu | Fokus | Prioritas |
|------|-------|-------|-----------|
| **Days 1-30: Foundation** | Bulan 1 | Domain consolidation, SSR fix, NAP, metadata rewrite, sitemap/robots, GA4+Search Console, baseline schema | P0 |
| **Days 31-60: Content & Conversion** | Bulan 2 | Artist profiles, portfolio category pages, homepage proof/reviews, pricing & aftercare content, gallery performance | P1-P2 |
| **Days 61-90: Authority & Scale** | Bulan 3 | 4-8 supporting articles, outreach travel/lifestyle publishers, hospitality partnerships, review data & iterasi halaman | P2-P3 |

---

## 🏁 Final Recommended Order of Execution

1. Konfirmasi real business information & final domain
2. Fix redirects, canonicals, sitemap, indexing signals
3. Make every important page fully server-rendered & crawlable
4. Give every page a unique search purpose & metadata
5. Strengthen artists, portfolio, reviews, hygiene, local proof
6. Improve image performance & Core Web Vitals
7. Track booking-related events & Search Console results
8. Publish supporting content based on real customer questions
9. Earn relevant local citations, reviews, partnerships, editorial links