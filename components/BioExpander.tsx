"use client";

import { useState, type ReactNode } from "react";
import { m, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface BioExpanderProps {
  /** Content to display (can be paragraphs or any ReactNode) */
  children: ReactNode;
  /** Number of items to show initially on mobile */
  mobileLimit?: number;
  /** Text for the expand button */
  expandText?: string;
  /** Text for the collapse button */
  collapseText?: string;
  /** Always expand on desktop */
  alwaysExpandOnDesktop?: boolean;
  /** Show fade gradient when collapsed */
  showFade?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Bio Expander Component
 * Collapses long bio content on mobile with "Read full bio" button
 */
export default function BioExpander({
  children,
  mobileLimit = 3,
  expandText = "Read full bio",
  collapseText = "Show less",
  alwaysExpandOnDesktop = true,
  showFade = true,
  className = "",
}: BioExpanderProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Convert children to array for slicing
  const childArray = Array.isArray(children) ? children : [children];
  const hasMore = childArray.length > mobileLimit;

  return (
    <div className={className}>
      {/* Desktop: show all content */}
      {alwaysExpandOnDesktop && (
        <div className="hidden lg:block">{children}</div>
      )}

      {/* Mobile: collapsible content */}
      <div className={alwaysExpandOnDesktop ? "lg:hidden" : ""}>
        <div className="relative">
          {/* Visible content */}
          <div>{isExpanded ? children : childArray.slice(0, mobileLimit)}</div>

          {/* Fade gradient when collapsed */}
          {!isExpanded && hasMore && showFade && (
            <div
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050505] to-transparent"
              aria-hidden="true"
            />
          )}
        </div>

        {/* Expand/collapse button */}
        {hasMore && (
          <AnimatePresence mode="wait">
            <m.button
              key={isExpanded ? "collapse" : "expand"}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-6 flex items-center gap-2 text-[var(--primary)] transition-colors hover:text-[var(--primary-light)]"
            >
              <span className="text-sm font-medium">
                {isExpanded ? collapseText : expandText}
              </span>
              <m.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="h-4 w-4" />
              </m.span>
            </m.button>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

/**
 * Paragraph-based bio expander
 * Takes an array of paragraph strings
 */
export function ParagraphExpander({
  paragraphs,
  mobileLimit = 3,
  firstParagraphDropCap = true,
  className = "",
}: {
  paragraphs: string[];
  mobileLimit?: number;
  firstParagraphDropCap?: boolean;
  className?: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasMore = paragraphs.length > mobileLimit;

  const visibleParagraphs = isExpanded
    ? paragraphs
    : paragraphs.slice(0, mobileLimit);

  return (
    <div className={className}>
      {/* Desktop: show all */}
      <div className="hidden lg:block space-y-6">
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className={`text-content-secondary leading-relaxed ${
              i === 0 && firstParagraphDropCap
                ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-[var(--primary)]"
                : ""
            }`}
          >
            {p}
          </p>
        ))}
      </div>

      {/* Mobile: collapsible */}
      <div className="lg:hidden">
        <div className="relative space-y-6">
          {visibleParagraphs.map((p, i) => (
            <p
              key={i}
              className={`text-content-secondary leading-relaxed ${
                i === 0 && firstParagraphDropCap
                  ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-[var(--primary)]"
                  : ""
              }`}
            >
              {p}
            </p>
          ))}

          {/* Fade gradient */}
          {!isExpanded && hasMore && (
            <div
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050505] to-transparent"
              aria-hidden="true"
            />
          )}
        </div>

        {hasMore && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-6 flex items-center gap-2 text-[var(--primary)]"
          >
            <span className="text-sm font-medium">
              {isExpanded ? "Show less" : "Read full bio"}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        )}
      </div>
    </div>
  );
}
