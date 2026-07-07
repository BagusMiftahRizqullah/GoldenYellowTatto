import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { uploadToMinio, BUCKET_NAME } from "@/lib/minio";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "File wajib diupload" }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "image/svg+xml",
    ];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Tipe file tidak didukung. Gunakan JPEG, PNG, GIF, WebP, atau SVG" },
        { status: 400 }
      );
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 10MB" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = file.name.split(".").pop() || "png";
    const uniqueName = `blog/${Date.now()}-${crypto.randomBytes(8).toString("hex")}.${ext}`;

    const url = await uploadToMinio(BUCKET_NAME, uniqueName, buffer, file.type);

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
    return NextResponse.json({ error: "Gagal upload gambar" }, { status: 500 });
  }
}