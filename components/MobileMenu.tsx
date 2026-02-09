"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { m, AnimatePresence, type Variants } from "framer-motion";
import { X, Download, Mail, Phone } from "lucide-react";
import { siteConfig, getContactNav, type NavItem } from "@/config/site";
import { SocialLinks } from "@/components/SocialLinks";
import { ThemeSwatches } from "@/components/ThemeSwitcher";
import { mobileMenuOverlay, springs, easings } from "@/lib/animations";

/**
 * Framer Motion variants for the mobile menu
 * Uses shared animations from @/lib/animations where possible
 */

// Bottom sheet overlay - uses shared mobileMenuOverlay with closed/open state names
const bottomSheetOverlayVariants: Variants = {
  closed: mobileMenuOverlay.closed,
  open: mobileMenuOverlay.open,
};

// Bottom sheet menu slide - uses springs.stiff preset
const bottomSheetMenuVariants: Variants = {
  closed: {
    y: "100%",
    transition: {
      ...springs.stiff,
      damping: 40, // Slightly higher damping than default stiff (30)
    },
  },
  open: {
    y: 0,
    transition: {
      ...springs.stiff,
      damping: 40,
    },
  },
};

// Full-screen overlay - uses shared mobileMenuOverlay
const fullScreenOverlayVariants: Variants = {
  closed: {
    opacity: 0,
    transition: { duration: 0.3, ease: easings.smooth },
  },
  open: {
    opacity: 1,
    transition: { duration: 0.3, ease: easings.smooth },
  },
};

// Staggered menu item variants with y animation (slide up one by one)
// NOTE: Similar to mobileMenuItems but uses Y-axis instead of X-axis.
// Could add a mobileMenuItemsY variant to the library if this pattern is reused.
const staggeredItemVariants: Variants = {
  closed: {
    opacity: 0,
    y: 30,
  },
  open: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1,
      ease: easings.smooth,
      duration: 0.4,
    },
  }),
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.2,
      ease: easings.smoothIn,
    },
  },
};

// Bottom sheet menu item variants (y animation)
// NOTE: Similar to staggerItem but with custom index-based delay.
// Uses easings.smoothOut for consistent animation feel.
const bottomSheetItemVariants: Variants = {
  closed: {
    opacity: 0,
    y: 20,
  },
  open: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.05,
      ease: easings.smoothOut,
    },
  }),
};

// Close FAB variants for smooth entrance
// NOTE: Uses springs.stiff preset with custom damping for snappy button appearance
const closeFabVariants: Variants = {
  closed: {
    opacity: 0,
    scale: 0.8,
    y: 20,
  },
  open: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: 0.15,
      ...springs.stiff,
      damping: 25, // Lower than default stiff (30) for slight bounce
    },
  },
};

/**
 * Get initials from the site owner's name for watermark (#36)
 */
function getInitials(name: string): string {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Trigger haptic feedback if supported (#40)
 */
function triggerHapticFeedback() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(10); // Short 10ms vibration
  }
}

interface MobileMenuProps {
  navItems?: NavItem[];
  showContactButton?: boolean;
  /** Menu style: "bottom-sheet" (default) or "full-screen" (web-portfolio style) */
  variant?: "bottom-sheet" | "full-screen";
  /** CTA button label (defaults to "Book [FirstName]") */
  ctaLabel?: string;
  /** URL for CV/Resume download (#38) */
  resumeUrl?: string;
  /** Phone number for quick contact (#31) */
  phoneNumber?: string;
  /** Show theme switcher in menu (#39) */
  showThemeSwitcher?: boolean;
}

/**
 * MobileMenu Component with two variants:
 * - "bottom-sheet": Slides up from bottom with spring animation (default)
 * - "full-screen": Full screen overlay with staggered animations, glassmorphism
 *
 * Features:
 * - #31 Quick Contact: Email and phone at bottom right
 * - #32 Logo: Site logo at top center
 * - #34 Safe Area: iOS safe area support for buttons
 * - #35 Scroll Lock: body overflow hidden when open
 * - #36 Depth: Watermark initials background
 * - #37 Thumb Zone: Close button as bottom center FAB
 * - #38 Resume: Download CV button next to social icons
 * - #39 Theme Toggle: Theme switcher in menu
 * - #40 Feedback: Haptic vibration on open
 */
