"use server";

import crypto from "crypto";
import * as Minio from "minio";

// Konfigurasi MinIO client dari environment variables
const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT!,
  port: 443,
  useSSL: true,
  accessKey: process.env.MINIO_ACCESS_KEY!,
  secretKey: process.env.MINIO_SECRET_KEY!,
});

const BUCKET_NAME = process.env.MINIO_BUCKET!;

/**
 * Upload file ke MinIO bucket.
 * Menerima ArrayBuffer dari client, mengupload ke MinIO,
 * dan mengembalikan URL publik.
 */
export async function uploadFile(
  fileBuffer: ArrayBuffer,
  fileName: string,
  prefix: string = "upload"
): Promise<string> {
  const buffer = Buffer.from(fileBuffer);

  // Generate name file unik
  const ext = fileName.split(".").pop() || "jpg";
  const randomName = `${prefix}-${crypto.randomUUID()}.${ext}`;

  // Pastikan bucket tersedia
  const bucketExists = await minioClient.bucketExists(BUCKET_NAME);
  if (!bucketExists) {
    await minioClient.makeBucket(BUCKET_NAME);
  }

  // Upload ke MinIO
  await minioClient.putObject(BUCKET_NAME, randomName, buffer, buffer.length, {
    "Content-Type": ext === "png" ? "image/png" : "image/jpeg",
  });

  // Return URL publik MinIO
  return `https://${process.env.MINIO_ENDPOINT}/${BUCKET_NAME}/${randomName}`;
}
