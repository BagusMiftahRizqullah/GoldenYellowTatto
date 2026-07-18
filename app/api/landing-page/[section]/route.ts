import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Default data untuk setiap section landing page
// Digunakan sebagai fallback jika tidak ada data yang disimpan di database
const defaultData: Record<string, Record<string, unknown>> = {
  hero: {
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
  },
  artists: {},
  about: {
    title: "ABOUT US",
    titleColor: "#ba8426",
    titleFont: "font-serif",
    description:
      "Since 2018, Golden Yellow Tattoo has created original artwork with premium craftsmanship, strict hygiene, and a friendly experience trusted by clients from around the world.",
    descriptionColor: "#1a1a1a",
    descriptionFont: "font-sans",
    linkText: "READ OUR STORY",
    linkUrl: "/about",
    imageUrl: "/about-us.webp",
    rating: 5.0,
    reviewsLabel: "GOOGLE REVIEWS",
    reviewsText:
      "Trusted by thousands of happy clients from around the world.",
    reviewsLinkText: "VIEW ALL REVIEWS",
    reviewsLinkUrl: "https://g.page/goldenyellowtattoo/review",
  },
  landing_portfolio: {
    title: "OUR PORTFOLIO",
    titleColor: "#1a1a1a",
    titleFont: "font-serif",
    description: "Explore our collection of stunning tattoo artworks.",
    descriptionColor: "#1a1a1a",
    descriptionFont: "font-sans",
    items: [],
    primaryButtonText: "View Full Portfolio",
    primaryButtonLink: "/portfolio",
  },
  portfolio: {
    title: "FEATURED MASTERPIECES",
    titleColor: "#1a1a1a",
    titleFont: "font-serif",
    description: "A glimpse of our finest work.",
    descriptionColor: "#666666",
    descriptionFont: "font-sans",
    items: [],
    primaryButtonText: "View Full Portfolio",
    primaryButtonLink: "/portfolio",
  },
  achievements: {
    title: "OUR ACHIEVEMENTS",
    titleColor: "#1a1a1a",
    titleFont: "font-serif",
    items: [
      { year: "2018", title: "THE BEST STUDIO", subtitle: "Local Tattoo Expo" },
      { year: "2019", title: "BEST OF SHOW", subtitle: "International Convention" },
      { year: "2020", title: "FIRST BEST TATTOO", subtitle: "Asian Ink Festival" },
      { year: "2021", title: "BEST OF DAY", subtitle: "Thailand Tattoo Expo" },
      { year: "2022", title: "AND MORE", subtitle: "Multiple Awards" },
      { year: "2023", title: "MASTER CRAFT", subtitle: "European Tattoo Show" },
      { year: "2024", title: "BEST REALISM", subtitle: "Global Ink Masters" },
    ],
  },
  process: {
    titleLine1: "The",
    titleLine2: "PROCESS",
    titleColor: "#1A1A1A",
    titleFont: "font-serif",
    steps: [
      { num: "01", title: "Consultation", desc: "We listen, sketch,\nand understand\nyour ideas." },
      { num: "02", title: "Design", desc: "We create a custom\ndesign, tailored\nexclusively for you." },
      { num: "03", title: "Appointment", desc: "We prepare everything\nfor your best\nexperience." },
      { num: "04", title: "Tattoo Session", desc: "Detailed craftsmanship,\nhygiene standard,\nand focus." },
      { num: "05", title: "Aftercare", desc: "We guide you through\nthe healing process\nand beyond." },
    ],
  },
  consultation: {
    leftTitle: "Ready to Wear\nYour Story?",
    leftSubtitle: "Let's create something timeless\ntogether.",
    centerText: "LET'S DO CONSULTATION",
    buttonText: "BOOK NOW",
  },
  studio: {
    title: "THE STUDIO",
    titleColor: "#1a1a1a",
    titleFont: "font-serif",
    description:
      "A space designed for creativity, comfort, and the highest standards of hygiene.",
    descriptionColor: "#666666",
    descriptionFont: "font-sans",
    imageUrl: "/bg-about-us.webp",
    features: [
      { icon: "hygiene", title: "Medical-Grade Sterilization", desc: "Autoclave sterilized equipment for your safety." },
      { icon: "space", title: "Private Suites", desc: "Enjoy your session in a comfortable, private room." },
      { icon: "art", title: "Creative Atmosphere", desc: "A gallery-like space that inspires art." },
    ],
  },
  cta: {
    title: "READY TO GET INKED?",
    titleColor: "#ede8e1",
    titleFont: "font-serif",
    description: "Let's create something timeless together.",
    descriptionColor: "#9ca3af",
    descriptionFont: "font-sans",
    buttonText: "BOOK CONSULTATION",
    buttonLink: "/booking",
    backgroundImage: "/about-us.webp",
    backgroundColor: "#2a2a2a",
  },
  faq: {
    title: "FREQUENTLY ASKED QUESTIONS",
    titleColor: "#1a1a1a",
    titleFont: "font-serif",
    description: "Everything you need to know before your session.",
    descriptionColor: "#666666",
    descriptionFont: "font-sans",
    items: [
      { question: "Does getting a tattoo hurt?", answer: "Pain levels vary depending on placement and your personal tolerance, but most clients describe it as manageable. We use techniques to minimize discomfort." },
      { question: "How should I prepare for my appointment?", answer: "Get a good night's sleep, eat a full meal beforehand, stay hydrated, and avoid alcohol 24 hours prior. Wear comfortable clothing that allows easy access to the area." },
      { question: "How much does a tattoo cost?", answer: "Pricing depends on size, detail, and placement. We provide a custom quote during your consultation based on your design and requirements." },
      { question: "How do I care for my new tattoo?", answer: "We provide detailed aftercare instructions and a healing ointment. Generally, keep it clean, moisturized, and out of direct sunlight during the healing process." },
      { question: "Do you accept walk-ins?", answer: "We recommend booking in advance, but we do accept walk-ins based on artist availability. Call ahead to check availability." },
    ],
  },
  stats: {
    items: [
      { iconName: "ShieldCheck", title: "ORIGINAL ART", description: "100% custom design for one-of-a-kind results." },
      { iconName: "Trophy", title: "AWARD-WINNING", description: "Recognized for quality, creativity, and consistency." },
      { iconName: "Gem", title: "PREMIUM\nEXPERIENCE", description: "Comfortable studio, friendly team, and personalized service." },
      { iconName: "PlusCircle", title: "HIGHEST HYGIENE\nSTANDARDS", description: "Sterile equipment, disposable needles, and strict hygiene protocols." },
      { iconName: "Users", title: "BUILT ON TRUST", description: "Honest communication and long-term relationships with every client." },
    ],
  },
};

// GET /api/landing-page/[section] — Public API untuk membaca data landing page section
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  try {
    const { section } = await params;

    if (!defaultData[section]) {
      return NextResponse.json(
        { success: false, error: "Section tidak ditemukan" },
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
      { success: false, error: "Gagal mengambil data section" },
      { status: 500 }
    );
  }
}