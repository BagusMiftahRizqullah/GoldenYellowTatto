import { NextRequest, NextResponse } from "next/server";
import { Readable } from "node:stream";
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

const VIDEO_CACHE_CONTROL =
  "public, max-age=31536000, s-maxage=31536000, immutable";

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
  mov: "video/quicktime",
};

/** Ubah stream Node milik MinIO menjadi ReadableStream web untuk NextResponse. */
function toWebStream(stream: Readable): ReadableStream<Uint8Array> {
  return Readable.toWeb(stream) as unknown as ReadableStream<Uint8Array>;
}

/** Baca habis stream MinIO menjadi Buffer (hanya dipakai saat butuh sharp). */
async function streamToBuffer(stream: Readable) {
  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

/**
 * Layani video dengan streaming langsung dari MinIO.
 *
 * Penting: jangan pernah memuat seluruh file ke memori. Sebelumnya setiap
 * request (termasuk request range kecil dari browser) menunggu seluruh video
 * terunduh dari MinIO lebih dulu, sehingga TTFB ikut sebesar ukuran file.
 */
async function serveVideo(
  req: NextRequest,
  objectKey: string,
  contentType: string
) {
  const stat = await minioClient.statObject(BUCKET_NAME, objectKey);
  const totalSize = stat.size;
  const range = req.headers.get("range");

  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    const invalidRange = () =>
      new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${totalSize}` },
      });

    if (!match || (!match[1] && !match[2])) return invalidRange();

    const isSuffixRange = !match[1] && Boolean(match[2]);
    const start = isSuffixRange
      ? Math.max(totalSize - Number(match[2]), 0)
      : Number(match[1]);
    const requestedEnd = isSuffixRange
      ? totalSize - 1
      : match[2]
        ? Number(match[2])
        : totalSize - 1;
    const end = Math.min(requestedEnd, totalSize - 1);

    if (start < 0 || start >= totalSize || end < start) return invalidRange();

    const length = end - start + 1;
    const partial = await minioClient.getPartialObject(
      BUCKET_NAME,
      objectKey,
      start,
      length
    );

    return new NextResponse(toWebStream(partial as unknown as Readable), {
      status: 206,
      headers: {
        "Content-Type": contentType,
        "Accept-Ranges": "bytes",
        "Content-Range": `bytes ${start}-${end}/${totalSize}`,
        "Content-Length": String(length),
        "Cache-Control": VIDEO_CACHE_CONTROL,
      },
    });
  }

  const stream = await minioClient.getObject(BUCKET_NAME, objectKey);
  return new NextResponse(toWebStream(stream as unknown as Readable), {
    headers: {
      "Content-Type": contentType,
      "Accept-Ranges": "bytes",
      "Content-Length": String(totalSize),
      "Cache-Control": VIDEO_CACHE_CONTROL,
      ...(stat.etag ? { ETag: `"${stat.etag.replace(/"/g, "")}"` } : {}),
    },
  });
}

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

    const ext = objectKey.split(".").pop()?.toLowerCase() || "jpg";
    const contentType = contentTypeMap[ext] || "application/octet-stream";

    // Video dilayani lebih dulu lewat jalur streaming + range request.
    if (contentType.startsWith("video/")) {
      return await serveVideo(req, objectKey, contentType);
    }

    // Baca query params
    const { searchParams } = new URL(req.url);
    const width = searchParams.get("w");
    const format = searchParams.get("f");
    const quality = parseInt(searchParams.get("q") || "80", 10);
    const blurRadius = searchParams.get("blur");

    const stream = await minioClient.getObject(BUCKET_NAME, objectKey);

    // Tanpa parameter optimasi — stream apa adanya tanpa buffering.
    if (!width && !format && !blurRadius) {
      return new NextResponse(toWebStream(stream as unknown as Readable), {
        headers: {
          "Content-Type": contentType,
          "Cache-Control":
            "public, max-age=31536000, s-maxage=31536000, immutable",
        },
      });
    }

    let buffer = await streamToBuffer(stream as unknown as Readable);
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
            "Cache-Control":
              "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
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
      return new NextResponse(buffer, {
        headers: {
          "Content-Type": "image/avif",
          "Cache-Control":
            "public, max-age=31536000, s-maxage=31536000, immutable",
          "Content-Length": String(buffer.length),
        },
      });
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
  } catch (error) {
    console.error("Public media proxy error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve media" },
      { status: 500 }
    );
  }
}
