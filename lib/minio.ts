import { Client } from "minio";
export { extractObjectName, toProxyUrl } from "./media-utils";

const minioClient = new Client({
  endPoint: process.env.MINIO_ENDPOINT!,
  port: parseInt(process.env.MINIO_PORT!),
  useSSL: process.env.MINIO_USE_SSL === "true",
  accessKey: process.env.MINIO_ACCESS_KEY!,
  secretKey: process.env.MINIO_SECRET_KEY!,
});

const BUCKET_NAME = process.env.MINIO_BUCKET!;
const PRIVATE_BUCKET_NAME =
  process.env.MINIO_PRIVATE_BUCKET || `${BUCKET_NAME}-private`;

export async function ensureBucket() {
  const exists = await minioClient.bucketExists(BUCKET_NAME);
  if (!exists) {
    await minioClient.makeBucket(BUCKET_NAME, "us-east-1");
    const policy = {
      Version: "2012-10-17",
      Statement: [
        {
          Effect: "Allow",
          Principal: { AWS: ["*"] },
          Action: ["s3:GetObject"],
          Resource: [`arn:aws:s3:::${BUCKET_NAME}/*`],
        },
      ],
    };
    await minioClient.setBucketPolicy(BUCKET_NAME, JSON.stringify(policy));
  }
  return BUCKET_NAME;
}

/**
 * Bucket privat untuk dokumen customer seperti referensi booking dan bukti DP.
 * Tidak memasang public-read policy; file hanya dibaca lewat proxy admin.
 */
export async function ensurePrivateBucket() {
  const exists = await minioClient.bucketExists(PRIVATE_BUCKET_NAME);
  if (!exists) {
    await minioClient.makeBucket(PRIVATE_BUCKET_NAME, "us-east-1");
  }
  return PRIVATE_BUCKET_NAME;
}

export async function uploadToMinio(
  bucket: string,
  objectName: string,
  buffer: Buffer,
  contentType: string
): Promise<string> {
  await ensureBucket();
  await minioClient.putObject(bucket, objectName, buffer, buffer.length, {
    "Content-Type": contentType,
  });

  // Gunakan presigned URL agar konsisten dengan listMediaObjects
  // dan menghindari masalah akses public URL setelah upload
  return getPresignedUrl(bucket, objectName, 86400);
}

export function buildPublicUrl(bucket: string, objectName: string): string {
  const isSsl = process.env.MINIO_USE_SSL === "true";
  const endpoint = process.env.MINIO_ENDPOINT!;
  const port = process.env.MINIO_PORT!;
  const protocol = isSsl ? "https" : "http";

  const isStandardPort =
    (isSsl && port === "443") || (!isSsl && port === "80");
  if (isStandardPort) {
    return `${protocol}://${endpoint}/${bucket}/${objectName}`;
  }
  return `${protocol}://${endpoint}:${port}/${bucket}/${objectName}`;
}

export async function getPresignedUrl(
  bucket: string,
  objectName: string,
  expirySeconds: number = 3600
): Promise<string> {
  // Minio client v7+ returns Promise directly
  return minioClient.presignedGetObject(
    bucket,
    objectName,
    expirySeconds
  );
}

export async function deleteFromMinio(
  objectName: string
): Promise<void> {
  await minioClient.removeObject(BUCKET_NAME, objectName);
}

export async function listMediaObjects(
  prefix: string,
  maxKeys: number = 50
): Promise<{ name: string; url: string; size: number; lastModified: Date }[]> {
  const result = await listMediaObjectsPaginated(prefix, 1, maxKeys);
  return result.items;
}

export interface PaginatedMediaResult {
  items: { name: string; url: string; size: number; lastModified: Date }[];
  total: number;
  page: number;
  totalPages: number;
}

/**
 * List media objects dengan pagination.
 * Karena Minio listObjects tidak mendukung offset, kita ambil semua object
 * dulu (max 1000), lalu paginate manual di sisi server.
 */
export async function listMediaObjectsPaginated(
  prefix: string,
  page: number = 1,
  pageSize: number = 20
): Promise<PaginatedMediaResult> {
  await ensureBucket();
  const rawObjects: { name: string; size: number; lastModified: Date }[] = [];
  const maxFetch = 1000; // Batas aman, cukup untuk kebanyakan kasus
  const stream = minioClient.listObjects(BUCKET_NAME, prefix, true);

  await new Promise<void>((resolve, reject) => {
    stream.on("data", (obj) => {
      if (obj.name && rawObjects.length < maxFetch) {
        rawObjects.push({
          name: obj.name,
          size: obj.size || 0,
          lastModified: obj.lastModified || new Date(),
        });
      }
    });
    stream.on("end", () => resolve());
    stream.on("error", (err) => reject(err));
  });

  // Urutkan descending berdasarkan lastModified (terbaru di atas)
  rawObjects.sort((a, b) => b.lastModified.getTime() - a.lastModified.getTime());

  const total = rawObjects.length;
  const totalPages = Math.ceil(total / pageSize) || 1;
  const safePage = Math.min(page, totalPages);
  const skip = (safePage - 1) * pageSize;
  const paged = rawObjects.slice(skip, skip + pageSize);

  // Generate presigned URLs in parallel (hanya untuk halaman yang diminta)
  const items = await Promise.all(
    paged.map(async (obj) => ({
      name: obj.name,
      url: await getPresignedUrl(BUCKET_NAME, obj.name, 86400),
      size: obj.size,
      lastModified: obj.lastModified,
    }))
  );

  return { items, total, page: safePage, totalPages };
}

export { minioClient, BUCKET_NAME, PRIVATE_BUCKET_NAME };
