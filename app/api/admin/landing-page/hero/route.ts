import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const HERO_KEY = "landing_hero";

const defaultHero = {
  backgroundType: "video",
  backgroundVideo: "/hero-video.mp4",
  backgroundImage: "/hero-bg.webp",
  label: "MORE THAN INK",
  labelColor: "#ba8426",
  labelFont: "font-serif",
  headingLine1: "TIMELESS ART,",
  headingLine2: "MADE FOR YOU.",
  headingColor: "#F5EFE6",
  headingFont: "font-serif",
  descriptionLine1: "Custom tattoos with meaning, precision, and care.",
  descriptionLine2: "Every piece is unique—just like you.",
  descriptionColor: "#A89F91",
  descriptionFont: "font-sans",
  primaryButtonText: "Book Consultation",
  primaryButtonLink: "/booking",
  secondaryButtonText: "View Portofolio",
  secondaryButtonLink: "/portfolio",
};

export async function GET() {
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: HERO_KEY },
    });

    if (!setting) {
      return NextResponse.json(defaultHero);
    }

    return NextResponse.json({ ...defaultHero, ...JSON.parse(setting.value) });
  } catch (error) {
    console.error("GET landing-page/hero error:", error);
    return NextResponse.json(defaultHero);
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    const merged = { ...defaultHero, ...body };

    await prisma.siteSetting.upsert({
      where: { key: HERO_KEY },
      update: { value: JSON.stringify(merged) },
      create: { key: HERO_KEY, value: JSON.stringify(merged) },
    });

    return NextResponse.json({ success: true, data: merged });
  } catch (error) {
    console.error("PUT landing-page/hero error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan data hero section" },
      { status: 500 }
    );
  }
}