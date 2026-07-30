import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { convertToWebP } from "@/lib/image-converter";
import {
  PRIVATE_BUCKET_NAME,
  ensurePrivateBucket,
  minioClient,
} from "@/lib/minio";
import { checkRateLimit, getClientIP } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_REQUEST_SIZE = MAX_FILE_SIZE + 1024 * 1024;

const PURPOSE_CONFIG = {
  reference: "booking/reference/",
  deposit: "booking/deposit/",
} as const;

type UploadPurpose = keyof typeof PURPOSE_CONFIG;

function isUploadPurpose(value: unknown): value is UploadPurpose {
  return (
    typeof value === "string" &&
    Object.prototype.hasOwnProperty.call(PURPOSE_CONFIG, value)
  );
}

function detectImageType(buffer: Buffer): "image/jpeg" | "image/png" | "image/webp" | null {
  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return "image/jpeg";
  }

  if (
    buffer.length >= 8 &&
    buffer.subarray(0, 8).equals(
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    )
  ) {
    return "image/png";
  }

  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const contentLength = Number(req.headers.get("content-length") || 0);
    if (contentLength > MAX_REQUEST_SIZE) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 10MB" },
        { status: 413 },
      );
    }

    const clientIP = getClientIP(req);
    const rateLimit = checkRateLimit(`booking-upload:${clientIP}`, {
      maxAttempts: 12,
      windowMs: 15 * 60 * 1000,
    });

    if (!rateLimit.allowed) {
      const retryAfter = Math.max(
        1,
        Math.ceil((rateLimit.resetAt - Date.now()) / 1000),
      );
      return NextResponse.json(
        { error: "Terlalu banyak upload. Silakan coba lagi beberapa saat." },
        { status: 429, headers: { "Retry-After": String(retryAfter) } },
      );
    }

    const formData = await req.formData();
    const file = formData.get("file");
    const purpose = formData.get("purpose");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File gambar wajib diupload" },
        { status: 400 },
      );
    }

    if (!isUploadPurpose(purpose)) {
      return NextResponse.json(
        { error: "Tujuan upload tidak valid" },
        { status: 400 },
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 10MB" },
        { status: 413 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const detectedType = detectImageType(buffer);

    if (!detectedType) {
      return NextResponse.json(
        { error: "Format gambar tidak valid. Gunakan JPEG, PNG, atau WebP." },
        { status: 415 },
      );
    }

    const { buffer: convertedBuffer, contentType } = await convertToWebP(
      buffer,
      detectedType,
    );
    const extensionByType: Record<string, string> = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
    };
    const extension = extensionByType[contentType] || "webp";
    const prefix = PURPOSE_CONFIG[purpose];
    const objectName = `${prefix}${Date.now()}-${crypto.randomBytes(12).toString("hex")}.${extension}`;

    await ensurePrivateBucket();
    await minioClient.putObject(
      PRIVATE_BUCKET_NAME,
      objectName,
      convertedBuffer,
      convertedBuffer.length,
      { "Content-Type": contentType },
    );

    const encodedObjectName = objectName
      .split("/")
      .map((segment) => encodeURIComponent(segment))
      .join("/");

    return NextResponse.json(
      {
        success: true,
        data: {
          url: `/api/admin/media/proxy/${encodedObjectName}`,
          objectName,
          purpose,
          size: convertedBuffer.length,
          contentType,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Public booking upload error:", error);
    return NextResponse.json(
      { error: "Gagal mengupload gambar booking" },
      { status: 500 },
    );
  }
}
