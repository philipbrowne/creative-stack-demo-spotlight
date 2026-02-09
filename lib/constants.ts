/**
 * Application Constants
 *
 * Centralized constants for the application to ensure consistency
 * and make updates easier across the codebase.
 *
 * @module lib/constants
 */

// =============================================================================
// Site Metadata
// =============================================================================

/** Default site name used as fallback */
export const DEFAULT_SITE_NAME = "Creative Stack";

/** Default page title suffix */
export const TITLE_SUFFIX = " | Creative Stack";

/** Default meta description */
export const DEFAULT_DESCRIPTION =
  "Professional portfolio showcasing creative work, performances, and services.";

// =============================================================================
// Routes
// =============================================================================

/** Application routes */
export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  EVENTS: "/events",
  GALLERY: "/gallery",
  SERVICES: "/services",
  CONTACT: "/contact",
  CREDITS: "/credits",
  LISTEN: "/listen",
  LINKS: "/links",
  PRIVACY: "/privacy",
  STUDIO: "/studio",
} as const;

/** Navigation items for main menu */
export const NAV_ITEMS = [
  { label: "About", href: ROUTES.ABOUT },
  { label: "Events", href: ROUTES.EVENTS },
  { label: "Gallery", href: ROUTES.GALLERY },
  { label: "Services", href: ROUTES.SERVICES },
  { label: "Contact", href: ROUTES.CONTACT },
] as const;

// =============================================================================
// UI Constants
// =============================================================================

/** Animation durations in milliseconds */
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

/** Breakpoints matching Tailwind defaults */
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  "2XL": 1536,
} as const;

/** Z-index layers for stacking context */
export const Z_INDEX = {
  DROPDOWN: 10,
  STICKY: 20,
  FIXED: 30,
  MODAL_BACKDROP: 40,
  MODAL: 50,
  POPOVER: 60,
  TOOLTIP: 70,
} as const;

// =============================================================================
// Form Constants
// =============================================================================

/** Contact form inquiry types */
export const INQUIRY_TYPES = [
  { value: "general", label: "General Inquiry" },
  { value: "booking", label: "Booking Request" },
  { value: "collaboration", label: "Collaboration" },
  { value: "teaching", label: "Teaching/Lessons" },
  { value: "press", label: "Press/Media" },
  { value: "other", label: "Other" },
] as const;

/** Form validation messages */
export const VALIDATION_MESSAGES = {
  REQUIRED: "This field is required",
  INVALID_EMAIL: "Please enter a valid email address",
  MIN_LENGTH: (min: number) => `Must be at least ${min} characters`,
  MAX_LENGTH: (max: number) => `Must be no more than ${max} characters`,
} as const;

// =============================================================================
// Media Constants
// =============================================================================

/** Supported image formats */
export const IMAGE_FORMATS = [
  "jpg",
  "jpeg",
  "png",
  "gif",
  "webp",
  "avif",
] as const;

/** Maximum file upload sizes in bytes */
export const MAX_FILE_SIZE = {
  IMAGE: 10 * 1024 * 1024, // 10MB
  DOCUMENT: 25 * 1024 * 1024, // 25MB
  VIDEO: 100 * 1024 * 1024, // 100MB
} as const;

/** Recommended image dimensions */
export const IMAGE_DIMENSIONS = {
  OG_IMAGE: { width: 1200, height: 630 },
  THUMBNAIL: { width: 400, height: 400 },
  GALLERY: { width: 1200, height: 800 },
  HEADSHOT: { width: 800, height: 1000 },
} as const;

// =============================================================================
// External Links
// =============================================================================

/** External service URLs */
export const EXTERNAL_URLS = {
  SANITY_STUDIO: "/studio",
  GITHUB_REPO: "https://github.com/creative-stack",
} as const;

// =============================================================================
// Event Categories
// =============================================================================

/** Event category options */
export const EVENT_CATEGORIES = [
  { value: "concert", label: "Concert" },
  { value: "recital", label: "Recital" },
  { value: "opera", label: "Opera" },
  { value: "musical-theater", label: "Musical Theater" },
  { value: "film", label: "Film" },
  { value: "television", label: "Television" },
  { value: "workshop", label: "Workshop" },
  { value: "masterclass", label: "Masterclass" },
  { value: "other", label: "Other" },
] as const;

// =============================================================================
// Social Platforms
// =============================================================================

/** Social platform names for display */
export const SOCIAL_PLATFORMS = {
  github: "GitHub",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  twitter: "Twitter",
  youtube: "YouTube",
  tiktok: "TikTok",
} as const;

// =============================================================================
// Error Messages
// =============================================================================

/** User-facing error messages */
export const ERROR_MESSAGES = {
  GENERIC: "Something went wrong. Please try again.",
  NETWORK: "Network error. Please check your connection.",
  NOT_FOUND: "The requested resource was not found.",
  UNAUTHORIZED: "You are not authorized to perform this action.",
  FORM_SUBMIT: "Failed to submit form. Please try again.",
  LOAD_DATA: "Failed to load data. Please refresh the page.",
} as const;

// =============================================================================
// Success Messages
// =============================================================================

/** User-facing success messages */
export const SUCCESS_MESSAGES = {
  FORM_SUBMIT: "Your message has been sent successfully!",
  COPIED: "Copied to clipboard!",
  SAVED: "Changes saved successfully.",
} as const;
