/**
 * Site Configuration - Single Source of Truth (Spotlight Template)
 *
 * This file defines all site-wide configuration including:
 * - Site identity (name, title, bio, location)
 * - Social/contact links
 * - Navigation structure (actor-focused)
 * - Default color theme
 *
 * All components should import from this file rather than
 * hardcoding values, ensuring consistency across the site.
 */

import type { ThemeId } from "./themes";

export interface NavItem {
  label: string;
  href: string;
  /** Whether this is an external link */
  external?: boolean;
  /** Icon name for navigation item */
  icon?: string;
  /** Child navigation items for dropdowns */
  children?: NavItem[];
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  instagram?: string;
  twitter?: string;
  youtube?: string;
  tiktok?: string;
  spotify?: string;
  imdb?: string;
  email: string;
  phone?: string;
}

export interface SiteConfig {
  /** Full name of the site owner/artist */
  name: string;
  /** Site title for SEO and browser tab */
  title: string;
  /** Short bio/tagline for the site */
  bio: string;
  /** Tagline for hero and meta descriptions */
  tagline?: string;
  /** Role/profession (e.g., "Actor, Singer, Voiceover Artist") */
  role?: string[];
  /** Location for display purposes */
  location: string;
  /** Social and contact links */
  links: SocialLinks;
  /** Navigation items for the core routes */
  nav: NavItem[];
  /** Base URL for the site (used in metadata) */
  url: string;
  /** Default OG image path */
  ogImage?: string;
  /** Default color theme */
  theme?: ThemeId;
  /** URL to downloadable resume PDF */
  resumeUrl?: string;
  /** Custom label for home nav item */
  homeLabel?: string;
  /** Show social links in navigation */
  showSocialInNav?: boolean;
  /** Headshot image URL */
  headshotUrl?: string;
  /** IMDb profile URL */
  imdbUrl?: string;
}

/**
 * Main site configuration object
 * Update these values for each client deployment
 */
export const siteConfig: SiteConfig = {
  name: "Sofia Martinez",
  title: "Sofia Martinez | Actor",
  bio: "New York-based actor with credits in film, television, and theater. Known for bringing depth and authenticity to complex characters across drama and comedy.",
  tagline: "Actor & Storyteller",
  role: ["Actor", "Singer", "Voice Artist"],
  location: "New York, NY",
  url: "https://spotlight-ten-phi.vercel.app",
  ogImage: "/images/og-image.jpg",
  theme: "noir-gold", // Spotlight archetype default theme
  resumeUrl: "/resume.pdf",
  homeLabel: undefined,
  showSocialInNav: false,
  headshotUrl: undefined, // Set via Sanity or override here
  imdbUrl: undefined, // e.g., "https://www.imdb.com/name/nm0000000/"
  links: {
    github: undefined,
    linkedin: undefined,
    instagram: undefined,
    twitter: undefined,
    youtube: undefined,
    tiktok: undefined,
    spotify: undefined,
    imdb: undefined,
    email: "demo@creative-stack.dev",
    phone: undefined,
  },
  // Actor-focused navigation structure
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Resume", href: "/resume" },
    { label: "Reel", href: "/reel" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
};

/**
 * Helper to get contact nav item
 */
export const getContactNav = (): NavItem => ({
  label: "Contact",
  href: `mailto:${siteConfig.links.email}`,
});

/**
 * Filter nav items for display (excluding specific routes if needed)
 */
export const getMainNavItems = (): NavItem[] => {
  return siteConfig.nav;
};
