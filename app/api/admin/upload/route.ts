import { NextRequest, NextResponse } from "next/server";
import { Client } from "minio";
import crypto from "crypto";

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

    const ext = file.name.split(".").pop() || "png";
    const filename = `site/${crypto.randomUUID()}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    await minio.putObject(BUCKET, filename, buffer, buffer.length, {
      "Content-Type": file.type || "image/png",
    });

    const url = `https://${process.env.MINIO_ENDPOINT || "s3.panel-kameela.web.id"}/${BUCKET}/${filename}`;
    return NextResponse.json({ url, filename });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Gagal upload file" }, { status: 500 });
  }
}