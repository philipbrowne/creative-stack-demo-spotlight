/**
 * Media Page Loading Skeleton
 */
export default function MediaLoading() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Hero Section Skeleton */}
      <section className="relative overflow-hidden border-b border-white/5 pb-16 pt-32">
        <div className="container-content">
          {/* Breadcrumb skeleton */}
          <div className="mb-8 flex items-center gap-2">
            <div className="h-4 w-12 animate-pulse rounded bg-zinc-800" />
            <div className="h-4 w-4 animate-pulse rounded bg-zinc-800" />
            <div className="h-4 w-14 animate-pulse rounded bg-zinc-800" />
          </div>

          {/* Title skeleton */}
          <div className="max-w-3xl">
            <div className="mb-6 h-14 w-64 animate-pulse rounded bg-zinc-800" />
            <div className="h-6 w-full max-w-md animate-pulse rounded bg-zinc-800/60" />
          </div>
        </div>
      </section>

      {/* Main Content Skeleton */}
      <section className="section-spacing">
        <div className="container-content">
          {/* Featured media skeleton */}
          <div className="mb-16 overflow-hidden rounded-2xl border border-white/5">
            <div className="aspect-[21/9] animate-pulse bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800">
              <div className="flex h-full flex-col items-center justify-center">
                <div className="mb-4 h-4 w-20 animate-pulse rounded bg-zinc-800" />
                <div className="mb-4 h-12 w-64 animate-pulse rounded bg-zinc-800" />
                <div className="mb-8 h-4 w-80 animate-pulse rounded bg-zinc-800/60" />
                <div className="h-14 w-40 animate-pulse rounded-full bg-zinc-800" />
              </div>
            </div>
          </div>

          {/* Tabs skeleton */}
          <div className="mb-10 flex flex-wrap gap-2 rounded-2xl border border-white/5 bg-zinc-900/50 p-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-12 w-28 animate-pulse rounded-xl bg-zinc-800"
              />
            ))}
          </div>

          {/* Media grid skeleton */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="group">
                <div className="relative aspect-video animate-pulse overflow-hidden rounded-xl border border-white/5 bg-zinc-900/80">
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/50 to-zinc-900/50" />
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-zinc-800" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-zinc-800/60" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
