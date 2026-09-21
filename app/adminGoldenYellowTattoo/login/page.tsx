"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogIn, Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import { loginApi } from "@/lib/api-client";
import { useSettings } from "@/hooks/usePublicQueries";
import { resolveImageUrl } from "@/lib/media-utils";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Panel kiri (dengan video) hanya tampil mulai breakpoint lg. Video dipasang
  // lewat efek, bukan dirender di HTML server, karena elemen <video autoPlay>
  // tetap diunduh browser walau parent-nya display:none — di HP itu ~1,3 MB
  // video + poster yang tidak pernah terlihat dan berebut bandwidth dengan
  // JavaScript form login.
  const [showVideo, setShowVideo] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const update = () => setShowVideo(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const { data } = useSettings();
  const defaultLogo = "/icon.webp";
  const navbarLogo = useMemo(() => {
    if (data && typeof data === "object" && "navbar_logo" in data && data.navbar_logo) {
      return resolveImageUrl(data.navbar_logo as string);
    }
    return defaultLogo;
  }, [data]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginApi({ email, password });

      // Save expiresAt di localStorage untuk pengecekan auto-logout
      if (data.expiresAt) {
        localStorage.setItem("admin_expires_at", data.expiresAt);
      }

      router.push("/adminGoldenYellowTattoo");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F5EFE6]">
      {/* LEFT PANEL — Dark branding side with video background */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[40%] relative overflow-hidden bg-[#0f0b0a]">
        {/* Video Background — hanya dipasang di layar lg ke atas */}
        {showVideo && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/hero-video-thumbnail.webp"
            aria-hidden="true"
            tabIndex={-1}
            disablePictureInPicture
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        )}

        {/* Dark Overlay with gradient */}
        <div className="absolute inset-0 bg-[#0f0b0a]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0b0a] via-[#0f0b0a]/60 to-transparent" />

        {/* Gold accent lines — left edge */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col gap-3 pl-8 xl:pl-12 justify-center">
          <div className="w-[2px] h-12 bg-[#ba8426]/30" />
          <div className="w-[2px] h-20 bg-[#ba8426]/50" />
          <div className="w-[2px] h-12 bg-[#ba8426]/30" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-16 w-full">
          {/* Logo */}
          <div className="mb-10">
            <div className="relative inline-block">
              <div className="absolute -inset-8 bg-[#ba8426]/10 rounded-full blur-3xl" />
              <Image
                src={navbarLogo}
                alt="Golden Yellow Tattoo"
                width={160}
                height={50}
                className="object-contain relative z-10"
                unoptimized
              />
            </div>
          </div>

          <div className="flex items-center gap-2 mb-8">
            <div className="h-[2px] w-6 bg-[#ba8426]" />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#ba8426]/60">
              Admin Panel
            </span>
          </div>

          <p className="text-sm text-[#A89F91] leading-relaxed max-w-sm">
            Where artistry meets precision. Manage bookings, showcase portfolio pieces, and craft
            the Golden Yellow experience.
          </p>

          {/* Decorative quote */}
          <div className="mt-12 pt-8 border-t border-[#F5EFE6]/8">
            <p className="text-xs text-[#A89F91]/60 italic font-serif leading-relaxed">
              &ldquo;Every tattoo tells a story.
              <br />
              Make yours legendary.&rdquo;
            </p>
          </div>
        </div>

        {/* Bottom gold gradient line */}
        <div className="absolute bottom-0 left-8 right-8 xl:left-12 xl:right-12 h-[2px] bg-gradient-to-r from-transparent via-[#ba8426]/40 to-transparent" />
      </div>

      {/* RIGHT PANEL — Login form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 lg:p-16 bg-[#F5EFE6]">
        <div className="w-full max-w-md">
          {/* Mobile logo (visible only on small screens) */}
          <div className="lg:hidden text-center mb-10">
            <Image
              src={navbarLogo}
              alt="Golden Yellow Tattoo"
              width={56}
              height={56}
              className="object-contain mx-auto mb-4"
              unoptimized
            />
            <h2 className="font-serif text-2xl font-bold text-[#1a1512]">
              Golden Yellow <span className="text-[#ba8426]">Tattoo</span>
            </h2>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#ba8426]/60 mt-2">
              Admin Panel
            </p>
          </div>

          {/* Form heading (desktop) */}
          <div className="hidden lg:block mb-10">
            <h2 className="font-serif text-2xl font-bold text-[#1a1512] mb-2">
              Welcome back
            </h2>
            <p className="text-sm text-[#6B5E53]">
              Sign in to access the admin dashboard.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[11px] font-bold tracking-[0.15em] uppercase text-[#6B5E53] mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-[#D4C8B8] px-4 py-3.5 text-sm text-[#1a1512] placeholder:text-[#A89F91] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
                placeholder="admin@goldenyellowtattoo.com"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold tracking-[0.15em] uppercase text-[#6B5E53] mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white border border-[#D4C8B8] px-4 py-3.5 text-sm text-[#1a1512] placeholder:text-[#A89F91] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 pr-12 transition-all"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A89F91] hover:text-[#ba8426] transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0f0b0a] hover:bg-[#1a1512] disabled:bg-[#0f0b0a]/40 text-[#F5EFE6] text-[11px] font-bold tracking-[0.2em] uppercase py-4 flex items-center justify-center gap-3 transition-all duration-300 group"
            >
              {loading ? (
                <>
                  <span className="animate-spin h-4 w-4 border-2 border-[#F5EFE6] border-t-transparent rounded-full" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn size={16} className="group-hover:translate-x-1 transition-transform" />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-10 pt-6 border-t border-[#D4C8B8] text-center">
            <p className="text-[11px] text-[#A89F91] tracking-wider">
              &copy; {new Date().getFullYear()} Golden Yellow Tattoo. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
