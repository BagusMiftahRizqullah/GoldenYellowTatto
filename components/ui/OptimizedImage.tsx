"use client";

import Image from "next/image";
import { useState, useCallback, useMemo } from "react";
import { resolveImageUrl } from "@/lib/media-utils";

// ────────────────────────────────────────────────────────────────
// Tipe Props
// ────────────────────────────────────────────────────────────────
interface OptimizedImageProps {
  /** URL gambar (lokal /public, proxy API, atau absolut jarak jauh) */
  src: string;
  /** Alt text untuk aksesibilitas dan SEO */
  alt: string;
  /** Lebar gambar (dipakai saat fill=false) */
  width?: number;
  /** Tinggi gambar (dipakai saat fill=false) */
  height?: number;
  /** Class CSS tambahan untuk tag <img> atau <Image> */
  className?: string;
  /** Prioritas loading (true = preload, untuk LCP image) */
  priority?: boolean;
  /** Kualitas gambar (1-100, default 85) — hanya untuk next/image */
  quality?: number;
  /** Object fit seperti cover / contain / fill / none / scale-down */
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  /** Border radius */
  borderRadius?: string;
  /** Apakah gambar berasal dari URL dinamis (proxy API / CDN)? */
  isDynamic?: boolean;
  /** Fallback src jika gambar gagal dimuat */
  fallbackSrc?: string;
  /** Sizes attribute untuk responsive images */
  sizes?: string;
  /** Apakah harus mengisi container (fill mode)? */
  fill?: boolean;
  /** Style container saat fill = true (hanya untuk <div> pembungkus) */
  containerClassName?: string;
  /** Placeholder blur background color */
  placeholderColor?: string;
  /** Inline style tambahan untuk tag <img> / <Image> */
  imgStyle?: React.CSSProperties;
  /** OnLoad callback */
  onLoad?: () => void;
  /** OnError callback */
  onError?: () => void;
}

// ────────────────────────────────────────────────────────────────
// Helper: tentukan apakah src adalah static file lokal
// (diawali "/", bukan "/api/" — hanya file di /public)
// ────────────────────────────────────────────────────────────────
function isLocalStaticFile(src: string): boolean {
  return src.startsWith("/") && !src.startsWith("/api/");
}

