import { NextRequest, NextResponse } from "next/server";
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

/**
 * GET /api/admin/media/proxy/{...key}
 *
 * Path-based proxy untuk mengambil file dari MinIO.
 * Dibuat agar kompatibel dengan next/image (tidak pakai query string).
 *
 * Contoh: /api/admin/media/proxy/portfolio/1783829007840-2e8310f918014512.webp
 * Resolve ke object key: "portfolio/1783829007840-2e8310f918014512.webp"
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
    const contentTypeMap: Record<string, string> = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      gif: "image/gif",
      webp: "image/webp",
      svg: "image/svg+xml",
      pdf: "application/pdf",
    };
    const contentType = contentTypeMap[ext] || "application/octet-stream";

    const isPrivateBookingFile = objectKey.startsWith("booking/");
    const bucket = isPrivateBookingFile ? PRIVATE_BUCKET_NAME : BUCKET_NAME;
    const stream = await minioClient.getObject(bucket, objectKey);

    const chunks: Buffer[] = [];
    for await (const chunk of stream) {
      chunks.push(Buffer.from(chunk));
    }
    const buffer = Buffer.concat(chunks);

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": isPrivateBookingFile
          ? "private, max-age=3600"
          : "public, max-age=31536000, immutable",
        "Content-Length": String(buffer.length),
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
