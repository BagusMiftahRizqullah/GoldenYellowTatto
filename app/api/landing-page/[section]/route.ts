import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { landingDefaults as defaultData } from "@/lib/landing-defaults";

export const dynamic = "force-dynamic";

// GET /api/landing-page/[section] — Public API untuk membaca data landing page section
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  try {
    const { section } = await params;

    if (!defaultData[section]) {
      return NextResponse.json(
        { success: false, error: "Section not found" },
        { status: 404 }
      );
    }

    const key = `landing_${section}`;
    const setting = await prisma.siteSetting.findUnique({ where: { key } });

    const data = setting
      ? { ...defaultData[section], ...JSON.parse(setting.value) }
      : defaultData[section];

    // Jika section "artists", ambil data artis dari database
    if (section === "artists") {
      const artists = await prisma.artist.findMany({
        orderBy: { createdAt: "asc" },
      });

      const mappedArtists = artists.map((a) => ({
        ...a,
        photo: a.image,
        role: a.specialty,
      }));

      return NextResponse.json({
        success: true,
        data: { ...data, artists: mappedArtists },
      });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error(`❌ GET landing-page/[section] error:`, error);
    return NextResponse.json(
      { success: false, error: "Failed to retrieve section data" },
      { status: 500 }
    );
  }
}
