import { NextRequest, NextResponse } from "next/server";
import { Readable } from "node:stream";
import { getSession } from "@/lib/auth";
import * as Minio from "minio";

const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT!,
  port: parseInt(process.env.MINIO_PORT!),
  useSSL: process.env.MINIO_USE_SSL === "true",
  accessKey: process.env.MINIO_ACCESS_KEY!,
  secretKey: process.env.MINIO_SECRET_KEY!,
});

const BUCKET_NAME = process.env.MINIO_BUCKET!;
const PRIVATE_BUCKET_NAME =
  process.env.MINIO_PRIVATE_BUCKET || `${BUCKET_NAME}-private`;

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
  ogv: "video/ogg",
  mov: "video/quicktime",
};

/** Ubah stream Node milik MinIO menjadi ReadableStream web untuk NextResponse. */
function toWebStream(stream: Readable): ReadableStream<Uint8Array> {
  return Readable.toWeb(stream) as unknown as ReadableStream<Uint8Array>;
}

/**
 * GET /api/admin/media/proxy/{...key}
 *
 * Path-based proxy untuk mengambil file dari MinIO.
 * Dibuat agar kompatibel dengan next/image (tidak pakai query string).
 *
 * Contoh: /api/admin/media/proxy/portfolio/1783829007840-2e8310f918014512.webp
 * Resolve ke object key: "portfolio/1783829007840-2e8310f918014512.webp"
 *
 * Isi file di-stream langsung dari MinIO. Membaca seluruh objek ke memori lebih
 * dulu membuat TTFB ikut sebesar ukuran file dan membuat preview video di media
 * library tidak bisa mulai memutar sebelum seluruh file terunduh.
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ key: string[] }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { key } = await params;
    const objectKey = key.join("/");

    // Validasi key untuk mencegah traversal
    if (objectKey.includes("..") || objectKey.startsWith("/") || objectKey.startsWith("\\")) {
      return NextResponse.json({ error: "Invalid key" }, { status: 400 });
    }

    // Tentukan content type berdasarkan ekstensi
    const ext = objectKey.split(".").pop()?.toLowerCase() || "jpg";
    const contentType = contentTypeMap[ext] || "application/octet-stream";

    const isPrivateBookingFile = objectKey.startsWith("booking/");
    const bucket = isPrivateBookingFile ? PRIVATE_BUCKET_NAME : BUCKET_NAME;
    const cacheControl = isPrivateBookingFile
      ? "private, max-age=3600"
      : "public, max-age=31536000, immutable";

    const stat = await minioClient.statObject(bucket, objectKey);
    const totalSize = stat.size;

    // Range request — dipakai browser untuk memutar dan men-seek video.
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
        bucket,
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
          "Cache-Control": cacheControl,
        },
      });
    }

    const stream = await minioClient.getObject(bucket, objectKey);
    return new NextResponse(toWebStream(stream as unknown as Readable), {
      headers: {
        "Content-Type": contentType,
        "Accept-Ranges": "bytes",
        "Content-Length": String(totalSize),
        "Cache-Control": cacheControl,
        ...(stat.etag ? { ETag: `"${stat.etag.replace(/"/g, "")}"` } : {}),
      },
    });
  } catch (error) {
    console.error("Media proxy error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve media" },
      { status: 500 }
    );
  }
}
