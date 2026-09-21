import { prisma } from "@/lib/prisma";
import {
  portfolioCategoryKey,
  seededShuffle,
  seededShuffleByCategory,
} from "@/lib/seeded-shuffle";

export interface PortfolioListResult {
  portfolios: unknown[];
  total: number;
  page: number;
  totalPages: number;
}

export const PORTFOLIO_LIST_CACHE_HEADER =
  "public, max-age=30, s-maxage=60, stale-while-revalidate=300";

/**
 * Query daftar portfolio.
 *
 * Dipakai bersama oleh route admin (butuh sesi) dan route publik
 * /api/portfolio-items, supaya keduanya tidak pernah berbeda perilaku filter,
 * pengurutan, dan pengacakan berbasis seed.
 */
export async function queryPortfolios(
  searchParams: URLSearchParams,
  defaultLimit = 10,
): Promise<PortfolioListResult> {
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || String(defaultLimit));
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

  return {
    portfolios,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
}
