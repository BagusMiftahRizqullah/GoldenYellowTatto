import { NextRequest, NextResponse } from "next/server";
import { Client } from "minio";
import crypto from "crypto";
import { convertToWebP } from "@/lib/image-converter";

const minio = new Client({
  endPoint: process.env.MINIO_ENDPOINT || "s3.panel-kameela.web.id",
  port: 443,
  useSSL: true,
  accessKey: process.env.MINIO_ACCESS_KEY || "admin",
  secretKey: process.env.MINIO_SECRET_KEY || "Kameela@tech123",
});
const BUCKET = process.env.MINIO_BUCKET || "goldenyellowtattoo";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json({ error: "File wajib diupload" }, { status: 400 });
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

    const url = `https://${process.env.MINIO_ENDPOINT || "s3.panel-kameela.web.id"}/${BUCKET}/${filename}`;
    return NextResponse.json({ url, filename });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Gagal upload file" }, { status: 500 });
  }
}