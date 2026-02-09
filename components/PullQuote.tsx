"use client";

import { m } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export interface PullQuoteProps {
  /** The quote text (without quotation marks) */
  text: string;
  /** Attribution - who said the quote */
  attribution?: string;
  /** Border color - defaults to primary */
  borderColor?: string;
  /** Add decorative quotation marks */
  decorative?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Animate on scroll */
  animate?: boolean;
}

/**
 * Pull Quote Component
 * Displays a featured quote with left border accent
 */
export default function PullQuote({
  text,
  attribution,
  borderColor,
  decorative = false,
  className = "",
  animate = true,
}: PullQuoteProps) {
  const content = (
    <blockquote
      className={`relative border-l-4 pl-6 ${className}`}
      style={{ borderLeftColor: borderColor || "var(--primary)" }}
    >
      {decorative && (
        <span
          className="absolute -left-2 -top-4 font-serif text-6xl leading-none opacity-20"
          style={{ color: borderColor || "var(--primary)" }}
          aria-hidden="true"
        >
          &ldquo;
        </span>
      )}
      <p className="font-serif text-xl italic text-content-secondary md:text-2xl">
        {decorative ? text : `"${text}"`}
      </p>
      {attribution && (
        <cite className="mt-3 block text-sm font-medium not-italic text-content-muted">
          — {attribution}
        </cite>
      )}
    </blockquote>
  );

  if (animate) {
    return (
      <m.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {content}
      </m.div>
    );
  }

  return content;
}

/**
 * Inline Pull Quote for use within prose content
 */
export function InlinePullQuote({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <aside
      className={`my-8 border-l-4 border-[var(--primary)] bg-surface-secondary/30 p-6 ${className}`}
    >
      <p className="font-serif text-lg italic text-content-secondary">
        &ldquo;{text}&rdquo;
      </p>
    </aside>
  );
}

/**
 * Large decorative pull quote for hero sections
 */
export function HeroPullQuote({
  text,
  attribution,
  className = "",
}: {
  text: string;
  attribution?: string;
  className?: string;
}) {
  return (
    <blockquote className={`relative text-center ${className}`}>
      <span
        className="absolute -top-8 left-1/2 -translate-x-1/2 font-serif text-8xl leading-none text-[var(--primary)] opacity-20"
        aria-hidden="true"
      >
        &ldquo;
      </span>
      <p className="relative font-serif text-2xl italic text-content md:text-3xl lg:text-4xl">
        &ldquo;{text}&rdquo;
      </p>
      {attribution && (
        <cite className="mt-6 block text-base font-medium not-italic text-content-secondary">
          — {attribution}
        </cite>
      )}
    </blockquote>
  );
}
