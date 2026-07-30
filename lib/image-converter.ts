import sharp from "sharp";

/**
 * Format image yang perlu dikonversi ke WebP.
 * SVG dan GIF tidak dikonversi karena SVG adalah vector (bukan raster)
 * dan GIF memiliki animasi yang tidak didukung WebP statis.
 */
const CONVERTIBLE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
]);

/** Target maksimal ukuran file hasil kompresi (2MB) */
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

/** Kualitas minimal WebP sebelum resize paksa (tidak boleh < 10) */
const MIN_QUALITY = 10;

/** Dimensi maksimal sisi terpanjang saat resize paksa */
const MAX_DIMENSION = 2048;

export interface ConvertedImage {
  buffer: Buffer;
  contentType: string;
}

/**
 * Konversi buffer image ke WebP dengan kompresi adaptif.
 * 
 * Algoritma:
 * 1. Konversi ke WebP dengan quality 80
 * 2. Jika > 2MB, turunkan quality secara bertahap (80 → 70 → 60 → ... → 10)
 * 3. Jika masih > 2MB di quality 10, perkecil dimensi maksimal ke 2048px
 * 4. Jika masih > 2MB, lanjutkan perkecil dimensi (2048 → 1600 → 1200 → 800)
 * 
 * Untuk format non-image (video) atau format yang tidak perlu dikonversi
 * (SVG, GIF, WebP existing), return buffer asli tanpa perubahan.
 *
 * @param buffer - Buffer file hasil upload
 * @param contentType - MIME type file (misal "image/jpeg")
 * @returns ConvertedImage dengan buffer hasil kompresi dan content-type baru
 */
export async function convertToWebP(
  buffer: Buffer,
  contentType: string
): Promise<ConvertedImage> {
  // Hanya konversi JPEG & PNG
  if (!CONVERTIBLE_TYPES.has(contentType)) {
    console.log(`[image-converter] Skipping conversion: ${contentType} (not needed)`);
    return { buffer, contentType };
  }

  // Cek apakah ini SVG dengan mendeteksi content (kadang MIME type salah)
  const header = buffer.slice(0, 100).toString().toLowerCase();
  if (header.includes("<svg") || header.includes("<?xml")) {
    console.log(`[image-converter] SVG detected; skipping conversion`);
    return { buffer, contentType: "image/svg+xml" };
  }

  try {
    const originalSize = buffer.length;
    const image = sharp(buffer);
    const metadata = await image.metadata();
    const originalWidth = metadata.width || 0;
    const originalHeight = metadata.height || 0;

    // ─── Tahap 1: Konversi ke WebP dengan penurunan quality ───
    let result: Buffer | null = null;
    let usedQuality = 80;

    for (let quality = 80; quality >= MIN_QUALITY; quality -= 10) {
      const webpBuffer = await sharp(buffer)
        .webp({ quality })
        .toBuffer();

      if (webpBuffer.length <= MAX_FILE_SIZE) {
        result = webpBuffer;
        usedQuality = quality;
        break;
      }

      console.log(
        `[image-converter] WebP q${quality}: ${(webpBuffer.length / 1024).toFixed(1)}KB, still > 2 MB; trying q${quality - 10}...`
      );
    }

    // ─── Tahap 2: Jika masih > 2MB di quality 10, resize dimensi ───
    if (!result) {
      console.log(
        `[image-converter] Quality minimal (${MIN_QUALITY}) masih > 2MB, resize dimensi...`
      );

      for (const maxDim of [2048, 1600, 1200, 800]) {
        // Hitung dimensi baru (pertahankan aspect ratio)
        let newWidth = originalWidth;
        let newHeight = originalHeight;

        if (originalWidth > originalHeight && originalWidth > maxDim) {
          newWidth = maxDim;
          newHeight = Math.round(originalHeight * (maxDim / originalWidth));
        } else if (originalHeight > maxDim) {
          newHeight = maxDim;
          newWidth = Math.round(originalWidth * (maxDim / originalHeight));
        }

        if (newWidth === originalWidth && newHeight === originalHeight) {
          // Dimensi sudah lebih kecil dari maxDim, tidak perlu resize dimensi
          // Gunakan hasil quality 10 apa adanya
          result = await sharp(buffer).webp({ quality: MIN_QUALITY }).toBuffer();
          usedQuality = MIN_QUALITY;
          console.log(
            `[image-converter] Original dimensions (${originalWidth}x${originalHeight}) are already <= ${maxDim}px; using q${MIN_QUALITY}`
          );
          break;
        }

        const resizedBuffer = await sharp(buffer)
          .resize(newWidth, newHeight, { fit: "inside", withoutEnlargement: true })
          .webp({ quality: MIN_QUALITY })
          .toBuffer();

        console.log(
          `[image-converter] Resize ${originalWidth}x${originalHeight} → ${newWidth}x${newHeight} @ q${MIN_QUALITY}: ${(resizedBuffer.length / 1024).toFixed(1)}KB`
        );

        if (resizedBuffer.length <= MAX_FILE_SIZE) {
          result = resizedBuffer;
          usedQuality = MIN_QUALITY;
          break;
        }
      }
    }

    // ─── Fallback: jika semua gagal, gunakan hasil resize terkecil ───
    if (!result) {
      console.log(
        `[image-converter] ⚠️ All compression attempts failed; using an 800 px resize at q10 as fallback`
      );
      const imageForResize = sharp(buffer);
      const meta = await imageForResize.metadata();
      let fw = meta.width || 800;
      let fh = meta.height || 800;
      const longest = Math.max(fw, fh);
      if (longest > 800) {
        const ratio = 800 / longest;
        fw = Math.round(fw * ratio);
        fh = Math.round(fh * ratio);
      }
      result = await sharp(buffer)
        .resize(fw, fh, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 10 })
        .toBuffer();
      usedQuality = 10;
    }

    const convertedSize = result.length;

    console.log(
      `[image-converter] ✅ Kompresi selesai: ${contentType} → image/webp | ` +
      `Size: ${(originalSize / 1024).toFixed(1)}KB → ${(convertedSize / 1024).toFixed(1)}KB ` +
      `(${((1 - convertedSize / originalSize) * 100).toFixed(0)}% smaller) | ` +
      `q${usedQuality}`
    );

    return {
      buffer: result,
      contentType: "image/webp",
    };
  } catch (error) {
    console.error(`[image-converter] Failed to convert ${contentType}:`, error);
    // Return original jika konversi gagal
    return { buffer, contentType };
  }
}
