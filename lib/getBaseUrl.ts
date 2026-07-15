export function getBaseUrl(): string {
  // Di browser, relative URL seperti "/api/..." akan selalu berfungsi
  // Di server (SSR/build), fetch dengan relative URL akan error — pastikan
  // semua pemanggil menangani error dengan fallback default data
  return "";
}