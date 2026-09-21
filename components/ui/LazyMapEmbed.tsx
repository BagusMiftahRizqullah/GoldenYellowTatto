"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

interface LazyMapEmbedProps {
  src: string;
  title: string;
  className?: string;
}

/**
 * Peta Google yang baru dimuat saat hampir masuk viewport.
 *
 * Atribut loading="lazy" saja tidak cukup: Chrome memuat iframe lazy yang masih
 * ratusan piksel di bawah layar, sehingga embed peta menarik ±560 KB JavaScript
 * dari maps.googleapis.com pada muatan awal halaman. Dengan IntersectionObserver
 * biaya itu baru muncul saat pengunjung benar-benar mendekati petanya.
 */
export default function LazyMapEmbed({ src, title, className = "" }: LazyMapEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    // Tanpa IntersectionObserver (browser lama), muat langsung agar peta tetap ada.
    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {shouldLoad ? (
        <iframe
          src={src}
          width="100%"
          height="100%"
          className="h-full w-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={title}
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center bg-[#2a2522]"
          aria-hidden="true"
        >
          <MapPin size={28} className="text-[#ba8426]/40" />
        </div>
      )}
    </div>
  );
}
