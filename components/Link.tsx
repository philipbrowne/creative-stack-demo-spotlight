import NextLink from "next/link";
import { type ComponentProps, type ReactNode } from "react";

type NextLinkProps = ComponentProps<typeof NextLink>;

export interface CustomLinkProps extends Omit<NextLinkProps, "href"> {
  href: string;
  children: ReactNode;
  className?: string;
  /** Force external behavior even for relative URLs */
  external?: boolean;
  /** Show external link icon */
  showExternalIcon?: boolean;
  /** Use no-referrer policy for privacy (hides referring URL) */
  noReferrer?: boolean;
}

/**
 * Smart Link Component
 * - Automatically detects external links and adds target="_blank" and rel="noopener noreferrer"
 * - Internal links use Next.js Link for optimized navigation
 * - Optional external icon indicator
 */
export default function Link({
  href,
  children,
  className = "",
  external,
  showExternalIcon = false,
  noReferrer = false,
  ...props
}: CustomLinkProps) {
  // Determine if link is external
  const isExternal =
    external ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("//") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");

  // External links (not mailto/tel) open in new tab
  const shouldOpenNewTab =
    isExternal && !href.startsWith("mailto:") && !href.startsWith("tel:");

  if (isExternal) {
    return (
      <a
        href={href}
        className={className}
        target={shouldOpenNewTab ? "_blank" : undefined}
        rel={
          shouldOpenNewTab
            ? noReferrer
              ? "noopener noreferrer no-referrer"
              : "noopener noreferrer"
            : noReferrer
              ? "no-referrer"
              : undefined
        }
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
        {showExternalIcon && shouldOpenNewTab && (
          <svg
            className="ml-1 inline-block h-3 w-3 opacity-50"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
            />
          </svg>
        )}
      </a>
    );
  }

  // Internal links use Next.js Link
  return (
    <NextLink href={href} className={className} {...props}>
      {children}
    </NextLink>
  );
}

/**
 * Named export for convenience
 */
export { Link };
