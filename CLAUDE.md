# Golden Yellow Tattoo — Project Context

Website fullstack studio tato premium di Seminyak, Bali (Next.js App Router + TypeScript).
Halaman publik (portfolio, artis, blog, booking) plus panel admin di
`/app/adminGoldenYellowTattoo`.

Selalu balas ringkasan pekerjaan dalam Bahasa Indonesia. Komentar kode, dokumentasi, dan
teks UI juga berbahasa Indonesia (kecuali konten SEO publik yang memang berbahasa Inggris,
lihat `lib/seo.ts`).

Aturan lengkap workspace ada di `.clinerules/rules.md` (file lokal, di-gitignore).
Ringkasan yang wajib dipatuhi ada di bawah. Rencana SEO ada di
[`docs/seo-checklist.md`](docs/seo-checklist.md).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · Framer Motion ·
Lucide · Zustand · TanStack React Query · Prisma 6 + PostgreSQL · Minio (S3) ·
JWT (`jose`) + `bcryptjs` · Google Calendar API · Tiptap · Docker.

## Perintah

| Perintah             | Fungsi                              |
| -------------------- | ----------------------------------- |
| `npm run dev`        | Dev server                          |
| `npm run build`      | Build production                    |
| `npm run lint`       | Lint                                |
| `npm run db:migrate` | Prisma migration (DB lokal harus jalan) |
| `npm run db:seed`    | Seed data awal (`prisma/seed.ts`)   |
| `npm run db:reset`   | Reset DB — **hapus semua data**, minta izin dulu |

## Aturan yang tidak boleh dilanggar

- **Tidak ada hardcode** URL, key, secret, atau konfigurasi environment-specific. Semua dari
  `.env` (`process.env.*`; prefix `NEXT_PUBLIC_` hanya bila benar-benar dipakai di client).
  Jangan commit `.env` maupun file kredensial Google (`*.json` service account).
- **Prisma:** semua perubahan skema lewat `npx prisma migrate dev`. Jangan edit migrasi yang
  sudah ada, buat yang baru. `cuid()` untuk ID, `@db.Text` untuk konten panjang, `@@index`
  untuk kolom yang sering di-query.
- **Data fetching** dari API WAJIB lewat React Query (`hooks/useAdminQueries.ts`,
  `hooks/usePublicQueries.ts`); `invalidateQueries` setelah mutasi. Zustand (`stores/`)
  hanya untuk UI state, bukan menyimpan data hasil fetch.
- **Server Components secara default.** `"use client"` hanya bila perlu interaktivitas/state/efek.
- **API** lewat Route Handlers (`app/api/**/route.ts`), respons JSON konsisten
  `{ success: boolean, data?: any, error?: string }`. Semua route admin WAJIB cek token auth.
- **Auth:** `jose` untuk JWT (bukan `jsonwebtoken`), `bcryptjs` untuk hash password.
- **Media:** upload pakai presigned URL Minio; serve lewat `/api/media/proxy/[...key]`,
  jangan expose URL Minio langsung di client.
- **Path alias** `@/*`. Semua file baru `.ts`/`.tsx`.
- **Styling:** Tailwind utility class, hindari inline style. Komponen reusable ke
  `components/ui/`. Ikon dari Lucide.
- **Skeleton loading:** setiap section landing page punya skeleton pasangannya sendiri
  (`components/ui/SectionSkeleton.tsx`), dan setiap halaman publik ber-data dinamis punya
  `loading.tsx` dengan skeleton spesifik halaman itu, urutannya sama persis dengan halaman
  aslinya. Jangan satu skeleton generik. Warna `bg-[#d5cfc9]` (terang) / `bg-[#2a2522]` (gelap)
  dengan `animate-pulse`.
- Dependensi baru yang butuh konfigurasi: dokumentasikan di `.clinerules/rules.md` dan
  variabel env-nya di `.env`.

## Tampilan & SEO

- Token desain di `tailwind.config.js` dan `app/globals.css`: latar `#ede8e1`, teks `#1A1A1A`,
  aksen Golden Yellow `#D4AF37` (hover `#B8962E`), font sans = Inter, serif = Cormorant.
  Jangan tambah hex baru tanpa alasan.
- Halaman publik baru wajib memakai `pageMetadata()` dari `lib/seo.ts` (canonical unik,
  Open Graph) dan terdaftar di `app/sitemap.ts`. Host kanonik: `https://goldenyellowtattoo.com`
  (non-www).
- Untuk pekerjaan UI web gunakan skill `taste-skill` (global) bersama skill project
  `goldenyellow-web-anti-slop`. Kalau bentrok, `CLAUDE.md` ini menang.

## MCP & alat bantu

Dikonfigurasi di `.mcp.json` (lokal, di-gitignore), sama seperti project Melipeer:

- **serena** — navigasi/edit kode berbasis simbol (TypeScript LSP). Config di `.serena/project.yml`.
- **figma-dev-mode** — hanya aktif kalau Figma Desktop berjalan dengan Dev Mode MCP (port 3845).
- **caveman** — kompresi konteks/memori.
- **RTK** — semua perintah shell otomatis dibungkus `rtk` lewat hook global.
