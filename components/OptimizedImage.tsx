"use client";

import { useState, useCallback } from "react";
import Image, { type ImageProps } from "next/image";

/**
 * Default image quality for the site
 * Set to 80 for better performance while maintaining visual quality
 */
export const DEFAULT_IMAGE_QUALITY = 80;

export interface OptimizedImageProps extends Omit<
  ImageProps,
  "quality" | "onError"
> {
  /** Override the default quality (80) */
  quality?: number;
  /** Custom fallback component or element */
  fallback?: React.ReactNode;
  /** Show placeholder on error (default: true) */
  showFallbackOnError?: boolean;
  /** Callback when image fails to load */
  onError?: (event: React.SyntheticEvent<HTMLImageElement, Event>) => void;
}

/**
 * Default fallback placeholder shown when image fails to load
 */
function DefaultFallback({ className }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center bg-surface-secondary ${className || ""}`}
      role="img"
      aria-label="Image unavailable"
    >
      <div className="text-center p-4">
        <svg
          className="mx-auto h-12 w-12 text-content-muted"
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
        <p className="mt-2 text-xs text-content-muted">Image unavailable</p>
      </div>
    </div>
  );
}

/**
 * OptimizedImage - Image component with default quality and error fallback
 *
 * Wraps Next.js Image with performance defaults and reliability features:
 * - Quality set to 80 (good balance of size vs quality)
 * - Automatic fallback placeholder when image fails to load
 * - Properly typed for TypeScript
 *
 * @example
 * ```tsx
 * // Basic usage
 * <OptimizedImage
 *   src="/images/hero.jpg"
 *   alt="Hero image"
 *   width={1200}
 *   height={800}
 * />
 *
 * // With custom fallback
 * <OptimizedImage
 *   src={userAvatar}
 *   alt="User avatar"
 *   width={100}
 *   height={100}
 *   fallback={<DefaultAvatar />}
 * />
 *
 * // Disable fallback
 * <OptimizedImage
 *   src="/images/optional.jpg"
 *   alt="Optional image"
 *   width={400}
 *   height={300}
 *   showFallbackOnError={false}
 * />
 * ```
 */
export default function OptimizedImage({
  quality = DEFAULT_IMAGE_QUALITY,
  fallback,
  showFallbackOnError = true,
  onError,
  className,
  ...props
}: OptimizedImageProps) {
  const [hasError, setHasError] = useState(false);

  const handleError = useCallback(
    (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
      setHasError(true);
      onError?.(event);
    },
    [onError],
  );

  // Show fallback if error occurred and fallback is enabled
  if (hasError && showFallbackOnError) {
    if (fallback) {
      return <>{fallback}</>;
    }
    return <DefaultFallback className={className} />;
  }

  return (
    /* eslint-disable-next-line jsx-a11y/alt-text -- alt is required by ImageProps and provided via props */
    <Image
      {...props}
      quality={quality}
      className={className}
      onError={handleError}
      draggable={false}
    />
  );
}

/**
 * Higher-order component to add fallback behavior to any image
 */
export function withImageFallback<P extends ImageProps>(
  WrappedComponent: React.ComponentType<P>,
  defaultFallback?: React.ReactNode,
) {
  return function WithImageFallback(props: P & { fallback?: React.ReactNode }) {
    const [hasError, setHasError] = useState(false);
    const { fallback, onError, ...rest } = props;

    const handleError = useCallback(
      (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
        setHasError(true);
        (onError as OptimizedImageProps["onError"])?.(event);
      },
      [onError],
    );

    if (hasError) {
      return <>{fallback || defaultFallback || <DefaultFallback />}</>;
    }

    return <WrappedComponent {...(rest as P)} onError={handleError} />;
  };
}
