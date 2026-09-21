import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { Client } from "minio";
import crypto from "crypto";
import { convertToWebP } from "@/lib/image-converter";

const minio = new Client({
  endPoint: process.env.MINIO_ENDPOINT!,
  port: parseInt(process.env.MINIO_PORT!),
  useSSL: process.env.MINIO_USE_SSL === "true",
  accessKey: process.env.MINIO_ACCESS_KEY!,
  secretKey: process.env.MINIO_SECRET_KEY!,
});
const BUCKET = process.env.MINIO_BUCKET!;

export async function POST(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json({ error: "A file must be uploaded" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // Konversi ke WebP jika format mendukung (JPEG/PNG)
    const { buffer: convertedBuffer, contentType: convertedType } =
      await convertToWebP(buffer, file.type || "image/png");

    const ext = convertedType === "image/webp" ? "webp" : file.name.split(".").pop() || "png";
    const filename = `site/${crypto.randomUUID()}.${ext}`;

    await minio.putObject(BUCKET, filename, convertedBuffer, convertedBuffer.length, {
      "Content-Type": convertedType,
    });

    const url = `${process.env.MINIO_USE_SSL === "true" ? "https" : "http"}://${process.env.MINIO_ENDPOINT}:${process.env.MINIO_PORT}/${BUCKET}/${filename}`;
    return NextResponse.json({ url, filename });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to upload the file" }, { status: 500 });
  }
}
