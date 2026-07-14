import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

// ============================================================
// Data Blog
// ============================================================
interface BlogContent {
  title: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  intro: string;
  sections: {
    heading: string;
    body: string;
  }[];
  closing: string;
}

const blogContents: Record<string, BlogContent> = {
  "memilih-gaya-tattoo-yang-tepat": {
    title: "Memilih Gaya Tattoo yang Tepat untuk Kepribadianmu",
    date: "15 June 2026",
    category: "Guide",
    readTime: "6 min read",
    image: "/1tatoexample.webp",
    intro:
      "Memutuskan untuk membuat tattoo adalah langkah besar. Tapi memilih gaya yang tepat? Itu adalah seni tersendiri. Di Golden Yellow Tattoo, kami percaya bahwa setiap tattoo harus mencerminkan kepribadian, cerita, dan estetika unik setiap individu. Artikel ini akan memandumu melalui berbagai gaya tattoo populer dan membantumu menemukan yang paling cocok dengan dirimu.",
    sections: [
      {
        heading: "Fine Line — Elegansi dalam Kesederhanaan",
        body: "Gaya fine line menggunakan jarum yang sangat tipis untuk menciptakan garis-garis halus dan detail yang presisi. Cocok untuk kamu yang menyukai estetika minimalis, elegan, dan subtle. Fine line sangat populer untuk desain botanical, portrait kecil, kaligrafi, dan motif geometris yang bersih. Keunggulannya: terlihat sangat rapi, proses healing relatif lebih cepat, dan hasilnya timeless — tidak akan terlihat ketinggalan zaman.",
      },
      {
        heading: "Realism — Seni yang Hidup di Atas Kulit",
        body: "Realism adalah gaya yang bertujuan menciptakan tattoo yang semirip mungkin dengan foto asli. Artist realism di Golden Yellow Tattoo menghabiskan waktu bertahun-tahun mengasah kemampuan shading, kontras, dan proporsi. Gaya ini sempurna untuk portrait orang tercinta, hewan peliharaan, atau bahkan landscape yang ingin kamu bawa selamanya. Butuh kesabaran lebih karena sesi biasanya lebih panjang, tapi hasilnya luar biasa memukau.",
      },
      {
        heading: "Traditional & Neo-Traditional",
        body: "Traditional tattoo, juga dikenal sebagai 'old school', memiliki ciri khas outline tebal, warna solid, dan shading minimal. Motif klasik seperti anchor, swallow, rose, dan pin-up girl adalah ikon dari gaya ini. Neo-traditional mengambil fondasi yang sama tapi dengan palet warna yang lebih luas, shading yang lebih kompleks, dan subjek yang lebih bervariasi. Cocok untuk kamu yang menghargai sejarah tattoo tapi ingin sentuhan modern.",
      },
      {
        heading: "Custom Illustrative — Ceritamu, Gayamu",
        body: "Ini adalah gaya yang paling personal. Artist kami akan bekerja sama denganmu untuk menciptakan desain yang benar-benar original berdasarkan ide, cerita, atau konsep yang kamu bawa. Tidak ada template, tidak ada desain yang diulang. Hasilnya adalah karya seni yang hanya ada satu di dunia — milikmu. Gaya ini sangat fleksibel dan bisa menggabungkan elemen dari berbagai gaya lain.",
      },
    ],
    closing:
      "Apapun gaya yang kamu pilih, yang terpenting adalah koneksi antara kamu, artist, dan desain yang akan menjadi bagian dari dirimu selamanya. Di Golden Yellow Tattoo, kami selalu siap mendiskusikan ide-idemu dalam sesi konsultasi gratis. Tidak perlu terburu-buru — tattoo yang tepat akan menunggumu.",
  },
  "perawatan-tattoo-baru": {
    title: "Perawatan Tattoo Baru: Panduan Lengkap Minggu Pertama",
    date: "02 June 2026",
    category: "Aftercare",
    readTime: "8 min read",
    image: "/2tatoexample.webp",
    intro:
      "Selamat! Kamu baru saja mendapatkan tattoo baru. Sekarang dimulai fase yang sama pentingnya dengan proses tattooing itu sendiri: perawatan. Perawatan yang tepat di minggu pertama akan sangat menentukan hasil akhir tattoo — warna, ketajaman garis, dan keawetan desainmu bergantung pada bagaimana kamu merawatnya sekarang. Ikuti panduan lengkap dari artist Golden Yellow Tattoo berikut ini.",
    sections: [
      {
        heading: "24 Jam Pertama: Proteksi Maksimal",
        body: "Setelah sesi selesai, artist kami akan membersihkan area tattoo dan menutupnya dengan second skin atau plastic wrap. Biarkan penutup ini selama minimal 4-6 jam (atau sesuai instruksi artist). Ini melindungi tattoo-mu dari bakteri dan gesekan. Saat membuka penutup, cuci tanganmu terlebih dahulu dengan sabun antibakteri. Buka perlahan, lalu bilas tattoo dengan air hangat (tidak panas) dan sabun lembut tanpa parfum. Tepuk-tepuk kering dengan handuk kertas bersih — jangan digosok!",
      },
      {
        heading: "Hari 2-3: Mulai Melembapkan",
        body: "Di hari kedua, tattoo-mu mungkin mulai terasa kering dan sedikit kencang. Ini normal. Mulailah mengaplikasikan salep atau lotion aftercare yang direkomendasikan artist kami. Gunakan lapisan TIPIS saja — terlalu tebal justru bisa menyumbat pori-pori dan memperlambat penyembuhan. Aplikasikan 2-3 kali sehari setelah membersihkan tattoo. Ingat: tattoo yang sedang sembuh bukan berarti boleh direndam. Jangan berendam di bathtub, jangan berenang, dan jangan sauna.",
      },
      {
        heading: "Hari 4-7: Fase Peeling",
        body: "Sekitar hari ke-4, kamu akan mulai melihat kulit mengelupas tipis-tipis — hampir seperti setelah sunburn. JANGAN digaruk, JANGAN dikelupas! Biarkan proses alami ini berjalan. Mengelupas paksa bisa merusak tinta dan menyebabkan patchy tattoo. Terus jaga kelembapan dengan lotion. Jika terasa gatal, tepuk-tepuk area sekitarnya dengan lembut atau kompres dingin. Area tattoo mungkin terlihat sedikit kusam selama fase ini, tapi warnanya akan kembali cerah setelah penyembuhan selesai.",
      },
      {
        heading: "Yang Harus Dihindari",
        body: "Selama 2 minggu pertama: hindari sinar matahari langsung (setelah sembuh pun, selalu pakai SPF 50 pada tattoo!), hindari pakaian ketat yang bergesekan dengan tattoo, jangan pakai makeup atau produk lain di atas tattoo, hindari olahraga berat yang menyebabkan keringat berlebih, dan yang terpenting — jangan pernah merendam tattoo di air (kolam renang, laut, bathtub).",
      },
    ],
    closing:
      "Perawatan yang baik = hasil yang indah. Jika kamu punya pertanyaan selama proses penyembuhan, tim Golden Yellow Tattoo selalu siap membantu. Jangan ragu untuk menghubungi kami kapan saja — tattoo-mu adalah investasi seumur hidup, dan kami ingin memastikannya sembuh dengan sempurna.",
  },
  "sejarah-seni-tattoo-bali": {
    title: "Sejarah Seni Tattoo di Bali: Dari Ritual hingga Modern",
    date: "20 May 2026",
    category: "Culture",
    readTime: "10 min read",
    image: "/3tatoexample.webp",
    intro:
      "Sebelum Canggu menjadi pusat tattoo modern, Bali sudah memiliki hubungan yang dalam dengan seni rajah tubuh. Dari ritual sakral di pedalaman hingga studio-studio dunia di pesisir, perjalanan tattoo Bali adalah cerita tentang tradisi, transformasi, dan identitas. Mari kita telusuri akar budaya yang membuat Bali menjadi salah satu destinasi tattoo terpenting di dunia.",
    sections: [
      {
        heading: "Akar Tradisi: Tattoo dalam Ritual Bali Kuno",
        body: "Jauh sebelum mesin tattoo modern ditemukan, masyarakat Bali kuno sudah mengenal seni rajah tubuh. Dalam tradisi Bali Aga (Bali asli pegunungan), tattoo memiliki makna spiritual yang dalam. Menggunakan teknik 'hand-tapping' dengan jarum dari duri pohon jeruk dan tinta dari arang, pola-pola geometris dirajah sebagai simbol perlindungan, status sosial, dan koneksi dengan leluhur. Sayangnya, praktik ini hampir punah pada abad ke-20 karena perubahan sosial dan modernisasi.",
      },
      {
        heading: "Era 1970-1990: Tattoo Masuk ke Pesisir",
        body: "Gelombang pertama tattoo modern di Bali datang bersama para backpacker dan surfer di tahun 1970-an. Kuta menjadi pusat tattoo pertama, dengan studio-studio kecil yang melayani wisatawan. Tapi kualitas masih sangat bervariasi, dan reputasi tattoo Bali belum sepenuhnya terbentuk. Di era 1990-an, mulai bermunculan artist-artist berbakat yang belajar dari seniman internasional, membawa teknik dan standar baru ke pulau ini.",
      },
      {
        heading: "2000-2015: Kebangkitan Kualitas & Reputasi",
        body: "Memasuki milenium baru, Bali mulai dikenal sebagai destinasi tattoo yang serius. Studio-studio profesional dengan standar internasional bermunculan, terutama di area Seminyak dan kemudian Canggu. Artist-artist dari Eropa, Australia, dan Amerika mulai menetap dan membuka studio di Bali, mencampurkan teknik global dengan estetika lokal. Sertifikasi hygiene, autoclave sterilization, dan single-use equipment menjadi standar industri.",
      },
      {
        heading: "2015-Sekarang: Era Golden Yellow & Komunitas Kreatif",
        body: "Golden Yellow Tattoo lahir di era ini — tepatnya tahun 2015 di Canggu. Kami adalah bagian dari generasi studio yang membawa tattooing ke level baru: bukan hanya soal gambar di kulit, tapi keseluruhan pengalaman seni. Canggu kini menjadi pusat tattoo Bali yang paling dinamis, dengan komunitas artist yang terus berkembang dan berkolaborasi. Kompetisi tattoo internasional, convention, dan guest artist program membuat Bali tetap di puncak peta tattoo dunia.",
      },
    ],
    closing:
      "Dari ritual sakral di pegunungan hingga studio premium di Canggu, perjalanan tattoo Bali adalah refleksi dari pulau itu sendiri: selalu berkembang, selalu otentik. Di Golden Yellow Tattoo, kami bangga menjadi bagian dari cerita ini — dan kami mengundangmu untuk menjadi bagian darinya juga.",
  },
  "mengatasi-rasa-sakit-saat-tattoo": {
    title: "Mengatasi Rasa Sakit Saat Sesi Tattoo: Tips dari Pro",
    date: "08 May 2026",
    category: "Tips",
    readTime: "5 min read",
    image: "/4tatoexample.webp",
    intro:
      "Pertanyaan nomor satu yang selalu kami dengar: 'Sakit nggak?' Jawabannya: iya, tapi bisa dikelola. Rasa sakit adalah bagian natural dari proses tattooing — jarum menusuk lapisan dermis ribuan kali per menit. Tapi dengan persiapan yang tepat, pengalamanmu bisa jauh lebih nyaman. Berikut tips langsung dari artist berpengalaman Golden Yellow Tattoo.",
    sections: [
      {
        heading: "Sebelum Sesi: Persiapan adalah Kunci",
        body: "Tidur yang cukup malam sebelumnya — tubuh yang lelah lebih sensitif terhadap rasa sakit. Makan makanan bergizi 1-2 jam sebelum sesi untuk menjaga gula darah stabil. Hindari alkohol setidaknya 24 jam sebelum tattoo (alkohol mengencerkan darah dan bisa meningkatkan pendarahan). Jangan minum kopi berlebihan — kafein bisa meningkatkan kecemasan dan sensitivitas. Datang dengan pikiran tenang dan positif. Bawa headphones untuk mendengarkan musik atau podcast yang menenangkan.",
      },
      {
        heading: "Selama Sesi: Teknik Mengelola Rasa Sakit",
        body: "Pernapasan adalah senjata utamamu. Tarik napas dalam saat jarum menyentuh kulit, hembuskan perlahan. Fokus pada napas, bukan pada sensasi. Jangan menahan napas — ini justru membuat otot tegang dan rasa sakit terasa lebih intens. Ngobrol dengan artist atau teman yang menemanimu bisa menjadi distraksi yang efektif. Minta istirahat jika diperlukan — tidak ada yang terburu-buru. Area-area tertentu (tulang rusuk, tulang kering, area dekat ketiak) lebih sensitif — artismu akan memberitahu sebelum memulai area tersebut.",
      },
      {
        heading: "Zona Tubuh: Mana yang Paling Sensitif?",
        body: "Setiap orang berbeda, tapi secara umum: area dengan kulit tipis di dekat tulang (iga, pergelangan kaki, tulang belakang) cenderung lebih sakit. Area dengan lebih banyak daging (lengan atas, paha, betis) biasanya lebih nyaman. Area dengan banyak ujung saraf (ketiak bagian dalam, lipatan siku, belakang lutut) adalah yang paling menantang. Diskusikan dengan artist tentang placement yang sesuai dengan toleransi sakitmu.",
      },
    ],
    closing:
      "Ingat: rasa sakit itu sementara, tapi tattoo-mu selamanya. Fokus pada hasil akhir yang indah, bukan pada ketidaknyamanan sesaat. Tim Golden Yellow Tattoo akan membuatmu senyaman mungkin sepanjang proses — kami di sini untukmu, dari awal hingga akhir.",
  },
  "tren-tattoo-2026": {
    title: "Tren Tattoo 2026: Apa yang Akan Populer Tahun Ini?",
    date: "22 April 2026",
    category: "Trends",
    readTime: "7 min read",
    image: "/5tatoexample.webp",
    intro:
      "Dunia tattoo terus berevolusi. Setiap tahun membawa tren baru, teknik baru, dan inspirasi baru. Di Golden Yellow Tattoo, artist kami selalu mengikuti perkembangan global sambil mempertahankan pendekatan personal. Inilah prediksi tren tattoo yang akan mendominasi tahun 2026 — di Bali dan di seluruh dunia.",
    sections: [
      {
        heading: "Micro-Realism: Kecil Tapi Memukau",
        body: "Tren terbesar tahun 2026 adalah micro-realism — tattoo realistis dalam ukuran yang sangat kecil. Bayangkan portrait seukuran koin, landscape mini sebesar kartu kredit, atau hewan kecil dengan detail luar biasa. Gaya ini membutuhkan skill teknis yang sangat tinggi karena setiap milimeter harus presisi. Golden Yellow Tattoo memiliki artist spesialis micro-realism yang siap mewujudkan ide-idemu. Cocok untuk first-timer yang ingin sesuatu yang subtle tapi mengesankan.",
      },
      {
        heading: "Abstract Watercolor & Brushstroke",
        body: "Gaya watercolor yang menyerupai lukisan cat air semakin populer, terutama untuk desain floral dan abstrak. Tidak ada outline tegas — warna-warna tampak mengalir dan berbaur seperti di atas kanvas. Brushstroke tattoo, terinspirasi dari kaligrafi Jepang dan lukisan tinta, juga naik daun. Kedua gaya ini menghasilkan efek yang sangat artistik dan organik. Plus: tidak ada dua tattoo watercolor yang sama persis.",
      },
      {
        heading: "Celestial & Cosmic Motifs",
        body: "Matahari, bulan, bintang, planet, dan konstelasi — motif celestial terus memikat hati. Tapi tahun ini, treatment-nya lebih sophisticated: kombinasi fine line untuk outline dan dot-work untuk shading kosmik. Tattoo galaxy dengan nebula berwarna-warni, atau tata surya mini di pergelangan tangan — pilihannya tak terbatas. Motif ini juga membawa makna personal tentang tempat kita di alam semesta.",
      },
      {
        heading: "Sustainable & Vegan Ink Movement",
        body: "Kesadaran lingkungan juga masuk ke dunia tattoo. Semakin banyak klien yang menanyakan tentang tinta vegan, produk aftercare cruelty-free, dan praktik studio yang berkelanjutan. Di Golden Yellow Tattoo, kami sudah menggunakan tinta vegan berkualitas tinggi yang aman untuk kulit dan ramah lingkungan. Ini bukan sekadar tren — ini adalah standar baru yang akan bertahan.",
      },
    ],
    closing:
      "Tren datang dan pergi, tapi tattoo yang benar-benar berarti akan selalu relevan. Jangan pilih gaya hanya karena sedang populer — pilihlah yang berbicara kepada hatimu. Konsultasikan dengan artist kami untuk menemukan perpaduan sempurna antara tren dan personalitasmu.",
  },
  "konsultasi-tattoo-pertama": {
    title: "Konsultasi Tattoo Pertama: Apa yang Harus Kamu Persiapkan?",
    date: "10 April 2026",
    category: "Guide",
    readTime: "6 min read",
    image: "/6tatoexample.webp",
    intro:
      "Jadi kamu sudah memutuskan untuk membuat tattoo — langkah pertama yang paling penting adalah konsultasi. Ini bukan sekadar formalitas; konsultasi adalah fondasi dari tattoo yang sempurna. Di Golden Yellow Tattoo, kami meluangkan waktu untuk benar-benar memahami visimu sebelum jarum menyentuh kulit. Berikut panduan lengkap untuk konsultasi tattoo pertamamu.",
    sections: [
      {
        heading: "Bawa Referensi Visual",
        body: "Gambar berbicara lebih dari seribu kata — terutama dalam tattooing. Kumpulkan referensi visual: foto dari Pinterest atau Instagram, sketsa, bahkan foto landscape atau tekstur yang menginspirasimu. Jangan khawatir tentang 'meniru' — referensi ini adalah titik awal untuk artist kami menciptakan sesuatu yang original. Semakin banyak referensi yang kamu bawa, semakin jelas artist memahami estetika yang kamu sukai.",
      },
      {
        heading: "Pikirkan Placement & Ukuran",
        body: "Di mana kamu ingin tattoo-mu ditempatkan? Seberapa besar? Placement mempengaruhi desain secara signifikan — tattoo yang melengkung mengikuti otot lengan akan berbeda desainnya dengan yang datar di dada. Pertimbangkan juga visibilitas: apakah kamu ingin tattoo yang mudah disembunyikan untuk alasan profesional, atau justru ingin yang selalu terlihat? Ukuran juga menentukan level detail yang bisa dicapai.",
      },
      {
        heading: "Diskusikan Budget Secara Terbuka",
        body: "Jangan ragu membicarakan budget. Ini membantu artist merekomendasikan ukuran, detail, dan jumlah sesi yang sesuai. Di Golden Yellow Tattoo, kami transparan tentang estimasi biaya sejak awal — tidak ada kejutan. Ingat: tattoo yang bagus tidak murah, dan tattoo yang murah biasanya tidak bagus. Ini adalah investasi untuk seni yang akan kamu bawa seumur hidup.",
      },
      {
        heading: "Ceritakan 'Kenapa'-mu",
        body: "Apa cerita di balik tattoo ini? Apakah untuk merayakan pencapaian? Mengenang seseorang? Atau murni karena kamu mencintai desainnya? Ceritakan pada artist kami — semakin dalam kami memahami motivasimu, semakin personal desain yang bisa kami ciptakan. Tattoo yang memiliki makna personal selalu menjadi yang paling indah, terlepas dari gaya atau ukurannya.",
      },
    ],
    closing:
      "Konsultasi di Golden Yellow Tattoo selalu gratis dan tanpa komitmen. Datanglah dengan ide-idemu, sekasar apapun itu, dan biarkan kami membantu membentuknya menjadi desain yang sempurna. Klik tombol di bawah untuk booking sesi konsultasi pertamamu — kami tidak sabar untuk bertemu denganmu.",
  },
};

