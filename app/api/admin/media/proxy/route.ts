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
 * GET /api/admin/media/proxy?key=objectName
 *
 * Proxy endpoint untuk mengambil file dari MinIO dan meneruskannya ke browser.
 * Diperlukan karena URL MinIO langsung tidak bisa diakses publik.
 *
 * Path yang didukung:
 * - ?key={objectName} — name object langsung (contoh: "ref-uuid.jpg")
 *
 * Endpoint ini memerlukan autentikasi admin.
 * Return: binary file dengan Content-Type yang sesuai.
 */
export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const key = searchParams.get("key");

    if (!key) {
      return NextResponse.json(
        { error: "The 'key' parameter is required" },
        { status: 400 }
      );
    }

    // Validasi key untuk mencegah traversal
    if (key.includes("..") || key.startsWith("/") || key.startsWith("\\")) {
      return NextResponse.json(
        { error: "Invalid key" },
        { status: 400 }
      );
    }

    // Tentukan content type berdasarkan ekstensi
    const ext = key.split(".").pop()?.toLowerCase() || "jpg";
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

    // Ambil object dari MinIO sebagai stream
    const isPrivateBookingFile = key.startsWith("booking/");
    const bucket = isPrivateBookingFile ? PRIVATE_BUCKET_NAME : BUCKET_NAME;
    const stream = await minioClient.getObject(bucket, key);

    // Baca stream ke buffer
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
