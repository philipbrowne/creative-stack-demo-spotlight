/**
 * Image Validation Utilities
 * Custom validation rules for Sanity image fields
 */

import type { ValidationContext, CustomValidator } from "sanity";

/**
 * Maximum recommended image size in bytes (2MB)
 */
const MAX_RECOMMENDED_SIZE = 2 * 1024 * 1024;

/**
 * Maximum absolute image size in bytes (20MB)
 */
const MAX_ABSOLUTE_SIZE = 20 * 1024 * 1024;

/**
 * Validate image file size
 * Returns a warning for images over 2MB, error for images over 20MB
 */
export const validateImageSize: CustomValidator = async (
  value: unknown,
  context: ValidationContext,
) => {
  // Skip if no value
  if (!value) return true;

  const image = value as { asset?: { _ref?: string } };
  if (!image?.asset?._ref) return true;

  try {
    // Extract asset ID from reference
    const assetId = image.asset._ref;
    const client = context.getClient({ apiVersion: "2024-01-01" });

    // Fetch asset metadata
    const asset = await client.fetch(
      `*[_id == $id][0]{ size, originalFilename }`,
      { id: assetId },
    );

    if (!asset?.size) return true;

    // Check file size
    if (asset.size > MAX_ABSOLUTE_SIZE) {
      return `Image is too large (${formatBytes(asset.size)}). Maximum size is 20MB.`;
    }

    if (asset.size > MAX_RECOMMENDED_SIZE) {
      return {
        message: `Image is ${formatBytes(asset.size)}. Consider compressing to under 2MB for better performance.`,
        level: "warning",
      };
    }

    return true;
  } catch (error) {
    // If we can't fetch the asset, don't block
    console.warn("Could not validate image size:", error);
    return true;
  }
};

/**
 * Format bytes to human-readable string
 */
function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Recommended image dimensions by type
 */
export const imageDimensions = {
  gallery: {
    minWidth: 1600,
    description: "1600px minimum on longest edge",
  },
  headshot: {
    ratio: "3:4",
    example: "1200x1600",
    description: "Portrait orientation (3:4 ratio)",
  },
  event: {
    ratio: "16:9",
    example: "1920x1080",
    description: "Landscape orientation (16:9 ratio)",
  },
  ogImage: {
    width: 1200,
    height: 630,
    description: "Exactly 1200x630px for social sharing",
  },
  service: {
    ratio: "4:3",
    example: "800x600",
    description: "4:3 ratio recommended",
  },
};

/**
 * Generate image field description with guidelines
 */
export function getImageDescription(
  type: keyof typeof imageDimensions,
): string {
  const dims = imageDimensions[type];
  let desc = "Upload: Click to browse or drag & drop. ";

  if ("width" in dims && "height" in dims) {
    desc += `Recommended: ${dims.width}x${dims.height}px. `;
  } else if ("ratio" in dims) {
    desc += `Recommended: ${dims.ratio} ratio (e.g., ${dims.example}). `;
  } else if ("minWidth" in dims) {
    desc += `Recommended: ${dims.minWidth}px minimum on longest edge. `;
  }

  desc +=
    "Supported: JPG, PNG, WebP. Max: 2MB recommended (20MB absolute max).";

  return desc;
}
