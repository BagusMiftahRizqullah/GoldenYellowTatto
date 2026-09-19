import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { portfolioCategoryKey, seededShuffle, seededShuffleByCategory } from "@/lib/seeded-shuffle";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const categoryId = searchParams.get("categoryId");
    const seed = searchParams.get("seed");
    // spread=category: acak dengan sebaran kategori (dipakai section Our Work di landing page)
    const spreadByCategory = searchParams.get("spread") === "category";

    const where: Record<string, unknown> = {};
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { category: { contains: search, mode: "insensitive" } },
        { portfolioCategory: { name: { contains: search, mode: "insensitive" } } },
      ];
    }
    if (categoryId) {
      where.categoryId = categoryId;
    } else if (category) {
      where.portfolioCategory = { slug: category };
    }

    const shouldShuffle = Boolean(seed && !search && !category && !categoryId);
    const skip = (page - 1) * limit;
    const [queriedPortfolios, total] = await Promise.all([
      prisma.portfolioItem.findMany({
        where,
        include: {
          artist: { select: { id: true, name: true } },
          portfolioCategory: { select: { id: true, name: true, slug: true } },
        },
        orderBy: { updatedAt: "desc" },
        ...(shouldShuffle ? {} : { skip, take: limit }),
      }),
      prisma.portfolioItem.count({ where }),
    ]);
    const shuffled = !shouldShuffle
      ? queriedPortfolios
      : spreadByCategory
        ? seededShuffleByCategory(queriedPortfolios, (item) => portfolioCategoryKey(item), seed!)
        : seededShuffle(queriedPortfolios, seed!);
    const portfolios = shouldShuffle ? shuffled.slice(skip, skip + limit) : shuffled;

    return NextResponse.json(
      {
        portfolios,
        total,
        page,
        totalPages: Math.ceil(total / limit),
      },
      {
        headers: {
          "Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  } catch (error) {
    console.error("Get portfolios error:", error);
    return NextResponse.json({ error: "Failed to retrieve portfolio data" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, imageUrl, category, categoryId, artistId } = await req.json();

    // Validasi: category (string, backward compat) atau categoryId (relasi baru)
    let finalCategory = category || "";
    let finalCategoryId = categoryId || null;

    if (!title || !imageUrl || (!finalCategory && !finalCategoryId)) {
      return NextResponse.json(
        { error: "Title, imageUrl, and category are required" },
        { status: 400 }
      );
    }

    // Jika categoryId diberikan, cari name categorynya untuk mengisi field `category` (backward compat)
    if (finalCategoryId && !finalCategory) {
      const cat = await prisma.portfolioCategory.findUnique({ where: { id: finalCategoryId } });
      if (!cat) {
        return NextResponse.json({ error: "Category not found" }, { status: 400 });
      }
      finalCategory = cat.name;
    }

    // Jika hanya `category` string yang diberikan (tanpa categoryId), coba cari ID-nya
    if (!finalCategoryId && finalCategory) {
      const cat = await prisma.portfolioCategory.findFirst({ where: { name: finalCategory } });
      if (cat) {
        finalCategoryId = cat.id;
      }
    }

    // Jika artistId tidak dikirim, cari artist pertama
    let finalArtistId = artistId;
    if (!finalArtistId) {
      const artist = await prisma.artist.findFirst({ orderBy: { createdAt: "asc" } });
      if (!artist) {
        return NextResponse.json({ error: "No artists are available" }, { status: 400 });
      }
      finalArtistId = artist.id;
    }

    const portfolio = await prisma.portfolioItem.create({
      data: {
        title,
        imageUrl,
        category: finalCategory,
        categoryId: finalCategoryId,
        artistId: finalArtistId,
      },
      include: {
        artist: { select: { id: true, name: true } },
        portfolioCategory: { select: { id: true, name: true, slug: true } },
      },
    });

    return NextResponse.json({ portfolio }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Create portfolio error:", message);
    return NextResponse.json({ error: "Failed to create the portfolio item", detail: message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, title, imageUrl, category, categoryId, artistId } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "Portfolio ID is required" }, { status: 400 });
    }

    const updateData: Record<string, unknown> = {};
    if (title !== undefined) updateData.title = title;
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl;
    if (category !== undefined) updateData.category = category;
    if (artistId !== undefined) updateData.artistId = artistId;

    // Tangani categoryId: update relasi ke PortfolioCategory
    if (categoryId !== undefined) {
      updateData.categoryId = categoryId || null;
      // Isi field `category` string untuk backward compat
      if (categoryId) {
        const cat = await prisma.portfolioCategory.findUnique({ where: { id: categoryId } });
        if (cat) {
          updateData.category = cat.name;
        }
      }
    }

    const portfolio = await prisma.portfolioItem.update({
      where: { id },
      data: updateData,
      include: {
        artist: { select: { id: true, name: true } },
        portfolioCategory: { select: { id: true, name: true, slug: true } },
      },
    });

    return NextResponse.json({ portfolio });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Update portfolio error:", message);
    return NextResponse.json({ error: "Failed to update the portfolio item", detail: message }, { status: 500 });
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
      return NextResponse.json({ error: "Portfolio ID is required" }, { status: 400 });
    }

    await prisma.portfolioItem.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete portfolio error:", error);
    return NextResponse.json({ error: "Failed to delete the portfolio item" }, { status: 500 });
  }
}
