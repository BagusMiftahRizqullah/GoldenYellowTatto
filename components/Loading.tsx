"use client";

export default function Loading({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative w-16 h-16 mb-4">
        {/* Spinner ring */}
        <div className="absolute inset-0 border-2 border-[#C4BCB3]/30 rounded-full" />
        <div className="absolute inset-0 border-2 border-transparent border-t-[#D4AF37] rounded-full animate-spin" />
      </div>
      <p className="text-sm text-stone-500 font-medium tracking-wider uppercase animate-pulse">
        {message}
      </p>
    </div>
  );
}

export function LoadingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-950">
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 border-2 border-stone-800 rounded-full" />
          <div className="absolute inset-0 border-2 border-transparent border-t-yellow-500 rounded-full animate-spin" />
        </div>
        <h2 className="text-lg font-bold text-yellow-500 tracking-widest uppercase mb-2">
          GoldenYellowTattoo
        </h2>
        <p className="text-xs text-stone-400 tracking-[0.2em] uppercase animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
}

export function LoadingInline() {
  return (
    <div className="flex items-center justify-center py-4">
      <div className="relative w-5 h-5">
        <div className="absolute inset-0 border-2 border-stone-700/50 rounded-full" />
        <div className="absolute inset-0 border-2 border-transparent border-t-yellow-500 rounded-full animate-spin" />
      </div>
    </div>
  );
}
