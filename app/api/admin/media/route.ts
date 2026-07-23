import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { listMediaObjects, deleteFromMinio } from "@/lib/minio";

/**
 * GET /api/admin/media?prefix=blog/&max=50
 * List semua object di Minio bucket dengan prefix tertentu.
 */
export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const prefix = searchParams.get("prefix") || "blog/";
    const max = parseInt(searchParams.get("max") || "50");

    const rawItems = await listMediaObjects(prefix, max);
    const items = rawItems.map((item) => ({
      objectName: item.name,
      url: item.url,
      size: item.size,
      lastModified: item.lastModified,
    }));

    return NextResponse.json({ items });
  } catch (error) {
    console.error("List media error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil daftar media" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/media?objectName=blog/xxx.webp
 * Hapus satu object dari Minio.
 */
export async function DELETE(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const objectName = searchParams.get("objectName");

    if (!objectName) {
      return NextResponse.json(
        { error: "objectName wajib diisi" },
        { status: 400 }
      );
    }

    await deleteFromMinio(objectName);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete media error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus media" },
      { status: 500 }
    );
  }
}