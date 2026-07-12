import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("admin123", 12);

  // ── Admin User ────────────────────────────────────────
  const admin = await prisma.user.upsert({
    where: { email: "admin@goldenyellowtattoo.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@goldenyellowtattoo.com",
      password,
      role: "superadmin",
    },
  });

  console.log("✅ User seed berhasil:", admin.email, `(role: ${admin.role})`);

  // ── Artists ───────────────────────────────────────────
  const artists = await Promise.all([
    prisma.artist.upsert({
      where: { email: "alex@goldenyellowtattoo.com" },
      update: {},
      create: {
        name: "Alex Thompson",
        email: "alex@goldenyellowtattoo.com",
        specialty: "Traditional",
        bio: "Specializing in bold traditional tattoos with over 10 years of experience.",
        image: "/1persone.png",
        socialLinks: { instagram: "https://instagram.com/alexthompson", tiktok: "https://tiktok.com/@alexthompson" },
      },
    }),
    prisma.artist.upsert({
      where: { email: "maya@goldenyellowtattoo.com" },
      update: {},
      create: {
        name: "Maya Rodriguez",
        email: "maya@goldenyellowtattoo.com",
        specialty: "Realism",
        bio: "Award-winning realism artist known for portrait and nature tattoos.",
        image: "/2persone.png",
        socialLinks: { instagram: "https://instagram.com/mayarodriguez" },
      },
    }),
    prisma.artist.upsert({
      where: { email: "lucas@goldenyellowtattoo.com" },
      update: {},
      create: {
        name: "Lucas Chen",
        email: "lucas@goldenyellowtattoo.com",
        specialty: "Fineline",
        bio: "Delicate fineline and minimalist tattoo specialist.",
        image: "/3persone.png",
        socialLinks: { instagram: "https://instagram.com/lukaschen" },
      },
    }),
    prisma.artist.upsert({
      where: { email: "sofia@goldenyellowtattoo.com" },
      update: {},
      create: {
        name: "Sofia Martinez",
        email: "sofia@goldenyellowtattoo.com",
        specialty: "Watercolor",
        bio: "Bringing vibrant watercolor aesthetics to the world of tattoos.",
        image: "/4persone.png",
        socialLinks: { instagram: "https://instagram.com/sofiamartinez" },
      },
    }),
  ]);

  console.log(`✅ Artists seed berhasil: ${artists.length} artists`);

  // ── Portfolio Categories ──────────────────────────────
  const categories = await Promise.all([
    prisma.portfolioCategory.upsert({
      where: { slug: "traditional" },
      update: {},
      create: { name: "Traditional", slug: "traditional" },
    }),
    prisma.portfolioCategory.upsert({
      where: { slug: "realism" },
      update: {},
      create: { name: "Realism", slug: "realism" },
    }),
    prisma.portfolioCategory.upsert({
      where: { slug: "fineline" },
      update: {},
      create: { name: "Fineline", slug: "fineline" },
    }),
    prisma.portfolioCategory.upsert({
      where: { slug: "watercolor" },
      update: {},
      create: { name: "Watercolor", slug: "watercolor" },
    }),
    prisma.portfolioCategory.upsert({
      where: { slug: "japanese" },
      update: {},
      create: { name: "Japanese", slug: "japanese" },
    }),
    prisma.portfolioCategory.upsert({
      where: { slug: "tribal" },
      update: {},
      create: { name: "Tribal", slug: "tribal" },
    }),
    prisma.portfolioCategory.upsert({
      where: { slug: "minimalist" },
      update: {},
      create: { name: "Minimalist", slug: "minimalist" },
    }),
    prisma.portfolioCategory.upsert({
      where: { slug: "geometric" },
      update: {},
      create: { name: "Geometric", slug: "geometric" },
    }),
  ]);

  console.log(`✅ Portfolio categories seed berhasil: ${categories.length} categories`);

  // ── Portfolio Items ───────────────────────────────────
  const [alex, maya, lucas, sofia] = artists;
  const [traditionalCat, realismCat, finelineCat, watercolorCat, japaneseCat, tribalCat, minimalistCat, geometricCat] = categories;

  const portfolioData = [
    { title: "Eagle & Snake", imageUrl: "/1tatoexample.png", category: "Traditional", categoryId: traditionalCat.id, artistId: alex.id },
    { title: "Skull & Roses", imageUrl: "/2tatoexample.png", category: "Traditional", categoryId: traditionalCat.id, artistId: alex.id },
    { title: "Anchor & Compass", imageUrl: "/3tatoexample.png", category: "Traditional", categoryId: traditionalCat.id, artistId: alex.id },
    { title: "Realistic Portrait", imageUrl: "/4tatoexample.png", category: "Realism", categoryId: realismCat.id, artistId: maya.id },
    { title: "Lion King", imageUrl: "/5tatoexample.png", category: "Realism", categoryId: realismCat.id, artistId: maya.id },
    { title: "Wolf Spirit", imageUrl: "/6tatoexample.png", category: "Realism", categoryId: realismCat.id, artistId: maya.id },
    { title: "Delicate Lotus", imageUrl: "/1tatoexample.png", category: "Fineline", categoryId: finelineCat.id, artistId: lucas.id },
    { title: "Botanical Lines", imageUrl: "/2tatoexample.png", category: "Fineline", categoryId: finelineCat.id, artistId: lucas.id },
    { title: "Constellation", imageUrl: "/3tatoexample.png", category: "Minimalist", categoryId: minimalistCat.id, artistId: lucas.id },
    { title: "Watercolor Bloom", imageUrl: "/4tatoexample.png", category: "Watercolor", categoryId: watercolorCat.id, artistId: sofia.id },
    { title: "Galaxy Butterfly", imageUrl: "/5tatoexample.png", category: "Watercolor", categoryId: watercolorCat.id, artistId: sofia.id },
    { title: "Dragon Samurai", imageUrl: "/6tatoexample.png", category: "Japanese", categoryId: japaneseCat.id, artistId: alex.id },
    { title: "Koi Fish", imageUrl: "/1tatoexample.png", category: "Japanese", categoryId: japaneseCat.id, artistId: alex.id },
    { title: "Tribal Armor", imageUrl: "/2tatoexample.png", category: "Tribal", categoryId: tribalCat.id, artistId: maya.id },
    { title: "Sacred Geometry", imageUrl: "/3tatoexample.png", category: "Geometric", categoryId: geometricCat.id, artistId: sofia.id },
    { title: "Mandala Dream", imageUrl: "/4tatoexample.png", category: "Geometric", categoryId: geometricCat.id, artistId: sofia.id },
  ];

  for (const item of portfolioData) {
    await prisma.portfolioItem.upsert({
      where: { id: item.title.toLowerCase().replace(/\s+/g, "-") + "-seed" },
      update: {
        title: item.title,
        imageUrl: item.imageUrl,
        category: item.category,
        categoryId: item.categoryId,
        artistId: item.artistId,
      },
      create: {
        id: item.title.toLowerCase().replace(/\s+/g, "-") + "-seed",
        title: item.title,
        imageUrl: item.imageUrl,
        category: item.category,
        categoryId: item.categoryId,
        artistId: item.artistId,
      },
    });
  }

  console.log(`✅ Portfolio items seed berhasil: ${portfolioData.length} items`);
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });