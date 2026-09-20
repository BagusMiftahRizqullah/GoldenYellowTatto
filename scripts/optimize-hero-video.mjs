#!/usr/bin/env node
/**
 * Optimasi video background hero.
 *
 * Masalah yang dipecahkan: video yang di-upload lewat panel admin masuk ke
 * MinIO apa adanya. Hasil export kamera/editor biasanya menaruh atom `moov`
 * di AKHIR file dan membawa track audio. Browser tidak bisa mulai memutar
 * sebelum `moov` terbaca, jadi ia harus mengunduh hampir seluruh file dulu —
 * inilah penyebab hero terlihat kosong belasan detik.
 *
 * Script ini mengunduh objek asli, meng-encode ulang dengan profil yang sama
 * seperti /public/hero-video.mp4 (720p, tanpa audio, +faststart), lalu meng-
 * upload hasilnya sebagai objek baru. Nilai `backgroundVideo` di panel admin
 * tinggal diarahkan ke path proxy yang dicetak di akhir.
 *
 * Pemakaian:
 *   node scripts/optimize-hero-video.mjs <objectKey>
 *   node scripts/optimize-hero-video.mjs hero/1788120939695-a214cad5f072643d.mp4
 *
 * Opsi:
 *   --width=1280   Lebar target (default 1280)
 *   --crf=28       Kualitas x264, makin besar makin kecil ukurannya (default 28)
 *   --dry-run      Hanya encode ke file lokal, tidak upload
 *
 * Butuh ffmpeg terpasang dan kredensial MINIO_* di .env.
 */

import { spawnSync } from "node:child_process";
import { createWriteStream } from "node:fs";
import { mkdtemp, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";
import { Client } from "minio";

// Muat .env tanpa dependensi tambahan.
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

function parseArgs(argv) {
  const positional = [];
  const flags = { width: 1280, crf: 28, dryRun: false };
  for (const arg of argv) {
    if (arg === "--dry-run") flags.dryRun = true;
    else if (arg.startsWith("--width=")) flags.width = Number(arg.slice(8));
    else if (arg.startsWith("--crf=")) flags.crf = Number(arg.slice(6));
    else positional.push(arg);
  }
  return { objectKey: positional[0], flags };
}

function formatSize(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

async function main() {
  await loadEnv();

  const { objectKey, flags } = parseArgs(process.argv.slice(2));
  if (!objectKey) {
    console.error(
      "Pemakaian: node scripts/optimize-hero-video.mjs <objectKey> [--width=1280] [--crf=28] [--dry-run]"
    );
    process.exit(1);
  }

  if (spawnSync("ffmpeg", ["-version"], { stdio: "ignore" }).status !== 0) {
    console.error("ffmpeg tidak ditemukan. Pasang dulu: brew install ffmpeg");
    process.exit(1);
  }

  const bucket = process.env.MINIO_BUCKET;
  const client = new Client({
    endPoint: process.env.MINIO_ENDPOINT,
    port: parseInt(process.env.MINIO_PORT, 10),
    useSSL: process.env.MINIO_USE_SSL === "true",
    accessKey: process.env.MINIO_ACCESS_KEY,
    secretKey: process.env.MINIO_SECRET_KEY,
  });

  const workDir = await mkdtemp(join(tmpdir(), "hero-video-"));
  const sourcePath = join(workDir, "source.mp4");
  const outputPath = join(workDir, "optimized.mp4");

  try {
    console.log(`Mengunduh ${bucket}/${objectKey} ...`);
    const source = await client.getObject(bucket, objectKey);
    await pipeline(source, createWriteStream(sourcePath));
    const sourceSize = (await stat(sourcePath)).size;
    console.log(`  ukuran asli: ${formatSize(sourceSize)}`);

    console.log("Meng-encode ulang (720p, tanpa audio, +faststart) ...");
    const maxrate = Math.round(flags.width * 0.94); // ~1200k untuk 1280px
    const encode = spawnSync(
      "ffmpeg",
      [
        "-y", "-v", "error",
        "-i", sourcePath,
        "-an",
        "-c:v", "libx264",
        "-profile:v", "high",
        "-preset", "slow",
        "-crf", String(flags.crf),
        "-maxrate", `${maxrate}k`,
        "-bufsize", `${maxrate * 2}k`,
        "-vf", `scale=${flags.width}:-2:flags=lanczos`,
        "-pix_fmt", "yuv420p",
        "-g", "60",
        "-movflags", "+faststart",
        outputPath,
      ],
      { stdio: "inherit" }
    );
    if (encode.status !== 0) throw new Error("ffmpeg gagal meng-encode video");

    const outputSize = (await stat(outputPath)).size;
    const saving = (1 - outputSize / sourceSize) * 100;
    console.log(
      `  ukuran baru: ${formatSize(outputSize)} (hemat ${saving.toFixed(1)}%)`
    );

    if (flags.dryRun) {
      console.log(`\nDry run. Hasil ada di ${outputPath}`);
      return;
    }

    const dir = objectKey.includes("/")
      ? objectKey.slice(0, objectKey.lastIndexOf("/") + 1)
      : "";
    const targetKey = `${dir}${Date.now()}-hero-optimized.mp4`;

    console.log(`Meng-upload ke ${bucket}/${targetKey} ...`);
    await client.fPutObject(bucket, targetKey, outputPath, {
      "Content-Type": "video/mp4",
      "Cache-Control": "public, max-age=31536000, immutable",
    });

    console.log("\nSelesai. Isi field Background Video di panel admin dengan:");
    console.log(`  /api/media/proxy/${targetKey}`);
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
