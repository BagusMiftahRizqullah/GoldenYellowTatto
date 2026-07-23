export default function TattooBaliLoading() {
  return (
    <div className="min-h-screen bg-[#f4efed]">
      {/* Hero skeleton */}
      <div className="relative w-full h-[70vh] min-h-[500px] max-h-[800px] bg-[#0f0b0a] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/85 via-[#0f0b0a]/70 to-[#1a1512]/80" />
        <div className="relative z-10 container mx-auto px-4 lg:px-14 h-full flex flex-col items-center justify-center text-center">
          <div className="h-3 w-48 bg-[#2a2522] rounded animate-pulse mb-6" />
          <div className="space-y-3 mb-8">
            <div className="h-12 sm:h-20 md:h-28 w-[280px] sm:w-[480px] md:w-[600px] bg-[#2a2522] rounded animate-pulse mx-auto" />
            <div className="h-12 sm:h-20 md:h-28 w-[200px] sm:w-[320px] md:w-[400px] bg-[#2a2522] rounded animate-pulse mx-auto" />
          </div>
          <div className="h-4 w-72 bg-[#2a2522] rounded animate-pulse mt-8" />
          <div className="h-4 w-96 bg-[#2a2522] rounded animate-pulse mt-2" />
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
            <div className="h-12 w-48 bg-[#2a2522] rounded animate-pulse" />
            <div className="h-12 w-40 bg-[#2a2522] rounded animate-pulse" />
          </div>
        </div>
      </div>
      {/* Content blocks skeleton */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className={`py-16 md:py-24 ${i % 2 === 1 ? "bg-[#0f0b0a]" : "bg-[#f4efed]"}`}>
          <div className="container mx-auto px-4 lg:px-12 max-w-4xl text-center">
            <div className={`h-3 w-32 rounded animate-pulse mx-auto mb-6 ${i % 2 === 1 ? "bg-[#2a2522]" : "bg-[#d5cfc9]"}`} />
            <div className={`h-8 w-72 rounded animate-pulse mx-auto mb-8 ${i % 2 === 1 ? "bg-[#2a2522]" : "bg-[#d5cfc9]"}`} />
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, j) => (
                <div key={j} className={`h-4 w-full rounded animate-pulse ${i % 2 === 1 ? "bg-[#2a2522]" : "bg-[#d5cfc9]"}`} />
              ))}
            </div>
          </div>
        </div>
      ))}
      {/* FAQ skeleton */}
      <div className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl text-center">
          <div className="h-3 w-32 bg-[#d5cfc9] rounded animate-pulse mx-auto mb-4" />
          <div className="h-8 w-64 bg-[#d5cfc9] rounded animate-pulse mx-auto mb-12" />
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-12 bg-[#d5cfc9] rounded animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}