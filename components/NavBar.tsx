"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig, getContactNav, type NavItem } from "@/config/site";

interface NavBarProps {
  className?: string;
}

/**
 * NavBar with Sub-Navigation Support
 * Renders dropdown menus for nav items with children
 */
export function NavBar({ className = "" }: NavBarProps) {
  const pathname = usePathname();
  const contactNav = getContactNav();

  return (
    <ul
      className={`flex items-center gap-1 font-sans lg:gap-2 ${className}`}
      role="menubar"
      aria-label="Site navigation"
    >
      {siteConfig.nav.map((item) => (
        <li key={item.href} role="none">
          {item.children && item.children.length > 0 ? (
            <NavDropdown item={item} pathname={pathname} />
          ) : (
            <NavLink item={item} pathname={pathname} />
          )}
        </li>
      ))}
      {/* Contact Button */}
      <li role="none" className="ml-2">
        <Link
          href={contactNav.href}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[var(--primary)] bg-transparent px-5 py-2 text-sm font-medium text-[var(--primary)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-zinc-950"
        >
          {contactNav.label}
        </Link>
      </li>
    </ul>
  );
}

/**
 * Check if a path is active (exact match or prefix for nested routes)
 */
function isPathActive(pathname: string, href: string, exact = false): boolean {
  if (exact) return pathname === href;
  // For root path, only exact match
  if (href === "/") return pathname === "/";
  // For other paths, check if current path starts with href
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Single nav link without children
 */
function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  // Exact match for nav links (dropdown handles nested active state)
  const isActive = isPathActive(pathname, item.href, true);

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        role="menuitem"
        className="relative whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-content-secondary transition-all duration-200 hover:bg-stroke hover:text-content"
      >
        {item.label}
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
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      prefetch={true}
      role="menuitem"
      aria-current={isActive ? "page" : undefined}
      className={`relative whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 ${
        isActive
          ? "text-[var(--primary)]"
          : "text-content-secondary hover:bg-stroke hover:text-content"
      }`}
    >
      {item.label}
      {isActive && (
        <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[var(--primary)]" />
      )}
    </Link>
  );
}

/**
 * Nav item with dropdown for children
 */
function NavDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Check if parent or any child is active (including nested routes)
  const isActive =
    isPathActive(pathname, item.href) ||
    item.children?.some((child) => isPathActive(pathname, child.href));

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle hover with delay
  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Main nav button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 ${
          isActive
            ? "text-[var(--primary)]"
            : "text-content-secondary hover:bg-stroke hover:text-content"
        }`}
      >
        {item.label}
        <svg
          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
          />
        </svg>
        {isActive && (
          <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[var(--primary)]" />
        )}
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute left-0 z-50 mt-1 min-w-[200px] overflow-hidden rounded-xl border border-stroke bg-surface-card/95 py-2 shadow-xl backdrop-blur-xl">
          {/* Parent link at top */}
          <Link
            href={item.href}
            className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
              pathname === item.href
                ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                : "text-content-secondary hover:bg-stroke hover:text-content"
            }`}
            onClick={() => setIsOpen(false)}
          >
            <span className="font-medium">{item.label} Overview</span>
          </Link>

          {/* Divider */}
          <div className="my-1 border-t border-stroke-subtle" />

          {/* Child links */}
          {item.children?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                pathname === child.href
                  ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                  : "text-content-tertiary hover:bg-stroke hover:text-content"
              }`}
              onClick={() => setIsOpen(false)}
              target={child.external ? "_blank" : undefined}
              rel={child.external ? "noopener noreferrer" : undefined}
            >
              {child.icon && <NavIcon name={child.icon} />}
              <span>{child.label}</span>
              {child.external && (
                <svg
                  className="ml-auto h-3 w-3 text-content-muted"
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
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Icon component for sub-nav items
 */
function NavIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    music: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m9 9 10.5-3m0 6.553v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 1 1-.99-3.467l2.31-.66a2.25 2.25 0 0 0 1.632-2.163Zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 0 1-.99-3.467l2.31-.66A2.25 2.25 0 0 0 9 15.553Z"
        />
      </svg>
    ),
    calendar: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
        />
      </svg>
    ),
    teaching: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
        />
      </svg>
    ),
    photo: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
        />
      </svg>
    ),
    video: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
        />
      </svg>
    ),
    press: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z"
        />
      </svg>
    ),
    services: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z"
        />
      </svg>
    ),
  };

  return icons[name] || null;
}

export default NavBar;
