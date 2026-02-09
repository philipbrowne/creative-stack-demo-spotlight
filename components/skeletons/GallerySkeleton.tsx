export default function GallerySkeleton() {
  return (
    <div className="min-h-screen animate-pulse bg-[var(--bg-primary)]">
      {/* Hero section skeleton */}
      <section className="relative overflow-hidden border-b border-white/5 pb-16 pt-32">
        <div className="container-content">
          {/* Breadcrumb skeleton */}
          <div className="mb-8 flex items-center gap-2">
            <div className="h-4 w-12 rounded bg-zinc-800" />
            <div className="h-4 w-4 rounded bg-zinc-800" />
            <div className="h-4 w-16 rounded bg-zinc-800" />
          </div>

          {/* Title section skeleton */}
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-6 w-6 rounded bg-zinc-800" />
              <div className="h-4 w-28 rounded bg-zinc-800" />
            </div>
            <div className="mb-6 h-14 w-72 rounded bg-zinc-800" />
            <div className="h-6 w-[32rem] max-w-full rounded bg-zinc-800" />
          </div>

          {/* Stats skeleton */}
          <div className="mt-10 flex flex-wrap gap-8">
            <div>
              <div className="mb-1 h-9 w-16 rounded bg-zinc-800" />
              <div className="h-4 w-16 rounded bg-zinc-800" />
            </div>
            <div>
              <div className="mb-1 h-9 w-8 rounded bg-zinc-800" />
              <div className="h-4 w-20 rounded bg-zinc-800" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery section skeleton */}
      <section className="section-spacing">
        {/* Category filters skeleton */}
        <div className="container-content">
          <div className="mb-6 flex flex-wrap gap-2 sm:mb-10">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-10 w-24 rounded-full bg-zinc-800" />
            ))}
          </div>
        </div>

        {/* Masonry grid skeleton */}
        <div className="px-0 sm:container-content">
          <div className="grid grid-cols-2 gap-0.5 sm:columns-2 sm:gap-4 sm:block lg:columns-3 xl:columns-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="sm:mb-4 sm:break-inside-avoid">
                <div
                  className="overflow-hidden rounded-lg border border-white/5 bg-zinc-900"
                  style={{
                    aspectRatio:
                      i % 3 === 0 ? "3/4" : i % 3 === 1 ? "4/3" : "1/1",
                  }}
                >
                  <div className="h-full w-full bg-zinc-800/50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
