"use client";

import { Component, type ReactNode } from "react";
import { PortableText as BasePortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import type { PortableTextReactComponents } from "@portabletext/react";
import { logger } from "@/lib/logger";

export interface PortableTextProps {
  value: PortableTextBlock[];
  className?: string;
  /**
   * Constrain width to max-w-3xl (default: true)
   */
  constrained?: boolean;
  /**
   * Enable drop cap on first paragraph (default: false)
   */
  dropCap?: boolean;
}

/**
 * Error boundary specifically for PortableText rendering
 */
interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

class PortableTextErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    logger.error("PortableText rendering error", error, {
      component: "PortableText",
      action: "render_error",
      componentStack: errorInfo.componentStack,
    });
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 text-sm">
            <p className="text-amber-400">
              Unable to display this content. Please try refreshing the page.
            </p>
          </div>
        )
      );
    }

    return this.props.children;
  }
}

/**
 * Creates components with optional drop cap styling
 */
const createComponents = (
  enableDropCap: boolean,
): Partial<PortableTextReactComponents> => ({
  block: {
    normal: ({ children, index }) => {
      const isFirstParagraph = index === 0 && enableDropCap;
      return (
        <p
          className={`mb-4 text-content-secondary leading-relaxed ${
            isFirstParagraph
              ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[var(--primary)]"
              : ""
          }`}
        >
          {children}
        </p>
      );
    },
    h2: ({ children }) => (
      <h2 className="mb-4 mt-8 font-serif text-2xl font-bold text-content md:text-3xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-3 mt-6 font-serif text-xl font-semibold text-content md:text-2xl">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-4 border-[var(--primary)] pl-4 italic text-content-secondary">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-content">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => <span className="underline">{children}</span>,
    link: ({ value, children }) => {
      const href = value?.href || "#";
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          className="text-[var(--primary)] underline underline-offset-2 transition-colors hover:text-[var(--primary-dark)]"
          {...(isExternal && {
            target: "_blank",
            rel: "noopener noreferrer",
          })}
        >
          {children}
        </a>
      );
    },
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-4 list-disc space-y-2 pl-6 text-content-secondary">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mb-4 list-decimal space-y-2 pl-6 text-content-secondary">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
});

export default function PortableText({
  value,
  className = "",
  constrained = true,
  dropCap = false,
}: PortableTextProps) {
  const components = createComponents(dropCap);

  // Handle empty or invalid value
  if (!value || !Array.isArray(value) || value.length === 0) {
    return null;
  }

  return (
    <PortableTextErrorBoundary>
      <div className={`${constrained ? "max-w-3xl" : ""} ${className}`}>
        <BasePortableText value={value} components={components} />
      </div>
    </PortableTextErrorBoundary>
  );
}
