import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizeStoredMedia } from "@/lib/media-normalize";
import { getSession } from "@/lib/auth";

// GET single blog by slug
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const blog = await prisma.blog.findUnique({
      where: { slug },
      include: {
        author: { select: { name: true } },
        categories: { include: { blogCategory: true } },
      },
    });

    if (!blog) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 });
    }

    return NextResponse.json(blog);
  } catch (error) {
    console.error("Get blog error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve blog data" },
      { status: 500 }
    );
  }
}

// PUT update blog by slug
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { slug } = await params;
    const data = normalizeStoredMedia(await req.json());

    // Delete slug dari data agar tidak mencoba update slug (immutable)
    const { slug: _, categoryIds, ...updateData } = data;

    // Handle categories update if categoryIds provided
    if (categoryIds !== undefined) {
      // Delete all existing category relations
      await prisma.blogOnCategory.deleteMany({ where: { blogId: (await prisma.blog.findUnique({ where: { slug }, select: { id: true } }))!.id } });
      // Create new ones
      if (categoryIds.length > 0) {
        const blog = await prisma.blog.findUnique({ where: { slug }, select: { id: true } });
        if (blog) {
          await prisma.blogOnCategory.createMany({
            data: categoryIds.map((blogCategoryId: string) => ({ blogId: blog.id, blogCategoryId })),
          });
        }
      }
    }

    const blog = await prisma.blog.update({
      where: { slug },
      data: updateData,
      include: {
        author: { select: { name: true } },
        categories: { include: { blogCategory: true } },
      },
    });

    return NextResponse.json({ blog });
  } catch (error) {
    console.error("Update blog error:", error);
    return NextResponse.json(
      { error: "Failed to update the blog post" },
      { status: 500 }
    );
  }
}

// DELETE blog by slug
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { slug } = await params;
    await prisma.blog.delete({ where: { slug } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete blog error:", error);
    return NextResponse.json(
      { error: "Failed to delete the blog post" },
      { status: 500 }
    );
  }
}
