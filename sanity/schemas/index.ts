/**
 * Sanity Schema Index
 * Export all document and object schemas for the Sanity Studio
 */

// Document schemas
import { about } from "./about";
import { contact, CONTACT_ID } from "./contact";
import { event } from "./event";
import { credit } from "./credit";
import { gallery } from "./gallery";
import { galleryCategory } from "./galleryCategory";
import { mediaItem } from "./mediaItem";
import { mediaKit } from "./mediaKit";
import { pressItem } from "./pressItem";
import { service } from "./service";
import {
  siteSettings,
  SITE_SETTINGS_ID,
  siteSettingsQuery,
} from "./siteSettings";

// Object schemas (reusable types)
import {
  portableText,
  portableTextSimple,
  portableTextWithImages,
} from "./objects/portableText";

// All schemas for Sanity Studio
export const schemaTypes = [
  // Document types
  about,
  contact,
  siteSettings,
  event,
  credit,
  gallery,
  galleryCategory,
  mediaItem,
  mediaKit,
  pressItem,
  service,
  // Object types (reusable)
  portableText,
  portableTextSimple,
  portableTextWithImages,
];

// Re-export individual schemas for type inference
export {
  about,
  contact,
  event,
  credit,
  gallery,
  galleryCategory,
  mediaItem,
  mediaKit,
  pressItem,
  service,
  siteSettings,
};

// Export object schemas
export { portableText, portableTextSimple, portableTextWithImages };

// Export singleton helpers
export { SITE_SETTINGS_ID, CONTACT_ID, siteSettingsQuery };
