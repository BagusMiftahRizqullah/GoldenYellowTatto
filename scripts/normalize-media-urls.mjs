#!/usr/bin/env node
/**
 * Menormalkan URL media lama yang terlanjur tersimpan di database.
 *
 * Latar belakang: sebelumnya panel admin bisa menyimpan URL MinIO mentah
 * (https://<host>/<bucket>/<key>) atau URL presigned yang punya masa berlaku
 * 24 jam. Bentuk presigned berhenti bekerja setelah kedaluwarsa, dan URL
 * mentah membocorkan host storage ke client. Script ini mengubah keduanya
 * menjadi path proxy publik yang stabil: /api/media/proxy/<key>.
 *
 * File booking (bucket privat) sengaja dilewati — file itu hanya boleh
 * dilayani proxy admin yang memeriksa sesi.
 *
 * Pemakaian:
 *   node scripts/normalize-media-urls.mjs            # dry run, tidak menulis
 *   node scripts/normalize-media-urls.mjs --apply    # tulis perubahan
 *
 * Jalankan dengan DATABASE_URL yang menunjuk ke database target, misalnya
 * di server: docker compose exec app node scripts/normalize-media-urls.mjs --apply
 */

import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { PrismaClient } from "@prisma/client";

async function loadEnv() {
  try {
    const raw = await readFile(new URL("../.env", import.meta.url), "utf8");
    for (const line of raw.split("\n")) {
      const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
      if (!match) continue;
      const value = match[2].replace(/^["']|["']$/g, "");
      if (!(match[1] in process.env)) process.env[match[1]] = value;
    }
  } catch {
    // .env opsional kalau variabel sudah ada di environment.
  }
}

const APPLY = process.argv.includes("--apply");

/**
 * Versi normalizer yang berdiri sendiri, sengaja tidak mengimpor
 * lib/media-utils.ts agar script bisa jalan sebagai .mjs tanpa build step.
 * Logikanya harus tetap sama dengan normalizeMediaUrl di sana.
 */
function normalize(value, minioHost) {
  if (!value || typeof value !== "string") return value;

  let objectName = null;

  if (value.startsWith("/api/admin/media/proxy/")) {
    objectName = decodeURIComponent(value.slice("/api/admin/media/proxy/".length));
  } else {
    let parsed;
    try {
      parsed = new URL(value);
    } catch {
      return value; // path relatif / static file lokal
    }
    if (parsed.hostname !== minioHost) return value; // URL eksternal
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (segments.length < 2) return value;
    objectName = segments.slice(1).join("/"); // buang nama bucket
  }

  if (!objectName || objectName.startsWith("booking/")) return value;

  const encoded = objectName
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
  return `/api/media/proxy/${encoded}`;
}

function normalizeDeep(value, minioHost) {
  if (typeof value === "string") return normalize(value, minioHost);
  if (Array.isArray(value)) return value.map((v) => normalizeDeep(v, minioHost));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, normalizeDeep(v, minioHost)])
    );
  }
  return value;
}

// Diekspor supaya paritas logikanya bisa diuji terhadap lib/media-utils.ts.
export { normalize, normalizeDeep };

async function main() {
  await loadEnv();

  const minioHost = process.env.MINIO_ENDPOINT;
  if (!minioHost) {
    console.error("MINIO_ENDPOINT tidak diset — tidak bisa mengenali URL MinIO.");
    process.exit(1);
  }

  const prisma = new PrismaClient();
  let changed = 0;

  const report = (label, before, after) => {
    changed += 1;
    console.log(`  ${label}`);
    console.log(`    - ${before.slice(0, 110)}`);
    console.log(`    + ${after}`);
  };

  try {
    console.log(`Host MinIO: ${minioHost}`);
    console.log(APPLY ? "Mode: APPLY (menulis ke database)\n" : "Mode: DRY RUN\n");

    // ── SiteSetting: section landing page tersimpan sebagai JSON string ──
    console.log("SiteSetting");
    for (const setting of await prisma.siteSetting.findMany()) {
      let parsed;
      try {
        parsed = JSON.parse(setting.value);
      } catch {
        continue; // nilai non-JSON, lewati
      }
      const next = normalizeDeep(parsed, minioHost);
      const nextValue = JSON.stringify(next);
      if (nextValue === setting.value) continue;

      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === "string" && next[k] !== v) report(`${setting.key}.${k}`, v, next[k]);
      }
      if (APPLY) {
        await prisma.siteSetting.update({
          where: { id: setting.id },
          data: { value: nextValue },
        });
      }
    }

    // ── Tabel dengan satu kolom URL media ──
    const tables = [
      { model: "artist", field: "image", label: "Artist.image" },
      { model: "portfolioItem", field: "imageUrl", label: "PortfolioItem.imageUrl" },
      { model: "blog", field: "coverImage", label: "Blog.coverImage" },
      { model: "studioPhoto", field: "imageUrl", label: "StudioPhoto.imageUrl" },
    ];

    for (const { model, field, label } of tables) {
      console.log(`\n${label}`);
      const rows = await prisma[model].findMany({ select: { id: true, [field]: true } });
      for (const row of rows) {
        const before = row[field];
        const after = normalize(before, minioHost);
        if (!after || after === before) continue;
        report(`${label} (${row.id})`, before, after);
        if (APPLY) {
          await prisma[model].update({ where: { id: row.id }, data: { [field]: after } });
        }
      }
    }

    console.log(
      `\n${changed} nilai ${APPLY ? "diperbarui" : "akan diperbarui"}.`
    );
    if (!APPLY && changed > 0) {
      console.log("Jalankan ulang dengan --apply untuk menyimpan perubahan.");
    }
  } finally {
    await prisma.$disconnect();
  }
}

// Hanya jalan saat dieksekusi langsung, bukan saat di-import (mis. untuk tes
// paritas), supaya import tidak diam-diam membuka koneksi database.
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
