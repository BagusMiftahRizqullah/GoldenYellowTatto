import { HERO_VIDEO, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>${escapeXml(SITE_URL)}</loc>
    <video:video>
      <video:thumbnail_loc>${escapeXml(HERO_VIDEO.thumbnailUrl)}</video:thumbnail_loc>
      <video:title>${escapeXml(HERO_VIDEO.name)}</video:title>
      <video:description>${escapeXml(HERO_VIDEO.description)}</video:description>
      <video:content_loc>${escapeXml(HERO_VIDEO.contentUrl)}</video:content_loc>
      <video:duration>10</video:duration>
      <video:publication_date>${escapeXml(HERO_VIDEO.uploadDate)}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
