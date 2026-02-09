export default function MediaSkeleton() {
  return (
    <div className="min-h-screen animate-pulse bg-[var(--bg-primary)]">
      {/* Hero section skeleton */}
      <section className="relative overflow-hidden border-b border-white/5 pb-8 pt-32">
        <div className="container-content">
          {/* Breadcrumb skeleton */}
          <div className="mb-8 flex items-center gap-2">
            <div className="h-4 w-12 rounded bg-zinc-800" />
            <div className="h-4 w-4 rounded bg-zinc-800" />
            <div className="h-4 w-16 rounded bg-zinc-800" />
          </div>

          {/* Title skeleton */}
          <div className="max-w-3xl">
            <div className="mb-4 h-12 w-48 rounded bg-zinc-800" />
            <div className="h-6 w-96 max-w-full rounded bg-zinc-800" />
          </div>
        </div>
      </section>

      {/* Featured video skeleton */}
      <section className="section-spacing border-b border-white/5">
        <div className="container-content">
          <div className="mx-auto max-w-4xl">
            <div className="mb-6 flex justify-center">
              <div className="h-4 w-40 rounded bg-zinc-800" />
            </div>
            <div className="relative rounded-2xl p-3 sm:p-4">
              <div className="aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-zinc-900" />
            </div>
            <div className="mt-6 flex flex-col items-center gap-2">
              <div className="h-4 w-20 rounded bg-zinc-800" />
              <div className="h-6 w-64 rounded bg-zinc-800" />
              <div className="h-4 w-80 max-w-full rounded bg-zinc-800" />
            </div>
          </div>
        </div>
      </section>

      {/* Audio playlist skeleton */}
      <section className="section-spacing">
        <div className="container-content">
          <div className="mb-8 flex flex-col items-center gap-2">
            <div className="h-4 w-24 rounded bg-zinc-800" />
            <div className="h-4 w-32 rounded bg-zinc-800" />
          </div>

          <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
            {/* Sidebar skeleton */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-xl border border-white/5 bg-zinc-900/30 p-4">
                <div className="mb-4 h-4 w-20 rounded bg-zinc-800" />
                <div className="space-y-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-10 rounded-lg bg-zinc-800" />
                  ))}
                </div>
              </div>
            </aside>

            {/* Audio list skeleton */}
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4"
                >
                  <div className="h-10 w-10 flex-shrink-0 rounded-full bg-zinc-800" />
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 h-5 w-48 max-w-full rounded bg-zinc-800" />
                    <div className="h-3 w-24 rounded bg-zinc-800" />
                  </div>
                  <div className="hidden h-4 w-12 rounded bg-zinc-800 sm:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
