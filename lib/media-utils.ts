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
    
    // Jangan parse URL eksternal tertentu (misal trae.ai) sebagai MinIO
    if (parsed.hostname.includes("trae.ai")) {
      return null;
    }
    
    const pathSegments = parsed.pathname.split("/").filter(Boolean);
    if (pathSegments.length < 2) return null;
    const result = pathSegments.slice(1).join("/");
    // Pastikan tidak mengembalikan string kosong
    if (!result) return null;
    return result;
  } catch {
    // URL relatif — cek apakah ini URL proxy
    const proxyPatterns = [
      "/api/admin/media/proxy/",
      "/api/media/proxy/",
    ];
    for (const prefix of proxyPatterns) {
      if (url.startsWith(prefix)) {
        const objectName = url.slice(prefix.length);
        // Jika objectName kosong, return null (bukan empty string)
        if (!objectName) return null;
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
  
  try {
    if (new URL(url).hostname.includes("trae.ai")) {
      return url;
    }
  } catch {}
  
  const objectName = extractObjectName(url);
  if (!objectName) return null;
  // Encode tiap segmen path secara terpisah agar / tetap menjadi pemisah segmen
  // dan karakter khusus dalam name file tetap aman
  const encoded = objectName
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
  // Pastikan encoded tidak kosong untuk mencegah URL proxy invalid
  if (!encoded) return null;
  return `/api/admin/media/proxy/${encoded}`;
}

/**
 * Mengubah URL MinIO menjadi URL proxy publik.
 * Sama seperti toProxyUrl tapi menggunakan endpoint publik
 * /api/media/proxy (tanpa /admin) sehingga tidak memerlukan autentikasi.
 *
 * Digunakan di page publik: /studio, /portfolio, /about, dll.
 */
export function toPublicProxyUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  
  try {
    if (new URL(url).hostname.includes("trae.ai")) {
      return url;
    }
  } catch {}
  
  const objectName = extractObjectName(url);
  if (!objectName) return null;
  // Encode tiap segmen path secara terpisah agar / tetap menjadi pemisah segmen
  const encoded = objectName
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
  // Pastikan encoded tidak kosong untuk mencegah URL proxy invalid
  if (!encoded) return null;
  return `/api/media/proxy/${encoded}`;
}

/**
 * Resolve URL image untuk digunakan di komponen publik.
 *
 * Logika:
 * 1. Jika URL adalah static file lokal (diawali "/" tapi bukan "/api/"): return apa adanya
 *    Contoh: "/icon.webp" → "/icon.webp"
 * 2. Jika URL adalah URL MinIO atau proxy admin: konversi ke proxy publik
 *    Contoh: "https://storage.googleapis.com/bucket/icon.webp" → "/api/media/proxy/icon.webp"
 * 3. Jika URL kosong/null: return fallback yang diberikan
 */
export function resolveImageUrl(
  url: string | null | undefined,
  fallback: string = "/icon.webp"
): string {
  if (!url) return fallback;

  // Static file lokal (bukan proxy API)
  if (url.startsWith("/") && !url.startsWith("/api/")) {
    return url;
  }

  // Konversi ke proxy publik
  const proxyUrl = toPublicProxyUrl(url);
  if (proxyUrl) return proxyUrl;

  return fallback;
}
