/**
 * Events Page Loading Skeleton
 */
export default function EventsLoading() {
  return (
    <div className="min-h-dvh">
      {/* Hero Section Skeleton */}
      <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="container-content">
          <div className="max-w-3xl">
            <div className="mb-4 h-4 w-40 animate-pulse rounded bg-surface-tertiary" />
            <div className="mb-6 h-16 w-48 animate-pulse rounded bg-surface-tertiary" />
            <div className="h-6 w-full max-w-lg animate-pulse rounded bg-surface-tertiary" />
          </div>
        </div>
      </section>

      {/* Events List Skeleton */}
      <section className="section-spacing">
        <div className="container-content">
          {/* Notice skeleton */}
          <div className="mb-12 h-14 animate-pulse rounded-lg border border-[var(--primary)]/20 bg-[var(--primary)]/5" />

          {/* Events skeleton */}
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <article
                key={i}
                className="overflow-hidden rounded-2xl border border-stroke-subtle bg-gradient-to-br from-surface-secondary to-surface-secondary/50"
              >
                <div className="flex flex-col gap-6 p-6 md:flex-row md:items-start md:gap-8 md:p-8">
                  {/* Date block skeleton */}
                  <div className="flex shrink-0 items-center gap-4 md:flex-col md:items-center md:gap-1">
                    <div className="flex h-20 w-20 animate-pulse flex-col items-center justify-center rounded-xl border border-stroke bg-black/40 md:h-24 md:w-24">
                      <div className="mb-1 h-3 w-8 animate-pulse rounded bg-surface-tertiary" />
                      <div className="h-8 w-10 animate-pulse rounded bg-surface-tertiary" />
                    </div>
                  </div>

                  {/* Content skeleton */}
                  <div className="flex-1 space-y-4">
                    <div>
                      <div className="mb-2 h-8 w-48 animate-pulse rounded bg-surface-tertiary" />
                      <div className="h-5 w-24 animate-pulse rounded bg-surface-tertiary" />
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <div className="h-4 w-40 animate-pulse rounded bg-surface-tertiary" />
                      <div className="h-4 w-24 animate-pulse rounded bg-surface-tertiary" />
                      <div className="h-4 w-32 animate-pulse rounded bg-surface-tertiary" />
                    </div>

                    <div className="space-y-2">
                      <div className="h-4 w-full animate-pulse rounded bg-surface-tertiary" />
                      <div className="h-4 w-5/6 animate-pulse rounded bg-surface-tertiary" />
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                      <div className="h-10 w-32 animate-pulse rounded-full bg-surface-tertiary" />
                      <div className="h-4 w-24 animate-pulse rounded bg-surface-tertiary" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
