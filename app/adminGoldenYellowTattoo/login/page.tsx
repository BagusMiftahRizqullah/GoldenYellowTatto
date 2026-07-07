"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn, Eye, EyeOff, Shield } from "lucide-react";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      router.push("/adminGoldenYellowTattoo");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#ede8e1] p-4">
      {/* Card */}
      <div className="w-full max-w-md bg-white/80 backdrop-blur-sm border border-[#C4BCB3]/40 rounded-2xl shadow-xl p-8">
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <Image
            src="/icon.webp"
            alt="Golden Yellow Tattoo"
            width={64}
            height={64}
            className="object-contain"
          />
        </div>

        <div className="text-center mb-8">
          <h1 className="text-xl font- tracking-[0.15em] uppercase text-[#1A1A1A] font-serif font-bold">
            Golden Yellow Tattoo
          </h1>
          <div className="flex items-center justify-center gap-2 mt-1">
            <Shield size={14} className="text-[#D4AF37]" />
            <p className="text-xs text-stone-500 font-medium tracking-wider uppercase">
              Admin Panel
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-xs text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A]/60 mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-4 py-2.5 text-sm text-[#1A1A1A] placeholder:text-stone-400 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
              placeholder="admin@goldenyellowtattoo.com"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A]/60 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-4 py-2.5 text-sm text-[#1A1A1A] placeholder:text-stone-400 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 pr-10 transition-colors"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-[#1A1A1A] transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1A1A1A] hover:bg-black disabled:bg-stone-400 text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-3.5 rounded-none flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? (
              <>
                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                Processing...
              </>
            ) : (
              <>
                <LogIn size={16} />
                Login
              </>
            )}
          </button>
        </form>

        <p className="text-[10px] text-stone-400 text-center mt-6 tracking-wider uppercase">
          &copy; {new Date().getFullYear()} Golden Yellow Tattoo
        </p>
      </div>
    </div>
  );
}