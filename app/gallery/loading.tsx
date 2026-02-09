/**
 * Gallery Page Loading Skeleton
 */
export default function GalleryLoading() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Hero Section Skeleton */}
      <section className="relative overflow-hidden border-b border-white/5 pb-16 pt-32">
        <div className="container-content">
          {/* Breadcrumb skeleton */}
          <div className="mb-8 flex items-center gap-2">
            <div className="h-4 w-12 animate-pulse rounded bg-zinc-800" />
            <div className="h-4 w-4 animate-pulse rounded bg-zinc-800" />
            <div className="h-4 w-16 animate-pulse rounded bg-zinc-800" />
          </div>

          {/* Title skeleton */}
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-6 w-6 animate-pulse rounded bg-zinc-800" />
              <div className="h-4 w-28 animate-pulse rounded bg-zinc-800" />
            </div>
            <div className="mb-6 h-14 w-80 animate-pulse rounded bg-zinc-800" />
            <div className="h-6 w-full max-w-lg animate-pulse rounded bg-zinc-800/60" />
          </div>

          {/* Stats skeleton */}
          <div className="mt-10 flex gap-8">
            <div>
              <div className="h-10 w-12 animate-pulse rounded bg-zinc-800" />
              <div className="mt-1 h-4 w-16 animate-pulse rounded bg-zinc-800/60" />
            </div>
            <div>
              <div className="h-10 w-8 animate-pulse rounded bg-zinc-800" />
              <div className="mt-1 h-4 w-20 animate-pulse rounded bg-zinc-800/60" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section Skeleton */}
      <section className="section-spacing">
        <div className="container-content">
          {/* Category filters skeleton */}
          <div className="mb-10 flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-10 w-24 animate-pulse rounded-full bg-zinc-800"
              />
            ))}
          </div>

          {/* Masonry grid skeleton */}
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
            {[
              "portrait",
              "landscape",
              "square",
              "landscape",
              "portrait",
              "square",
              "portrait",
              "landscape",
            ].map((aspect, i) => (
              <div key={i} className="mb-4 break-inside-avoid">
                <div
                  className={`animate-pulse rounded-lg bg-zinc-900 ${
                    aspect === "portrait"
                      ? "aspect-[3/4]"
                      : aspect === "landscape"
                        ? "aspect-[4/3]"
                        : "aspect-square"
                  }`}
                >
                  <div className="h-full w-full bg-gradient-to-br from-zinc-800/50 to-zinc-900/50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
