import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Tag, User } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { prisma } from "@/lib/prisma";
import { resolveImageUrl } from "@/lib/media-utils";
import { breadcrumbSchema, SITE_NAME, SITE_URL } from "@/lib/seo";

export const revalidate = 300;

type PageProps = { params: Promise<{ slug: string }> };

async function getBlog(slug: string) {
  return prisma.blog.findFirst({
    where: { slug, published: true },
    include: {
      author: { select: { name: true } },
      categories: { include: { blogCategory: true } },
    },
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug).catch(() => null);
  if (!blog) return { title: "Blog Post Not Found | Golden Yellow Tattoo", robots: { index: false } };

  const title = `${blog.title} | Golden Yellow Tattoo`;
  const description = blog.excerpt.trim().slice(0, 160);
  const canonical = `${SITE_URL}/blogs/${blog.slug}`;
  const image = resolveImageUrl(blog.coverImage, "/1tatoexample.webp");

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { type: "article", title, description, url: canonical, images: [image], publishedTime: blog.createdAt.toISOString(), modifiedTime: blog.updatedAt.toISOString(), authors: [blog.author.name] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await getBlog(slug).catch(() => null);
  if (!blog) notFound();

  const canonical = `${SITE_URL}/blogs/${blog.slug}`;
  const image = resolveImageUrl(blog.coverImage, "/1tatoexample.webp");
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
    datePublished: blog.createdAt.toISOString(),
    dateModified: blog.updatedAt.toISOString(),
    mainEntityOfPage: canonical,
    author: { "@type": "Person", name: blog.author.name },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.webp` } },
  };

  return (
    <main className="min-h-screen bg-[#f4efed] pb-16 pt-24">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blogs" }, { name: blog.title, path: `/blogs/${blog.slug}` }])} />
      <article className="mx-auto max-w-3xl px-4">
        <Link href="/blogs" className="mb-8 inline-flex items-center gap-2 text-[#6b4f3a] transition-colors hover:text-[#000000]"><ArrowLeft className="h-4 w-4" />Back to Blog</Link>
        <header className="mb-8">
          <h1 className="mb-4 text-3xl font-bold leading-tight text-black md:text-4xl">{blog.title}</h1>
          <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-black">
            <span className="flex items-center gap-1.5"><User className="h-4 w-4" />{blog.author.name}</span>
            <time className="flex items-center gap-1.5" dateTime={blog.updatedAt.toISOString()}><Calendar className="h-4 w-4" />Updated {new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric" }).format(blog.updatedAt)}</time>
          </div>
          <div className="flex flex-wrap gap-2">{blog.categories.map(({ blogCategory }) => <span key={blogCategory.id} className="inline-flex items-center gap-1 rounded-full bg-[#c4a882] px-3 py-1 text-xs text-black"><Tag className="h-3 w-3" />{blogCategory.name}</span>)}</div>
        </header>
        {blog.coverImage && <div className="relative mb-10 aspect-video w-full overflow-hidden rounded-xl"><Image src={image} alt={`${blog.title} - Golden Yellow Tattoo Bali`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" priority /></div>}
        <p className="mb-8 border-l-4 border-[#8b6b4f] pl-4 text-lg italic leading-relaxed text-black">{blog.excerpt}</p>
        <div className="blog-content prose prose-lg max-w-none prose-headings:text-black prose-p:text-black prose-a:text-[#8b6b4f] prose-strong:text-black prose-li:text-black prose-img:rounded-xl" dangerouslySetInnerHTML={{ __html: blog.content }} />
        <aside className="mt-12 border-t border-[#8b6b4f]/20 pt-8"><h2 className="font-serif text-2xl font-bold">Plan your Bali tattoo</h2><div className="mt-4 flex flex-wrap gap-4 text-sm"><Link className="text-[#6b4f3a] underline" href="/portfolio">View our tattoo portfolio</Link><Link className="text-[#6b4f3a] underline" href="/artists">Meet our artists</Link><Link className="text-[#6b4f3a] underline" href="/bali-tattoo-prices">Read the pricing guide</Link><Link className="text-[#6b4f3a] underline" href="/booking">Book a consultation</Link></div></aside>
      </article>
    </main>
  );
}
