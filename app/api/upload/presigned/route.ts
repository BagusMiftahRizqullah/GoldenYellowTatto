"use server";

import { NextRequest, NextResponse } from "next/server";
import { ensureBucket, minioClient, BUCKET_NAME } from "@/lib/minio";
import { getSession } from "@/lib/auth";
import crypto from "crypto";

// Daftar MIME type yang diizinkan untuk upload via presigned URL
const ALLOWED_UPLOAD_TYPES = new Set([
  // Image
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml",
  "image/heic",
  "image/heif",
  // Video
  "video/mp4",
  "video/webm",
  "video/ogg",
]);

export async function POST(req: NextRequest) {
  try {
    // Hanya admin yang login yang boleh generate presigned URL
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { fileName, contentType, prefix = "booking/" } = body;

    if (!fileName) {
      return NextResponse.json(
        { error: "fileName is required" },
        { status: 400 }
      );
    }

    // Validasi contentType wajib ada dan harus dalam daftar yang diizinkan
    if (!contentType || !ALLOWED_UPLOAD_TYPES.has(contentType)) {
      return NextResponse.json(
        {
          error: `Unsupported file type: ${contentType || "unknown"}. Use JPEG, PNG, GIF, WebP, SVG, HEIC, MP4, WebM, or OGG`,
        },
        { status: 400 }
      );
    }

    await ensureBucket();

    const ext = fileName.split(".").pop() || "jpg";
    const objectName = `${prefix}${Date.now()}-${crypto.randomBytes(8).toString("hex")}.${ext}`;

    // Generate presigned URL untuk PUT (upload)
    const presignedUrl = await minioClient.presignedPutObject(
      BUCKET_NAME,
      objectName,
      300 // 5 menit expiry
    );

    // Kembalikan path proxy publik, bukan URL host MinIO. URL MinIO mentah
    // membocorkan endpoint storage ke client dan — kalau ikut tersimpan di
    // database — berhenti bekerja begitu bucket policy atau host berubah.
    const publicUrl = `/api/media/proxy/${objectName
      .split("/")
      .map((seg) => encodeURIComponent(seg))
      .join("/")}`;

    return NextResponse.json({
      presignedUrl,
      publicUrl,
      objectName,
    });
  } catch (error) {
    console.error("Presigned URL generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate a presigned URL" },
      { status: 500 }
    );
  }
}