// ────────────────────────────────────────────────────────────────
// Komponen Utama
// ────────────────────────────────────────────────────────────────
export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  quality = 85,
  objectFit = "cover",
  borderRadius,
  isDynamic,
  fallbackSrc = "/icon.webp",
  sizes = "100vw",
  fill = false,
  containerClassName = "",
  placeholderColor = "transparent",
  imgStyle: extraImgStyle,
  onLoad,
  onError,
}: OptimizedImageProps): React.ReactElement {
  const [imgError, setImgError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // ── Auto-resolve URL ──────────────────────────────────────────
  // resolveImageUrl akan:
  //  - Static file lokal (/icon.webp) → return apa adanya
  //  - URL MinIO mentah (https://...) → konversi ke /api/media/proxy/...
  //  - URL proxy admin → konversi ke proxy publik
  //  - URL null/kosong → return fallback
  // ────────────────────────────────────────────────────────────────
  const resolvedSrc = useMemo(
    () => resolveImageUrl(src, fallbackSrc),
    [src, fallbackSrc],
  );

  const finalSrc = imgError ? fallbackSrc : resolvedSrc;

  // ── Deteksi apakah className mengandung absolute positioning ──
  // Jika iya, positioning harus diterapkan ke wrapper <div>,
  // bukan ke <img>, agar ukuran wrapper tidak collapse ke 0.
  const isAbsolute = className.includes("absolute");

  // ── Tentukan mode render ────────────────────────────────────
  //
  // HANYA gunakan next/image untuk static file lokal (di /public).
  // next/image TIDAK support onError handler — jadi untuk URL
  // dinamis (proxy API, CDN, URL absolut jarak jauh) kita gunakan
  // <img> biasa agar error handling + fallback berfungsi.
  //
  // ────────────────────────────────────────────────────────────
  const useNextImage = useMemo(() => {
    if (isDynamic) return false;
    if (imgError) return false; // fallback selalu pakai <img> agar onError tetap jalan
    if (isAbsolute) return false; // mode absolute: gunakan <img>, hindari konflik width/fill next/image
    return isLocalStaticFile(finalSrc);
  }, [finalSrc, isDynamic, imgError, isAbsolute]);

  const handleError = useCallback(() => {
    setImgError(true);
    onError?.();
  }, [onError]);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    onLoad?.();
  }, [onLoad]);

  // ── Cek apakah className sudah mengandung object-* ─────────
  // Jika iya, jangan override dengan inline style objectFit
  const hasObjectFitClass = /\bobject-(cover|contain|fill|none|scale-down)\b/.test(className);

  const imgStyle: React.CSSProperties = {
    ...(!hasObjectFitClass ? { objectFit } : {}),
    ...(borderRadius ? { borderRadius } : {}),
    ...(extraImgStyle || {}),
  };

  // ── Skeleton loader — dipakai di semua mode render ──────────
  const skeletonLoader = !isLoaded && (
    <div className="absolute inset-0 animate-pulse bg-[#d5cfc9]" />
  );

  // ── Style gambar untuk mode absolute (posisi diterapkan ke wrapper) ──
  const absoluteImgStyle: React.CSSProperties = {
    ...(!hasObjectFitClass ? { objectFit } : {}),
    ...(borderRadius ? { borderRadius } : {}),
    ...(extraImgStyle || {}),
  };

  // ═══════════════════════════════════════════════════════════════
  // Render <img> biasa untuk URL dinamis / proxy
  // ═══════════════════════════════════════════════════════════════
  if (!useNextImage) {
    // ── Fill mode ────────────────────────────────────────────────
    if (fill) {
      return (
        <div
          className={`relative w-full h-full ${containerClassName}`}
          style={{ background: placeholderColor }}
        >
          {skeletonLoader}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={finalSrc}
            alt={alt}
            sizes={sizes}
            className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
              isLoaded ? "opacity-100" : "opacity-0"
            } ${className}`}
            style={imgStyle}
            onError={handleError}
            onLoad={handleLoad}
            loading={priority ? "eager" : "lazy"}
          />
        </div>
      );
    }

    // ── Non-fill, absolute mode ──────────────────────────────────
    // Render <img> langsung tanpa wrapper agar class Tailwind
    // (seperti absolute + w-[18%] + h-auto) langsung diterapkan
    // ke elemen gambar, menghindari masalah height collapse.
    if (isAbsolute) {
      return (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={finalSrc}
            alt={alt}
            sizes={sizes}
            className={`transition-opacity duration-500 ${
              isLoaded ? "opacity-100" : "opacity-0"
            } ${className}`}
            style={absoluteImgStyle}
            onError={handleError}
            onLoad={handleLoad}
            loading={priority ? "eager" : "lazy"}
          />
        </>
      );
    }

    // ── Non-fill, non-absolute mode ──────────────────────────────
    return (
      <div
        className={`relative ${containerClassName}`}
        style={{ background: placeholderColor, display: "inline-block" }}
      >
        {skeletonLoader}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={finalSrc}
          alt={alt}
          width={width ?? 800}
          height={height ?? 600}
          sizes={sizes}
          className={`transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          } ${className}`}
          style={imgStyle}
          onError={handleError}
          onLoad={handleLoad}
          loading={priority ? "eager" : "lazy"}
        />
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════
  // Render next/image HANYA untuk static file lokal
  // next/image memberikan optimasi: resize, WebP/AVIF, lazy loading
  // Catatan: next/image TIDAK support onError, tapi untuk static
  // file lokal kemungkinan gagal sangat kecil.
  // ═══════════════════════════════════════════════════════════════

  // ── Fill mode ──────────────────────────────────────────────────
  if (fill) {
    return (
      <div
        className={`relative w-full h-full ${containerClassName}`}
        style={{ background: placeholderColor }}
      >
        {skeletonLoader}
        <Image
          src={finalSrc}
          alt={alt}
          fill
          sizes={sizes}
          quality={quality}
          priority={priority}
          className={`transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          } ${className}`}
          style={imgStyle}
          onLoad={handleLoad}
        />
      </div>
    );
  }

  // ── Non-fill mode ──────────────────────────────────────────────
  return (
    <div
      className={`${isAbsolute ? className + " overflow-hidden" : "relative"} ${containerClassName}`}
      style={{ background: placeholderColor, display: isAbsolute ? undefined : "inline-block" }}
    >
      {skeletonLoader}
      <Image
        src={finalSrc}
        alt={alt}
        width={isAbsolute ? undefined : (width ?? 800)}
        height={isAbsolute ? undefined : (height ?? 600)}
        sizes={sizes}
        quality={quality}
        priority={priority}
        className={`transition-opacity duration-500 ${
          isLoaded ? "opacity-100" : "opacity-0"
        } ${isAbsolute ? "w-full h-full" : className}`}
        style={isAbsolute ? absoluteImgStyle : imgStyle}
        onLoad={handleLoad}
      />
    </div>
  );
}