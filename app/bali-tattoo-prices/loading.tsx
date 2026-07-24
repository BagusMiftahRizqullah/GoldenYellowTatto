export default function BaliTattooPricesLoading() {
  return (
    <div className="min-h-screen bg-[#f4efed]">
      {/* Hero skeleton — dark fullscreen */}
      <div className="relative w-full min-h-[80vh] flex items-center bg-[#0f0b0a] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/85 via-[#0f0b0a]/70 to-[#1a1512]/80" />
        <div className="relative z-10 container mx-auto px-4 lg:px-14 py-16 md:py-24">
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
            {/* Badge */}
            <div className="h-7 w-48 bg-[#2a2522] rounded-full animate-pulse mb-8" />
            {/* Headline */}
            <div className="space-y-3 mb-6">
              <div className="h-14 sm:h-20 md:h-28 w-[280px] sm:w-[480px] md:w-[600px] bg-[#2a2522] rounded animate-pulse mx-auto" />
              <div className="h-14 sm:h-20 md:h-28 w-[200px] sm:w-[320px] md:w-[400px] bg-[#2a2522] rounded animate-pulse mx-auto" />
            </div>
            {/* Subheadline */}
            <div className="h-4 w-72 bg-[#2a2522] rounded animate-pulse" />
            <div className="h-4 w-96 bg-[#2a2522] rounded animate-pulse mt-2 mb-10" />
            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="h-12 w-48 bg-[#2a2522] rounded animate-pulse" />
              <div className="h-12 w-48 bg-[#2a2522] rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Big Number section skeleton — dark */}
      <div className="py-16 md:py-24 bg-[#1a1512]">
        <div className="container mx-auto px-4 lg:px-14 max-w-4xl text-center">
          <div className="h-3 w-32 bg-[#2a2522] rounded animate-pulse mx-auto mb-6" />
          <div className="space-y-3 mb-8">
            <div className="h-10 sm:h-14 md:h-16 w-[280px] sm:w-[400px] md:w-[600px] bg-[#2a2522] rounded animate-pulse mx-auto" />
            <div className="h-10 sm:h-14 md:h-16 w-[200px] sm:w-[300px] md:w-[400px] bg-[#2a2522] rounded animate-pulse mx-auto" />
          </div>
          <div className="h-4 w-full max-w-lg bg-[#2a2522] rounded animate-pulse mx-auto" />
        </div>
      </div>

      {/* Table skeleton — light */}
      <div className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-14 max-w-5xl">
          <div className="text-center mb-14">
            <div className="h-3 w-32 bg-[#d5cfc9] rounded animate-pulse mx-auto mb-6" />
            <div className="h-8 w-72 bg-[#d5cfc9] rounded animate-pulse mx-auto mb-4" />
            <div className="h-4 w-64 bg-[#d5cfc9] rounded animate-pulse mx-auto" />
          </div>
          {/* Table rows */}
          <div className="rounded-lg border border-[#d5cfc9] overflow-hidden">
            <div className="bg-[#0f0b0a] p-4">
              <div className="h-4 w-full bg-[#2a2522] rounded animate-pulse" />
            </div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`p-4 border-b border-[#d5cfc9] ${i % 2 === 0 ? "bg-white/60" : "bg-[#ede8e1]/60"}`}>
                <div className="h-5 w-full bg-[#d5cfc9] rounded animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why cheaper skeleton — dark */}
      <div className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-14 max-w-4xl">
          <div className="text-center mb-14">
            <div className="h-3 w-32 bg-[#2a2522] rounded animate-pulse mx-auto mb-6" />
            <div className="h-8 w-80 bg-[#2a2522] rounded animate-pulse mx-auto mb-4" />
            <div className="h-4 w-64 bg-[#2a2522] rounded animate-pulse mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-[#1a1512] border border-[#2a2522] rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 bg-[#2a2522] rounded animate-pulse flex-shrink-0" />
                  <div className="flex-1 space-y-3">
                    <div className="h-5 w-40 bg-[#2a2522] rounded animate-pulse" />
                    <div className="h-4 w-full bg-[#2a2522] rounded animate-pulse" />
                    <div className="h-4 w-3/4 bg-[#2a2522] rounded animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Value for money skeleton — light */}
      <div className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-14 max-w-4xl">
          <div className="text-center mb-14">
            <div className="h-3 w-32 bg-[#d5cfc9] rounded animate-pulse mx-auto mb-6" />
            <div className="h-8 w-72 bg-[#d5cfc9] rounded animate-pulse mx-auto mb-4" />
            <div className="h-4 w-64 bg-[#d5cfc9] rounded animate-pulse mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-lg border border-[#d5cfc9] p-6">
                <div className="flex items-start gap-4">
                  <div className="h-9 w-9 bg-[#d5cfc9] rounded animate-pulse flex-shrink-0" />
                  <div className="flex-1 space-y-3">
                    <div className="h-5 w-40 bg-[#d5cfc9] rounded animate-pulse" />
                    <div className="h-4 w-full bg-[#d5cfc9] rounded animate-pulse" />
                    <div className="h-4 w-3/4 bg-[#d5cfc9] rounded animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Case study skeleton — dark */}
      <div className="py-16 md:py-24 bg-[#1a1512]">
        <div className="container mx-auto px-4 lg:px-14 max-w-4xl">
          <div className="text-center mb-14">
            <div className="h-3 w-32 bg-[#2a2522] rounded animate-pulse mx-auto mb-6" />
            <div className="h-8 w-72 bg-[#2a2522] rounded animate-pulse mx-auto mb-4" />
            <div className="h-4 w-80 bg-[#2a2522] rounded animate-pulse mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#231d19] border border-[#3a302a] rounded-lg p-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-5 w-full bg-[#2a2522] rounded animate-pulse mt-3 first:mt-0" />
              ))}
            </div>
            <div className="bg-[#1e1a12] border border-[#c4a35a]/20 rounded-lg p-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-5 w-full bg-[#2a2522] rounded animate-pulse mt-3 first:mt-0" />
              ))}
            </div>
          </div>
          <div className="h-14 bg-[#2a2522] rounded-lg animate-pulse mt-8" />
        </div>
      </div>

      {/* Flight math skeleton — light */}
      <div className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-14 max-w-4xl">
          <div className="bg-white rounded-lg border border-[#d5cfc9] p-8 md:p-10">
            <div className="text-center mb-8">
              <div className="h-3 w-32 bg-[#d5cfc9] rounded animate-pulse mx-auto mb-4" />
              <div className="h-8 w-72 bg-[#d5cfc9] rounded animate-pulse mx-auto" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#f4efed] rounded-lg p-5">
                <div className="h-4 w-32 bg-[#d5cfc9] rounded animate-pulse mx-auto mb-3" />
                <div className="h-9 w-28 bg-[#d5cfc9] rounded animate-pulse mx-auto" />
              </div>
              <div className="flex items-center justify-center">
                <div className="h-8 w-8 bg-[#d5cfc9] rounded animate-pulse" />
              </div>
              <div className="bg-[#c4a35a]/10 rounded-lg p-5">
                <div className="h-4 w-32 bg-[#d5cfc9] rounded animate-pulse mx-auto mb-3" />
                <div className="h-9 w-28 bg-[#d5cfc9] rounded animate-pulse mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ skeleton — dark */}
      <div className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-14 max-w-3xl">
          <div className="text-center mb-14">
            <div className="h-3 w-16 bg-[#2a2522] rounded animate-pulse mx-auto mb-6" />
            <div className="h-8 w-72 bg-[#2a2522] rounded animate-pulse mx-auto" />
          </div>
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-12 bg-[#1a1512] border border-[#2a2522] rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </div>

      {/* CTA skeleton — light */}
      <div className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-14 max-w-2xl text-center">
          <div className="h-10 sm:h-14 md:h-16 w-[280px] sm:w-[400px] md:w-[500px] bg-[#d5cfc9] rounded animate-pulse mx-auto mb-4" />
          <div className="h-8 sm:h-10 md:h-12 w-[220px] sm:w-[300px] md:w-[400px] bg-[#d5cfc9] rounded animate-pulse mx-auto mb-8" />
          <div className="h-4 w-64 bg-[#d5cfc9] rounded animate-pulse mx-auto mb-8" />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="h-12 w-48 bg-[#d5cfc9] rounded animate-pulse" />
            <div className="h-12 w-48 bg-[#d5cfc9] rounded animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}