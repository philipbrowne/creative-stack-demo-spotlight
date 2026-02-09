/**
 * Image Optimization Utilities
 *
 * Centralized image handling with Sanity's image API for:
 * - Responsive image generation
 * - Format optimization (WebP/AVIF)
 * - Blur placeholder support
 * - Consistent quality presets
 */

import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { sanityConfig } from "@/sanity/client";

const builder = imageUrlBuilder(sanityConfig);

/**
 * Quality presets for different use cases
 */
export const IMAGE_QUALITY = {
  /** Thumbnails, cards, grids */
  thumbnail: 75,
  /** Standard display */
  standard: 80,
  /** Detail views, lightbox */
  high: 85,
  /** Print-quality, downloads */
  maximum: 90,
} as const;

/**
 * Common image widths for responsive images
 */
export const IMAGE_WIDTHS = {
  /** Mobile portrait */
  xs: 320,
  /** Mobile landscape */
  sm: 480,
  /** Tablet */
  md: 768,
  /** Desktop */
  lg: 1024,
  /** Large desktop */
  xl: 1280,
  /** Full HD */
  xxl: 1920,
  /** 2K */
  max: 2560,
} as const;

/**
 * Preset configurations for common image types
 */
export const IMAGE_PRESETS = {
  /** Gallery grid thumbnails */
  galleryThumb: { width: 600, quality: IMAGE_QUALITY.thumbnail },
  /** Gallery lightbox/detail */
  galleryFull: { width: 1920, quality: IMAGE_QUALITY.high },
  /** Event cards */
  eventCard: { width: 800, height: 450, quality: IMAGE_QUALITY.thumbnail },
  /** Service cards */
  serviceCard: { width: 640, height: 360, quality: IMAGE_QUALITY.thumbnail },
  /** Credit thumbnails */
  creditThumb: { width: 400, quality: IMAGE_QUALITY.thumbnail },
  /** Credit expanded */
  creditFull: { width: 800, height: 450, quality: IMAGE_QUALITY.standard },
  /** Headshot */
  headshot: { width: 600, height: 800, quality: IMAGE_QUALITY.standard },
  /** Album art */
  albumArt: { width: 600, height: 600, quality: IMAGE_QUALITY.standard },
  /** OG image */
  og: { width: 1200, height: 630, quality: IMAGE_QUALITY.high },
  /** Favicon */
  favicon: { width: 192, height: 192, quality: IMAGE_QUALITY.maximum },
} as const;

export type ImagePreset = keyof typeof IMAGE_PRESETS;

/**
 * Sanity image metadata structure
 */
