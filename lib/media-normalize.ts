import { normalizeMediaUrl, normalizeMediaUrlsDeep } from "./media-utils";

/**
 * Pembungkus sisi server untuk normalisasi URL media.
 *
 * Dipisah dari media-utils.ts karena host MinIO hanya tersedia lewat
 * MINIO_ENDPOINT yang tidak ber-prefix NEXT_PUBLIC_, jadi tidak boleh
 * dibaca dari bundle client.
 */

/** Normalkan satu URL media sebelum disimpan ke database. */
export function normalizeStoredMediaUrl(value: string | null | undefined) {
  return normalizeMediaUrl(value, process.env.MINIO_ENDPOINT);
}

/**
 * Normalkan seluruh URL media di dalam payload sebelum disimpan.
 * Aman dipanggil berulang: path proxy publik dikembalikan apa adanya.
 */
export function normalizeStoredMedia<T>(value: T): T {
  return normalizeMediaUrlsDeep(value, process.env.MINIO_ENDPOINT);
}
