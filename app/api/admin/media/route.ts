import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { listMediaObjectsPaginated, deleteFromMinio } from "@/lib/minio";
import { toPublicProxyUrl } from "@/lib/media-utils";

/**
 * GET /api/admin/media?prefix=blog/&page=1&pageSize=20
 * List semua object di Minio bucket dengan prefix tertentu (dengan pagination).
 */
export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const prefix = searchParams.get("prefix") || "blog/";
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "20");

    const result = await listMediaObjectsPaginated(prefix, page, pageSize);
    const items = result.items.map((item) => ({
      objectName: item.name,
      url: toPublicProxyUrl(item.url) ?? item.url,
      size: item.size,
      lastModified: item.lastModified,
    }));

    return NextResponse.json({
      items,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    });
  } catch (error) {
    console.error("List media error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve the media list" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/media?objectName=blog/xxx.webp
 * Delete satu object dari Minio.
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
        { error: "objectName is required" },
        { status: 400 }
      );
    }

    await deleteFromMinio(objectName);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete media error:", error);
    return NextResponse.json(
      { error: "Failed to delete media" },
      { status: 500 }
    );
  }
}
