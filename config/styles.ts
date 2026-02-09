/**
 * Style Definitions
 *
 * Styles define the visual design language - typography, whitespace, layout patterns.
 * Styles are independent of structure and can be combined with any structure.
 */

export type StyleId = "minimalist" | "editorial" | "immersive" | "warm";

export interface StyleConfig {
  name: string;
  description: string;
  inspiration: string[];
  characteristics: {
    whitespace: "extreme" | "moderate" | "minimal" | "comfortable";
    typography: string;
    navigation: "hidden-hamburger" | "visible" | "transparent";
    images: string;
    layout: string;
    motion: "minimal" | "moderate" | "heavy";
  };
  recommendedThemes: string[];
  cssVariables?: Record<string, string>;
}

export const styles: Record<StyleId, StyleConfig> = {
  minimalist: {
    name: "Minimalist",
    description: "Extreme whitespace, Scandinavian aesthetic",
    inspiration: ["Klaus Mäkelä", "Caroline Shaw"],
    characteristics: {
      whitespace: "extreme",
      typography: "clean-sans",
      navigation: "hidden-hamburger",
      images: "contained",
      layout: "strict-grid",
      motion: "minimal",
    },
    recommendedThemes: [
      "midnight-silver",
      "void-arctic",
      "canvas-ink",
      "slate-azure",
      "zinc-violet",
    ],
    cssVariables: {
      "--section-padding": "8rem",
      "--content-max-width": "48rem",
      "--heading-weight": "300",
    },
  },

  editorial: {
    name: "Editorial",
    description: "Bold magazine-style typography",
    inspiration: ["Dalia Stasevska", "Nadine Sierra"],
    characteristics: {
      whitespace: "moderate",
      typography: "oversized-serif",
      navigation: "visible",
      images: "full-bleed",
      layout: "asymmetric",
      motion: "moderate",
    },
    recommendedThemes: [
      "noir-gold",
      "plum-peach",
      "wine-rose",
      "charcoal-coral",
      "obsidian-amber",
    ],
    cssVariables: {
      "--section-padding": "6rem",
      "--content-max-width": "72rem",
      "--heading-weight": "700",
    },
  },

  immersive: {
    name: "Immersive",
    description: "Video-first, cinematic experience",
    inspiration: ["Gustavo Dudamel"],
    characteristics: {
      whitespace: "minimal",
      typography: "overlay-text",
      navigation: "transparent",
      images: "full-viewport",
      layout: "layered",
      motion: "heavy",
    },
    recommendedThemes: [
      "obsidian-amber",
      "midnight-silver",
      "deep-amethyst",
      "noir-gold",
      "cyber-pink",
    ],
    cssVariables: {
      "--section-padding": "0",
      "--content-max-width": "100vw",
      "--heading-weight": "600",
    },
  },

  warm: {
    name: "Warm",
    description: "Inviting, accessible, earth tones",
    inspiration: ["Sheku Kanneh-Mason"],
    characteristics: {
      whitespace: "comfortable",
      typography: "friendly-readable",
      navigation: "visible",
      images: "rounded-corners",
      layout: "balanced",
      motion: "moderate",
    },
    recommendedThemes: [
      "espresso-cream",
      "forest-gold",
      "warm-terracotta",
      "peach-sienna",
      "sage-olive",
    ],
    cssVariables: {
      "--section-padding": "5rem",
      "--content-max-width": "64rem",
      "--heading-weight": "500",
    },
  },
};

/**
 * Get style config by ID
 */
export function getStyle(id: StyleId): StyleConfig {
  return styles[id];
}

/**
 * List all available styles
 */
export function listStyles(): Array<{
  id: StyleId;
  name: string;
  description: string;
}> {
  return Object.entries(styles).map(([id, config]) => ({
    id: id as StyleId,
    name: config.name,
    description: config.description,
  }));
}

/**
 * Check if a theme is recommended for a style
 */
export function isThemeRecommended(styleId: StyleId, themeId: string): boolean {
  return styles[styleId].recommendedThemes.includes(themeId);
}
