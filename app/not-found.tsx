import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#ede8e1] flex items-center justify-center px-4">
      <div className="text-center max-w-md mx-auto">

        {/* 404 */}
        <h1 className="font-serif text-[120px] md:text-[160px] font-light leading-none text-[#1A1A1A]/20 tracking-tight select-none">
          404
        </h1>

        {/* Title */}
        <h2 className="font-serif text-2xl md:text-3xl font-medium tracking-widest uppercase text-[#1A1A1A] mt-1">
          Page Not Found
        </h2>

        {/* Divider */}
        <div className="flex items-center justify-center gap-2 mt-8 mb-6">
          <span className="h-px w-8 bg-[#C4BCB3]" />
          <span className="h-px w-1 bg-[#C4BCB3]" />
          <span className="h-px w-8 bg-[#C4BCB3]" />
        </div>

        {/* Description */}
        <p className="font-sans text-sm text-[#1A1A1A]/60 leading-relaxed mb-10 tracking-wide">
          The page you&#39;re looking for doesn&#39;t exist or has been moved.
          Perhaps a wrong turn on your journey through ink and art.
        </p>

        {/* CTA */}
        <Link
          href="/"
          className="inline-block bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-3.5 px-8 transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}