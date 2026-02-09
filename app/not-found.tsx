"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";

/**
 * 404 Not Found Page with Search and Easter Egg Animations
 * Features glitch text effect, floating elements, ambient glow, and site search
 */

// Floating star element that drifts upward
function FloatingStar({
  delay,
  x,
  size,
}: {
  delay: number;
  x: number;
  size: number;
}) {
  return (
    <div
      className="absolute text-[var(--primary)] opacity-30"
      style={{
        left: `${x}%`,
        bottom: "20%",
        width: size,
        height: size,
        animation: `float 4s ease-out ${delay}s infinite`,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    </div>
  );
}

// Search form component
function SearchForm() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (query.trim()) {
        // Navigate to a search results page or filter existing content
        // For now, we'll navigate to the home page with a search query
        router.push(`/?search=${encodeURIComponent(query.trim())}`);
      }
    },
    [query, router],
  );

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md">
      <div className="relative">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the site..."
          className="w-full rounded-full border border-stroke bg-surface-secondary/50 px-5 py-3 pr-12 text-content placeholder-content-muted transition-colors focus:border-[var(--primary)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)]"
          aria-label="Search the site"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-content-secondary transition-colors hover:text-[var(--primary)]"
          aria-label="Submit search"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </button>
      </div>
    </form>
  );
}

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 text-center">
      {/* Floating stars */}
      <FloatingStar delay={0} x={15} size={24} />
      <FloatingStar delay={1.5} x={75} size={20} />
      <FloatingStar delay={3} x={85} size={16} />
      <FloatingStar delay={2} x={25} size={18} />

      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse, rgba(var(--primary-rgb), 0.2) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10">
        {/* 404 Number with glitch-like shadow effect */}
        <div className="relative select-none">
          {/* Shadow layer */}
          <span
            className="absolute inset-0 font-serif font-bold"
            style={{
              fontSize: "clamp(6rem, 20vw, 14rem)",
              lineHeight: 1,
              WebkitTextStroke: "1px rgba(var(--primary-rgb), 0.3)",
              color: "transparent",
            }}
            aria-hidden="true"
          >
            404
          </span>

          {/* Main 404 text */}
          <h1
            className="relative bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-800 bg-clip-text font-serif font-bold text-transparent"
            style={{ fontSize: "clamp(6rem, 20vw, 14rem)", lineHeight: 1 }}
          >
            404
          </h1>
        </div>

        {/* Message */}
        <div className="mt-6">
          <h2 className="font-serif text-2xl font-bold italic text-content sm:text-3xl">
            Lost in the Spotlight
          </h2>
          <p
            className="mx-auto mt-4 max-w-md text-content-secondary"
            style={{ lineHeight: 1.7 }}
          >
            This page seems to have missed its cue.
            <br />
            Let&apos;s get you back on stage.
          </p>
        </div>

        {/* Search */}
        <div className="mt-8">
          <SearchForm />
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-black transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--primary)",
              boxShadow: "0 4px 20px rgba(var(--primary-rgb), 0.3)",
            }}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
              />
            </svg>
            Back to Home
          </Link>
          <button
            onClick={() =>
              typeof window !== "undefined" && window.history.back()
            }
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-stroke px-7 py-3.5 font-semibold text-content-secondary transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--primary)] [@media(hover:hover)]:hover:text-content"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
            Go Back
          </button>
        </div>

        {/* Quick links */}
        <div className="mt-12 border-t border-stroke-subtle pt-8">
          <p className="mb-4 text-sm text-content-muted">Or explore:</p>
          <div className="flex flex-wrap justify-center gap-4">
            {siteConfig.nav.slice(0, 4).map((item, index) => (
              <span key={item.href} className="flex items-center gap-4">
                {index > 0 && <span className="text-content-muted">/</span>}
                <Link
                  href={item.href}
                  className="text-sm text-content-secondary transition-colors hover:text-[var(--primary)]"
                >
                  {item.label}
                </Link>
              </span>
            ))}
          </div>
        </div>

        {/* Decorative divider */}
        <div className="mt-16 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-stroke" />
          <span className="font-mono text-xs tracking-wider text-content-muted">
            NOT FOUND
          </span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-stroke" />
        </div>
      </div>

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(100px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          50% {
            transform: translateY(0) rotate(10deg);
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-100px) rotate(-10deg);
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          @keyframes float {
            0%,
            100% {
              transform: none;
              opacity: 0.3;
            }
          }
        }
      `}</style>
    </div>
  );
}
