/**
 * Image Optimization Utilities for Sanity CDN
 *
 * Provides utilities for working with Sanity's image CDN URLs,
 * including dimension extraction, blur placeholder generation,
 * responsive sizes calculation, and URL transformations.
 *
 * Sanity CDN URL structure:
 * https://cdn.sanity.io/images/{projectId}/{dataset}/{assetId}-{width}x{height}.{format}
 *
 * @module lib/image-utils
 */

/**
 * Image dimensions type
 */
export interface ImageDimensions {
  width: number;
  height: number;
}

/**
 * Options for optimizing Sanity image URLs
 */
export interface OptimizeImageOptions {
  /** Target width in pixels */
  width?: number;
  /** Target height in pixels */
  height?: number;
  /** Image quality (1-100) */
  quality?: number;
  /** Output format */
  format?: "jpg" | "png" | "webp" | "avif" | "auto";
  /** Fit mode for resizing */
  fit?: "clip" | "crop" | "fill" | "fillmax" | "max" | "scale" | "min";
  /** Blur amount (0-100) */
  blur?: number;
  /** Enable auto format detection */
  auto?: "format";
  /** Device pixel ratio (1, 2, 3) */
  dpr?: number;
}

/**
 * Responsive breakpoint configuration
 */
export interface ResponsiveBreakpoint {
  maxWidth: number;
  imageWidth: string;
}

/**
 * Default responsive breakpoints matching common device widths
 */
const DEFAULT_BREAKPOINTS: ResponsiveBreakpoint[] = [
  { maxWidth: 640, imageWidth: "100vw" },
  { maxWidth: 768, imageWidth: "100vw" },
  { maxWidth: 1024, imageWidth: "50vw" },
  { maxWidth: 1280, imageWidth: "33vw" },
];

/**
 * Regex pattern to extract dimensions from Sanity image URLs
 * Matches: -{width}x{height}. in the URL path
 */
const DIMENSION_REGEX = /-(\d+)x(\d+)\./;

/**
 * Regex pattern to validate Sanity CDN URLs
 */
const SANITY_CDN_REGEX = /^https?:\/\/cdn\.sanity\.io\/images\//;

/**
 * Extract image dimensions from a Sanity CDN URL.
 *
 * Sanity encodes original image dimensions in the asset ID:
 * https://cdn.sanity.io/images/project/dataset/assetId-{width}x{height}.{format}
 *
 * @param url - Sanity image CDN URL
 * @returns Image dimensions or null if not extractable
 *
 * @example
 * ```ts
 * getImageDimensions("https://cdn.sanity.io/images/proj/ds/abc123-800x600.jpg")
 * // => { width: 800, height: 600 }
 *
 * getImageDimensions("https://cdn.sanity.io/images/proj/ds/abc123-1920x1080.png?w=400")
 * // => { width: 1920, height: 1080 } (returns original dimensions)
 * ```
 */
export function getImageDimensions(url: string): ImageDimensions | null {
  if (!url || typeof url !== "string") {
    return null;
  }

  // Extract dimensions from URL path (before query string)
  const urlWithoutQuery = url.split("?")[0];
  const match = urlWithoutQuery.match(DIMENSION_REGEX);

  if (!match) {
    return null;
  }

  const width = parseInt(match[1], 10);
  const height = parseInt(match[2], 10);

  // Validate parsed dimensions
  if (isNaN(width) || isNaN(height) || width <= 0 || height <= 0) {
    return null;
  }

  return { width, height };
}

/**
 * Generate a tiny blur placeholder data URL for an image.
 *
 * Creates a low-quality image URL that can be used as a blur placeholder
 * while the full image loads. Uses Sanity's built-in transformations.
 *
 * @param url - Sanity image CDN URL
 * @param size - Size of the blur placeholder (default: 10px)
 * @returns Data URL string for use as blurDataURL, or null if invalid
 *
 * @example
 * ```ts
 * generateBlurDataURL("https://cdn.sanity.io/images/proj/ds/abc123-800x600.jpg")
 * // => "https://cdn.sanity.io/images/proj/ds/abc123-800x600.jpg?w=10&blur=50&q=30&fm=webp"
 * ```
 */
export function generateBlurDataURL(
  url: string,
  size: number = 10,
): string | null {
  if (!url || typeof url !== "string") {
    return null;
  }

  // Validate it's a Sanity CDN URL
  if (!isSanityImageUrl(url)) {
    return null;
  }

  // Remove existing query parameters for clean transformation
  const baseUrl = url.split("?")[0];

  // Create blur placeholder URL with Sanity transformations
  const params = new URLSearchParams({
    w: size.toString(),
    blur: "50",
    q: "30",
    fm: "webp",
  });

  return `${baseUrl}?${params.toString()}`;
}

/**
 * Generate responsive sizes attribute for an image.
 *
 * Creates a sizes attribute string based on the image width and
 * common responsive breakpoints.
 *
 * @param width - Maximum image width in pixels
 * @param breakpoints - Optional custom breakpoints
 * @returns Sizes attribute string for responsive images
 *
 * @example
 * ```ts
 * getResponsiveSizes(800)
 * // => "(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 800px"
 *
 * getResponsiveSizes(1200)
 * // => "(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 1200px"
 * ```
 */
