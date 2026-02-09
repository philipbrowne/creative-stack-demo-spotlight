/**
 * Services Page Loading Skeleton
 */
export default function ServicesLoading() {
  return (
    <>
      {/* Hero Section Skeleton */}
      <section className="section-spacing border-b border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 h-4 w-20 animate-pulse rounded bg-surface-tertiary" />
            <div className="mx-auto mb-6 h-12 w-72 animate-pulse rounded bg-surface-tertiary" />
            <div className="mx-auto h-6 w-80 max-w-full animate-pulse rounded bg-surface-tertiary" />
          </div>
        </div>
      </section>

      {/* Services Grid Skeleton */}
      <section className="section-spacing">
        <div className="container-content">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-stroke-subtle bg-surface-secondary/50 p-8"
              >
                {/* Icon skeleton */}
                <div className="mb-6 h-14 w-14 animate-pulse rounded-xl border border-stroke bg-surface-tertiary" />

                {/* Title skeleton */}
                <div className="mb-4 h-8 w-32 animate-pulse rounded bg-surface-tertiary" />

                {/* Description skeleton */}
                <div className="mb-6 space-y-2">
                  <div className="h-4 w-full animate-pulse rounded bg-surface-tertiary" />
                  <div className="h-4 w-full animate-pulse rounded bg-surface-tertiary" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-surface-tertiary" />
                </div>

                {/* Features skeleton */}
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((j) => (
                    <div key={j} className="flex items-center gap-3">
                      <div className="h-4 w-4 animate-pulse rounded bg-surface-tertiary" />
                      <div className="h-4 w-40 animate-pulse rounded bg-surface-tertiary" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rates Section Skeleton */}
      <section className="section-spacing border-t border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-4 h-8 w-56 animate-pulse rounded bg-surface-tertiary" />
            <div className="mx-auto mb-8 h-4 w-96 max-w-full animate-pulse rounded bg-surface-tertiary" />
            <div className="mx-auto h-12 w-40 animate-pulse rounded-full bg-surface-tertiary" />
          </div>
        </div>
      </section>
    </>
  );
}
