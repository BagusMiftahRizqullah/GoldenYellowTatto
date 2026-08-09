import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { uploadToMinio, BUCKET_NAME } from "@/lib/minio";
import crypto from "crypto";
import { convertToWebP } from "@/lib/image-converter";
import { toPublicProxyUrl } from "@/lib/media-utils";

const MIME_BY_EXTENSION: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  mp4: "video/mp4",
  webm: "video/webm",
  ogg: "video/ogg",
  ogv: "video/ogg",
};

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "A file must be uploaded" }, { status: 400 });
    }

    // Validate file type
    const allowedImages = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "image/svg+xml",
    ];
    const allowedVideos = ["video/mp4", "video/webm", "video/ogg"];
    const allowedTypes = [...allowedImages, ...allowedVideos];
    const originalExtension = file.name.split(".").pop()?.toLowerCase() || "";
    const inferredType = MIME_BY_EXTENSION[originalExtension];
    const reportedType = file.type.toLowerCase();
    const contentType =
      !reportedType || reportedType === "application/octet-stream"
        ? inferredType
        : reportedType === "application/mp4" || reportedType === "video/x-m4v"
          ? "video/mp4"
          : reportedType;

    if (!contentType || !allowedTypes.includes(contentType)) {
      return NextResponse.json(
        { error: "Unsupported file type. Use JPEG, PNG, GIF, WebP, SVG, MP4, WebM, or OGG" },
        { status: 400 }
      );
    }

    // Validate file size
    const isVideo = allowedVideos.includes(contentType);
    // Hero videos need more room than images; images are compressed after upload.
    const maxSize = isVideo ? 25 * 1024 * 1024 : 20 * 1024 * 1024;
    const sizeLabel = isVideo ? "25MB" : "20MB";
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: `Maximum file size is ${sizeLabel} for ${isVideo ? "video" : "images"}` },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // Konversi ke WebP jika format mendukung (JPEG/PNG)
    const { buffer: convertedBuffer, contentType: convertedType } =
      await convertToWebP(buffer, contentType);

    const ext = convertedType === "image/webp" ? "webp" : originalExtension || "bin";
    const prefix = (formData.get("prefix") as string) || "blog/";
    const uniqueName = `${prefix}${Date.now()}-${crypto.randomBytes(8).toString("hex")}.${ext}`;

    const uploadedUrl = await uploadToMinio(BUCKET_NAME, uniqueName, convertedBuffer, convertedType);
    const url = toPublicProxyUrl(uploadedUrl) ?? uploadedUrl;

    return NextResponse.json(
      {
        url,
        objectName: uniqueName,
        name: uniqueName,
        size: file.size,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Upload media error:", error);
    return NextResponse.json({ error: "Failed to upload the media file" }, { status: 500 });
  }
}