// ============================================================
// Generate Static Params
// ============================================================
export function generateStaticParams() {
  return Object.keys(blogContents).map((slug) => ({ slug }));
}

// ============================================================
// Komponen Pembantu
// ============================================================

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl md:text-2xl font-serif font-bold text-[#1A1A1A] tracking-wide leading-snug mt-14 mb-5 first:mt-0">
      {children}
    </h2>
  );
}

function BodyText({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[15px] md:text-base font-sans text-[#555] leading-relaxed md:leading-[1.85] mb-5">
      {children}
    </p>
  );
}

function TagPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-[10px] font-sans font-semibold tracking-[0.12em] uppercase text-[#1A1A1A]/55 bg-[#E4DED7]/50 px-3 py-1">
      {children}
    </span>
  );
}

// ============================================================
// Props
// ============================================================
interface Props {
  params: Promise<{ slug: string }>;
}

// ============================================================
// Komponen Utama
// ============================================================
export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const content = blogContents[slug];

  if (!content) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      {/* ============================================= */}
      {/* BREADCRUMB */}
      {/* ============================================= */}
      <div className="container mx-auto px-4 lg:px-12 pt-24 md:pt-28 pb-0">
        <nav className="flex items-center gap-2 text-xs font-sans text-[#999] mb-8">
          <Link href="/" className="hover:text-[#1A1A1A] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/blogs" className="hover:text-[#1A1A1A] transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-[#1A1A1A]/50 truncate max-w-[200px] md:max-w-xs">
            {content.title}
          </span>
        </nav>
      </div>

      {/* ============================================= */}
      {/* FEATURED IMAGE */}
      {/* ============================================= */}
      <div className="container mx-auto px-4 lg:px-12 mb-10 md:mb-14">
        <div className="max-w-4xl mx-auto">
          <div
            role="img"
            aria-label={content.title}
            className="w-full aspect-[16/9] md:aspect-[21/9] bg-[#E4DED7] bg-cover bg-center"
            style={{ backgroundImage: `url('${content.image}')` }}
          />
        </div>
      </div>

      {/* ============================================= */}
      {/* ARTICLE HEADER */}
      {/* ============================================= */}
      <div className="container mx-auto px-4 lg:px-12 mb-10">
        <div className="max-w-3xl mx-auto">
          {/* Kategori */}
          <div className="mb-4">
            <TagPill>{content.category}</TagPill>
          </div>

          {/* Judul */}
          <h1 className="text-[1.8rem] md:text-[2.5rem] lg:text-[3rem] font-serif font-bold text-[#1A1A1A] tracking-tight leading-tight mb-6">
            {content.title}
          </h1>

          {/* Meta row */}
          <div className="flex items-center gap-4 text-xs md:text-sm font-sans text-[#999] mb-8">
            <span>{content.date}</span>
            <span className="text-[#C4BCB3]">•</span>
            <span>{content.readTime}</span>
          </div>

          {/* Author */}
          <div className="flex items-center gap-4 border-t border-b border-[#E5E0DA] py-5 mb-10">
            <div className="w-10 h-10 rounded-full bg-[#D9D2C8] flex items-center justify-center text-[#1A1A1A]/50 text-xs font-sans font-bold shrink-0">
              GYT
            </div>
            <div>
              <p className="text-sm font-sans font-semibold text-[#1A1A1A]">
                Golden Yellow Tattoo
              </p>
              <p className="text-xs font-sans text-[#999]">
                Studio Tattoo Premium • Canggu, Bali
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================= */}
      {/* ARTICLE BODY */}
      {/* ============================================= */}
      <article className="container mx-auto px-4 lg:px-12 pb-16 md:pb-24">
        <div className="max-w-3xl mx-auto">
          {/* Intro */}
          <BodyText>{content.intro}</BodyText>

          {/* Sections */}
          {content.sections.map((section, idx) => (
            <div key={idx}>
              <SectionHeading>{section.heading}</SectionHeading>
              <BodyText>{section.body}</BodyText>
            </div>
          ))}

          {/* Closing — blockquote style */}
          <div className="mt-12 mb-10 border-l-[3px] border-[#C4BCB3] pl-6 md:pl-8 py-2">
            <p className="text-[15px] md:text-base font-serif italic text-[#1A1A1A]/70 leading-relaxed md:leading-[1.85]">
              {content.closing}
            </p>
          </div>

          {/* Divider */}
          <hr className="border-[#E5E0DA] my-10" />

          {/* Share / Back */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#1A1A1A]/55 hover:text-[#1A1A1A] transition-colors font-sans"
            >
              ← Back to all articles
            </Link>

            <Link
              href="/booking"
              className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-3 px-7 transition-colors font-sans"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </article>

      {/* ============================================= */}
      {/* RELATED ARTICLES  */}
      {/* ============================================= */}
      <section className="bg-[#F8F6F3] border-t border-[#E5E0DA] py-16 md:py-20">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-[1.3rem] md:text-[1.6rem] font-serif font-bold text-[#1A1A1A] mb-8">
              Related articles
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {Object.entries(blogContents)
                .filter(([s]) => s !== slug)
                .slice(0, 2)
                .map(([relatedSlug, related]) => (
                  <Link
                    key={relatedSlug}
                    href={`/blogs/${relatedSlug}`}
                    className="group flex gap-4"
                  >
                    <div
                      role="img"
                      aria-label={related.title}
                      className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 bg-[#E4DED7] bg-cover bg-center"
                      style={{ backgroundImage: `url('${related.image}')` }}
                    />
                    <div className="flex flex-col justify-center min-w-0">
                      <span className="text-[9px] font-extrabold tracking-[0.15em] uppercase text-[#1A1A1A]/40 font-sans mb-1.5">
                        {related.category}
                      </span>
                      <h3 className="text-sm md:text-[15px] font-serif font-bold text-[#1A1A1A] leading-snug group-hover:text-[#1A1A1A]/65 transition-colors line-clamp-2">
                        {related.title}
                      </h3>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* CTA BANNER */}
      {/* ============================================= */}
      <section className="py-16 md:py-20 bg-[#ede8e1]">
        <div className="container mx-auto px-4 lg:px-12 text-center">
          <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/40 mb-4 font-sans">
            Golden Yellow Tattoo • Canggu, Bali
          </p>
          <h2 className="text-[1.8rem] md:text-[2.3rem] font-serif font-bold text-[#1A1A1A] tracking-tight mb-4">
            Ready to start your <span className="italic font-normal">story</span>?
          </h2>
          <p className="text-sm md:text-base font-sans text-[#1A1A1A]/55 mb-8 max-w-md mx-auto leading-relaxed">
            Book a consultation with one of our artists and let's create
            something timeless together.
          </p>
          <Link
            href="/booking"
            className="inline-block bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-4 px-10 transition-colors font-sans"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}