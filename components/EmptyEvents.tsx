"use client";

import { memo } from "react";
import Link from "next/link";
import { Calendar, Sparkles, ArrowRight } from "lucide-react";

interface EmptyEventsProps {
  showCTA?: boolean;
}

export const EmptyEvents = memo(function EmptyEvents({
  showCTA = true,
}: EmptyEventsProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-stroke-subtle bg-gradient-to-br from-surface-secondary/90 via-surface-secondary/70 to-surface-secondary/50">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[var(--primary)]/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-[var(--primary)]/3 blur-2xl" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative px-8 py-16 text-center md:px-12 md:py-20">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--primary)]/20 bg-gradient-to-br from-[var(--primary)]/10 to-transparent">
          <Calendar
            className="h-9 w-9 text-[var(--primary)]"
            strokeWidth={1.5}
          />
        </div>

        {/* Heading */}
        <h2 className="font-serif text-2xl font-bold text-content md:text-3xl">
          No Upcoming Performances
        </h2>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-md text-content-secondary">
          There are no public dates scheduled at the moment. Check back soon for
          new performance announcements, or reach out directly to discuss
          booking.
        </p>

        {/* CTA Section */}
        {showCTA && (
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-black transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(var(--primary-rgb),0.5)]"
            >
              <Sparkles className="h-4 w-4" />
              Available for Engagements
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <span className="text-sm text-content-muted">
              Inquire about booking
            </span>
          </div>
        )}

        {/* Subtle accent line */}
        <div className="mx-auto mt-10 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[var(--primary)]/30" />
          <div className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]/40" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[var(--primary)]/30" />
        </div>
      </div>
    </div>
  );
});

EmptyEvents.displayName = "EmptyEvents";
