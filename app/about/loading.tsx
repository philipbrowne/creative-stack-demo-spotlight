/**
 * About Page Loading Skeleton
 */
export default function AboutLoading() {
  return (
    <>
      {/* Hero Section Skeleton */}
      <section className="section-spacing border-b border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 h-4 w-16 animate-pulse rounded bg-surface-tertiary" />
            <div className="mx-auto mb-6 h-12 w-64 animate-pulse rounded bg-surface-tertiary" />
            <div className="mx-auto h-6 w-96 max-w-full animate-pulse rounded bg-surface-tertiary" />
          </div>
        </div>
      </section>

      {/* Bio Section Skeleton */}
      <section className="section-spacing">
        <div className="container-content">
          <div className="grid items-start gap-12 lg:grid-cols-5 lg:gap-16">
            {/* Headshot skeleton */}
            <div className="lg:col-span-2">
              <div className="relative aspect-[3/4] animate-pulse overflow-hidden rounded-2xl border border-stroke bg-surface-secondary">
                <div className="absolute inset-0 bg-gradient-to-br from-surface-tertiary to-surface-secondary/50" />
              </div>
            </div>

            {/* Bio content skeleton */}
            <div className="lg:col-span-3">
              <div className="mb-6 h-10 w-48 animate-pulse rounded bg-surface-tertiary" />
              <div className="space-y-4">
                <div className="h-4 w-full animate-pulse rounded bg-surface-tertiary" />
                <div className="h-4 w-full animate-pulse rounded bg-surface-tertiary" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-surface-tertiary" />
                <div className="h-4 w-full animate-pulse rounded bg-surface-tertiary" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-surface-tertiary" />
              </div>

              {/* Quick facts skeleton */}
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div className="h-24 animate-pulse rounded-xl border border-stroke-subtle bg-surface-secondary/50" />
                <div className="h-24 animate-pulse rounded-xl border border-stroke-subtle bg-surface-secondary/50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section Skeleton */}
      <section className="section-spacing border-t border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-3xl">
            <div className="mx-auto mb-8 h-8 w-64 animate-pulse rounded bg-surface-tertiary" />
            <div className="h-64 animate-pulse rounded-2xl border border-stroke bg-surface-secondary/50" />
          </div>
        </div>
      </section>
    </>
  );
}
