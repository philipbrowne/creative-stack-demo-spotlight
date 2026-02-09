/**
 * Preset Definitions
 *
 * Presets are pre-built combinations of structure + style for common use cases.
 * They provide sensible defaults for different types of clients.
 */

import type { StructureId } from "./structures";
import type { StyleId } from "./styles";

export type PresetId =
  | "conductor-minimal"
  | "singer-editorial"
  | "composer-portfolio"
  | "educator-hub"
  | "emerging-artist"
  | "soloist-immersive"
  | "ensemble-warm"
  | "default";

export interface PresetConfig {
  name: string;
  description: string;
  structure: StructureId;
  style: StyleId;
  recommendedThemes: string[];
  targetClients: string[];
}

export const presets: Record<PresetId, PresetConfig> = {
  default: {
    name: "Default",
    description: "Balanced multi-page site with warm, accessible design",
    structure: "maestro",
    style: "warm",
    recommendedThemes: ["forest-gold", "noir-gold", "espresso-cream"],
    targetClients: ["general", "all-around"],
  },

  "conductor-minimal": {
    name: "Conductor Minimal",
    description: "Calendar-focused with clean Scandinavian aesthetic",
    structure: "maestro",
    style: "minimalist",
    recommendedThemes: ["midnight-silver", "void-arctic", "slate-azure"],
    targetClients: ["conductors", "music-directors"],
  },

  "singer-editorial": {
    name: "Singer Editorial",
    description: "Opera singer with magazine-style visuals",
    structure: "maestro",
    style: "editorial",
    recommendedThemes: ["noir-gold", "wine-rose", "plum-peach"],
    targetClients: ["opera-singers", "vocalists"],
  },

  "composer-portfolio": {
    name: "Composer Portfolio",
    description: "Media-heavy site for composers and recording artists",
    structure: "virtuoso",
    style: "warm",
    recommendedThemes: ["forest-gold", "espresso-cream", "sage-olive"],
    targetClients: ["composers", "recording-artists"],
  },

  "educator-hub": {
    name: "Educator Hub",
    description: "Teaching-focused with blog and resources",
    structure: "residency",
    style: "warm",
    recommendedThemes: ["warm-terracotta", "sage-olive", "peach-sienna"],
    targetClients: ["professors", "teachers", "masterclass-instructors"],
  },

  "emerging-artist": {
    name: "Emerging Artist",
    description: "Single-page site for new professionals",
    structure: "overture",
    style: "minimalist",
    recommendedThemes: ["midnight-silver", "canvas-ink", "zinc-violet"],
    targetClients: ["new-grads", "emerging-artists", "ensemble-players"],
  },

  "soloist-immersive": {
    name: "Soloist Immersive",
    description: "Video-forward site for dynamic performers",
    structure: "virtuoso",
    style: "immersive",
    recommendedThemes: ["obsidian-amber", "deep-amethyst", "noir-gold"],
    targetClients: ["soloists", "dynamic-performers"],
  },

  "ensemble-warm": {
    name: "Ensemble Warm",
    description: "Approachable site for chamber groups and ensembles",
    structure: "maestro",
    style: "warm",
    recommendedThemes: ["forest-gold", "warm-terracotta", "espresso-cream"],
    targetClients: ["ensembles", "chamber-groups", "quartets"],
  },
};

/**
 * Get preset config by ID
 */
export function getPreset(id: PresetId): PresetConfig {
  return presets[id];
}

/**
 * List all available presets
 */
export function listPresets(): Array<{
  id: PresetId;
  name: string;
  description: string;
  structure: StructureId;
  style: StyleId;
}> {
  return Object.entries(presets).map(([id, config]) => ({
    id: id as PresetId,
    name: config.name,
    description: config.description,
    structure: config.structure,
    style: config.style,
  }));
}

/**
 * Find presets that match a target client type
 */
export function findPresetsForClient(clientType: string): PresetConfig[] {
  return Object.values(presets).filter((preset) =>
    preset.targetClients.some(
      (target) => target === clientType || target === "general",
    ),
  );
}
