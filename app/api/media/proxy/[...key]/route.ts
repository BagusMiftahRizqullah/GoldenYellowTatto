import { NextRequest, NextResponse } from "next/server";
import * as Minio from "minio";
import sharp from "sharp";

const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT!,
  port: parseInt(process.env.MINIO_PORT!),
  useSSL: process.env.MINIO_USE_SSL === "true",
  accessKey: process.env.MINIO_ACCESS_KEY!,
  secretKey: process.env.MINIO_SECRET_KEY!,
});

const BUCKET_NAME = process.env.MINIO_BUCKET!;

// Cache in-memory sederhana untuk blur placeholder (max 500 entries)
const blurCache = new Map<string, { data: string; ts: number }>();
const BLUR_CACHE_MAX = 500;
const BLUR_CACHE_TTL = 24 * 60 * 60 * 1000; // 24 jam

/**
 * GET /api/media/proxy/{...key}
 *
 * PUBLIC proxy endpoint untuk mengambil file dari MinIO.
 * Tidak memerlukan autentikasi — digunakan oleh page publik.
 *
 * Query params:
 *   ?w=...     → resize width (height auto)
 *   ?f=avif    → konversi ke format AVIF
 *   ?q=...     → kualitas (1-100, default 80)
 *   ?blur=...  → menghasilkan placeholder blur (nilai = radius blur, misal 12)
 *
 * Contoh: /api/media/proxy/portfolio/img.webp?w=400&f=avif&q=75
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ key: string[] }> }
) {
  try {
    const { key } = await params;
    const objectKey = key.join("/");

    // Validasi key untuk mencegah traversal
    if (
      objectKey.includes("..") ||
      objectKey.startsWith("/") ||
      objectKey.startsWith("\\")
    ) {
      return NextResponse.json({ error: "Invalid key" }, { status: 400 });
    }

    // Baca query params
    const { searchParams } = new URL(req.url);
    const width = searchParams.get("w");
    const format = searchParams.get("f");
    const quality = parseInt(searchParams.get("q") || "80", 10);
    const blurRadius = searchParams.get("blur");

    const stream = await minioClient.getObject(BUCKET_NAME, objectKey);

    const chunks: Buffer[] = [];
    for await (const chunk of stream) {
      chunks.push(Buffer.from(chunk));
    }
    let buffer = Buffer.concat(chunks);

    // Jika ada parameter optimasi, gunakan sharp
    if (width || format || blurRadius) {
      const sharpInstance = sharp(buffer);

      // Resize jika width diberikan
      if (width) {
        const w = parseInt(width, 10);
        if (w > 0 && w <= 3840) {
          sharpInstance.resize(w, undefined, {
            fit: "inside",
            withoutEnlargement: true,
          });
        }
      }

      // Blur placeholder
      if (blurRadius) {
        const radius = parseInt(blurRadius, 10);
        if (radius > 0 && radius <= 30) {
          // Resize ke tiny dulu untuk performa, lalu blur
          sharpInstance.resize(16, undefined, {
            fit: "inside",
            withoutEnlargement: true,
          });
          sharpInstance.blur(radius);
          // Konversi ke PNG untuk output blur
          buffer = await sharpInstance.png({ quality: 30 }).toBuffer();
          return new NextResponse(buffer, {
            headers: {
              "Content-Type": "image/png",
              "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
              "Content-Length": String(buffer.length),
            },
          });
        }
      }

      // Konversi format ke AVIF jika diminta
      if (format === "avif") {
        buffer = await sharpInstance
          .avif({ quality: Math.min(quality, 90) })
          .toBuffer();
        const resp = new NextResponse(buffer, {
          headers: {
            "Content-Type": "image/avif",
            "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
            "Content-Length": String(buffer.length),
          },
        });
        return resp;
      }

      // WebP sebagai default optimasi
      buffer = await sharpInstance
        .webp({ quality: Math.min(quality, 90) })
        .toBuffer();
      return new NextResponse(buffer, {
        headers: {
          "Content-Type": "image/webp",
          "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
          "Content-Length": String(buffer.length),
        },
      });
    }

    // Tanpa optimasi — return original
    const ext = objectKey.split(".").pop()?.toLowerCase() || "jpg";
    const contentTypeMap: Record<string, string> = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      gif: "image/gif",
      webp: "image/webp",
      avif: "image/avif",
      svg: "image/svg+xml",
      pdf: "application/pdf",
      mp4: "video/mp4",
      webm: "video/webm",
      ogg: "video/ogg",
    };
    const contentType = contentTypeMap[ext] || "application/octet-stream";

    // Safari and other browsers commonly request MP4 files using byte ranges.
    // Returning 206 keeps playback, seeking, and looping reliable via this proxy.
    if (contentType.startsWith("video/")) {
      const range = req.headers.get("range");
      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
        if (!match) {
          return new NextResponse(null, {
            status: 416,
            headers: { "Content-Range": `bytes */${buffer.length}` },
          });
        }

        if (!match[1] && !match[2]) {
          return new NextResponse(null, {
            status: 416,
            headers: { "Content-Range": `bytes */${buffer.length}` },
          });
        }

        const isSuffixRange = !match[1] && Boolean(match[2]);
        const suffixLength = isSuffixRange ? Number(match[2]) : 0;
        const start = isSuffixRange
          ? Math.max(buffer.length - suffixLength, 0)
          : Number(match[1]);
        const requestedEnd = isSuffixRange
          ? buffer.length - 1
          : match[2]
            ? Number(match[2])
            : buffer.length - 1;
        const end = Math.min(requestedEnd, buffer.length - 1);

        if (start < 0 || start >= buffer.length || end < start) {
          return new NextResponse(null, {
            status: 416,
            headers: { "Content-Range": `bytes */${buffer.length}` },
          });
        }

        const partial = buffer.subarray(start, end + 1);
        return new NextResponse(partial, {
          status: 206,
          headers: {
            "Content-Type": contentType,
            "Accept-Ranges": "bytes",
            "Content-Range": `bytes ${start}-${end}/${buffer.length}`,
            "Content-Length": String(partial.length),
            "Cache-Control":
              "public, max-age=31536000, s-maxage=31536000, immutable",
          },
        });
      }
    }

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": contentType,
        ...(contentType.startsWith("video/") ? { "Accept-Ranges": "bytes" } : {}),
        "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
        "Content-Length": String(buffer.length),
      },
    });
  } catch (error) {
    console.error("Public media proxy error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve media" },
      { status: 500 }
    );
  }
}
