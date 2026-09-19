---
name: goldenyellow-web-anti-slop
description: Anti-slop untuk UI web Golden Yellow Tattoo (Next.js + Tailwind) — token warna/font repo, skeleton per-section, empat keadaan layar, SEO per halaman, panel admin. Pakai setiap kali membuat atau mengubah halaman/komponen di app/ dan components/. Melengkapi taste-skill, tidak menggantikan CLAUDE.md.
---

# Anti-slop web — Golden Yellow Tattoo

Slop di sini jarang soal gradien ungu. Yang khas: halaman **kelihatan jadi tapi bohong**: tombol
tanpa efek, keadaan kosong berisi teks karangan, skeleton generik yang melompat saat data
datang, halaman baru tanpa canonical/sitemap, warna yang menyimpang dari brand.

**Urutan otoritas:** `CLAUDE.md` repo > skill ini > `taste-skill` (global). Kalau `taste-skill`
menyarankan palet atau font baru, abaikan: brand studio ini sudah ditetapkan.

## 1. Visual: satu sumber kebenaran

- Warna dan font hanya dari `tailwind.config.js` / `app/globals.css`: latar `#ede8e1`
  (`bg-background`), teks `#1A1A1A`, aksen Golden Yellow `#D4AF37` (`bg-primary`, hover
  `#B8962E`), sans = Inter, serif = Cormorant (`font-serif` untuk judul).
- Butuh warna baru? Cek dulu apakah token yang ada cukup. Kalau tidak, berhenti dan tanya,
  jangan sisipkan hex baru diam-diam. (Pengecualian yang sudah ada: `#d5cfc9` / `#2a2522` untuk
  skeleton.)
- Styling lewat class Tailwind. Inline `style` hanya untuk nilai yang dihitung saat render
  (mis. lebar dari data). Animasi lewat Framer Motion atau `animate-*` yang sudah ada di
  `globals.css`.
- Ikon dari Lucide. Jangan emoji sebagai ikon UI.
- Tidak ada teks placeholder (`Lorem ipsum`, `Coming soon`) dan tidak ada angka/testimoni
  karangan. Konten datang dari database (`Artist`, `PortfolioItem`, `Review`, `Faq`, `Blog`,
  `SiteSetting`) atau `prisma/seed.ts`.

## 2. Empat keadaan setiap layar berdata

Setiap halaman/komponen yang mengambil data harus benar di keempat jalur, bukan hanya jalur mulus:

1. **Loading** — skeleton yang meniru layout asli (dimensi, grid, spacing, breakpoint). Satu
   skeleton per section (`HeroSection` → `HeroSectionSkeleton`, di `components/ui/SectionSkeleton.tsx`),
   `loading.tsx` per halaman dengan urutan section sama persis.
2. **Kosong** — pesan jujur ("Belum ada karya di kategori ini"), bukan isi karangan.
3. **Error** — pesan yang bisa ditindaklanjuti + tombol coba lagi (`refetch`), bukan layar putih.
4. **Terisi** — termasuk data ekstrem: nama artis sangat panjang, gambar gagal dimuat, satu item saja.

## 3. Kontrol yang benar-benar bekerja

- Setiap tombol/tautan punya efek nyata: `onClick`/`href` terhubung, keadaan `disabled` +
  indikator saat mutasi berjalan (`isPending`), dan `invalidateQueries` setelah sukses.
- Form (booking, kontak, admin): validasi di client **dan** di route handler; pesan error dari
  server ditampilkan, bukan ditelan.
- Fokus keyboard terlihat, target sentuh minimal ~44px di mobile, `alt` bermakna pada gambar
  portfolio. Cek layout di lebar 360px sebelum menyatakan selesai; ada riwayat perbaikan
  tampilan mobile di repo ini.
- Gambar dan video lewat `/api/media/proxy/...`, bukan URL Minio langsung.

## 4. SEO per halaman publik

- `export const metadata = pageMetadata({ title, description, path })` dari `lib/seo.ts`
  (canonical unik + Open Graph + Twitter). Jangan menulis metadata manual yang menyimpang.
- Daftarkan halaman baru di `app/sitemap.ts`. Satu `<h1>` per halaman, hierarki heading berurutan.
- Data terstruktur lewat `components/JsonLd.tsx`; skema harus cocok dengan isi halaman.
- Host kanonik `https://goldenyellowtattoo.com` (non-www). Checklist lengkap:
  `docs/seo-checklist.md`.

## 5. Panel admin (`app/adminGoldenYellowTattoo`)

- Warna dan gaya konsisten antar halaman admin; komponen admin di `components/admin/`.
- Setiap route `app/api/admin/**` wajib memverifikasi token (`lib/auth.ts`). Jangan pernah
  mengandalkan penyembunyian tombol di UI sebagai pengamanan.
- Aksi destruktif (hapus, reset) minta konfirmasi eksplisit.

## 6. Sebelum menyatakan selesai

- `npm run lint` dan `npx tsc --noEmit` bersih pada file yang disentuh.
- Untuk perubahan tampilan: jalankan `npm run dev`, buka halamannya, cek desktop + 360px, dan
  cek keempat keadaan di bagian 2. Kalau tidak bisa membuka browser, katakan itu terang-terangan
  alih-alih mengklaim tampilannya sudah benar.
