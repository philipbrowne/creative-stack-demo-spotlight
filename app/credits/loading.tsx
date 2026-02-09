/**
 * Credits Page Loading Skeleton
 */
export default function CreditsLoading() {
  return (
    <div className="min-h-dvh">
      {/* Hero Section Skeleton */}
      <section className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40">
        <div className="container-content">
          <div className="max-w-3xl">
            <div className="mb-4 h-4 w-36 animate-pulse rounded bg-surface-tertiary" />
            <div className="mb-6 h-16 w-80 animate-pulse rounded bg-surface-tertiary" />
            <div className="h-6 w-full max-w-lg animate-pulse rounded bg-surface-tertiary" />
          </div>
        </div>
      </section>

      {/* Filter & Grid Section Skeleton */}
      <section className="section-spacing">
        <div className="container-content">
          {/* Notice skeleton */}
          <div className="mb-8 h-14 animate-pulse rounded-lg border border-[var(--primary)]/20 bg-[var(--primary)]/5" />

          {/* Category filters skeleton */}
          <div className="mb-10 flex flex-wrap gap-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-10 w-24 animate-pulse rounded-full bg-surface-tertiary"
              />
            ))}
          </div>

          {/* Credits grid skeleton */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <article
                key={i}
                className="overflow-hidden rounded-xl border border-stroke-subtle bg-gradient-to-br from-surface-secondary to-surface-secondary/50 p-6"
              >
                {/* Header skeleton */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="h-6 w-20 animate-pulse rounded-full bg-surface-tertiary" />
                  <div className="h-4 w-12 animate-pulse rounded bg-surface-tertiary" />
                </div>

                {/* Title skeleton */}
                <div className="mb-2 h-6 w-40 animate-pulse rounded bg-surface-tertiary" />
                <div className="mb-3 h-5 w-24 animate-pulse rounded bg-surface-tertiary" />

                {/* Organization skeleton */}
                <div className="mb-4 h-4 w-36 animate-pulse rounded bg-surface-tertiary" />

                {/* Details skeleton */}
                <div className="space-y-1 border-t border-stroke-subtle pt-4">
                  <div className="h-3 w-32 animate-pulse rounded bg-surface-tertiary" />
                  <div className="h-3 w-28 animate-pulse rounded bg-surface-tertiary" />
                </div>
              </article>
            ))}
          </div>

          {/* Stats skeleton */}
          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-xl border border-stroke-subtle bg-surface-secondary/50"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
