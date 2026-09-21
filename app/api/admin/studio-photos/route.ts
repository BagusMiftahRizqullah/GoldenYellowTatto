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
        { alt: { contains: search, mode: "insensitive" } },
      ];
    }

    const [photos, total] = await Promise.all([
      prisma.studioPhoto.findMany({
        where,
        orderBy: { order: "asc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.studioPhoto.count({ where }),
    ]);

    return NextResponse.json({
      studioPhotos: photos,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Get studio photos error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve studio photo data" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, imageUrl, alt, order } =
      normalizeStoredMedia(await req.json());

    if (!title || !imageUrl) {
      return NextResponse.json(
        { error: "Title and image URL are required" },
        { status: 400 }
      );
    }

    const photo = await prisma.studioPhoto.create({
      data: {
        title,
        imageUrl,
        alt: alt || title,
        order: order ?? 0,
      },
    });

    return NextResponse.json({ photo }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Create studio photo error:", message);
    return NextResponse.json(
      { error: "Failed to create the studio photo", detail: message },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, title, imageUrl, alt, order } =
      normalizeStoredMedia(await req.json());
    if (!id) {
      return NextResponse.json(
        { error: "Photo ID is required" },
        { status: 400 }
      );
    }

    const updateData: Record<string, unknown> = {};
    if (title !== undefined) updateData.title = title;
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl;
    if (alt !== undefined) updateData.alt = alt;
    if (order !== undefined) updateData.order = order;

    const photo = await prisma.studioPhoto.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ photo });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Update studio photo error:", message);
    return NextResponse.json(
      { error: "Failed to update the studio photo", detail: message },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await req.json();
    if (!id) {
      return NextResponse.json(
        { error: "Photo ID is required" },
        { status: 400 }
      );
    }

    await prisma.studioPhoto.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete studio photo error:", error);
    return NextResponse.json(
      { error: "Failed to delete the studio photo" },
      { status: 500 }
    );
  }
}
