import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { landingDefaults } from "@/lib/landing-defaults";

/**
 * Data section landing page untuk Server Component.
 *
 * Halaman publik memakai ini untuk mengirim `initialData` ke React Query,
 * sehingga konten sudah ada di HTML pertama: tidak ada fase loading di client,
 * tidak ada pergantian layout saat data tiba, dan crawler melihat konten asli.
 * Hasilnya sama dengan GET /api/landing-page/[section].
 */
const readLandingSection = unstable_cache(
  async (section: string): Promise<Record<string, unknown>> => {
    const defaults = landingDefaults[section] ?? {};
    const setting = await prisma.siteSetting.findUnique({
      where: { key: `landing_${section}` },
      select: { value: true },
    });
    if (!setting) return defaults;
    try {
      return { ...defaults, ...(JSON.parse(setting.value) as Record<string, unknown>) };
    } catch {
      return defaults;
    }
  },
  ["landing-section-v1"],
  { revalidate: 60 },
);

export async function getLandingSection(
  section: string,
): Promise<Record<string, unknown>> {
  try {
    return await readLandingSection(section);
  } catch (error) {
    // Database tidak terjangkau (mis. saat build): pakai default, client
    // akan mengambil ulang lewat React Query.
    console.error(`Failed to prepare landing section "${section}":`, error);
    return landingDefaults[section] ?? {};
  }
}
