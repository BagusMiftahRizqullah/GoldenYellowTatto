import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { DEFAULT_DEPOSIT_TIERS } from "../lib/booking-deposit";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("admin123", 10); // samakan dengan BCRYPT_COST di lib/auth.ts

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

  console.log("✅ User seed completed successfully:", admin.email, `(role: ${admin.role})`);

  // ── Site Settings ─────────────────────────────────────
  const siteSettings: Record<string, string> = {
    site_title: "Golden Yellow Tattoo",
    site_description:
      "Professional tattoo studio with award-winning artists. Specializing in Traditional, Realism, Fineline, Watercolor, Japanese, Tribal, Minimalist, and Geometric styles.",
    site_keywords:
      "tattoo, studio, golden yellow, traditional, realism, fineline, watercolor, japanese, tribal, minimalist, geometric, tattoo artist, professional tattoo",
    navbar_logo: "/icon.webp",
    favicon: "/icon.webp",
    footer_logo: "/icon.webp",
    footer_text: "© 2026 Golden Yellow Tattoo. All rights reserved.",
    footer_address:
      "Jl. Sunset Road No. 88, Seminyak, Kuta, Badung, Bali 80361",
    footer_email: "info@goldenyellowtattoo.com",
    footer_instagram: "https://instagram.com/goldenyellowtattoo",
    footer_tiktok: "https://tiktok.com/@goldenyellowtattoo",
    footer_whatsapp: "6281234567890",
    footer_google_maps: "https://maps.app.goo.gl/example",
    booking_deposit_tiers: JSON.stringify(DEFAULT_DEPOSIT_TIERS),
    booking_deposit_amount: String(DEFAULT_DEPOSIT_TIERS[0].amount),
  };

  for (const [key, value] of Object.entries(siteSettings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  console.log(
    `✅ Site settings seed completed successfully: ${Object.keys(siteSettings).length} settings`
  );

  // ── Reviews ───────────────────────────────────────────
  const reviews = [
    {
      id: "review-seed-1",
      customerName: "Marcus Lee",
      rating: 5,
      content:
        "Amazing experience! The artist was extremely professional and the studio was immaculately clean. My traditional sleeve turned out better than I ever imagined.",
    },
    {
      id: "review-seed-2",
      customerName: "Sarah Putri",
      rating: 5,
      content:
        "Finally found a studio that truly understands fine-line tattoos. The attention to detail was incredible and the healing process was smooth with their aftercare guidance.",
    },
    {
      id: "review-seed-3",
      customerName: "Jason Wu",
      rating: 4,
      content:
        "Great atmosphere and friendly staff. My geometric piece looks fantastic. Only reason for 4 stars is the waiting list was quite long — but totally worth it!",
    },
    {
      id: "review-seed-4",
      customerName: "Amelia Rose",
      rating: 5,
      content:
        "Got a watercolor tattoo of my dog and it's absolutely beautiful. The colors are vibrant and the artist captured the likeness perfectly. Highly recommended!",
    },
    {
      id: "review-seed-5",
      customerName: "David Hartono",
      rating: 5,
      content:
        "The realism work here is world-class. Had a portrait done and it looks like a photograph. Clean, safe, and professional environment.",
    },
    {
      id: "review-seed-6",
      customerName: "Nia Sari",
      rating: 5,
      content:
        "First time getting a tattoo and they made me feel so comfortable! Explained every step of the process and the result is stunning minimal line work.",
    },
  ];

  for (const review of reviews) {
    await prisma.review.upsert({
      where: { id: review.id },
      update: {
        customerName: review.customerName,
        rating: review.rating,
        content: review.content,
      },
      create: review,
    });
  }

  console.log(`✅ Reviews seed completed successfully: ${reviews.length} reviews`);

  // ── FAQs ──────────────────────────────────────────────
  const faqs = [
    {
      id: "faq-seed-1",
      question: "How do I book an appointment?",
      answer:
        "You can book an appointment through our online booking system on our website. Simply choose your preferred artist, date, and time slot. You'll need to pay a deposit of Rp 100.000 to secure your booking.",
    },
    {
      id: "faq-seed-2",
      question: "What tattoo styles do you specialize in?",
      answer:
        "We specialize in a wide range of tattoo styles including Traditional, Realism, Fineline, Watercolor, Japanese, Tribal, Minimalist, and Geometric. Each of our artists has their unique specialization.",
    },
    {
      id: "faq-seed-3",
      question: "How should I prepare for my tattoo session?",
      answer:
        "Make sure to stay hydrated, eat a good meal before your session, and avoid alcohol for at least 24 hours before your appointment. Wear comfortable clothing that allows easy access to the area being tattooed.",
    },
    {
      id: "faq-seed-4",
      question: "Is the studio safe and hygienic?",
      answer:
        "Absolutely! We use single-use, sterilized needles for every client and follow strict hygiene protocols. Our studio is fully licensed and meets all health department standards.",
    },
    {
      id: "faq-seed-5",
      question: "What are your rates?",
      answer:
        "Rates vary depending on the artist, size, and complexity of the design. Small tattoos start from Rp 500.000. For custom pieces, we provide a consultation and quote before booking.",
    },
    {
      id: "faq-seed-6",
      question: "How do I care for my new tattoo?",
      answer:
        "Keep the tattoo clean and moisturized! We provide detailed aftercare instructions after your session and are always available if you have questions during the healing process.",
    },
  ];

  for (const faq of faqs) {
    await prisma.faq.upsert({
      where: { id: faq.id },
      update: { question: faq.question, answer: faq.answer },
      create: faq,
    });
  }

  console.log(`✅ FAQs seed completed successfully: ${faqs.length} faqs`);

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
        image: "/1persone.webp",
        socialLinks: {
          instagram: "https://instagram.com/alexthompson",
          tiktok: "https://tiktok.com/@alexthompson",
        },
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
        image: "/2persone.webp",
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
        image: "/3persone.webp",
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
        image: "/4persone.webp",
        socialLinks: { instagram: "https://instagram.com/sofiamartinez" },
      },
    }),
  ]);

  console.log(`✅ Artists seed completed successfully: ${artists.length} artists`);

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

  console.log(
    `✅ Portfolio categories seed completed successfully: ${categories.length} categories`
  );

  // ── Portfolio Items ───────────────────────────────────
  const [alex, maya, lucas, sofia] = artists;
  const [
    traditionalCat,
    realismCat,
    finelineCat,
    watercolorCat,
    japaneseCat,
    tribalCat,
    minimalistCat,
    geometricCat,
  ] = categories;

  const portfolioData = [
    {
      title: "Eagle & Snake",
      imageUrl: "/1tatoexample.webp",
      category: "Traditional",
      categoryId: traditionalCat.id,
      artistId: alex.id,
    },
    {
      title: "Skull & Roses",
      imageUrl: "/2tatoexample.webp",
      category: "Traditional",
      categoryId: traditionalCat.id,
      artistId: alex.id,
    },
    {
      title: "Anchor & Compass",
      imageUrl: "/3tatoexample.webp",
      category: "Traditional",
      categoryId: traditionalCat.id,
      artistId: alex.id,
    },
    {
      title: "Realistic Portrait",
      imageUrl: "/4tatoexample.webp",
      category: "Realism",
      categoryId: realismCat.id,
      artistId: maya.id,
    },
    {
      title: "Lion King",
      imageUrl: "/5tatoexample.webp",
      category: "Realism",
      categoryId: realismCat.id,
      artistId: maya.id,
    },
    {
      title: "Wolf Spirit",
      imageUrl: "/6tatoexample.webp",
      category: "Realism",
      categoryId: realismCat.id,
      artistId: maya.id,
    },
    {
      title: "Delicate Lotus",
      imageUrl: "/1tatoexample.webp",
      category: "Fineline",
      categoryId: finelineCat.id,
      artistId: lucas.id,
    },
    {
      title: "Botanical Lines",
      imageUrl: "/2tatoexample.webp",
      category: "Fineline",
      categoryId: finelineCat.id,
      artistId: lucas.id,
    },
    {
      title: "Constellation",
      imageUrl: "/3tatoexample.webp",
      category: "Minimalist",
      categoryId: minimalistCat.id,
      artistId: lucas.id,
    },
    {
      title: "Watercolor Bloom",
      imageUrl: "/4tatoexample.webp",
      category: "Watercolor",
      categoryId: watercolorCat.id,
      artistId: sofia.id,
    },
    {
      title: "Galaxy Butterfly",
      imageUrl: "/5tatoexample.webp",
      category: "Watercolor",
      categoryId: watercolorCat.id,
      artistId: sofia.id,
    },
    {
      title: "Dragon Samurai",
      imageUrl: "/6tatoexample.webp",
      category: "Japanese",
      categoryId: japaneseCat.id,
      artistId: alex.id,
    },
    {
      title: "Koi Fish",
      imageUrl: "/1tatoexample.webp",
      category: "Japanese",
      categoryId: japaneseCat.id,
      artistId: alex.id,
    },
    {
      title: "Tribal Armor",
      imageUrl: "/2tatoexample.webp",
      category: "Tribal",
      categoryId: tribalCat.id,
      artistId: maya.id,
    },
    {
      title: "Sacred Geometry",
      imageUrl: "/3tatoexample.webp",
      category: "Geometric",
      categoryId: geometricCat.id,
      artistId: sofia.id,
    },
    {
      title: "Mandala Dream",
      imageUrl: "/4tatoexample.webp",
      category: "Geometric",
      categoryId: geometricCat.id,
      artistId: sofia.id,
    },
  ];

  for (const item of portfolioData) {
    const id = item.title.toLowerCase().replace(/\s+/g, "-") + "-seed";
    await prisma.portfolioItem.upsert({
      where: { id },
      update: {
        title: item.title,
        imageUrl: item.imageUrl,
        category: item.category,
        categoryId: item.categoryId,
        artistId: item.artistId,
      },
      create: { id, ...item },
    });
  }

  console.log(
    `✅ Portfolio items seed completed successfully: ${portfolioData.length} items`
  );

  // ── Blog Categories ───────────────────────────────────
  const blogCategories = await Promise.all([
    prisma.blogCategory.upsert({
      where: { slug: "tattoo-care" },
      update: {},
      create: { name: "Tattoo Care", slug: "tattoo-care" },
    }),
    prisma.blogCategory.upsert({
      where: { slug: "artists" },
      update: {},
      create: { name: "Artists", slug: "artists" },
    }),
    prisma.blogCategory.upsert({
      where: { slug: "trending" },
      update: {},
      create: { name: "Trending", slug: "trending" },
    }),
    prisma.blogCategory.upsert({
      where: { slug: "education" },
      update: {},
      create: { name: "Education", slug: "education" },
    }),
  ]);

  console.log(
    `✅ Blog categories seed completed successfully: ${blogCategories.length} categories`
  );

  // ── Blogs ─────────────────────────────────────────────
  const blogs = [
    {
      id: "blog-seed-1",
      title: "Essential Aftercare Tips for Your New Tattoo",
      slug: "essential-aftercare-tips",
      excerpt:
        "Proper aftercare is crucial for ensuring your tattoo heals beautifully and maintains its vibrancy for years to come. Learn the essential steps.",
      content: `<h2>Why Aftercare Matters</h2><p>Getting a tattoo is an investment in art that will stay with you for life. Proper aftercare ensures that your tattoo heals correctly, maintains its color and sharpness, and prevents infection.</p><h2>Day 1-3: Initial Healing</h2><p>Keep the bandage on for the first 2-4 hours. After removing it, gently wash the tattoo with lukewarm water and fragrance-free soap. Pat dry with a clean paper towel — never rub!</p><h2>Day 4-14: Peeling Stage</h2><p>Your tattoo will start to peel like a sunburn. This is completely normal. Apply a thin layer of fragrance-free moisturizer 2-3 times a day. Never pick at the peeling skin!</p><h2>Long-term Care</h2><p>Once fully healed, always apply sunscreen (SPF 50+) to your tattoo when exposed to sunlight. This prevents fading and keeps your ink looking fresh.</p>`,
      coverImage: "/1tatoexample.webp",
      authorId: admin.id,
      published: true,
      blogCategoryIds: ["tattoo-care", "education"],
    },
    {
      id: "blog-seed-2",
      title: "Tattoo Style Guide: Finding Your Perfect Match",
      slug: "tattoo-style-guide",
      excerpt:
        "From Traditional to Fineline, explore the most popular tattoo styles and discover which one best matches your personality and aesthetic.",
      content: `<h2>Traditional</h2><p>Bold black outlines with a limited but vibrant color palette. Classic designs include anchors, eagles, and roses. Perfect for those who want timeless, striking artwork.</p><h2>Realism</h2><p>Also known as photorealism, this style aims to replicate photographs as closely as possible. Ideal for portraits, animals, and nature scenes.</p><h2>Fineline</h2><p>Delicate, minimalist designs using ultra-thin needles. Popular for small tattoos, botanical illustrations, and modern geometric patterns.</p><h2>Watercolor</h2><p>Mimics the flow and blending of watercolor paintings. No harsh outlines — just beautiful, flowing gradients of color.</p><h2>Japanese</h2><p>Rich in symbolism and tradition, featuring dragons, koi fish, cherry blossoms, and samurai motifs. Often covers large areas like full sleeves or back pieces.</p>`,
      coverImage: "/2tatoexample.webp",
      authorId: admin.id,
      published: true,
      blogCategoryIds: ["education", "trending"],
    },
    {
      id: "blog-seed-3",
      title: "Meet Alex Thompson: Master of Traditional Tattoos",
      slug: "meet-alex-thompson",
      excerpt:
        "With over 10 years of experience, Alex Thompson has become one of the most sought-after traditional tattoo artists. Get to know his journey and philosophy.",
      content: `<h2>A Humble Beginning</h2><p>Alex started his journey in a small shop in Melbourne, Australia. His passion for bold lines and vibrant colors quickly caught the attention of the tattoo community.</p><h2>The Traditional Philosophy</h2><p>"Traditional tattoos are timeless," says Alex. "They're bold, they hold up well over time, and they carry a sense of history that few other styles can match."</p><h2>His Process</h2><p>Every piece starts with a conversation. Alex believes that understanding the client's story is just as important as the technical execution. "A tattoo should mean something — it's not just decoration, it's a part of you."</p>`,
      coverImage: "/3tatoexample.webp",
      authorId: admin.id,
      published: true,
      blogCategoryIds: ["artists"],
    },
    {
      id: "blog-seed-4",
      title: "2026 Tattoo Trends: What's Hot This Year",
      slug: "2026-tattoo-trends",
      excerpt:
        "From micro-realism to abstract watercolor, discover the tattoo trends that are dominating 2026 and inspiring both artists and collectors alike.",
      content: `<h2>Micro-Realism</h2><p>Tiny, hyper-detailed tattoos that pack incredible detail into small spaces. Perfect for those who want subtle yet stunning artwork.</p><h2>Abstract Watercolor</h2><p>Breaking away from traditional forms, abstract watercolor tattoos use splashes, drips, and unconventional color combinations to create unique pieces.</p><h2>Neo-Traditional</h2><p>An evolution of the classic traditional style with more detail, depth, and an expanded color palette while maintaining those iconic bold outlines.</p><h2>Glow-in-the-Dark Ink</h2><p>UV-reactive inks that are invisible in normal light but glow under blacklight are gaining massive popularity in 2026.</p>`,
      coverImage: "/4tatoexample.webp",
      authorId: admin.id,
      published: true,
      blogCategoryIds: ["trending"],
    },
    {
      id: "blog-seed-5",
      title: "What to Expect During Your First Tattoo Session",
      slug: "first-tattoo-session",
      excerpt:
        "Nervous about your first tattoo? Here's everything you need to know — from consultation to the final wrap — to feel prepared and confident.",
      content: `<h2>Before Your Appointment</h2><p>Get a good night's sleep and eat a substantial meal beforehand. Avoid alcohol for at least 24 hours and stay well-hydrated.</p><h2>Consultation</h2><p>Your artist will discuss your design, placement, size, and any adjustments needed. This is your chance to ask questions and make sure you're 100% happy with the plan.</p><h2>During the Session</h2><p>The sensation varies by location and person, but most describe it as a scratching or stinging feeling. Deep breaths and distractions like music help tremendously.</p><h2>After the Session</h2><p>Your artist will clean the area, apply a bandage, and give you detailed aftercare instructions. Follow them closely for the best results!</p>`,
      coverImage: "/5tatoexample.webp",
      authorId: admin.id,
      published: false,
      blogCategoryIds: ["education", "tattoo-care"],
    },
  ];

  // Track blog categories by slug
  const blogCatMap: Record<string, string> = {};
  for (const bc of blogCategories) {
    blogCatMap[bc.slug] = bc.id;
  }

  for (const blog of blogs) {
    const { blogCategoryIds, ...blogData } = blog;

    // Upsert blog
    await prisma.blog.upsert({
      where: { slug: blog.slug },
      update: {
        title: blogData.title,
        excerpt: blogData.excerpt,
        content: blogData.content,
        coverImage: blogData.coverImage,
        authorId: blogData.authorId,
        published: blogData.published,
      },
      create: {
        id: blogData.id,
        title: blogData.title,
        slug: blogData.slug,
        excerpt: blogData.excerpt,
        content: blogData.content,
        coverImage: blogData.coverImage,
        authorId: blogData.authorId,
        published: blogData.published,
      },
    });

    // Upsert BlogOnCategory relations
    for (const catSlug of blogCategoryIds) {
      const blogCategoryId = blogCatMap[catSlug];
      if (!blogCategoryId) continue;

      await prisma.blogOnCategory.upsert({
        where: {
          blogId_blogCategoryId: {
            blogId: blog.id,
            blogCategoryId,
          },
        },
        update: {},
        create: {
          blogId: blog.id,
          blogCategoryId,
        },
      });
    }
  }

  console.log(`✅ Blogs seed completed successfully: ${blogs.length} blogs`);

  // ── Summary ───────────────────────────────────────────
  console.log("\n🎉 All seed operations completed!");
  console.log("   - 1 Admin User");
  console.log(`   - ${Object.keys(siteSettings).length} Site Settings`);
  console.log(`   - ${reviews.length} Reviews`);
  console.log(`   - ${faqs.length} FAQs`);
  console.log(`   - ${artists.length} Artists`);
  console.log(`   - ${categories.length} Portfolio Categories`);
  console.log(`   - ${portfolioData.length} Portfolio Items`);
  console.log(`   - ${blogCategories.length} Blog Categories`);
  console.log(`   - ${blogs.length} Blogs`);
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
