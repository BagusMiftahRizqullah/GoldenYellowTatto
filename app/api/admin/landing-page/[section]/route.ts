import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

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
  artists: {
    title: "OUR ARTISTS",
    titleColor: "#1a1a1a",
    titleFont: "font-serif",
    description:
      "Meet the talented artists behind every masterpiece.",
    descriptionColor: "#666666",
    descriptionFont: "font-sans",
    artists: [
      {
        name: "Artist Name",
        role: "Tattoo Artist",
        image: "/1persone.png",
        bio: "Specializing in custom designs.",
      },
    ],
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
      {
        value: "5,000+",
        label: "Happy Clients",
      },
      {
        value: "8+",
        label: "Years Experience",
      },
      {
        value: "15+",
        label: "Award Winning",
      },
      {
        value: "4.9",
        label: "Google Rating",
      },
    ],
  },
  process: {
    titleLine1: "The",
    titleLine2: "PROCESS",
    titleColor: "#1A1A1A",
    titleFont: "font-serif",
    steps: [
      {
        num: "01",
        title: "Consultation",
        desc: "We listen, sketch,\nand understand\nyour ideas.",
      },
      {
        num: "02",
        title: "Design",
        desc: "We create a custom\ndesign, tailored\nexclusively for you.",
      },
      {
        num: "03",
        title: "Appointment",
        desc: "We prepare everything\nfor your best\nexperience.",
      },
      {
        num: "04",
        title: "Tattoo Session",
        desc: "Detailed craftsmanship,\nhygiene standard,\nand focus.",
      },
      {
        num: "05",
        title: "Aftercare",
        desc: "We guide you through\nthe healing process\nand beyond.",
      },
    ],
  },
  consultation: {
    title: "HAVE QUESTIONS?",
    titleColor: "#1a1a1a",
    titleFont: "font-serif",
    description:
      "Schedule a free consultation with our team. No commitment required.",
    descriptionColor: "#666666",
    descriptionFont: "font-sans",
    primaryButtonText: "Book Free Consultation",
    primaryButtonLink: "/booking",
  },
  studio: {
    title: "THE STUDIO",
    titleColor: "#1a1a1a",
    titleFont: "font-serif",
    description:
      "A space designed for creativity, comfort, and the highest standards of hygiene.",
    descriptionColor: "#666666",
    descriptionFont: "font-sans",
    imageUrl: "/bg-about-us.png",
    features: [
      {
        icon: "hygiene",
        title: "Medical-Grade Sterilization",
        desc: "Autoclave sterilized equipment for your safety.",
      },
      {
        icon: "space",
        title: "Private Suites",
        desc: "Enjoy your session in a comfortable, private room.",
      },
      {
        icon: "art",
        title: "Creative Atmosphere",
        desc: "A gallery-like space that inspires art.",
      },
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
  page_contact: {
    title: "CONTACT US",
    titleColor: "#1a1a1a",
    titleFont: "font-serif",
    description: "Get in touch with us. We'd love to hear from you.",
    descriptionColor: "#666666",
    descriptionFont: "font-sans",
    address: "Jl. Sunset Road No. 88, Seminyak, Bali",
    phone: "+62 812-3456-7890",
    email: "hello@goldenyellowtattoo.com",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!...",
  },
  page_blog: {
    title: "OUR BLOG",
    titleColor: "#1a1a1a",
    titleFont: "font-serif",
    description: "Read the latest stories, tips, and insights from our studio.",
    descriptionColor: "#666666",
    descriptionFont: "font-sans",
    primaryButtonText: "Book Consultation",
    primaryButtonLink: "/booking",
  },
  faq: {
    title: "FREQUENTLY ASKED QUESTIONS",
    titleColor: "#1a1a1a",
    titleFont: "font-serif",
    description: "Everything you need to know before your session.",
    descriptionColor: "#666666",
    descriptionFont: "font-sans",
    items: [
      {
        question: "Does getting a tattoo hurt?",
        answer:
          "Pain levels vary depending on placement and your personal tolerance, but most clients describe it as manageable. We use techniques to minimize discomfort.",
      },
      {
        question: "How should I prepare for my appointment?",
        answer:
          "Get a good night's sleep, eat a full meal beforehand, stay hydrated, and avoid alcohol 24 hours prior. Wear comfortable clothing that allows easy access to the area.",
      },
      {
        question: "How much does a tattoo cost?",
        answer:
          "Pricing depends on size, detail, and placement. We provide a custom quote during your consultation based on your design and requirements.",
      },
      {
        question: "How do I care for my new tattoo?",
        answer:
          "We provide detailed aftercare instructions and a healing ointment. Generally, keep it clean, moisturized, and out of direct sunlight during the healing process.",
      },
      {
        question: "Do you accept walk-ins?",
        answer:
          "We recommend booking in advance, but we do accept walk-ins based on artist availability. Call ahead to check availability.",
      },
    ],
  },
};

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  try {
    const { section } = await params;

    if (!defaultData[section]) {
      return NextResponse.json(
        { error: "Section tidak ditemukan" },
        { status: 404 }
      );
    }

    const key = `landing_${section}`;
    const setting = await prisma.siteSetting.findUnique({ where: { key } });

    if (!setting) {
      return NextResponse.json(defaultData[section]);
    }

    return NextResponse.json({
      ...defaultData[section],
      ...JSON.parse(setting.value),
    });
  } catch (error) {
    console.error(`GET landing-page/[section] error:`, error);
    const { section } = await params;
    return NextResponse.json(defaultData[section] || {});
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  try {
    const { section } = await params;

    if (!defaultData[section]) {
      return NextResponse.json(
        { error: "Section tidak ditemukan" },
        { status: 404 }
      );
    }

    const body = await request.json();
    const key = `landing_${section}`;
    const merged = { ...defaultData[section], ...body };

    await prisma.siteSetting.upsert({
      where: { key },
      update: { value: JSON.stringify(merged) },
      create: { key, value: JSON.stringify(merged) },
    });

    return NextResponse.json({ success: true, data: merged });
  } catch (error) {
    console.error(`PUT landing-page/[section] error:`, error);
    return NextResponse.json(
      { error: "Gagal menyimpan data section" },
      { status: 500 }
    );
  }
}