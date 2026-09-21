import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizeStoredMedia } from "@/lib/media-normalize";
import { getSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const search = searchParams.get("search");

    const where: Record<string, unknown> = {};
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { excerpt: { contains: search, mode: "insensitive" } },
      ];
    }

    const [blogs, total] = await Promise.all([
      prisma.blog.findMany({
        where,
        include: {
          author: { select: { name: true } },
          categories: { include: { blogCategory: true } },
        },
        orderBy: { updatedAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }).catch(() => []),
      prisma.blog.count({ where }),
    ]);

    return NextResponse.json({
      blogs,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Get blogs error:", error);
    return NextResponse.json({ error: "Failed to retrieve blog data" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, slug: rawSlug, excerpt, content, coverImage, published, categoryIds } =
      normalizeStoredMedia(await req.json());
    if (!title || !content) {
      return NextResponse.json({ error: "Title and content are required" }, { status: 400 });
    }

    // Pastikan user dari session masih ada di database
    let authorId = session.id;
    const user = await prisma.user.findUnique({ where: { id: authorId } });
    if (!user) {
      // Fallback: cari user pertama yang tersedia (superadmin/admin)
      const fallbackUser = await prisma.user.findFirst({
        where: { role: { in: ["superadmin", "admin"] } },
        orderBy: { createdAt: "asc" },
      });
      if (!fallbackUser) {
        return NextResponse.json({ error: "No valid author account exists in the database" }, { status: 500 });
      }
      authorId = fallbackUser.id;
    }

    // Auto-generate slug dari title jika tidak dikirim
    const slug =
      rawSlug ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim();

    const existing = await prisma.blog.findUnique({ where: { slug } });
    if (existing) {
      // Addkan random suffix jika slug sudah ada
      const slug2 = slug + "-" + Math.random().toString(36).slice(2, 7);
      return NextResponse.json({
        error: "This slug is already in use; try another one",
        suggestion: slug2,
      }, { status: 409 });
    }

    const blog = await prisma.blog.create({
      data: {
        title, slug, excerpt: excerpt || "", content, coverImage: coverImage || "",
        authorId,
        published: published || false,
        ...(categoryIds && categoryIds.length > 0
          ? { categories: { create: categoryIds.map((blogCategoryId: string) => ({ blogCategoryId })) } }
          : {}),
      },
      include: {
        author: { select: { name: true } },
        categories: { include: { blogCategory: true } },
      },
    });

    return NextResponse.json({ blog }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    const stack = error instanceof Error ? error.stack : "";
    console.error("Create blog error:", message, stack);
    return NextResponse.json({ error: "Failed to create the blog post", detail: message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, ...data } = normalizeStoredMedia(await req.json());
    if (!id) {
      return NextResponse.json({ error: "Blog ID is required" }, { status: 400 });
    }

    const blog = await prisma.blog.update({
      where: { id },
      data,
      include: { author: { select: { name: true } } },
    });

    return NextResponse.json({ blog });
  } catch (error) {
    console.error("Update blog error:", error);
    return NextResponse.json({ error: "Failed to update the blog post" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "Blog ID is required" }, { status: 400 });
    }

    await prisma.blog.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete blog error:", error);
    return NextResponse.json({ error: "Failed to delete the blog post" }, { status: 500 });
  }
}