export function getResponsiveSizes(
  width: number,
  breakpoints: ResponsiveBreakpoint[] = DEFAULT_BREAKPOINTS,
): string {
  if (!width || typeof width !== "number" || width <= 0) {
    return "100vw";
  }

  const sizesParts = breakpoints.map(
    (bp) => `(max-width: ${bp.maxWidth}px) ${bp.imageWidth}`,
  );

  // Add the default size (the actual image width) at the end
  sizesParts.push(`${width}px`);

  return sizesParts.join(", ");
}

/**
 * Add Sanity image transformations to a URL.
 *
 * Appends or replaces query parameters for Sanity's image transformation API.
 * Supports resizing, quality, format conversion, and blur effects.
 *
 * @param url - Sanity image CDN URL
 * @param options - Transformation options
 * @returns Transformed URL string
 *
 * @example
 * ```ts
 * optimizeImageUrl("https://cdn.sanity.io/images/proj/ds/abc123-800x600.jpg", {
 *   width: 400,
 *   quality: 80,
 *   format: "webp"
 * })
 * // => "https://cdn.sanity.io/images/proj/ds/abc123-800x600.jpg?w=400&q=80&fm=webp"
 *
 * optimizeImageUrl("https://cdn.sanity.io/images/proj/ds/abc123-800x600.jpg", {
 *   width: 800,
 *   height: 600,
 *   fit: "crop",
 *   auto: "format"
 * })
 * // => "https://cdn.sanity.io/images/proj/ds/abc123-800x600.jpg?w=800&h=600&fit=crop&auto=format"
 * ```
 */
export function optimizeImageUrl(
  url: string,
  options: OptimizeImageOptions = {},
): string {
  if (!url || typeof url !== "string") {
    return "";
  }

  // Parse existing URL to preserve any existing parameters
  const [baseUrl, existingQueryString] = url.split("?");
  const params = new URLSearchParams(existingQueryString || "");

  // Apply transformations
  if (options.width !== undefined && options.width > 0) {
    params.set("w", options.width.toString());
  }

  if (options.height !== undefined && options.height > 0) {
    params.set("h", options.height.toString());
  }

  if (
    options.quality !== undefined &&
    options.quality >= 1 &&
    options.quality <= 100
  ) {
    params.set("q", options.quality.toString());
  }

  if (options.format) {
    params.set("fm", options.format);
  }

  if (options.fit) {
    params.set("fit", options.fit);
  }

  if (options.blur !== undefined && options.blur >= 0 && options.blur <= 100) {
    params.set("blur", options.blur.toString());
  }

  if (options.auto) {
    params.set("auto", options.auto);
  }

  if (options.dpr !== undefined && options.dpr >= 1 && options.dpr <= 3) {
    params.set("dpr", options.dpr.toString());
  }

  const queryString = params.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

/**
 * Check if a URL is a valid Sanity CDN image URL.
 *
 * @param url - URL to check
 * @returns True if the URL is a Sanity CDN image URL
 *
 * @example
 * ```ts
 * isSanityImageUrl("https://cdn.sanity.io/images/proj/ds/abc123.jpg")
 * // => true
 *
 * isSanityImageUrl("https://example.com/image.jpg")
 * // => false
 * ```
 */
export function isSanityImageUrl(url: string): boolean {
  if (!url || typeof url !== "string") {
    return false;
  }
  return SANITY_CDN_REGEX.test(url);
}

/**
 * Calculate aspect ratio from dimensions.
 *
 * @param dimensions - Image dimensions
 * @returns Aspect ratio (width / height)
 *
 * @example
 * ```ts
 * getAspectRatio({ width: 1920, height: 1080 })
 * // => 1.7777777777777777 (16:9)
 *
 * getAspectRatio({ width: 800, height: 800 })
 * // => 1 (1:1)
 * ```
 */
export function getAspectRatio(dimensions: ImageDimensions): number {
  if (!dimensions || dimensions.height === 0) {
    return 1;
  }
  return dimensions.width / dimensions.height;
}

/**
 * Generate srcset for responsive images.
 *
 * Creates a srcset string with multiple image sizes for responsive loading.
 *
 * @param url - Base Sanity image CDN URL
 * @param widths - Array of widths to generate
 * @param options - Additional transformation options to apply to all sizes
 * @returns srcset string
 *
 * @example
 * ```ts
 * generateSrcSet("https://cdn.sanity.io/images/proj/ds/abc123-800x600.jpg", [400, 800, 1200])
 * // => "https://cdn.sanity.io/images/proj/ds/abc123-800x600.jpg?w=400 400w, ..."
 * ```
 */
export function generateSrcSet(
  url: string,
  widths: number[] = [640, 750, 828, 1080, 1200, 1920],
  options: Omit<OptimizeImageOptions, "width"> = {},
): string {
  if (
    !url ||
    typeof url !== "string" ||
    !Array.isArray(widths) ||
    widths.length === 0
  ) {
    return "";
  }

  return widths
    .filter((w) => w > 0)
    .map((width) => {
      const optimizedUrl = optimizeImageUrl(url, { ...options, width });
      return `${optimizedUrl} ${width}w`;
    })
    .join(", ");
}
