"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import {
  imageUrl,
  getBlurDataUrl,
  getImageDimensions,
  getPlaceholderGradient,
  IMAGE_PRESETS,
  type ImagePreset,
  type SanityImageAsset,
} from "@/lib/image";

export interface SanityImageProps {
  /** Sanity image object with asset reference */
  image: SanityImageAsset | null | undefined;
  /** Alt text for accessibility */
  alt: string;
  /** Use a preset configuration */
  preset?: ImagePreset;
  /** Custom width (overrides preset) */
  width?: number;
  /** Custom height (overrides preset) */
  height?: number;
  /** Image quality 1-100 */
  quality?: number;
  /** Responsive sizes attribute */
  sizes?: string;
  /** Priority loading for LCP images */
  priority?: boolean;
  /** Fill container instead of using dimensions */
  fill?: boolean;
  /** CSS class name */
  className?: string;
  /** Object fit when using fill */
  objectFit?: "contain" | "cover" | "fill" | "none" | "scale-down";
  /** Show loading skeleton */
  showSkeleton?: boolean;
  /** Callback when image loads */
  onLoad?: () => void;
  /** Custom fallback element */
  fallback?: React.ReactNode;
}

/**
 * Loading skeleton placeholder
 */
function ImageSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-gradient-to-br from-[var(--bg-secondary)] to-surface ${className || ""}`}
      aria-hidden="true"
    />
  );
}

/**
 * Default fallback when no image is available
 */
function DefaultFallback({
  className,
  gradient,
}: {
  className?: string;
  gradient?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center ${className || ""}`}
      style={{ background: gradient || "var(--bg-secondary)" }}
      role="img"
      aria-label="No image available"
    >
      <svg
        className="h-8 w-8 text-[var(--text-muted)] opacity-50"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
        />
      </svg>
    </div>
  );
}

/**
 * SanityImage - Optimized image component for Sanity CMS images
 *
 * Features:
 * - Automatic blur placeholder from Sanity LQIP
 * - Preset configurations for common use cases
 * - Responsive image optimization
 * - Loading skeleton animation
 * - Graceful fallback handling
 *
 * @example
 * ```tsx
 * // Using a preset
 * <SanityImage
 *   image={item.image}
 *   alt={item.title}
 *   preset="galleryThumb"
 *   sizes="(max-width: 768px) 100vw, 50vw"
 * />
 *
 * // Fill mode for aspect-ratio containers
 * <SanityImage
 *   image={event.image}
 *   alt={event.title}
 *   fill
 *   objectFit="cover"
 *   preset="eventCard"
 * />
 *
 * // Custom dimensions
 * <SanityImage
 *   image={service.image}
 *   alt={service.title}
 *   width={400}
 *   height={300}
 *   quality={85}
 * />
 * ```
 */
export function SanityImage({
  image,
  alt,
  preset,
  width,
  height,
  quality,
  sizes,
  priority = false,
  fill = false,
  className = "",
  objectFit = "cover",
  showSkeleton = true,
  onLoad,
  fallback,
}: SanityImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = useCallback(() => {
    setIsLoading(false);
    onLoad?.();
  }, [onLoad]);

  const handleError = useCallback(() => {
    setIsLoading(false);
    setHasError(true);
  }, []);

  // Generate optimized URL
  const src = imageUrl(image, { preset, width, height, quality });

  // Get blur placeholder
  const blurDataURL = getBlurDataUrl(image);

  // Get dimensions from metadata or preset
  const dimensions = getImageDimensions(image);
  const presetConfig = preset ? IMAGE_PRESETS[preset] : null;

  const finalWidth = width ?? presetConfig?.width ?? dimensions?.width;
  const finalHeight =
    height ??
    (presetConfig as { height?: number } | null)?.height ??
    dimensions?.height;

  // Get placeholder gradient from image palette
  const placeholderGradient = getPlaceholderGradient(image);

  // No image available
  if (!src || hasError) {
    if (fallback) return <>{fallback}</>;
    return (
      <DefaultFallback
        className={fill ? "absolute inset-0" : className}
        gradient={placeholderGradient}
      />
    );
  }

  // Determine if we can use blur placeholder
  const placeholder = blurDataURL ? "blur" : "empty";

  return (
    <div className={`relative ${fill ? "" : "inline-block"}`}>
      {/* Loading skeleton */}
      {showSkeleton && isLoading && (
        <ImageSkeleton
          className={`absolute inset-0 ${fill ? "" : "rounded-inherit"}`}
        />
      )}

      <Image
        src={src}
        alt={alt}
        width={fill ? undefined : finalWidth}
        height={fill ? undefined : finalHeight}
        fill={fill}
        sizes={sizes}
        priority={priority}
        placeholder={placeholder}
        blurDataURL={blurDataURL}
        className={`${className} ${
          fill ? `object-${objectFit}` : ""
        } transition-opacity duration-300 ${isLoading ? "opacity-0" : "opacity-100"}`}
        onLoad={handleLoad}
        onError={handleError}
        draggable={false}
      />
    </div>
  );
}

/**
 * Responsive gallery image with automatic srcSet
 */
export function GalleryImage({
  image,
  alt,
  onClick: _onClick,
  className = "",
}: {
  image: SanityImageAsset | null | undefined;
  alt: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <SanityImage
      image={image}
      alt={alt}
      preset="galleryThumb"
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      className={`cursor-pointer transition-transform duration-500 hover:scale-105 ${className}`}
    />
  );
}

/**
 * High-res image for lightbox/detail views
 */
export function LightboxImage({
  image,
  alt,
  priority = true,
}: {
  image: SanityImageAsset | null | undefined;
  alt: string;
  priority?: boolean;
}) {
  return (
    <SanityImage
      image={image}
      alt={alt}
      preset="galleryFull"
      fill
      objectFit="contain"
      sizes="(max-width: 1280px) 100vw, 1280px"
      priority={priority}
      showSkeleton={false}
    />
  );
}

export default SanityImage;
