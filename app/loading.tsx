/**
 * Page Loading Skeleton
 * Shown automatically by Next.js during page transitions
 */
export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="text-center">
        {/* Animated loader with primary color accent */}
        <div className="relative mx-auto mb-6 h-16 w-16">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-2 border-stroke" />
          {/* Spinning arc */}
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[var(--primary)]" />
          {/* Inner pulse */}
          <div className="absolute inset-3 animate-pulse rounded-full bg-[var(--primary)]/20" />
        </div>

        {/* Loading text with shimmer effect */}
        <div className="relative overflow-hidden">
          <p className="font-serif text-lg tracking-wider text-content-muted">
            Loading
          </p>
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {/* Decorative dots */}
        <div className="mt-4 flex items-center justify-center gap-1.5">
          <span
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--primary)]"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--primary)]"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--primary)]"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  );
}
