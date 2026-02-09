/**
 * Structure Definitions
 *
 * Structures define the data architecture and navigation patterns.
 * Each structure enables/disables specific Sanity modules and routes.
 */

export type StructureId = "overture" | "maestro" | "virtuoso" | "residency";

export interface StructureConfig {
  name: string;
  description: string;
  targetClients: string[];
  navigation: "anchor" | "multi-page";
  routes: string[];
  homeRedirect?: string;
  sanityModules: {
    enabled: string[];
    disabled: string[];
  };
  features: Record<string, boolean>;
}

export const structures: Record<StructureId, StructureConfig> = {
  overture: {
    name: "Overture",
    description: "Single-page digital business card",
    targetClients: ["new-grads", "ensemble-players", "emerging-artists"],
    navigation: "anchor",
    routes: ["/"],
    sanityModules: {
      enabled: ["hero", "shortBio", "singleEvent", "contact", "audioPlayer"],
      disabled: ["blog", "discography", "complexCalendar", "gallery"],
    },
    features: {
      stickyAudioPlayer: true,
      multiPage: false,
      archiveToggle: false,
      seasonGrouping: false,
    },
  },

  maestro: {
    name: "Maestro",
    description: "Calendar-driven engine for touring artists",
    targetClients: ["conductors", "opera-singers", "touring-soloists"],
    navigation: "multi-page",
    routes: [
      "/",
      "/about",
      "/events",
      "/gallery",
      "/services",
      "/credits",
      "/contact",
    ],
    sanityModules: {
      enabled: [
        "hero",
        "events",
        "press",
        "bio",
        "gallery",
        "services",
        "credits",
        "contact",
      ],
      disabled: ["blog", "discography"],
    },
    features: {
      seasonGrouping: true,
      archiveToggle: true,
      repertoireList: true,
      multiPage: true,
    },
  },

  virtuoso: {
    name: "Virtuoso",
    description: "Media-heavy portfolio for recording artists",
    targetClients: ["composers", "soloists-with-catalog", "ensembles"],
    navigation: "multi-page",
    routes: ["/", "/about", "/music", "/music/[slug]", "/events", "/contact"],
    sanityModules: {
      enabled: ["hero", "discography", "mediaEmbeds", "events", "bio"],
      disabled: ["blog"],
    },
    features: {
      featuredRelease: true,
      albumDetailPages: true,
      spotifyIntegration: true,
      appleMusicIntegration: true,
      multiPage: true,
    },
  },

  residency: {
    name: "Residency",
    description: "Teaching & thought leader hub",
    targetClients: [
      "professors",
      "department-chairs",
      "educators",
      "masterclass-sellers",
    ],
    navigation: "multi-page",
    routes: [
      "/",
      "/about",
      "/writing",
      "/writing/[slug]",
      "/resources",
      "/contact",
    ],
    sanityModules: {
      enabled: ["hero", "blog", "resources", "bio", "events"],
      disabled: ["discography"],
    },
    features: {
      richTextBlog: true,
      resourceLibrary: true,
      categoryFiltering: true,
      multiPage: true,
    },
  },
};

/**
 * Get structure config by ID
 */
export function getStructure(id: StructureId): StructureConfig {
  return structures[id];
}

/**
 * List all available structures
 */
export function listStructures(): Array<{
  id: StructureId;
  name: string;
  description: string;
}> {
  return Object.entries(structures).map(([id, config]) => ({
    id: id as StructureId,
    name: config.name,
    description: config.description,
  }));
}
