import { NextRequest, NextResponse } from "next/server";
import * as Minio from "minio";
import sharp from "sharp";
import toIco from "to-ico";
import { prisma } from "@/lib/prisma";
import { extractObjectName } from "@/lib/media-utils";
import { readFile } from "fs/promises";
import path from "path";

const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT!,
  port: parseInt(process.env.MINIO_PORT!),
  useSSL: process.env.MINIO_USE_SSL === "true",
  accessKey: process.env.MINIO_ACCESS_KEY!,
  secretKey: process.env.MINIO_SECRET_KEY!,
});

const BUCKET_NAME = process.env.MINIO_BUCKET!;

/**
 * GET /api/favicon
 *
 * Endpoint publik untuk mengambil favicon dalam format .ICO (multi-size).
 *
 * Logika:
 * 1. Ambil URL favicon dari SiteSetting (key: "favicon") di database.
 * 2. Jika ada → ambil dari Minio, resize ke 16x16, 32x32, 48x48, konversi ke ICO.
 * 3. Jika tidak ada → fallback ke static file /public/icon.webp, konversi ke ICO.
 *
 * Cache: 7 hari (604800 detik) — favicon jarang berubah.
 */
export async function GET(_req: NextRequest) {
  try {
    let sourceBuffer: Buffer;

    // 1. Cek apakah admin sudah upload favicon custom
    const faviconSetting = await prisma.siteSetting.findUnique({
      where: { key: "favicon" },
    });

    if (faviconSetting?.value) {
      // Admin punya favicon custom di Minio
      const objectName = extractObjectName(faviconSetting.value);
      if (objectName) {
        try {
          const stream = await minioClient.getObject(BUCKET_NAME, objectName);
          const chunks: Buffer[] = [];
          for await (const chunk of stream) {
            chunks.push(Buffer.from(chunk));
          }
          sourceBuffer = Buffer.concat(chunks);
        } catch {
          // Gagal ambil dari Minio, fallback ke static
          sourceBuffer = await readFile(
            path.join(process.cwd(), "public", "icon.webp")
          );
        }
      } else {
        sourceBuffer = await readFile(
          path.join(process.cwd(), "public", "icon.webp")
        );
      }
    } else {
      // 2. Fallback: static file icon.webp
      sourceBuffer = await readFile(
        path.join(process.cwd(), "public", "icon.webp")
      );
    }

    // 3. Konversi ke PNG multi-size untuk ICO (16, 32, 48)
    const sizes = [16, 32, 48];
    const pngBuffers = await Promise.all(
      sizes.map((size) =>
        sharp(sourceBuffer).resize(size, size).png().toBuffer()
      )
    );

    // 4. Konversi PNG buffers ke ICO
    const icoBuffer = await toIco(pngBuffers);

    return new NextResponse(icoBuffer, {
      headers: {
        "Content-Type": "image/x-icon",
        "Cache-Control": "public, max-age=604800, immutable",
        "Content-Length": String(icoBuffer.length),
      },
    });
  } catch (error) {
    console.error("Favicon error:", error);
    return NextResponse.json(
      { error: "Failed to load the favicon" },
      { status: 500 }
    );
  }
}