export interface SanityImageMetadata {
  dimensions?: {
    width: number;
    height: number;
    aspectRatio?: number;
  };
  lqip?: string;
  palette?: {
    dominant?: { background: string; foreground: string };
    vibrant?: { background: string; foreground: string };
    muted?: { background: string; foreground: string };
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  exif?: any;
}

/**
 * Sanity image asset with metadata
 * Compatible with both GROQ query results and direct asset references
 */
export interface SanityImageAsset {
  _ref?: string;
  _type?: string;
  asset?: {
    _id?: string;
    _ref?: string;
    url?: string;
    metadata?: SanityImageMetadata;
  };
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
  alt?: string;
  caption?: string;
}

/**
 * Base image URL builder with automatic format optimization
 */
function baseUrlFor(source: SanityImageSource) {
  return builder.image(source).auto("format");
}

/**
 * Generate an optimized image URL
 *
 * @example
 * ```ts
 * // Simple usage with preset
 * imageUrl(image, { preset: 'galleryThumb' })
 *
 * // Custom dimensions
 * imageUrl(image, { width: 800, height: 600, quality: 85 })
 *
 * // With blur and fit
 * imageUrl(image, { width: 400, blur: 50, fit: 'crop' })
 * ```
 */
export function imageUrl(
  source: SanityImageSource | null | undefined,
  options: {
    preset?: ImagePreset;
    width?: number;
    height?: number;
    quality?: number;
    blur?: number;
    fit?: "clip" | "crop" | "fill" | "fillmax" | "max" | "scale" | "min";
    dpr?: number;
  } = {},
): string | null {
  if (!source) return null;

  try {
    const { preset, width, height, quality, blur, fit, dpr } = options;

    // Get preset values if specified
    const presetConfig = preset ? IMAGE_PRESETS[preset] : null;
    const finalWidth = width ?? presetConfig?.width;
    const finalHeight = height ?? (presetConfig as { height?: number })?.height;
    const finalQuality =
      quality ?? presetConfig?.quality ?? IMAGE_QUALITY.standard;

    let urlBuilder = baseUrlFor(source);

    if (finalWidth) urlBuilder = urlBuilder.width(finalWidth);
    if (finalHeight) urlBuilder = urlBuilder.height(finalHeight);
    if (finalQuality) urlBuilder = urlBuilder.quality(finalQuality);
    if (blur) urlBuilder = urlBuilder.blur(blur);
    if (fit) urlBuilder = urlBuilder.fit(fit);
    if (dpr) urlBuilder = urlBuilder.dpr(dpr);

    return urlBuilder.url();
  } catch {
    return null;
  }
}

/**
 * Generate responsive image srcSet for Next.js Image or <img> element
 *
 * @example
 * ```ts
 * const { src, srcSet, sizes } = responsiveImageUrl(image, {
 *   widths: [400, 800, 1200],
 *   sizes: '(max-width: 768px) 100vw, 50vw'
 * })
 * ```
 */
export function responsiveImageUrl(
  source: SanityImageSource | null | undefined,
  options: {
    widths?: number[];
    quality?: number;
    sizes?: string;
  } = {},
): { src: string | null; srcSet: string | null; sizes: string } {
  if (!source) {
    return { src: null, srcSet: null, sizes: "" };
  }

  const {
    widths = [
      IMAGE_WIDTHS.sm,
      IMAGE_WIDTHS.md,
      IMAGE_WIDTHS.lg,
      IMAGE_WIDTHS.xl,
    ],
    quality = IMAGE_QUALITY.standard,
    sizes = "100vw",
  } = options;

  try {
    // Generate srcSet entries
    const srcSetEntries = widths.map((w) => {
      const url = baseUrlFor(source).width(w).quality(quality).url();
      return `${url} ${w}w`;
    });

    // Use middle width as default src
    const defaultWidth = widths[Math.floor(widths.length / 2)];
    const src = baseUrlFor(source).width(defaultWidth).quality(quality).url();

    return {
      src,
      srcSet: srcSetEntries.join(", "),
      sizes,
    };
  } catch {
    return { src: null, srcSet: null, sizes: "" };
  }
}

/**
 * Extract blur placeholder (LQIP) from Sanity image
 */
export function getBlurDataUrl(
  image: SanityImageAsset | null | undefined,
): string | undefined {
  return image?.asset?.metadata?.lqip;
}

/**
 * Extract image dimensions from Sanity metadata
 */
export function getImageDimensions(
  image: SanityImageAsset | null | undefined,
): { width: number; height: number; aspectRatio: number } | null {
  const dimensions = image?.asset?.metadata?.dimensions;
  if (!dimensions) return null;

  // Calculate aspectRatio if not provided
  const aspectRatio =
    dimensions.aspectRatio ?? dimensions.width / dimensions.height;

  return {
    width: dimensions.width,
    height: dimensions.height,
    aspectRatio,
  };
}

/**
 * Calculate aspect ratio string for CSS
 */
export function getAspectRatioStyle(
  image: SanityImageAsset | null | undefined,
): string {
  const dimensions = getImageDimensions(image);
  if (!dimensions) return "1 / 1";
  return `${dimensions.width} / ${dimensions.height}`;
}

/**
 * Get dominant color from image palette for placeholder background
 */
export function getDominantColor(
  image: SanityImageAsset | null | undefined,
): string | null {
  return image?.asset?.metadata?.palette?.dominant?.background ?? null;
}

/**
 * Generate placeholder gradient from image palette
 */
export function getPlaceholderGradient(
  image: SanityImageAsset | null | undefined,
): string {
  const palette = image?.asset?.metadata?.palette;
  if (!palette) return "linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)";

  const dominant = palette.dominant?.background ?? "#1a1a1a";
  const muted = palette.muted?.background ?? "#2a2a2a";

  return `linear-gradient(135deg, ${dominant} 0%, ${muted} 100%)`;
}

/**
 * Props for optimized image components
 */
export interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  blurDataURL?: string;
  placeholder?: "blur" | "empty";
  priority?: boolean;
  sizes?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Build props for Next.js Image component from Sanity image
 *
 * @example
 * ```tsx
 * const imageProps = buildImageProps(item.image, {
 *   preset: 'galleryThumb',
 *   alt: item.title,
 *   sizes: '(max-width: 768px) 100vw, 50vw'
 * })
 *
 * <Image {...imageProps} className="rounded-lg" />
 * ```
 */
export function buildImageProps(
  image: SanityImageAsset | null | undefined,
  options: {
    preset?: ImagePreset;
    width?: number;
    height?: number;
    quality?: number;
    alt: string;
    sizes?: string;
    priority?: boolean;
  },
): OptimizedImageProps | null {
  if (!image?.asset) return null;

  const { preset, width, height, quality, alt, sizes, priority } = options;

  const src = imageUrl(image, { preset, width, height, quality });
  if (!src) return null;

  const blurDataURL = getBlurDataUrl(image);
  const dimensions = getImageDimensions(image);

  // Use provided dimensions or fall back to metadata
  const finalWidth =
    width ?? (preset ? IMAGE_PRESETS[preset].width : dimensions?.width);
  const finalHeight =
    height ??
    (preset
      ? (IMAGE_PRESETS[preset] as { height?: number }).height
      : undefined) ??
    dimensions?.height;

  return {
    src,
    alt,
    width: finalWidth,
    height: finalHeight,
    blurDataURL,
    placeholder: blurDataURL ? "blur" : "empty",
    priority,
    sizes,
  };
}

/**
 * Generate OG image URL for social sharing
 */
export function getOgImageUrl(
  image: SanityImageSource | null | undefined,
): string | null {
  return imageUrl(image, { preset: "og" });
}

/**
 * Check if image has required metadata for optimization
 */
export function hasImageMetadata(
  image: SanityImageAsset | null | undefined,
): boolean {
  return Boolean(
    image?.asset?.metadata?.dimensions && image?.asset?.metadata?.lqip,
  );
}

/**
 * Legacy urlFor export for backwards compatibility
 * @deprecated Use imageUrl() instead for better type safety
 */
export function urlFor(source: SanityImageSource) {
  return baseUrlFor(source);
}
