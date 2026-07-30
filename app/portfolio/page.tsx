import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import PortfolioPageClient, {
  portfolioPageDefaults,
  type PageSettings,
  type PortfolioResponse,
} from "./PortfolioPageClient";

export const revalidate = 60;

const getInitialPortfolioPage = unstable_cache(
  async (): Promise<{
    portfolio: PortfolioResponse;
    settings: PageSettings;
  }> => {
    const [items, total, categories, setting] = await Promise.all([
      prisma.portfolioItem.findMany({
        include: {
          artist: { select: { id: true, name: true } },
          portfolioCategory: {
            select: { id: true, name: true, slug: true },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 12,
      }),
      prisma.portfolioItem.count(),
      prisma.portfolioCategory.findMany({
        select: { id: true, name: true, slug: true },
        orderBy: { name: "asc" },
      }),
      prisma.siteSetting.findUnique({
        where: { key: "landing_page_portfolio" },
        select: { value: true },
      }),
    ]);

    let settings = portfolioPageDefaults;
    if (setting?.value) {
      try {
        settings = {
          ...portfolioPageDefaults,
          ...(JSON.parse(setting.value) as Partial<PageSettings>),
        };
      } catch {
        settings = portfolioPageDefaults;
      }
    }

    return {
      portfolio: {
        items: items.map((item) => ({
          ...item,
          createdAt: item.createdAt.toISOString(),
        })),
        total,
        page: 1,
        limit: 12,
        totalPages: Math.ceil(total / 12),
        categories,
      },
      settings,
    };
  },
  ["public-portfolio-page-v1"],
  { revalidate: 60 },
);

export default async function PortfolioPage() {
  try {
    const { portfolio, settings } = await getInitialPortfolioPage();
    return (
      <PortfolioPageClient
        initialData={portfolio}
        initialPageSettings={settings}
      />
    );
  } catch (error) {
    console.error("Failed to prepare initial portfolio page:", error);
    return (
      <PortfolioPageClient
        initialData={{
          items: [],
          total: 0,
          page: 1,
          limit: 12,
          totalPages: 0,
          categories: [],
        }}
        initialPageSettings={portfolioPageDefaults}
      />
    );
  }
}
