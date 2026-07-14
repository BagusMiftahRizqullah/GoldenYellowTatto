import sharp from "sharp";

/**
 * Format gambar yang perlu dikonversi ke WebP.
 * SVG dan GIF tidak dikonversi karena SVG adalah vector (bukan raster)
 * dan GIF memiliki animasi yang tidak didukung WebP statis.
 */
const CONVERTIBLE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
]);

export interface ConvertedImage {
  buffer: Buffer;
  contentType: string;
}

/**
 * Konversi buffer gambar ke WebP jika formatnya mendukung.
 * Untuk format non-gambar (video) atau format yang tidak perlu dikonversi
 * (SVG, GIF, WebP existing), return buffer asli tanpa perubahan.
 *
 * @param buffer - Buffer file hasil upload
 * @param contentType - MIME type file (misal "image/jpeg")
 * @returns ConvertedImage dengan buffer hasil konversi dan content-type baru
 */
export async function convertToWebP(
  buffer: Buffer,
  contentType: string
): Promise<ConvertedImage> {
  // Hanya konversi JPEG & PNG
  if (!CONVERTIBLE_TYPES.has(contentType)) {
    console.log(`[image-converter] Skip konversi: ${contentType} (tidak perlu)`);
    return { buffer, contentType };
  }

  // Cek apakah ini SVG dengan mendeteksi konten (kadang MIME type salah)
  const header = buffer.slice(0, 100).toString().toLowerCase();
  if (header.includes("<svg") || header.includes("<?xml")) {
    console.log(`[image-converter] Terdeteksi SVG, skip konversi`);
    return { buffer, contentType: "image/svg+xml" };
  }

  try {
    const convertedBuffer = await sharp(buffer)
      .webp({ quality: 80 })
      .toBuffer();

    const originalSize = buffer.length;
    const convertedSize = convertedBuffer.length;

    console.log(
      `[image-converter] Konversi berhasil: ${contentType} → image/webp | ` +
      `Ukuran: ${(originalSize / 1024).toFixed(1)}KB → ${(convertedSize / 1024).toFixed(1)}KB ` +
      `(${((1 - convertedSize / originalSize) * 100).toFixed(0)}% lebih kecil)`
    );

    return {
      buffer: convertedBuffer,
      contentType: "image/webp",
    };
  } catch (error) {
    console.error(`[image-converter] Gagal konversi ${contentType}:`, error);
    // Return original jika konversi gagal
    return { buffer, contentType };
  }
}