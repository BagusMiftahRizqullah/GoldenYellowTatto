"use client";

import Image from "next/image";
import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { resolveImageUrl } from "@/lib/media-utils";

// ────────────────────────────────────────────────────────────────
// Helper: useStableCallback — menyimpan callback terbaru dalam ref
// agar useEffect tidak perlu bergantung pada callback sebagai dep.
// Mencegah infinite re-render loop saat parent memberikan inline fn.
// ────────────────────────────────────────────────────────────────
function useStableCallback<T extends (...args: never[]) => void>(fn: T): T {
  const ref = useRef(fn);
  ref.current = fn;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useCallback(((...args: Parameters<T>) => {
    ref.current(...args);
  }) as T, []);
}

// ────────────────────────────────────────────────────────────────
// Tipe Props
// ────────────────────────────────────────────────────────────────
interface OptimizedImageProps {
  /** URL image (lokal /public, proxy API, atau absolut jarak jauh) */
  src: string;
  /** Alt text untuk aksesibilitas dan SEO */
  alt: string;
  /** Lebar image (dipakai saat fill=false) */
  width?: number;
  /** Tinggi image (dipakai saat fill=false) */
  height?: number;
  /** Class CSS tambahan untuk tag <img> atau <Image> */
  className?: string;
  /** Prioritas loading (true = preload, untuk LCP image) */
  priority?: boolean;
  /** Kualitas image (1-100, default 85) — hanya untuk next/image */
  quality?: number;
  /** Object fit seperti cover / contain / fill / none / scale-down */
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  /** Border radius */
  borderRadius?: string;
  /** Apakah image berasal dari URL dinamis (proxy API / CDN)? */
  isDynamic?: boolean;
  /** Fallback src jika image gagal dimuat */
  fallbackSrc?: string;
  /** Sizes attribute untuk responsive images */
  sizes?: string;
  /** Kandidat lebar untuk srcSet image dari public media proxy */
  responsiveWidths?: number[];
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

function isPublicMediaProxy(src: string): boolean {
  return src.startsWith("/api/media/proxy/");
}

function buildMediaVariantUrl(src: string, width: number, quality: number): string {
  const separator = src.includes("?") ? "&" : "?";
  return `${src}${separator}w=${width}&f=webp&q=${Math.min(quality, 90)}`;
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
  responsiveWidths,
  fill = false,
  containerClassName = "",
  placeholderColor = "transparent",
  imgStyle: extraImgStyle,
  onLoad,
  onError,
}: OptimizedImageProps): React.ReactElement {
  const [imgError, setImgError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const previousResolvedSrcRef = useRef<string | null>(null);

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

  const dynamicImage = useMemo(() => {
    if (!isPublicMediaProxy(finalSrc)) {
      return { src: finalSrc, srcSet: undefined as string | undefined };
    }

    const maxWidth = Math.max(width ?? 800, 400) * 2;
    const requestedWidths = responsiveWidths?.filter(
      (candidate) => candidate > 0 && candidate <= 1920,
    );
    const widthCandidates = requestedWidths?.length
      ? requestedWidths
      : [320, 480, 640, 800, 1200, 1600]
          .filter((candidate) => candidate <= maxWidth)
          .concat(Math.min(maxWidth, 1920));
    const widths = Array.from(
      new Set(widthCandidates),
    ).sort((a, b) => a - b);

    return {
      src: buildMediaVariantUrl(finalSrc, widths[widths.length - 1], quality),
      srcSet: widths
        .map((candidate) => `${buildMediaVariantUrl(finalSrc, candidate, quality)} ${candidate}w`)
        .join(", "),
    };
  }, [finalSrc, quality, responsiveWidths, width]);

  // ── Reset loading state setiap kali src image berubah ────────
  // Penting: saat fallback diaktifkan (finalSrc berubah),
  // isLoaded harus di-reset agar skeleton loader muncul kembali
  // dan opacity transition berjalan dari 0 → 1 untuk image baru.
  useEffect(() => {
    if (previousResolvedSrcRef.current === null) {
      previousResolvedSrcRef.current = resolvedSrc;
      return;
    }

    if (previousResolvedSrcRef.current !== resolvedSrc) {
      previousResolvedSrcRef.current = resolvedSrc;
      setImgError(false);
      setIsLoaded(false);
    }
  }, [resolvedSrc]);

  const handleError = useCallback(() => {
    setIsLoaded(false);
    setImgError(true);
    onError?.();
  }, [onError]);

  const handleLoad = useStableCallback(() => {
    setIsLoaded(true);
    onLoad?.();
  });

  const handleImageRef = useCallback((node: HTMLImageElement | null) => {
    imgRef.current = node;
    if (node?.complete && node.naturalWidth > 0) {
      handleLoad();
    }
  }, [finalSrc, handleLoad]);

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

  // ── Cek apakah className sudah mengandung object-* ─────────
  // Jika iya, jangan override dengan inline style objectFit
  const hasObjectFitClass = /\bobject-(cover|contain|fill|none|scale-down)\b/.test(className);

  const imgStyle: React.CSSProperties = {
    ...(!hasObjectFitClass ? { objectFit } : {}),
    ...(borderRadius ? { borderRadius } : {}),
    ...(extraImgStyle || {}),
  };

  // ── Themed image spinner — dipakai di semua mode render ─────
  const skeletonLoader = !isLoaded && (
    <div className="absolute inset-0 flex items-center justify-center bg-[#d5cfc9]">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-transparent border-r-[#ba8426]/30 border-t-[#ba8426]" role="status" aria-label="Loading image" />
    </div>
  );

  // ── Style image untuk mode absolute (posisi diterapkan ke wrapper) ──
  const absoluteImgStyle: React.CSSProperties = {
    ...(!hasObjectFitClass ? { objectFit } : {}),
    ...(borderRadius ? { borderRadius } : {}),
    ...(extraImgStyle || {}),
  };

  // ── Key unik untuk memaksa re-mount <img> saat src berubah ──
  // Ini penting agar browser me-load ulang image ketika terjadi
  // fallback dari src asli ke fallbackSrc setelah error.
  const imgKey = useMemo(() => {
    // Buat hash sederhana dari finalSrc untuk key
    let hash = 0;
    for (let i = 0; i < finalSrc.length; i++) {
      const char = finalSrc.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return `${hash}-${imgError ? "err" : "ok"}`;
  }, [finalSrc, imgError]);

  // ═══════════════════════════════════════════════════════════════
  // Render <img> biasa untuk URL dinamis / proxy
  // ═══════════════════════════════════════════════════════════════
  if (!useNextImage) {
    // ── Fill mode ────────────────────────────────────────────────
    if (fill) {
      return (
        <div
          className={`absolute inset-0 ${containerClassName}`}
          style={{ background: placeholderColor }}
        >
          {skeletonLoader}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={handleImageRef}
            key={imgKey}
            src={dynamicImage.src}
            srcSet={dynamicImage.srcSet}
            alt={alt}
            sizes={sizes}
            className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
              isLoaded ? "opacity-100" : "opacity-0"
            } ${className}`}
            style={imgStyle}
            onError={handleError}
            onLoad={handleLoad}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
          />
        </div>
      );
    }

    // ── Non-fill, absolute mode ──────────────────────────────────
    // Render <img> langsung tanpa wrapper agar class Tailwind
    // (seperti absolute + w-[18%] + h-auto) langsung diterapkan
    // ke elemen image, menghindari masalah height collapse.
    if (isAbsolute) {
      return (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={handleImageRef}
            key={imgKey}
            src={dynamicImage.src}
            srcSet={dynamicImage.srcSet}
            alt={alt}
            sizes={sizes}
            className={`transition-opacity duration-500 ${
              isLoaded ? "opacity-100" : "opacity-0"
            } ${className}`}
            style={absoluteImgStyle}
            onError={handleError}
            onLoad={handleLoad}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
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
          ref={handleImageRef}
          key={imgKey}
          src={dynamicImage.src}
          srcSet={dynamicImage.srcSet}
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
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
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
        className={`absolute inset-0 ${containerClassName}`}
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
