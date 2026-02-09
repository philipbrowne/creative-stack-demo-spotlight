import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";

export interface BioProps {
  content?: PortableTextBlock[];
  className?: string;
}

/**
 * Bio component with empty state styling
 * Renders rich text content from Sanity or shows a styled empty state
 */
export default function Bio({ content, className = "" }: BioProps) {
  // Empty state when no content is provided
  if (!content || content.length === 0) {
    return (
      <div className={`text-center ${className}`}>
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-stroke-subtle bg-surface-secondary">
          <svg
            className="h-8 w-8 text-content-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
            />
          </svg>
        </div>
        <p className="font-medium text-content-secondary">
          Bio content coming soon
        </p>
        <p className="mt-1 text-sm text-content-muted">
          Add your biography in the Sanity Studio.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`prose prose-invert prose-zinc max-w-3xl space-y-6 text-content-secondary leading-relaxed prose-p:text-content-secondary prose-headings:text-content prose-a:text-[var(--primary)] prose-strong:text-content prose-blockquote:border-l-[var(--primary)] prose-blockquote:text-content-secondary ${className}`}
    >
      <PortableText value={content} />
    </div>
  );
}