export default function MobileMenu({
  navItems = siteConfig.nav,
  showContactButton = true,
  variant = "bottom-sheet",
  ctaLabel,
  resumeUrl,
  phoneNumber,
  showThemeSwitcher = true,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const contactNav = getContactNav();
  const initials = getInitials(siteConfig.name);

  // Generate default CTA label: "Book [FirstName]"
  const firstName = siteConfig.name.split(" ")[0];
  const bookCtaLabel = ctaLabel || `Book ${firstName}`;

  const openMenu = useCallback(() => {
    triggerHapticFeedback(); // #40 Haptic feedback
    setIsOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setIsNavigating(false);
  }, []);

  // Handle navigation with exit animation (close menu first, then navigate)
  const handleNavigation = useCallback(
    (href: string, e: React.MouseEvent) => {
      e.preventDefault();
      setIsNavigating(true);
      setIsOpen(false);
      // Navigate after menu close animation completes
      setTimeout(() => {
        router.push(href);
        setIsNavigating(false);
      }, 300);
    },
    [router],
  );

  // Handle backdrop click
  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) {
        closeMenu();
      }
    },
    [closeMenu],
  );

  // Close on route change
  useEffect(() => {
    if (!isNavigating) {
      closeMenu();
    }
  }, [pathname, closeMenu, isNavigating]);

  // Prevent body scroll when open (#35 Scroll Lock)
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeMenu();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeMenu]);

  // Focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      const focusableElements = menuRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusableElements || focusableElements.length === 0) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[
        focusableElements.length - 1
      ] as HTMLElement;

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleTabKey);
    return () => document.removeEventListener("keydown", handleTabKey);
  }, [isOpen]);

  // Use custom home label if configured
  const getDisplayLabel = (item: NavItem) => {
    return item.href === "/" && siteConfig.homeLabel
      ? siteConfig.homeLabel
      : item.label;
  };

  // Select variants based on variant prop
  const overlayVariants =
    variant === "full-screen"
      ? fullScreenOverlayVariants
      : bottomSheetOverlayVariants;
  const menuItemVariants =
    variant === "full-screen" ? staggeredItemVariants : bottomSheetItemVariants;

  return (
    <>
      {/* Header hamburger button - Top right (only shown when menu is closed) */}
      {!isOpen && (
        <m.button
          ref={fabRef}
          onClick={openMenu}
          data-testid="mobile-menu-open-button"
          className="fixed right-4 top-3 z-[10000] flex h-11 w-11 items-center justify-center rounded-lg md:hidden"
          style={{
            marginTop: "env(safe-area-inset-top, 0px)",
          }}
          whileTap={{ scale: 0.95 }}
          aria-label="Open navigation menu"
          aria-expanded={false}
          aria-controls="mobile-menu"
        >
          {/* Hamburger icon */}
          <div className="flex h-5 w-5 flex-col items-center justify-center gap-1">
            <span className="block h-0.5 w-5 rounded-full bg-content" />
            <span className="block h-0.5 w-5 rounded-full bg-content" />
          </div>
        </m.button>
      )}

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {variant === "full-screen" ? (
              // Full-screen overlay with glassmorphism (agency polish)
              <m.div
                ref={menuRef}
                id="mobile-menu"
                data-testid="mobile-menu"
                variants={overlayVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="fixed inset-0 z-[9999] flex flex-col overflow-hidden bg-black/90 backdrop-blur-xl md:hidden"
                style={{
                  height: "100dvh",
                  paddingTop: "env(safe-area-inset-top, 0px)", // #34 Safe Area
                }}
                role="dialog"
                aria-modal="true"
                aria-label="Navigation menu"
              >
                {/* #36 Depth: Watermark Initials Background */}
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
                  aria-hidden="true"
                >
                  <span
                    className="font-serif text-[40vw] font-bold leading-none opacity-[0.03]"
                    style={{ color: "var(--primary)" }}
                  >
                    {initials}
                  </span>
                </div>

                {/* #32 Logo: Site logo at top center */}
                <div
                  className="relative flex items-center justify-center px-6 py-4"
                  style={{
                    paddingTop: "max(env(safe-area-inset-top, 0px), 1rem)",
                  }}
                >
                  <Link
                    href="/"
                    onClick={(e) => handleNavigation("/", e)}
                    className="font-serif text-xl font-bold"
                    aria-label={`${siteConfig.name} - Go to homepage`}
                  >
                    <span className="text-content">
                      {siteConfig.name.split(" ")[0]}
                    </span>{" "}
                    <span className="text-[var(--primary)]">
                      {siteConfig.name.split(" ").slice(1).join(" ")}
                    </span>
                  </Link>
                </div>

                {/* Navigation links - centered vertically and horizontally */}
                <nav
                  className="relative flex flex-1 flex-col items-center justify-center"
                  aria-label="Mobile navigation menu"
                >
                  <ul
                    className="flex flex-col items-center space-y-4"
                    role="menu"
                  >
                    {navItems.map((item, index) => {
                      const isActive = pathname === item.href;
                      return (
                        <m.li
                          key={item.href}
                          custom={index}
                          variants={menuItemVariants}
                          initial="closed"
                          animate="open"
                          exit="exit"
                          role="none"
                          className="relative"
                        >
                          {/* Active state gold dot indicator */}
                          {isActive && (
                            <span
                              className="absolute -left-6 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full"
                              style={{ backgroundColor: "var(--primary)" }}
                              aria-hidden="true"
                            />
                          )}
                          <Link
                            href={item.href}
                            onClick={(e) => handleNavigation(item.href, e)}
                            role="menuitem"
                            aria-current={isActive ? "page" : undefined}
                            className={`mobile-menu-link block py-2 font-serif text-5xl font-bold transition-colors active:text-[var(--primary)] ${
                              isActive
                                ? "text-[var(--primary)]"
                                : "text-content-secondary hover:text-[var(--primary)]"
                            }`}
                          >
                            {getDisplayLabel(item)}
                          </Link>
                        </m.li>
                      );
                    })}
                  </ul>
                </nav>

                {/* Bottom section: Social, CV, Theme, Contact Info */}
                <div
                  className="relative flex flex-col items-center gap-6 px-6 pb-28"
                  style={{
                    paddingBottom:
                      "max(calc(env(safe-area-inset-bottom, 0px) + 7rem), 7rem)",
                  }}
                >
                  {/* Gold "Book Fred" CTA button */}
                  {showContactButton && (
                    <m.div
                      custom={navItems.length}
                      variants={menuItemVariants}
                      initial="closed"
                      animate="open"
                      exit="exit"
                      className="w-full max-w-xs"
                    >
                      <Link
                        href={contactNav.href}
                        onClick={(e) => {
                          // For mailto links, don't prevent default
                          if (!contactNav.href.startsWith("mailto:")) {
                            handleNavigation(contactNav.href, e);
                          } else {
                            closeMenu();
                          }
                        }}
                        className="mobile-menu-link flex min-h-[56px] w-full items-center justify-center rounded-full px-8 py-4 text-lg font-bold text-zinc-950 shadow-lg transition-all duration-300 hover:opacity-90 active:scale-95"
                        style={{ backgroundColor: "var(--primary)" }}
                      >
                        {bookCtaLabel}
                      </Link>
                    </m.div>
                  )}

                  {/* #38 Resume: Social icons with CV download button */}
                  <m.div
                    custom={navItems.length + 1}
                    variants={menuItemVariants}
                    initial="closed"
                    animate="open"
                    exit="exit"
                    className="flex items-center justify-center gap-2"
                  >
                    <SocialLinks
                      iconClassName="h-12 w-12"
                      showTooltip={false}
                    />
                    {resumeUrl && (
                      <a
                        href={resumeUrl}
                        download
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-stroke-subtle text-content-secondary transition-all duration-200 hover:scale-110 hover:border-[var(--primary)] hover:text-[var(--primary)]"
                        aria-label="Download CV"
                      >
                        <Download className="h-5 w-5" />
                      </a>
                    )}
                  </m.div>

                  {/* #39 Theme Toggle: Theme switcher in menu */}
                  {showThemeSwitcher && (
                    <m.div
                      custom={navItems.length + 2}
                      variants={menuItemVariants}
                      initial="closed"
                      animate="open"
                      exit="exit"
                    >
                      <p className="mb-2 text-center text-xs font-medium uppercase tracking-wider text-content-muted">
                        Theme
                      </p>
                      <ThemeSwatches />
                    </m.div>
                  )}

                  {/* #31 Quick Contact: Email and phone at bottom */}
                  <m.div
                    custom={navItems.length + 3}
                    variants={menuItemVariants}
                    initial="closed"
                    animate="open"
                    exit="exit"
                    className="flex flex-wrap items-center justify-center gap-4 text-sm text-content-muted"
                  >
                    {siteConfig.links.email && (
                      <a
                        href={`mailto:${siteConfig.links.email}`}
                        className="flex items-center gap-1.5 transition-colors hover:text-[var(--primary)]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{siteConfig.links.email}</span>
                      </a>
                    )}
                    {phoneNumber && (
                      <a
                        href={`tel:${phoneNumber.replace(/\s/g, "")}`}
                        className="flex items-center gap-1.5 transition-colors hover:text-[var(--primary)]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>{phoneNumber}</span>
                      </a>
                    )}
                  </m.div>
                </div>

                {/* Close button - Top right (matches hamburger position) */}
                <m.button
                  variants={closeFabVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  onClick={closeMenu}
                  data-testid="mobile-menu-close-button"
                  className="fixed right-4 top-3 z-[10000] flex h-11 w-11 items-center justify-center rounded-lg text-content transition-colors hover:bg-surface-secondary"
                  style={{
                    marginTop: "env(safe-area-inset-top, 0px)",
                  }}
                  aria-label="Close navigation menu"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </m.button>
              </m.div>
            ) : (
              // Bottom sheet (default)
              <>
                {/* Backdrop */}
                <m.div
                  variants={overlayVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm md:hidden"
                  onClick={handleBackdropClick}
                  aria-hidden="true"
                />

                {/* Bottom Sheet Menu */}
                <m.div
                  ref={menuRef}
                  id="mobile-menu"
                  data-testid="mobile-menu"
                  variants={bottomSheetMenuVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  className="fixed inset-x-0 bottom-0 z-[9999] max-h-[90vh] overflow-y-auto rounded-t-3xl bg-surface-card/98 md:hidden"
                  style={{
                    paddingBottom: "env(safe-area-inset-bottom, 0px)",
                  }}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Navigation menu"
                >
                  {/* Handle indicator */}
                  <div className="flex justify-center py-3">
                    <div className="h-1 w-10 rounded-full bg-stroke" />
                  </div>

                  {/* #32 Logo: Site logo at top center */}
                  <div className="flex justify-center pb-4">
                    <Link
                      href="/"
                      onClick={(e) => handleNavigation("/", e)}
                      className="font-serif text-lg font-bold"
                      aria-label={`${siteConfig.name} - Go to homepage`}
                    >
                      <span className="text-content">
                        {siteConfig.name.split(" ")[0]}
                      </span>{" "}
                      <span className="text-[var(--primary)]">
                        {siteConfig.name.split(" ").slice(1).join(" ")}
                      </span>
                    </Link>
                  </div>

                  {/* Navigation links */}
                  <nav
                    className="px-4 pb-4"
                    aria-label="Mobile navigation menu"
                  >
                    <ul className="space-y-1" role="menu">
                      {navItems.map((item, index) => {
                        const isActive = pathname === item.href;
                        return (
                          <m.li
                            key={item.href}
                            custom={index}
                            variants={menuItemVariants}
                            initial="closed"
                            animate="open"
                            role="none"
                          >
                            <Link
                              href={item.href}
                              onClick={(e) => handleNavigation(item.href, e)}
                              role="menuitem"
                              aria-current={isActive ? "page" : undefined}
                              className={`mobile-menu-link flex min-h-[48px] items-center rounded-xl px-4 text-lg transition-colors active:text-[var(--primary)] ${
                                isActive
                                  ? "bg-[var(--primary)]/10 font-semibold text-[var(--primary)]"
                                  : "text-content-secondary hover:bg-surface-secondary hover:text-content"
                              }`}
                            >
                              {getDisplayLabel(item)}
                            </Link>
                          </m.li>
                        );
                      })}
                    </ul>
                  </nav>

                  {/* #38 Resume: Social Links with CV download button */}
                  <div className="border-t border-stroke-subtle px-4 py-4">
                    <m.div
                      custom={navItems.length}
                      variants={menuItemVariants}
                      initial="closed"
                      animate="open"
                      className="flex items-center justify-center gap-2"
                    >
                      <SocialLinks
                        iconClassName="h-10 w-10"
                        showTooltip={false}
                      />
                      {resumeUrl && (
                        <a
                          href={resumeUrl}
                          download
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-stroke-subtle text-content-secondary transition-all duration-200 hover:scale-110 hover:border-[var(--primary)] hover:text-[var(--primary)]"
                          aria-label="Download CV"
                        >
                          <Download className="h-5 w-5" />
                        </a>
                      )}
                    </m.div>
                  </div>

                  {/* #39 Theme Toggle & #31 Quick Contact Row */}
                  <div className="flex items-end justify-between border-t border-stroke-subtle px-4 py-4">
                    {/* Theme Switcher - Bottom Left */}
                    {showThemeSwitcher && (
                      <m.div
                        custom={navItems.length + 1}
                        variants={menuItemVariants}
                        initial="closed"
                        animate="open"
                        className="flex flex-col"
                      >
                        <p className="mb-1.5 text-xs font-medium uppercase tracking-wider text-content-muted">
                          Theme
                        </p>
                        <ThemeSwatches />
                      </m.div>
                    )}

                    {/* Quick Contact - Bottom Right */}
                    <m.div
                      custom={navItems.length + 2}
                      variants={menuItemVariants}
                      initial="closed"
                      animate="open"
                      className="flex flex-col items-end gap-1 text-right"
                    >
                      {siteConfig.links.email && (
                        <a
                          href={`mailto:${siteConfig.links.email}`}
                          className="flex items-center gap-1.5 text-sm text-content-muted transition-colors hover:text-[var(--primary)]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span className="text-xs">
                            {siteConfig.links.email}
                          </span>
                        </a>
                      )}
                      {phoneNumber && (
                        <a
                          href={`tel:${phoneNumber.replace(/\s/g, "")}`}
                          className="flex items-center gap-1.5 text-sm text-content-muted transition-colors hover:text-[var(--primary)]"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          <span className="text-xs">{phoneNumber}</span>
                        </a>
                      )}
                    </m.div>
                  </div>

                  {/* Contact CTA button */}
                  {showContactButton && (
                    <div className="border-t border-stroke-subtle px-4 py-4">
                      <m.div
                        custom={navItems.length + 3}
                        variants={menuItemVariants}
                        initial="closed"
                        animate="open"
                      >
                        <Link
                          href={contactNav.href}
                          onClick={(e) => {
                            if (!contactNav.href.startsWith("mailto:")) {
                              handleNavigation(contactNav.href, e);
                            } else {
                              closeMenu();
                            }
                          }}
                          className="mobile-menu-link flex min-h-[48px] w-full items-center justify-center rounded-full px-6 py-3 text-base font-semibold text-surface transition-all duration-300 hover:opacity-90 active:scale-95"
                          style={{ backgroundColor: "var(--primary)" }}
                        >
                          {bookCtaLabel}
                        </Link>
                      </m.div>
                    </div>
                  )}

                  {/* Close button at bottom */}
                  <div
                    className="flex justify-center pb-4 pt-2"
                    style={{
                      paddingBottom:
                        "max(env(safe-area-inset-bottom, 16px), 16px)",
                    }}
                  >
                    <m.button
                      custom={navItems.length + 4}
                      variants={menuItemVariants}
                      initial="closed"
                      animate="open"
                      onClick={closeMenu}
                      data-testid="mobile-menu-close-button"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-secondary text-content transition-colors hover:bg-surface-tertiary"
                      aria-label="Close navigation menu"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </m.button>
                  </div>
                </m.div>
              </>
            )}
          </>
        )}
      </AnimatePresence>
    </>
  );
}
