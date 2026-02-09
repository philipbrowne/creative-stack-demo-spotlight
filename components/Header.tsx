"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig, getContactNav, type NavItem } from "@/config/site";
import { Github, Linkedin, Instagram, Youtube, Twitter } from "lucide-react";

interface HeaderProps {
  /** Enable hide-on-scroll behavior (hide when scrolling down, show when scrolling up) */
  hideOnScroll?: boolean;
  /** Scroll threshold in pixels before triggering scrolled state */
  scrollThreshold?: number;
  /** Use absolute positioning (overlays content) vs sticky */
  absolute?: boolean;
  /** Show social icons in desktop navbar */
  showSocialIcons?: boolean;
}

/**
 * Header Component with web-portfolio navigation features:
 * - Transparent-to-black scroll transition with gold glow
 * - Hide on scroll down, show on scroll up
 * - Logo shrink on scroll
 * - Backdrop blur when scrolled
 * - Optional social icons in navbar
 */
export default function Header({
  hideOnScroll = true,
  scrollThreshold = 50,
  absolute = true,
  showSocialIcons = siteConfig.showSocialInNav ?? false,
}: HeaderProps) {
  const positionClass = absolute ? "absolute" : "sticky";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const contactNav = getContactNav();

  // Handle scroll detection with hide-on-scroll logic
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          // Determine if scrolled past threshold
          setIsScrolled(currentScrollY > scrollThreshold);

          // Hide on scroll down, show on scroll up
          if (hideOnScroll) {
            if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
              setIsHidden(true);
            } else {
              setIsHidden(false);
            }
          }

          lastScrollY.current = currentScrollY;
          ticking = false;
        });

        ticking = true;
      }
    };

    // Initial check
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hideOnScroll, scrollThreshold]);

  // Get social icons to display
  const socialIcons = [];
  if (siteConfig.links.github) {
    socialIcons.push({
      href: siteConfig.links.github,
      icon: Github,
      label: "GitHub",
    });
  }
  if (siteConfig.links.linkedin) {
    socialIcons.push({
      href: siteConfig.links.linkedin,
      icon: Linkedin,
      label: "LinkedIn",
    });
  }
  if (siteConfig.links.instagram) {
    socialIcons.push({
      href: siteConfig.links.instagram,
      icon: Instagram,
      label: "Instagram",
    });
  }
  if (siteConfig.links.twitter) {
    socialIcons.push({
      href: siteConfig.links.twitter,
      icon: Twitter,
      label: "Twitter",
    });
  }
  if (siteConfig.links.youtube) {
    socialIcons.push({
      href: siteConfig.links.youtube,
      icon: Youtube,
      label: "YouTube",
    });
  }

  return (
    <>
      {/* Desktop Navigation */}
      <header
        data-testid="desktop-header"
        className={`${positionClass} left-0 right-0 top-0 z-50 hidden w-full transition-all duration-300 md:block ${
          isHidden ? "-translate-y-full" : "translate-y-0"
        } ${isScrolled ? "bg-surface/80 shadow-hover backdrop-blur-xl border-b border-stroke-subtle" : "bg-transparent"}`}
        role="banner"
      >
        <nav
          className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6"
          aria-label="Main navigation"
        >
          {/* Logo with shrink on scroll */}
          <Link
            href="/"
            className={`focus-ring rounded font-serif text-xl font-bold tracking-tight transition-all duration-300 hover:opacity-80 origin-left ${
              isScrolled ? "scale-[0.85]" : "scale-100"
            }`}
            aria-label={`${siteConfig.name} - Go to homepage`}
          >
            <span className="text-content">
              {siteConfig.name.split(" ")[0]}
            </span>{" "}
            <span className="text-[var(--primary)]">
              {siteConfig.name.split(" ").slice(1).join(" ")}
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <ul
              className="flex items-center gap-1 font-sans lg:gap-2"
              role="menubar"
              aria-label="Site navigation"
            >
              {siteConfig.nav.map((item) => (
                <li key={item.href} role="none">
                  <NavLink item={item} pathname={pathname} />
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            {showSocialIcons && socialIcons.length > 0 && (
              <div className="flex items-center gap-1 border-l border-stroke pl-4">
                {socialIcons.map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring flex h-9 w-9 items-center justify-center rounded-full text-content-tertiary transition-all duration-200 hover:scale-110 hover:text-[var(--primary)]"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}

            {/* Contact CTA Button */}
            <Link
              href={contactNav.href}
              className="focus-ring inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--primary)] bg-transparent px-5 py-2 text-sm font-medium text-[var(--primary)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-surface"
            >
              {contactNav.label}
            </Link>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation - Top Bar with hide-on-scroll */}
      <header
        data-testid="mobile-header"
        className={`${positionClass} left-0 right-0 top-0 z-50 w-full transition-all duration-300 md:hidden ${
          isHidden ? "-translate-y-full" : "translate-y-0"
        } ${isScrolled ? "bg-surface/80 shadow-hover backdrop-blur-xl border-b border-stroke-subtle" : "bg-transparent"}`}
        role="banner"
      >
        <nav
          className="flex h-[60px] items-center justify-between px-4"
          aria-label="Mobile navigation"
        >
          {/* Logo with shrink on scroll (mobile) */}
          <Link
            href="/"
            className={`focus-ring rounded font-serif text-lg font-bold tracking-tight transition-all duration-300 hover:opacity-80 origin-left ${
              isScrolled ? "scale-90" : "scale-100"
            }`}
            aria-label={`${siteConfig.name} - Go to homepage`}
          >
            <span className="text-content">
              {siteConfig.name.split(" ")[0]}
            </span>{" "}
            <span className="text-[var(--primary)]">
              {siteConfig.name.split(" ").slice(1).join(" ")}
            </span>
          </Link>

          {/* Spacer for hamburger button (rendered by MobileMenu) */}
          <div className="h-11 w-11" aria-hidden="true" />
        </nav>
      </header>
    </>
  );
}

/**
 * NavLink component with gold underline active indicator
 * Matches web-portfolio .nav-link-underline styling
 */
function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const isActive =
    pathname === item.href ||
    (item.href !== "/" && pathname.startsWith(item.href + "/"));

  // Use custom home label if configured
  const displayLabel =
    item.href === "/" && siteConfig.homeLabel
      ? siteConfig.homeLabel
      : item.label;

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        role="menuitem"
        className="focus-ring nav-link-underline relative whitespace-nowrap rounded px-3 py-2 text-sm font-medium text-content-secondary transition-all duration-200 hover:text-content"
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
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      prefetch={true}
      role="menuitem"
      aria-current={isActive ? "page" : undefined}
      className={`focus-ring nav-link-underline relative whitespace-nowrap rounded px-3 py-2 text-sm font-medium transition-all duration-300 ${
        isActive
          ? "text-[var(--primary)]"
          : "text-content-secondary hover:text-content"
      }`}
    >
      {displayLabel}
    </Link>
  );
}
