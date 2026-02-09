"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig, type NavItem } from "@/config/site";

interface NavLinkProps {
  item: NavItem;
  /** Show gold dot instead of underline for active state */
  showDot?: boolean;
  /** Additional class names */
  className?: string;
}

/**
 * NavLink component with gold underline/dot active indicator
 *
 * Features:
 * - Animated gold underline that expands on hover
 * - Persistent underline for active pages
 * - Optional gold dot indicator mode
 * - Support for external links
 * - Custom home label via siteConfig.homeLabel
 *
 * Uses CSS class `.nav-link-underline` from globals.css for animations
 *
 * @example
 * ```tsx
 * <NavLink item={{ label: "About", href: "/about" }} />
 * <NavLink item={{ label: "Home", href: "/" }} showDot />
 * ```
 */
export default function NavLink({
  item,
  showDot = false,
  className = "",
}: NavLinkProps) {
  const pathname = usePathname();

  // Check if this link is active (exact match or prefix for nested routes)
  const isActive =
    pathname === item.href ||
    (item.href !== "/" && pathname.startsWith(item.href + "/"));

  // Use custom home label if configured
  const displayLabel =
    item.href === "/" && siteConfig.homeLabel
      ? siteConfig.homeLabel
      : item.label;

  const baseClasses = `relative whitespace-nowrap px-3 py-2 text-sm font-medium transition-all duration-300 ${
    isActive
      ? "text-[var(--primary)]"
      : "text-content-secondary hover:text-content"
  } ${className}`;

  // External link
  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        role="menuitem"
        className={`${baseClasses} ${showDot ? "" : "nav-link-underline"}`}
      >
        {displayLabel}
        <svg
          className="ml-1 inline h-3 w-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
        {showDot && isActive && <GoldDot />}
      </a>
    );
  }

  // Internal link
  return (
    <Link
      href={item.href}
      prefetch={true}
      role="menuitem"
      aria-current={isActive ? "page" : undefined}
      className={`${baseClasses} ${showDot ? "" : "nav-link-underline"}`}
    >
      {displayLabel}
      {showDot && isActive && <GoldDot />}
    </Link>
  );
}

/**
 * Gold dot indicator for active state
 */
function GoldDot() {
  return (
    <span
      className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--primary)]"
      aria-hidden="true"
    />
  );
}

/**
 * Export helper to check if path is active
 * Can be used externally for custom nav implementations
 */
export function isPathActive(
  pathname: string,
  href: string,
  exact = false,
): boolean {
  if (exact) return pathname === href;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
