/**
 * Sanity GROQ Types
 *
 * TypeScript types for Sanity CMS data structures and GROQ query results.
 * These types ensure type safety when working with Sanity data.
 *
 * @module types/sanity
 */

// =============================================================================
// Base Sanity Types
// =============================================================================

/** Sanity document base fields present on all documents */
export interface SanityDocument {
  _id: string;
  _type: string;
  _createdAt: string;
  _updatedAt: string;
  _rev: string;
}

/** Sanity image asset reference */
export interface SanityImageAsset {
  _ref: string;
  _type: "reference";
}

/** Sanity image with optional hotspot */
export interface SanityImage {
  _type: "image";
  asset: SanityImageAsset;
  alt?: string;
  caption?: string;
  hotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

/** Sanity file asset */
export interface SanityFile {
  _type: "file";
  asset: {
    _ref: string;
    _type: "reference";
  };
}

/** Sanity slug field */
export interface SanitySlug {
  _type: "slug";
  current: string;
}

/** Sanity reference field */
export interface SanityReference<_T extends string = string> {
  _type: "reference";
  _ref: string;
  _key?: string;
}

// =============================================================================
// Portable Text Types
// =============================================================================

/** Portable text block marks */
export interface PortableTextMark {
  _type: string;
  _key: string;
  [key: string]: unknown;
}

/** Portable text span */
export interface PortableTextSpan {
  _type: "span";
  _key: string;
  text: string;
  marks?: string[];
}

/** Portable text block */
export interface PortableTextBlock {
  _type: "block";
  _key: string;
  style?: "normal" | "h1" | "h2" | "h3" | "h4" | "blockquote";
  listItem?: "bullet" | "number";
  level?: number;
  children: PortableTextSpan[];
  markDefs?: PortableTextMark[];
}

/** Generic portable text content array */
export type PortableTextContent = PortableTextBlock[];

// =============================================================================
// Document Types
// =============================================================================

/** Management/representation contact info */
export interface SanityManagement {
  managerName?: string;
  company?: string;
  email?: string;
  phone?: string;
  website?: string;
}

/** Site settings singleton document */
export interface SanitySettings extends SanityDocument {
  _type: "siteSettings";
  siteName: string;
  tagline?: string;
  bio?: string;
  location?: string;
  contactEmail: string;
  socialLinks?: {
    github?: string;
    linkedin?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
    tiktok?: string;
  };
  defaultTheme: string;
  ogImage?: SanityImage;
  footerText?: string;
  bookingOpen?: boolean;
  responseTime?: string;
  web3formsKey?: string;
  keywords?: string[];
  pressKit?: SanityFile;
  pressKitUrl?: string;
  management?: SanityManagement;
}

/** Event document */
export interface SanityEvent extends SanityDocument {
  _type: "event";
  title: string;
  slug: SanitySlug;
  date: string;
  endDate?: string;
  venue: string;
  venueAddress?: string;
  venueUrl?: string;
  description?: string;
  image?: SanityImage;
  link?: string;
  linkText?: string;
  isFeatured?: boolean;
  category?: string;
}

/** Gallery item document */
export interface SanityGallery extends SanityDocument {
  _type: "gallery";
  title: string;
  slug: SanitySlug;
  image: SanityImage;
  category?: string;
  categoryRef?: SanityReference;
  caption?: string;
  credit?: string;
  date?: string;
  featured?: boolean;
  order?: number;
  tags?: string[];
  isArchived?: boolean;
}

/** Gallery category document */
export interface SanityGalleryCategory extends SanityDocument {
  _type: "galleryCategory";
  title: string;
  slug: SanitySlug;
  description?: string;
  order?: number;
}

/** Service document */
export interface SanityService extends SanityDocument {
  _type: "service";
  title: string;
  slug: SanitySlug;
  icon?: string;
  shortDescription: string;
  fullDescription?: PortableTextContent;
  features?: string[];
  pricing?: {
    type: "hourly" | "session" | "package" | "contact";
    amount?: number;
    currency?: string;
    unit?: string;
  };
  image?: SanityImage;
  bookingUrl?: string;
  contactOverride?: string;
  featured?: boolean;
  order?: number;
  isActive?: boolean;
  isArchived?: boolean;
}

/** Credit document */
export interface SanityCredit extends SanityDocument {
  _type: "credit";
  title: string;
  role: string;
  organization: string;
  year: number;
  endYear?: number;
  category: string;
  director?: string;
  description?: string;
  image?: SanityImage;
  link?: string;
  isFeatured?: boolean;
  sortOrder?: number;
  isArchived?: boolean;
}

/** Media item document */
export interface SanityMediaItem extends SanityDocument {
  _type: "mediaItem";
  title: string;
  slug: SanitySlug;
  type: "audio" | "video" | "image";
  url?: string;
  file?: SanityFile;
  thumbnail: SanityImage;
  coverArt?: SanityImage;
  description?: string;
  duration?: string;
  category?: string;
  credits?: string;
  year?: number;
  releaseYear?: number;
  albumTitle?: string;
  allowDownload?: boolean;
  isLive?: boolean;
  spotifyId?: string;
  vimeoId?: string;
  isFeatured?: boolean;
  sortOrder?: number;
  isArchived?: boolean;
}

/** Media kit document */
export interface SanityMediaKit extends SanityDocument {
  _type: "mediaKit";
  title: string;
  slug: SanitySlug;
  category: string;
  file: SanityFile;
  thumbnail?: SanityImage;
  description?: string;
  downloadCount?: number;
  featured?: boolean;
  sortOrder?: number;
  lastUpdated?: string;
  isArchived?: boolean;
}

/** Press item document */
export interface SanityPressItem extends SanityDocument {
  _type: "pressItem";
  outlet: string;
  title: string;
  date: string;
  url?: string;
  quote?: string;
  featured?: boolean;
  sortOrder?: number;
  logo?: SanityImage;
  isArchived?: boolean;
}

/** About page singleton document */
export interface SanityAbout extends SanityDocument {
  _type: "about";
  headline: string;
  quote?: {
    text: string;
    attribution?: string;
  };
  headshot: SanityImage;
  fullBio: PortableTextContent;
  resumeSections?: Array<{
    _key: string;
    sectionTitle: string;
    items?: Array<{
      _key: string;
      title: string;
      organization: string;
      year?: string;
      description?: string;
    }>;
  }>;
  skills?: string[];
  training?: Array<{
    _key: string;
    institution: string;
    program: string;
    year?: string;
    honors?: string;
  }>;
}

// =============================================================================
// Query Result Types
// =============================================================================

/** Expanded image with URL */
export interface ExpandedImage extends Omit<SanityImage, "asset"> {
  asset: {
    _ref: string;
    _type: "reference";
    url: string;
    metadata?: {
      dimensions: {
        width: number;
        height: number;
        aspectRatio: number;
      };
      lqip?: string;
    };
  };
}

/** Event with expanded image */
export interface EventQueryResult extends Omit<SanityEvent, "image"> {
  image?: ExpandedImage;
}

/** Gallery item with expanded references */
export interface GalleryQueryResult extends Omit<
  SanityGallery,
  "image" | "categoryRef"
> {
  image: ExpandedImage;
  categoryRef?: SanityGalleryCategory;
}

// =============================================================================
// GROQ Query Helpers
// =============================================================================

/** Common GROQ projection for images */
export const IMAGE_PROJECTION = `{
  _type,
  asset->{
    _ref,
    _type,
    url,
    metadata {
      dimensions,
      lqip
    }
  },
  alt,
  caption,
  hotspot,
  crop
}`;

/** Common GROQ projection for slugs */
export const SLUG_PROJECTION = `{
  _type,
  current
}`;

// =============================================================================
// Type Guards
// =============================================================================

/**
 * Type guard to check if a value is a SanityDocument
 */
export function isSanityDocument(value: unknown): value is SanityDocument {
  return (
    typeof value === "object" &&
    value !== null &&
    "_id" in value &&
    "_type" in value
  );
}

/**
 * Type guard to check if a value is a SanityImage
 */
export function isSanityImage(value: unknown): value is SanityImage {
  return (
    typeof value === "object" &&
    value !== null &&
    "_type" in value &&
    (value as { _type: string })._type === "image"
  );
}

/**
 * Type guard to check if a value is a SanitySlug
 */
export function isSanitySlug(value: unknown): value is SanitySlug {
  return (
    typeof value === "object" &&
    value !== null &&
    "_type" in value &&
    (value as { _type: string })._type === "slug" &&
    "current" in value
  );
}
