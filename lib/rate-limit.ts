/**
 * Rate limiter sederhana berbasis in-memory Map.
 * Membatasi jumlah request per IP dalam window waktu tertentu.
 * Digunakan untuk proteksi brute force di endpoint login.
 */

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

interface RateLimitConfig {
  maxAttempts: number;
  windowMs: number;
}

const DEFAULT_CONFIG: RateLimitConfig = {
  maxAttempts: 5,
  windowMs: 15 * 60 * 1000, // 15 menit
};

/**
 * Memeriksa apakah request dari IP tertentu masih dalam batas rate limit.
 * Mengembalikan objek dengan status allowed dan remaining attempts.
 */
export function checkRateLimit(
  ip: string,
  config: Partial<RateLimitConfig> = {}
): { allowed: boolean; remaining: number; resetAt: number } {
  const { maxAttempts, windowMs } = { ...DEFAULT_CONFIG, ...config };
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  // Bersihkan entry yang sudah expired (reset window)
  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return { allowed: true, remaining: maxAttempts - 1, resetAt: now + windowMs };
  }

  if (entry.count >= maxAttempts) {
    return { allowed: false, remaining: 0, resetAt: entry.resetTime };
  }

  entry.count++;
  return { allowed: true, remaining: maxAttempts - entry.count, resetAt: entry.resetTime };
}

/**
 * Menghapus hitungan percobaan untuk sebuah IP. Dipanggil setelah login
 * berhasil agar login yang sah tidak ikut menghabiskan jatah — tanpa ini staf
 * yang berbagi IP (mis. WiFi studio) bisa terkunci setelah 5 kali login.
 */
export function resetRateLimit(ip: string): void {
  rateLimitMap.delete(ip);
}

/**
 * Membersihkan entry yang sudah expired. Panggil secara berkala
 * untuk mencegah memory leak. Bisa dipanggil dari cron job.
 */
export function cleanExpiredEntries(): number {
  const now = Date.now();
  let cleaned = 0;
  for (const [ip, entry] of rateLimitMap.entries()) {
    if (now > entry.resetTime) {
      rateLimitMap.delete(ip);
      cleaned++;
    }
  }
  return cleaned;
}

/**
 * Mendapatkan IP client dari NextRequest headers.
 * Menangani berbagai header proxy (Vercel, Cloudflare, Nginx, dll).
 */
export function getClientIP(req: Request): string {
  // Urutan prioritas header proxy
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    // x-forwarded-for bisa berisi multiple IP: "client, proxy1, proxy2"
    return forwarded.split(",")[0].trim();
  }

  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  const cfIp = req.headers.get("cf-connecting-ip"); // Cloudflare
  if (cfIp) return cfIp.trim();

  return "unknown";
}