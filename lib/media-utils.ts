/**
 * Utility functions untuk media/URL yang bisa digunakan di client & server side.
 * File ini TIDAK mengimpor package apapun yang butuh Node.js built-in modules.
 */

/**
 * Mengekstrak objectName dari berbagai format URL.
 *
 * Format yang didukung:
 * 1. URL absolut MinIO: https://endpoint/bucket/objectName
 *    Contoh: https://storage.googleapis.com/goldenyellowtattoo/studio/img.jpg
 *    Output: "studio/img.jpg"
 *
 * 2. URL proxy admin: /api/admin/media/proxy/objectName
 *    Contoh: /api/admin/media/proxy/studio/img.jpg
 *    Output: "studio/img.jpg"
 *
 * 3. URL proxy publik: /api/media/proxy/objectName
 *    Contoh: /api/media/proxy/studio/img.jpg
 *    Output: "studio/img.jpg"
 *
 * 4. URL relatif lokal (static files): /about-us.webp → return null
 */
export function extractObjectName(url: string): string | null {
  try {
    // Coba parse sebagai URL absolut
    const parsed = new URL(url);
    const pathSegments = parsed.pathname.split("/").filter(Boolean);
    if (pathSegments.length < 2) return null;
    return pathSegments.slice(1).join("/");
  } catch {
    // URL relatif — cek apakah ini URL proxy
    const proxyPatterns = [
      "/api/admin/media/proxy/",
      "/api/media/proxy/",
    ];
    for (const prefix of proxyPatterns) {
      if (url.startsWith(prefix)) {
        const objectName = url.slice(prefix.length);
        // Decode jika sebelumnya di-encode (misal %2F → /)
        try {
          return decodeURIComponent(objectName);
        } catch {
          return objectName;
        }
      }
    }
    // Bukan URL yang dikenal (mungkin static file seperti /about-us.webp)
    return null;
  }
}

/**
 * Mengubah URL MinIO menjadi URL proxy admin.
 * URL proxy: /api/admin/media/proxy/objectName
 *
 * Jika URL kosong atau tidak valid, return null.
 */
export function toProxyUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const objectName = extractObjectName(url);
  if (!objectName) return null;
  // Encode tiap segmen path secara terpisah agar / tetap menjadi pemisah segmen
  // dan karakter khusus dalam nama file tetap aman
  const encoded = objectName
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
  return `/api/admin/media/proxy/${encoded}`;
}

/**
 * Mengubah URL MinIO menjadi URL proxy publik.
 * Sama seperti toProxyUrl tapi menggunakan endpoint publik
 * /api/media/proxy (tanpa /admin) sehingga tidak memerlukan autentikasi.
 *
 * Digunakan di halaman publik: /studio, /portfolio, /about, dll.
 */
export function toPublicProxyUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const objectName = extractObjectName(url);
  if (!objectName) return null;
  // Encode tiap segmen path secara terpisah agar / tetap menjadi pemisah segmen
  const encoded = objectName
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
  return `/api/media/proxy/${encoded}`;
}