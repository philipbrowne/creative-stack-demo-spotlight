import { ReactNode } from "react";

export interface BlockQuoteProps {
  children: ReactNode;
  className?: string;
  /**
   * Attribution/citation for the quote
   */
  cite?: string;
  /**
   * Visual variant
   * - 'default': Left border with quote icon background
   * - 'centered': Centered with large quote marks
   */
  variant?: "default" | "centered";
}

export default function BlockQuote({
  children,
  className = "",
  cite,
  variant = "default",
}: BlockQuoteProps) {
  if (variant === "centered") {
    return (
      <figure className={`my-8 text-center ${className}`}>
        <blockquote className="relative mx-auto max-w-2xl px-8">
          <span
            className="absolute -top-4 left-0 font-serif text-8xl leading-none text-[var(--primary)] opacity-20 select-none"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <p className="relative z-10 font-serif text-xl italic text-content-secondary md:text-2xl">
            {children}
          </p>
          <span
            className="absolute -bottom-12 right-0 font-serif text-8xl leading-none text-[var(--primary)] opacity-20 select-none"
            aria-hidden="true"
          >
            &rdquo;
          </span>
        </blockquote>
        {cite && (
          <figcaption className="mt-6 text-sm text-content-muted">
            &mdash; {cite}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={`my-6 ${className}`}>
      <blockquote className="relative border-l-4 border-[var(--primary)] pl-6 py-2">
        {/* Background quote icon */}
        <span
          className="absolute -left-2 -top-2 font-serif text-6xl leading-none text-[var(--primary)] opacity-10 select-none"
          aria-hidden="true"
        >
          &ldquo;
        </span>
        <div className="relative z-10 text-lg italic text-content-secondary leading-relaxed">
          {children}
        </div>
      </blockquote>
      {cite && (
        <figcaption className="mt-3 pl-6 text-sm text-content-muted">
          &mdash; {cite}
        </figcaption>
      )}
    </figure>
  );
}
