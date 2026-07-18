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
  page_portfolio: {
    heroLabel: "Curated Collection",
    heroLabelColor: "#ba8426",
    heroLabelFont: "font-sans",
    heroTitle: "PORTFOLIO",
    heroTitleColor: "#F5EFE6",
    heroTitleFont: "font-serif",
    heroDescription: "Where ink transcends art — explore our finest masterpieces, each a testament to precision, passion, and timeless elegance.",
    heroDescriptionColor: "#A89F91",
    heroDescriptionFont: "font-sans",
    heroBackgroundImage: "/hero-bg.webp",
    featuredLabel: "Curated Excellence",
    featuredTitle: "The Masterpieces",
    featuredTitleColor: "#1a1512",
    featuredTitleFont: "font-serif",
    featuredDescription: "A handpicked selection of our most exceptional works.",
    featuredDescriptionColor: "#1a1512",
    featuredDescriptionFont: "font-serif",
    ctaLabel: "Begin Your Journey",
    ctaTitle: "Ready to Create",
    ctaTitleColor: "#1a1512",
    ctaTitleFont: "font-serif",
    ctaItalicText: "Your Next Masterpiece?",
    ctaItalicTextColor: "#c9a84c",
    ctaDescription: "Every great tattoo begins with a conversation. Share your vision with our artists, and together we will craft something truly extraordinary.",
    ctaDescriptionColor: "#1a1512",
    ctaDescriptionFont: "font-serif",
    ctaPrimaryButtonText: "Book Your Session",
    ctaPrimaryButtonLink: "/booking",
    ctaSecondaryButtonText: "Contact Us",
    ctaSecondaryButtonLink: "/contact",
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
    heroLabel: "THE JOURNEY",
    heroLabelColor: "#ba8426",
    heroLabelFont: "font-serif",
    heroHeadingLine1: "From Idea",
    heroHeadingLine2: "to Timeless Art.",
    heroHeadingColor: "#F5EFE6",
    heroHeadingFont: "font-serif",
    heroDescription: "Every tattoo begins long before the needle meets the skin. Here's our carefully crafted process designed to make your experience smooth, safe, and unforgettable.",
    heroDescriptionColor: "#A89F91",
    heroDescriptionFont: "font-sans",
    legacyLabel: "How We Work",
    legacyTitleLine1: "A Proven Approach to",
    legacyTitleLine2: "Tattoo Artistry",
    legacyTitleColor: "#1a1512",
    legacyTitleFont: "font-serif",
    legacySteps: [
      { title: "Your Idea & Consultation", desc: "We start by understanding your vision, style preferences, and the story behind your tattoo." },
      { title: "Design & Concept", desc: "Your artist creates a custom design, refining every detail until it's perfect." },
      { title: "Preparation & Comfort", desc: "We prepare the workspace with hospital-grade sterilization and ensure your comfort." },
      { title: "Tattoo Session", desc: "Detailed craftsmanship with premium equipment, hygiene standards, and focused artistry." },
      { title: "Aftercare & Healing", desc: "We guide you through every step of the healing process to protect your new artwork." },
    ],
    whyLabel: "Why Choose Us",
    whyTitleLine1: "Experience That",
    whyTitleLine2: "Sets Us Apart",
    whyTitleColor: "#F5EFE6",
    whyTitleFont: "font-serif",
    whyDescription: "Our commitment to excellence goes beyond the finished tattoo. It's about the entire journey.",
    whyDescriptionColor: "#A89F91",
    whyDescriptionFont: "font-sans",
    whyCards: [
      { icon: "sparkles", title: "Custom Design", desc: "Every piece is drawn from scratch. No templates, no repeats — only original artwork." },
      { icon: "shield", title: "Certified Hygiene", desc: "Hospital-grade sterilization, single-use needles, and strict sanitization protocols." },
      { icon: "users", title: "Experienced Artists", desc: "Over 10 years of collective experience across diverse tattoo styles and techniques." },
      { icon: "heart", title: "Aftercare Support", desc: "Comprehensive guidance and follow-up to ensure your tattoo heals beautifully." },
    ],
    faqTitle: "Frequently Asked Questions",
    faqTitleColor: "#1a1a1a",
    faqTitleFont: "font-serif",
    faqDescription: "Everything you need to know about our process.",
    faqDescriptionColor: "#666666",
    faqDescriptionFont: "font-sans",
    faqs: [
      { question: "How long does the design process take?", answer: "Design time varies based on complexity. Simple designs may take 1-2 days, while larger custom pieces can take a week or more. Your artist will give you a timeline during consultation." },
      { question: "Can I see the design before the appointment?", answer: "We typically share the design 1-2 days before your session for review and feedback, ensuring you're completely happy with the artwork." },
      { question: "Do I need to prepare anything before my session?", answer: "Get a good night's sleep, eat a full meal, stay hydrated, and avoid alcohol for 24 hours. Wear comfortable clothing that allows easy access to the tattoo area." },
      { question: "What if I want changes to the design?", answer: "Minor adjustments can be made on the day of your appointment. Significant changes may require rescheduling to allow adequate design time." },
    ],
    ctaTitle: "Ready to Start Your Journey?",
    ctaTitleColor: "#ede8e1",
    ctaTitleFont: "font-serif",
    ctaDescription: "Let's create something timeless together.",
    ctaDescriptionColor: "#9ca3af",
    ctaDescriptionFont: "font-sans",
    ctaButtonText: "BOOK CONSULTATION",
    ctaButtonLink: "/booking",
    ctaBackgroundImage: "/about-us.webp",
    ctaBackgroundColor: "#2a2a2a",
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
  page_studio: {
    heroLabel: "Welcome to Our Sanctuary",
    heroLabelColor: "#ba8426",
    heroLabelFont: "font-sans",
    heroHeadingLine1: "Our",
    heroHeadingLine2: "Studio",
    heroHeadingColor: "#F5EFE6",
    heroHeadingFont: "font-serif",
    heroDescription: "A private atelier where craftsmanship meets comfort — designed for those who seek more than just a tattoo, but an experience worthy of the art they carry.",
    heroDescriptionColor: "#F5EFE6",
    heroDescriptionFont: "font-serif",
    heroImageUrl: "/hero-bg.webp",
    storyLabel: "The Story",
    storyTitle: "Crafted for Artistry, Built for Comfort",
    storyTitleColor: "#1a1512",
    storyTitleFont: "font-serif",
    storyParagraph1: "Golden Yellow was born from a simple conviction: that getting a tattoo should be as refined as the art itself. Founded in the heart of Canggu, Bali, our studio was meticulously designed to elevate every aspect of the tattoo experience — from the moment you first reach out to the final look in the mirror.",
    storyParagraph2: "Every surface, every light fixture, every piece of furniture was chosen with intention. Our private rooms are bathed in natural daylight, equipped with premium ergonomic chairs, and soundproofed so you can disappear into your own world — or chat freely with your artist.",
    storyParagraph3: "Hygiene is not an afterthought; it's the foundation. Hospital-grade sterilization, single-use consumables, HEPA air filtration — we meet standards that exceed international regulations. Because your safety is the baseline, not a luxury.",
    storyTextColor: "#1a1512",
    storyTextFont: "font-sans",
    storyImageUrl: "/about-us.webp",
    galleryLabel: "Gallery",
    galleryTitle: "Inside the Space",
    galleryTitleColor: "#F5EFE6",
    galleryTitleFont: "font-serif",
    galleryDescription: "Take a virtual walk through our studio — every corner was designed with intention.",
    galleryDescriptionColor: "#F5EFE6",
    galleryDescriptionFont: "font-sans",
    galleryImages: [
      { id: "1", src: "/about-us.webp", alt: "Reception area — warm welcome at Golden Yellow Tattoo", aspectClass: "aspect-[4/3]" },
      { id: "2", src: "/about-us.webp", alt: "Private tattoo room with premium equipment", aspectClass: "aspect-[3/4]" },
      { id: "3", src: "/about-us.webp", alt: "Comfortable waiting lounge with curated art books", aspectClass: "aspect-[8/5]" },
      { id: "4", src: "/about-us.webp", alt: "Artwork wall showcasing custom designs", aspectClass: "aspect-square" },
      { id: "5", src: "/about-us.webp", alt: "Clean, organized tattoo workspace", aspectClass: "aspect-[4/3]" },
      { id: "6", src: "/about-us.webp", alt: "Sterilization station with Class S autoclave", aspectClass: "aspect-[3/4]" },
    ],
    experienceLabel: "Experience",
    experienceTitle: "What Makes Us Different",
    experienceTitleColor: "#1a1512",
    experienceTitleFont: "font-serif",
    features: [
      { icon: "home", title: "Private Tattoo Rooms", description: "Individual, sound-insulated suites designed for absolute privacy so you can relax completely during your session." },
      { icon: "shield", title: "Certified Hygiene Standards", description: "Hospital-grade autoclave sterilization, single-use sealed needle cartridges, and strict sanitization between every client." },
      { icon: "zap", title: "Premium Equipment", description: "Top-tier rotary and coil machines, organic vegan ink selections, and ergonomic chairs engineered for long sessions." },
      { icon: "moon", title: "Comfortable Lounge", description: "A curated lounge with art books, premium refreshments, and a calming ambiance so your guests feel right at home." },
      { icon: "message-circle", title: "Professional Consultation", description: "In-depth design consultation where we discuss your vision, placement, sizing, and reference imagery in detail." },
      { icon: "edit", title: "Custom Tattoo Design", description: "Every piece is drawn from scratch by your artist. No templates, no repeats — only original artwork made for you." },
    ],
    environmentLabel: "Environment",
    environmentTitle: "An atmosphere designed to calm the senses",
    environmentTitleColor: "#F5EFE6",
    environmentTitleFont: "font-serif",
    environmentImageUrl: "/about-us.webp",
    environmentItems: [
      { label: "Atmosphere", description: "Warm, dimmable lighting paired with curated ambient playlists creates a gallery-like serenity." },
      { label: "Music", description: "Each private suite has its own speaker system. Choose your own playlist or let our curated selection set the mood." },
      { label: "Cleanliness", description: "We maintain a surgical-level clean environment. Every station is fully sanitized between sessions." },
      { label: "Lighting", description: "Floor-to-ceiling windows bring in Bali's natural daylight. Adjustable task lighting ensures perfect visibility." },
      { label: "Comfort", description: "Ergonomic memory-foam beds, temperature-controlled rooms, and complimentary refreshments." },
    ],
    visitLabel: "Visit Us",
    visitTitle: "Come See The Difference",
    visitTitleColor: "#1a1512",
    visitTitleFont: "font-serif",
    addressLine1: "Jl. Pantai Batu Bolong No. 88",
    addressLine2: "Canggu, Kuta Utara",
    addressLine3: "Badung, Bali 80361",
    addressLine4: "Indonesia",
    hoursDays: "Monday — Sunday",
    hoursTime: "10:00 AM — 08:00 PM",
    phone: "+62 821-1144-5704",
    email: "hello@goldenyellowtattoo.com",
    googleMapsEmbedUrl: "https://www.google.com/maps?q=Golden+Yellow+Tattoo+Seminyak+Bali&output=embed",
    ctaButtonText: "Book an Appointment",
    ctaButtonLink: "/booking",
  },
  page_contact: {
    // Hero
    heroBackgroundImage: "/hero-bg.webp",
    heroLabel: "Let's Start a Conversation",
    heroLabelColor: "#ba8426",
    heroLabelFont: "font-sans",
    heroHeading: "Contact Us",
    heroHeadingColor: "#F5EFE6",
    heroHeadingFont: "font-serif",
    heroSubtitle:
      "Let's create your next masterpiece together. Reach out and we'll guide you every step of the way.",
    heroSubtitleColor: "#F5EFE6",
    heroSubtitleFont: "font-serif",

    // Contact Cards Section
    contactSectionLabel: "Get in Touch",
    contactSectionLabelColor: "#ba8426",
    contactSectionLabelFont: "font-sans",
    contactSectionHeading: "We're here for you.",
    contactSectionHeadingColor: "#1a1512",
    contactSectionHeadingFont: "font-serif",
    contactCards: [
      {
        id: "addr",
        title: "Visit the Studio",
        lines: ["Jl. Sunset Road No. 88", "Seminyak, Kuta", "Bali 80361, Indonesia"],
        actionLabel: "Get Directions",
        actionUrl: "https://maps.google.com/?q=Golden+Yellow+Tattoo+Seminyak+Bali",
        icon: "map",
      },
      {
        id: "tel",
        title: "Call Us",
        lines: ["+62 361 1234 5678", "Mon–Sat, 10:00 – 19:00 WITA"],
        actionLabel: "",
        actionUrl: "",
        icon: "phone",
      },
      {
        id: "wa",
        title: "WhatsApp",
        lines: ["+62 821-1144-5704", "Fast response within 2 hours"],
        actionLabel: "Chat on WhatsApp",
        actionUrl: "https://wa.me/6282111445704",
        icon: "whatsapp",
      },
      {
        id: "mail",
        title: "Email",
        lines: ["hello@goldenyellowtattoo.com", "We reply within 24 hours"],
        actionLabel: "Send Email",
        actionUrl: "mailto:hello@goldenyellowtattoo.com",
        icon: "email",
      },
      {
        id: "ig",
        title: "Instagram",
        lines: ["@goldenyellowtattoo", "Daily inspiration & portfolio"],
        actionLabel: "Follow Us",
        actionUrl: "https://instagram.com/goldenyellowtattoo",
        icon: "instagram",
      },
    ],
    openingHours: [
      { id: "1", day: "Monday — Friday", hours: "10:00 – 19:00" },
      { id: "2", day: "Saturday", hours: "10:00 – 17:00" },
      { id: "3", day: "Sunday & Public Holidays", hours: "Closed" },
    ],

    // Contact Form
    formSectionLabel: "Send a Message",
    formSectionLabelColor: "#ba8426",
    formSectionLabelFont: "font-sans",
    formSectionHeading: "Tell us about your vision.",
    formSectionHeadingColor: "#1a1512",
    formSectionHeadingFont: "font-serif",
    formButtonText: "Send Message via WhatsApp",
    formButtonColor: "#ba8426",
    formSuccessMessage:
      "Your message will be sent via WhatsApp. We typically respond within 2 hours during business hours.",
    formWhatsAppNumber: "6282111445704",

    // Studio Location
    locationSectionLabel: "Find Us",
    locationSectionLabelColor: "#ba8426",
    locationSectionLabelFont: "font-sans",
    locationSectionHeading: "Studio Location",
    locationSectionHeadingColor: "#F5EFE6",
    locationSectionHeadingFont: "font-serif",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Golden+Yellow+Tattoo+Seminyak+Bali&output=embed",
    locationTitle: "Located in the heart of Seminyak",
    locationTitleColor: "#F5EFE6",
    locationTitleFont: "font-serif",
    locationDescription:
      "Our studio is tucked away on Sunset Road, just minutes from Seminyak Square and Double Six Beach. We're easy to find — look for the golden signage and tropical entrance.",
    locationDescriptionColor: "#F5EFE6",
    locationDescriptionFont: "font-sans",
    landmarksText:
      "3 min from Seminyak Square • 5 min from Petitenget Temple • 7 min from Double Six Beach",
    parkingText:
      "Free private parking available for all clients. Scooter parking at the studio entrance.",
    locationCtaLabel: "Get Directions",
    locationCtaUrl: "https://maps.google.com/?q=Golden+Yellow+Tattoo+Seminyak+Bali",

    // FAQ
    faqSectionLabel: "FAQ",
    faqSectionLabelColor: "#ba8426",
    faqSectionLabelFont: "font-sans",
    faqSectionHeading: "Frequently Asked Questions",
    faqSectionHeadingColor: "#1a1512",
    faqSectionHeadingFont: "font-serif",
    faqItems: [
      {
        id: "1",
        question: "How do I book an appointment?",
        answer:
          "Simply head to our booking page, select your preferred date and time from our available slots, and fill in a brief description of your tattoo idea. Our team will confirm your appointment within 24 hours via WhatsApp.",
      },
      {
        id: "2",
        question: "How much does a tattoo cost?",
        answer:
          "Pricing depends on design complexity, size, and estimated session time. We provide a detailed, transparent quote during your consultation. Our minimum charge starts at IDR 1,500,000. Larger custom pieces are quoted on a project basis.",
      },
      {
        id: "3",
        question: "What is the deposit policy?",
        answer:
          "A non-refundable deposit of IDR 500,000 is required to secure your appointment and artist time. This deposit is deducted from your final session cost. Deposits can be rescheduled once with at least 48 hours notice.",
      },
      {
        id: "4",
        question: "How should I prepare for my tattoo session?",
        answer:
          "Get a good night's sleep, eat a full meal beforehand, stay hydrated, and avoid alcohol for 24 hours before your session. Wear comfortable clothing that allows easy access to the tattoo area. Bring your ID — you must be 18+ with valid identification.",
      },
      {
        id: "5",
        question: "What aftercare do you recommend?",
        answer:
          "We provide detailed aftercare instructions and a complimentary aftercare kit with every tattoo. Key steps: keep the tattoo clean, apply our recommended ointment, avoid direct sunlight and submersion in water for 2–4 weeks. Our artists are always available for post-session questions.",
      },
      {
        id: "6",
        question: "Do you do cover-ups or fix existing tattoos?",
        answer:
          "Yes! Our artists are highly experienced in cover-up work and tattoo restoration. During your consultation, we'll assess your existing tattoo and design a piece that effectively conceals or enhances it. Some cover-ups may require multiple sessions.",
      },
    ],

    // Booking CTA
    ctaSectionLabel: "Your Journey Begins Here",
    ctaSectionLabelColor: "#F5EFE6",
    ctaSectionLabelFont: "font-sans",
    ctaSectionHeading: "Ready to Start Your Tattoo Journey?",
    ctaSectionHeadingColor: "#F5EFE6",
    ctaSectionHeadingFont: "font-serif",
    ctaSectionDescription:
      "Book a consultation with one of our artists and let's bring your vision to life. Every great tattoo starts with a conversation.",
    ctaSectionDescriptionColor: "#F5EFE6",
    ctaSectionDescriptionFont: "font-sans",
    ctaButtonText: "Book a Consultation",
    ctaButtonUrl: "/booking",
  },
  page_about: {
    heroBackgroundImage: "/hero-bg.webp",
    heroLabel: "The Story Behind the Ink",
    heroLabelColor: "#ba8426",
    heroLabelFont: "font-sans",
    heroHeading: "ABOUT US",
    heroHeadingColor: "#F5EFE6",
    heroHeadingFont: "font-serif",
    heroSubtitle: "Where passion, precision, and artistry converge to create timeless tattoos that tell your unique story.",
    heroSubtitleColor: "#A89F91",
    heroSubtitleFont: "font-sans",
    frameImageUrl: "/about-us.webp",
    storyLabel: "Our Journey",
    storyLabelColor: "#ba8426",
    storyLabelFont: "font-sans",
    storyHeading1: "More Than a Tattoo.",
    storyHeading2: "A Place Where Stories Become Art.",
    storyHeadingColor: "#1a1512",
    storyHeadingFont: "font-serif",
    storyParagraphs: [
      "Golden Yellow Tattoo began in the middle of 2018, born from the meeting of three tattoo artists who had already spent more than a decade perfecting their craft.",
      "What brought us together wasn't just a shared profession —it was a shared belief.",
      "From that belief, Golden Yellow was built as a creative studio where artistry, individuality, and human connection come before everything else. A place where every client is welcomed like a friend, every conversation matters, and every tattoo is treated as a one-of-a-kind piece of art.",
      "As time passed, our team naturally evolved into a more flexible collective of artists, each bringing their own unique style and perspective. While the faces may change, the values that define Golden Yellow have remained exactly the same.",
      "We believe every great tattoo begins with listening.",
      "Before the first sketch, before the first line of ink, we take the time to understand your story, your ideas, and the meaning behind what you want to wear for the rest of your life.",
      "Because originality is at the heart of everything we do.",
      "Just as important as the artwork is the experience itself.",
      "We want every visit to feel relaxed, welcoming, and comfortable. Whether it's your very first tattoo or another chapter in your collection, our goal is to make you feel confident, cared for, and completely at ease throughout the journey.",
      "Behind every tattoo is a commitment to professionalism.",
      "From strict hygiene standards and sterile equipment to thoughtful consultations and attentive aftercare, every detail is carefully considered to ensure your experience is as safe as it is memorable.",
      "Over the years, we've been fortunate to receive multiple industry awards and earn the trust of clients from around the world. But what we're most proud of isn't the recognition.",
      "It's the friendships we've built, the stories we've shared, and the moments our clients choose to return—not only for another tattoo, but for the people and the experience they found here.",
      "At Golden Yellow Tattoo, we don't simply create tattoos.",
      "We create meaningful artwork, unforgettable experiences, and connections that last long after the ink has healed.",
    ],
    storyQuote: "Long after the tattoo has healed, we hope the experience is what you'll remember most.",
    storyQuoteColor: "#1a1512",
    storyQuoteFont: "font-serif",
    awardsLabel: "Awards & Recognition",
    awardsLabelColor: "#ba8426",
    awardsLabelFont: "font-sans",
    awardsHeading1: "Honoring Years of",
    awardsHeading2: "Craftsmanship",
    awardsHeadingColor: "#F5EFE6",
    awardsHeadingFont: "font-serif",
    awardsDescription: "A collection of awards that reflects our passion for artistry, dedication to quality, and continuous pursuit of excellence.",
    awardsDescriptionColor: "#A89F91",
    awardsDescriptionFont: "font-sans",
    stats: [
      { value: 15, suffix: "+", label: "Awards & Recognitions" },
      { value: 10, suffix: "+", label: "Years of Experience" },
      { value: 1000, suffix: "+", label: "Custom Tattoos Created" },
      { value: 50, suffix: "+", label: "Countries Served" },
    ],
    awards: [
      { id: "1", title: "2nd Winner Greaser Party", year: "2015", location: "Jakarta, Indonesia", category: "Traditional" },
      { id: "2", title: "1st Winner Anniversary Indonesian Subculture", year: "2015", location: "Malang, East Java", category: "Traditional" },
      { id: "3", title: "Best Traditional Australian Tattoo Expo", year: "2015", location: "Perth, Australia", category: "Traditional" },
      { id: "4", title: "2nd Best Realism Jogja", year: "2016", location: "Yogyakarta, Indonesia", category: "Realism" },
      { id: "5", title: "Best Traditional Australian Tattoo Expo", year: "2016", location: "Perth, Australia", category: "Traditional" },
      { id: "6", title: "Best Traditional Australian Tattoo Expo", year: "2016", location: "Melbourne, Australia", category: "Traditional" },
      { id: "7", title: "1st Traditional Tattoo Art Of Speed", year: "2016", location: "Kuala Lumpur, Malaysia", category: "Traditional" },
      { id: "8", title: "Best Traditional Jakarta Tattoo Fest", year: "2022", location: "Jakarta, Indonesia", category: "Traditional" },
      { id: "9", title: "Best Realism Jakarta Tattoo Fest", year: "2022", location: "Jakarta, Indonesia", category: "Realism" },
      { id: "10", title: "2nd Traditional Tattoo Kota Tua Art Fest", year: "2023", location: "Jakarta, Indonesia", category: "Traditional" },
      { id: "11", title: "Best Biggest Black and Grey Bekasi Ink Fest", year: "2024", location: "Bekasi, Indonesia", category: "Black & Grey" },
      { id: "12", title: "Winner Top Point Realism Black and Grey 20th Anniversary", year: "2025", location: "Indonesia", category: "Realism" },
    ],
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

    const baseData = setting
      ? { ...defaultData[section], ...JSON.parse(setting.value) }
      : defaultData[section];

    // Jika section "artists", ambil data artis dari database
    if (section === "artists") {
      const artists = await prisma.artist.findMany({
        orderBy: { createdAt: "asc" },
      });

      const mappedArtists = artists.map((a) => ({
        ...a,
        photo: a.image,       // alias untuk komponen yang menggunakan "photo"
        role: a.specialty,    // alias untuk komponen yang menggunakan "role"
      }));

      return NextResponse.json({
        ...baseData,
        artists: mappedArtists,
      });
    }

    return NextResponse.json(baseData);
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