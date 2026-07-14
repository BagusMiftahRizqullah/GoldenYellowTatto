import { NextRequest, NextResponse } from "next/server";
import * as Minio from "minio";

const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT || "localhost",
  port: parseInt(process.env.MINIO_PORT || "9000"),
  useSSL: process.env.MINIO_USE_SSL === "true",
  accessKey: process.env.MINIO_ACCESS_KEY || "minioadmin",
  secretKey: process.env.MINIO_SECRET_KEY || "minioadmin",
});

const BUCKET_NAME = process.env.MINIO_BUCKET || "goldenyellowtattoo";

/**
 * GET /api/media/proxy/{...key}
 *
 * PUBLIC proxy endpoint untuk mengambil file dari MinIO.
 * Tidak memerlukan autentikasi — digunakan oleh halaman publik
 * seperti /studio, /portfolio, /about, dll.
 *
 * Contoh: /api/media/proxy/portfolio/1783829007840-2e8310f918014512.webp
 * Resolve ke object key: "portfolio/1783829007840-2e8310f918014512.webp"
 */
export async function GET(
  _req: NextRequest,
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

    // Tentukan content type berdasarkan ekstensi
    const ext = objectKey.split(".").pop()?.toLowerCase() || "jpg";
    const contentTypeMap: Record<string, string> = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      gif: "image/gif",
      webp: "image/webp",
      svg: "image/svg+xml",
      pdf: "application/pdf",
      mp4: "video/mp4",
      webm: "video/webm",
      ogg: "video/ogg",
    };
    const contentType = contentTypeMap[ext] || "application/octet-stream";

    const stream = await minioClient.getObject(BUCKET_NAME, objectKey);

    const chunks: Buffer[] = [];
    for await (const chunk of stream) {
      chunks.push(Buffer.from(chunk));
    }
    const buffer = Buffer.concat(chunks);

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Length": String(buffer.length),
      },
    });
  } catch (error) {
    console.error("Public media proxy error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil media" },
      { status: 500 }
    );
  }
}