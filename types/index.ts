/**
 * Shared TypeScript Types
 *
 * This module exports all type definitions for the application.
 * For Sanity-specific types, see types/sanity.ts
 */

// Re-export all Sanity types
export * from "./sanity";

// =============================================================================
// CLI Types
// =============================================================================

/**
 * Available theme IDs for client sites
 */
export const AVAILABLE_THEMES = [
  "gold",
  "emerald",
  "sapphire",
  "ruby",
  "amethyst",
  "copper",
] as const;

export type ThemeId = (typeof AVAILABLE_THEMES)[number];

/**
 * Client configuration from CLI arguments
 */
export interface ClientConfig {
  /** Client's full name */
  name: string;
  /** Selected theme ID */
  theme: ThemeId;
  /** Optional custom domain */
  domain?: string;
  /** Contact email address */
  email: string;
  /** City, State location */
  location: string;
}

// =============================================================================
// Sanity Types
// =============================================================================

/**
 * Sanity field options for various field types
 */
export interface SanityFieldOptions {
  hotspot?: boolean;
  source?: string;
  maxLength?: number;
  list?: Array<{ title: string; value: string }>;
  layout?: "radio" | "dropdown";
  collapsible?: boolean;
  collapsed?: boolean;
  [key: string]: unknown;
}

/**
 * Sanity field definition
 */
export interface SanityField {
  name: string;
  title?: string;
  type: string;
  description?: string;
  options?: SanityFieldOptions;
  validation?: unknown;
  fields?: SanityField[];
  of?: Array<{ type: string }>;
  initialValue?: unknown;
  rows?: number;
}

/**
 * Sanity document schema
 */
export interface SanitySchema {
  name: string;
  title: string;
  type: "document" | "object";
  fields: SanityField[];
  icon?: () => string;
  orderings?: Array<{
    title: string;
    name: string;
    by: Array<{ field: string; direction: "asc" | "desc" }>;
  }>;
  preview?: {
    select: Record<string, string>;
    prepare?: (selection: Record<string, unknown>) => {
      title?: string;
      subtitle?: string;
      media?: unknown;
    };
  };
}

// =============================================================================
// Site Settings Types (matches Sanity schema)
// =============================================================================

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  instagram?: string;
  twitter?: string;
  youtube?: string;
  tiktok?: string;
}

export interface SiteSettings {
  siteName: string;
  tagline?: string;
  bio?: string;
  location?: string;
  contactEmail: string;
  socialLinks?: SocialLinks;
  defaultTheme: ThemeId;
  ogImage?: string;
  footerText?: string;
}

// =============================================================================
// Event Types (matches Sanity schema)
// =============================================================================

export interface Event {
  _id: string;
  _type: "event";
  title: string;
  slug: { current: string };
  date: string;
  endDate?: string;
  venue: string;
  venueAddress?: string;
  description?: string;
  image?: SanityImage;
  link?: string;
  linkText?: string;
  isFeatured?: boolean;
  category?: string;
}

// =============================================================================
// Common Sanity Types
// =============================================================================

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  hotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface SanitySlug {
  _type: "slug";
  current: string;
}

export interface SanityReference {
  _type: "reference";
  _ref: string;
}
