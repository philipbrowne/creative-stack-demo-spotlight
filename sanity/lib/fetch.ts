import { client, isSanityConfigured } from "@/sanity/client";
import type { QueryParams } from "@sanity/client";

/**
 * Edge-compatible Sanity fetch wrapper
 *
 * This module provides optimized data fetching for Sanity CMS:
 * - Compatible with Edge Runtime for faster cold starts
 * - Built-in caching with ISR support
 * - Type-safe query results
 *
 * @example
 * ```tsx
 * // In a page component
 * export const runtime = "edge";
 *
 * const data = await sanityFetch<MyType>({
 *   query: myQuery,
 *   tags: ["my-tag"],
 * });
 * ```
 */

export interface SanityFetchOptions<_T = unknown> {
  /** GROQ query string */
  query: string;
  /** Query parameters */
  params?: QueryParams;
  /** Cache tags for on-demand revalidation */
  tags?: string[];
  /** Revalidation time in seconds (default: 3600 = 1 hour) */
  revalidate?: number | false;
}

/**
 * Fetch data from Sanity with Edge Runtime support
 *
 * Features:
 * - Automatic CDN usage in production
 * - ISR caching with configurable revalidation
 * - Cache tags for on-demand revalidation
 * - Graceful fallback when Sanity is not configured
 */
export async function sanityFetch<T>({
  query,
  params = {},
  tags = [],
  revalidate = 3600, // 1 hour default
}: SanityFetchOptions<T>): Promise<T | null> {
  // Return null if Sanity is not configured
  if (!isSanityConfigured()) {
    return null;
  }

  try {
    const result = await client.fetch<T>(query, params, {
      // Next.js fetch options for caching
      next: {
        revalidate: revalidate === false ? false : revalidate,
        tags: ["sanity", ...tags],
      },
    });

    return result;
  } catch (error) {
    console.error("Sanity fetch error:", error);
    return null;
  }
}

/**
 * Fetch multiple queries in parallel
 */
export async function sanityFetchAll<T extends Record<string, unknown>>(
  queries: {
    [K in keyof T]: {
      query: string;
      params?: QueryParams;
    };
  },
  options?: {
    tags?: string[];
    revalidate?: number | false;
  },
): Promise<{ [K in keyof T]: T[K] | null }> {
  if (!isSanityConfigured()) {
    const nullResults = {} as { [K in keyof T]: null };
    for (const key of Object.keys(queries)) {
      nullResults[key as keyof T] = null;
    }
    return nullResults;
  }

  const keys = Object.keys(queries) as (keyof T)[];
  const fetchPromises = keys.map((key) =>
    sanityFetch<T[typeof key]>({
      query: queries[key].query,
      params: queries[key].params,
      tags: options?.tags,
      revalidate: options?.revalidate,
    }),
  );

  const results = await Promise.all(fetchPromises);

  const resultObject = {} as { [K in keyof T]: T[K] | null };
  keys.forEach((key, index) => {
    resultObject[key] = results[index];
  });

  return resultObject;
}

/**
 * Common GROQ queries
 */
export const queries = {
  siteSettings: `*[_type == "siteSettings"][0]{
    siteName,
    tagline,
    bio,
    location,
    contactEmail,
    socialLinks,
    defaultTheme,
    "ogImage": ogImage.asset->url,
    footerText
  }`,

  featuredServices: `*[_type == "service" && featured == true && isActive == true] | order(order asc)[0...3]{
    _id,
    title,
    slug,
    icon,
    shortDescription,
    features,
    pricing
  }`,

  allServices: `*[_type == "service" && isActive == true] | order(order asc){
    _id,
    title,
    slug,
    icon,
    shortDescription,
    fullDescription,
    features,
    pricing,
    image,
    bookingUrl,
    contactOverride,
    featured
  }`,

  upcomingEvents: `*[_type == "event" && date >= now()] | order(date asc)[0...6]{
    _id,
    title,
    slug,
    date,
    endDate,
    venue,
    location,
    description,
    image,
    ticketUrl,
    isFeatured
  }`,

  recentMedia: `*[_type == "mediaItem"] | order(date desc)[0...12]{
    _id,
    title,
    type,
    thumbnail,
    url,
    date,
    description
  }`,
};

/**
 * Type definitions for common Sanity documents
 */
export interface SanitySiteSettings {
  siteName?: string;
  tagline?: string;
  bio?: string;
  location?: string;
  contactEmail?: string;
  socialLinks?: {
    github?: string;
    linkedin?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
    tiktok?: string;
  };
  defaultTheme?: string;
  ogImage?: string;
  footerText?: string;
}

export interface SanityService {
  _id: string;
  title: string;
  slug: { current: string };
  icon?: string;
  shortDescription: string;
  fullDescription?: unknown[];
  features?: string[];
  pricing?: {
    type: string;
    amount?: number;
    currency?: string;
    unit?: string;
  };
  image?: unknown;
  bookingUrl?: string;
  contactOverride?: string;
  featured?: boolean;
}

export interface SanityEvent {
  _id: string;
  title: string;
  slug: { current: string };
  date: string;
  endDate?: string;
  venue?: string;
  location?: string;
  description?: string;
  image?: unknown;
  ticketUrl?: string;
  isFeatured?: boolean;
}

export interface SanityMediaItem {
  _id: string;
  title: string;
  type: "video" | "audio" | "image";
  thumbnail?: unknown;
  url?: string;
  date?: string;
  description?: string;
}
