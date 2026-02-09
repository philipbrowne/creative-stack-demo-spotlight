"use client";

import { useEffect } from "react";
import Link from "next/link";
import { logger } from "@/lib/logger";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Global Error Boundary
 * Displays when an unhandled error occurs in the application
 */
export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log error with context
    logger.error("Application error", error, {
      component: "ErrorBoundary",
      action: "uncaught_error",
    });
  }, [error]);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 text-center">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse, rgba(239, 68, 68, 0.2) 0%, transparent 60%)",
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
      <div className="relative z-10 flex flex-col items-center">
        {/* Pulsing error icon */}
        <div className="mb-8 animate-pulse">
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full blur-xl"
              style={{ backgroundColor: "rgba(239, 68, 68, 0.3)" }}
            />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10">
              <svg
                className="h-12 w-12 text-red-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Error Number */}
        <h1
          className="bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-800 bg-clip-text font-serif font-bold text-transparent"
          style={{ fontSize: "clamp(4rem, 15vw, 10rem)", lineHeight: 1 }}
        >
          500
        </h1>

        {/* Message */}
        <div>
          <h2 className="mt-6 font-serif text-2xl font-bold italic text-content sm:text-3xl">
            Something Went Wrong
          </h2>
          <p
            className="mx-auto mt-4 max-w-md text-content-secondary"
            style={{ lineHeight: 1.7 }}
          >
            We encountered an unexpected error.
            <br />
            Let&apos;s try to get things working again.
          </p>
        </div>

        {/* Error details (development only) */}
        {process.env.NODE_ENV === "development" && error.message && (
          <div className="mx-auto mt-6 max-w-2xl rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-left">
            <p className="mb-1 text-xs font-medium uppercase tracking-wider text-red-400">
              Error Details
            </p>
            <p className="font-mono text-sm text-red-300 break-all">
              {error.message}
            </p>
            {error.digest && (
              <p className="mt-2 font-mono text-xs text-content-muted">
                Digest: {error.digest}
              </p>
            )}
            {/* Stack trace in development */}
            {error.stack && (
              <details className="mt-4">
                <summary className="cursor-pointer text-xs font-medium uppercase tracking-wider text-red-400 hover:text-red-300">
                  Stack Trace
                </summary>
                <pre className="mt-2 max-h-64 overflow-auto rounded bg-surface-secondary/30 p-3 font-mono text-xs text-content-secondary whitespace-pre-wrap break-all">
                  {error.stack}
                </pre>
              </details>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={reset}
            className="group inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-black transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--primary)",
              boxShadow: "0 4px 20px rgba(var(--primary-rgb), 0.3)",
            }}
          >
            <svg
              className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-stroke px-7 py-3.5 font-semibold text-content-secondary transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--primary)] [@media(hover:hover)]:hover:text-content"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
              />
            </svg>
            Back to Home
          </Link>
        </div>

        {/* Error digest for debugging */}
        {error.digest && (
          <p className="mt-8 font-mono text-xs text-content-muted">
            Error ID: {error.digest}
          </p>
        )}

        {/* Decorative divider */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-zinc-700" />
          <span className="font-mono text-xs tracking-wider text-content-muted">
            ERROR
          </span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-zinc-700" />
        </div>
      </div>
    </div>
  );
}
