import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toPublicProxyUrl } from "@/lib/media-utils";

/**
 * Mengganti semua URL gambar (src) di dalam konten HTML
 * dengan proxy URL publik (/api/media/proxy/...).
 */
function convertContentImageUrls(html: string): string {
  if (!html) return html;
  return html.replace(
    /<img[^>]+src="([^"]*)"([^>]*)>/g,
    (match, src, rest) => {
      const proxyUrl = toPublicProxyUrl(src);
      if (proxyUrl) {
        return `<img src="${proxyUrl}"${rest}>`;
      }
      return match;
    }
  );
}

/**
 * GET /api/blogs/[slug] — Public blog detail.
 * Hanya mengembalikan blog yang published=true.
 * Semua URL gambar (coverImage dan di dalam content) dikonversi
 * ke proxy URL publik agar bisa diakses dari frontend.
 */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const blog = await prisma.blog.findFirst({
      where: { slug, published: true },
      include: {
        author: { select: { name: true } },
        categories: { include: { blogCategory: true } },
      },
    });

    if (!blog) {
      return NextResponse.json(
        { error: "Blog tidak ditemukan" },
        { status: 404 }
      );
    }

    // Konversi coverImage ke proxy URL publik
    const coverImage = toPublicProxyUrl(blog.coverImage);

    // Konversi URL gambar di dalam konten HTML ke proxy publik
    const content = convertContentImageUrls(blog.content);

    return NextResponse.json({
      ...blog,
      coverImage,
      content,
    });
  } catch (error) {
    console.error("Get public blog error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data blog" },
      { status: 500 }
    );
  }
}
