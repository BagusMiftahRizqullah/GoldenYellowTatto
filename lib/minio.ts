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
  await ensureBucket();
  const rawObjects: { name: string; size: number; lastModified: Date }[] = [];
  const stream = minioClient.listObjects(BUCKET_NAME, prefix, true);

  await new Promise<void>((resolve, reject) => {
    stream.on("data", (obj) => {
      if (obj.name && rawObjects.length < maxKeys) {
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

  // Generate presigned URLs in parallel
  const items = await Promise.all(
    rawObjects.map(async (obj) => ({
      name: obj.name,
      url: await getPresignedUrl(BUCKET_NAME, obj.name, 86400),
      size: obj.size,
      lastModified: obj.lastModified,
    }))
  );

  // Urutkan descending berdasarkan lastModified (terbaru di atas)
  items.sort((a, b) => b.lastModified.getTime() - a.lastModified.getTime());

  return items;
}

export { minioClient, BUCKET_NAME };
