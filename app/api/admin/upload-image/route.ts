import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { uploadToMinio, BUCKET_NAME } from "@/lib/minio";
import crypto from "crypto";
import { convertToWebP } from "@/lib/image-converter";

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

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Unsupported file type. Use JPEG, PNG, GIF, WebP, SVG, MP4, WebM, or OGG" },
        { status: 400 }
      );
    }

    // Validate file size
    const isVideo = allowedVideos.includes(file.type);
    // Video: max 2MB. Image: max 20MB (akan dikompresi jadi ≤2MB WebP oleh convertToWebP)
    const maxSize = isVideo ? 2 * 1024 * 1024 : 20 * 1024 * 1024;
    const sizeLabel = isVideo ? "2MB" : "20MB";
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: `Maximum file size is ${sizeLabel} for ${isVideo ? "video" : "images"}` },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // Konversi ke WebP jika format mendukung (JPEG/PNG)
    const { buffer: convertedBuffer, contentType: convertedType } =
      await convertToWebP(buffer, file.type);

    const ext = convertedType === "image/webp" ? "webp" : file.name.split(".").pop() || "png";
    const prefix = (formData.get("prefix") as string) || "blog/";
    const uniqueName = `${prefix}${Date.now()}-${crypto.randomBytes(8).toString("hex")}.${ext}`;

    const url = await uploadToMinio(BUCKET_NAME, uniqueName, convertedBuffer, convertedType);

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
    console.error("Upload image error:", error);
    return NextResponse.json({ error: "Failed to upload the image" }, { status: 500 });
  }
}
