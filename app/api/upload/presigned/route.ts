"use server";

import { NextRequest, NextResponse } from "next/server";
import { ensureBucket } from "@/lib/minio";
import { minioClient, BUCKET_NAME } from "@/lib/minio";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fileName, contentType, prefix = "booking/" } = body;

    if (!fileName) {
      return NextResponse.json(
        { error: "fileName wajib diisi" },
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

    // Build public URL untuk dikembalikan
    const publicUrl = buildPresignedPublicUrl(objectName);

    return NextResponse.json({
      presignedUrl,
      publicUrl,
      objectName,
    });
  } catch (error) {
    console.error("Presigned URL generation error:", error);
    return NextResponse.json(
      { error: "Gagal generate presigned URL" },
      { status: 500 }
    );
  }
}

function buildPresignedPublicUrl(objectName: string): string {
  const isSsl = process.env.MINIO_USE_SSL === "true";
  const endpoint = process.env.MINIO_ENDPOINT || "localhost";
  const port = process.env.MINIO_PORT || "9000";
  const protocol = isSsl ? "https" : "http";

  const isStandardPort =
    (isSsl && port === "443") || (!isSsl && port === "80");
  if (isStandardPort) {
    return `${protocol}://${endpoint}/${BUCKET_NAME}/${objectName}`;
  }
  return `${protocol}://${endpoint}:${port}/${BUCKET_NAME}/${objectName}`;
}