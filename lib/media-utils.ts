/**
 * Utility functions untuk media/URL yang bisa digunakan di client & server side.
 * File ini TIDAK mengimpor package apapun yang butuh Node.js built-in modules.
 */

/**
 * Mengekstrak objectName dari URL MinIO yang disimpan.
 * Format URL: https://endpoint/bucket/objectName
 *
 * Contoh input:  https://storage.googleapis.com/goldenyellowtattoo/ref-uuid.jpg
 * Contoh output: "ref-uuid.jpg"
 */
export function extractObjectName(url: string): string | null {
  try {
    const parsed = new URL(url);
    const pathSegments = parsed.pathname.split("/").filter(Boolean);
    if (pathSegments.length < 2) return null;
    return pathSegments.slice(1).join("/");
  } catch {
    return null;
  }
}

/**
 * Mengubah URL MinIO menjadi URL proxy.
 * URL proxy: /api/admin/media/proxy?key=objectName
 *
 * Jika URL kosong atau tidak valid, return null.
 */
export function toProxyUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const objectName = extractObjectName(url);
  if (!objectName) return null;
  return `/api/admin/media/proxy?key=${encodeURIComponent(objectName)}`;
}