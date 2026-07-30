"use client";

export default function Loading({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative mb-4 h-12 w-12">
        <div className="absolute inset-0 rounded-full border border-[#ba8426]/20" />
        <div className="absolute inset-1 animate-spin rounded-full border-2 border-transparent border-r-[#ba8426]/30 border-t-[#ba8426]" />
        <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#ba8426]" />
      </div>
      <p className="animate-pulse font-sans text-[9px] font-semibold uppercase tracking-[0.3em] text-[#8a7e78]">
        {message}
      </p>
    </div>
  );
}

export function LoadingPage() {
  return (
    <main
      className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center bg-transparent px-4 backdrop-blur-sm"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="relative w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#ba8426]/20 bg-[#0f0b0a]/90 px-8 py-9 text-center shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#ba8426]/60 to-transparent" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ba8426]/[0.05] blur-3xl" />

        <div className="relative mx-auto mb-6 h-16 w-16">
          <div className="absolute inset-0 rounded-full border border-[#ba8426]/15" />
          <div className="absolute inset-1 animate-spin rounded-full border-2 border-transparent border-r-[#ba8426]/35 border-t-[#ba8426]" />
          <div className="absolute inset-[14px] animate-[spin_2.4s_linear_infinite_reverse] rounded-full border border-transparent border-b-[#F5EFE6]/50" />
          <span className="absolute left-1/2 top-1/2 block h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#ba8426]" />
        </div>

        <div className="relative mb-3 flex items-center justify-center gap-3">
          <span className="h-px w-6 bg-[#ba8426]/25" />
          <span className="font-serif text-base tracking-[0.16em] text-[#F5EFE6]">
            GOLDEN YELLOW
          </span>
          <span className="h-px w-6 bg-[#ba8426]/25" />
        </div>
        <p className="relative animate-pulse font-sans text-[8px] font-semibold uppercase tracking-[0.32em] text-[#ba8426]/70">
          Preparing your experience
        </p>
        <span className="sr-only">Loading...</span>
      </div>
    </main>
  );
}

export function LoadingInline() {
  return (
    <div className="flex items-center justify-center py-4">
      <div className="relative h-7 w-7" role="status" aria-label="Loading">
        <div className="absolute inset-0 rounded-full border border-[#ba8426]/20" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-r-[#ba8426]/30 border-t-[#ba8426]" />
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
