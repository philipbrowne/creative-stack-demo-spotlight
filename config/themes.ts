/**
 * Theme Configuration
 *
 * 80 carefully curated color palettes with strong contrast.
 * - 20 classic dark themes (black/near-black backgrounds)
 * - 20 colored dark themes (deep colored backgrounds with light text)
 * - 10 additional dark themes (high contrast & unique palettes)
 * - 20 pastel/tinted light themes (modern, vibrant backgrounds)
 * - 10 additional light themes (varied palettes with rich accents)
 */

export type ThemeId =
  // Spotlight archetype themes (for actors)
  | "spotlight-playbill"
  | "spotlight-netflix"
  // Classic dark themes (black/near-black backgrounds)
  | "noir-gold"
  | "midnight-silver"
  | "charcoal-coral"
  | "ink-emerald"
  | "obsidian-amber"
  | "slate-teal"
  | "espresso-cream"
  | "graphite-rose"
  | "navy-copper"
  | "carbon-cyan"
  | "onyx-violet"
  | "shadow-mint"
  | "coal-tangerine"
  | "abyss-pearl"
  | "raven-lime"
  | "storm-lavender"
  | "cocoa-sage"
  | "iron-blush"
  | "dusk-marigold"
  | "void-arctic"
  // Colored dark themes (deep colored backgrounds)
  | "ocean-sunrise"
  | "forest-gold"
  | "plum-peach"
  | "marine-coral"
  | "wine-rose"
  | "evergreen-mint"
  | "indigo-amber"
  | "burgundy-cream"
  | "sapphire-honey"
  | "teal-coral"
  | "aubergine-gold"
  | "petrol-lime"
  | "maroon-blush"
  | "cobalt-tangerine"
  | "olive-sand"
  | "grape-lavender"
  | "hunter-peach"
  | "royal-silver"
  | "cedar-sage"
  | "steel-rose"
  // Additional dark themes (high contrast & unique palettes)
  | "ember-glow"
  | "arctic-aurora"
  | "velvet-gold"
  | "cyber-pink"
  | "moss-copper"
  | "midnight-crimson"
  | "thunder-electric"
  | "shadow-jade"
  | "volcanic-ash"
  | "deep-amethyst"
  // Light themes - Pastel tinted backgrounds (modern, vibrant)
  | "mint-emerald"
  | "sky-sapphire"
  | "lavender-violet"
  | "peach-sienna"
  | "sage-olive"
  | "blush-ruby"
  | "amber-bronze"
  | "aqua-marine"
  | "wisteria-iris"
  | "apricot-rust"
  // Light themes - Tinted neutrals (sophisticated, subtle)
  | "zinc-violet"
  | "stone-amber"
  | "slate-azure"
  | "warm-terracotta"
  | "cool-cyan"
  | "sand-umber"
  | "rose-magenta"
  | "seafoam-teal"
  | "cream-mocha"
  | "ice-ocean"
  // Additional light themes (varied palettes)
  | "canvas-ink"
  | "cotton-coral"
  | "lemon-graphite"
  | "cloud-plum"
  | "pearl-jade"
  | "dove-burgundy"
  | "honey-walnut"
  | "mist-evergreen"
  | "alabaster-copper"
  | "frost-navy";

export interface ThemeColors {
  /** Background primary color */
  background: string;
  /** Background secondary (slightly lighter) */
  backgroundSecondary: string;
  /** Background for cards/elevated surfaces */
  backgroundCard: string;
  /** Primary accent color */
  primary: string;
  /** Lighter variant of accent */
  primaryLight: string;
  /** Darker variant of accent */
  primaryDark: string;
  /** RGB values for opacity variants */
  primaryRgb: string;
  /** Background RGB for opacity variants */
  backgroundRgb: string;
  /** Primary text color */
  textPrimary: string;
  /** Secondary text color */
  textSecondary: string;
  /** Muted text color */
  textMuted: string;
}

/** Theme effect options */
export interface ThemeEffects {
  /** Enable glassmorphism blur effects */
  glassmorphism?: boolean;
  /** Enable grid background pattern */
  gridBackground?: boolean;
  /** Enable gradient button animation */
  gradientButtons?: boolean;
  /** Enable monochrome image filter */
  monochrome?: boolean;
  /** Border radius scale: 'none' | 'sm' | 'default' | 'lg' */
  radius?: "none" | "sm" | "default" | "lg";
}

export interface Theme {
  id: ThemeId;
  name: string;
  description: string;
  colors: ThemeColors;
}

/** Default theme effects */
export const defaultEffects: ThemeEffects = {
  glassmorphism: false,
  gridBackground: false,
  gradientButtons: false,
  monochrome: false,
  radius: "default",
};

export const themes: Record<ThemeId, Theme> = {
  // ============================================
  // SPOTLIGHT ARCHETYPE THEMES
  // Designed for actors, theater professionals
  // ============================================

  "spotlight-playbill": {
    id: "spotlight-playbill",
    name: "Spotlight Playbill",
    description: "Classic theater aesthetic with Playbill yellow on pure white",
    colors: {
      background: "#FFFFFF",
      backgroundSecondary: "#F8F8F8",
      backgroundCard: "#FFFFFF",
      primary: "#FFD700",
      primaryLight: "#FFE44D",
      primaryDark: "#E5C100",
      primaryRgb: "255, 215, 0",
      backgroundRgb: "255, 255, 255",
      textPrimary: "#000000",
      textSecondary: "#333333",
      textMuted: "#666666",
    },
  },
  "spotlight-netflix": {
    id: "spotlight-netflix",
    name: "Spotlight Netflix",
    description: "Modern streaming aesthetic with Netflix red on near-black",
    colors: {
      background: "#0A0A0A",
      backgroundSecondary: "#141414",
      backgroundCard: "#1A1A1A",
      primary: "#E50914",
      primaryLight: "#FF1A1A",
      primaryDark: "#B20710",
      primaryRgb: "229, 9, 20",
      backgroundRgb: "10, 10, 10",
      textPrimary: "#FFFFFF",
      textSecondary: "#B3B3B3",
      textMuted: "#808080",
    },
  },

  "noir-gold": {
    id: "noir-gold",
    name: "Noir & Gold",
    description: "Classic elegance with warm golden accents on deep black",
    colors: {
      background: "#050505",
      backgroundSecondary: "#0a0a0a",
      backgroundCard: "#111111",
      primary: "#d4af37",
      primaryLight: "#e8c652",
      primaryDark: "#c5a028",
      primaryRgb: "212, 175, 55",
      backgroundRgb: "5, 5, 5",
      textPrimary: "#ffffff",
      textSecondary: "#a1a1aa",
      textMuted: "#71717a",
    },
  },
  "midnight-silver": {
    id: "midnight-silver",
    name: "Midnight & Silver",
    description: "Cool sophistication with silver on deep navy",
    colors: {
      background: "#0a1628",
      backgroundSecondary: "#0f1d32",
      backgroundCard: "#162544",
      primary: "#c0c5ce",
      primaryLight: "#e2e4e9",
      primaryDark: "#9ca3af",
      primaryRgb: "192, 197, 206",
      backgroundRgb: "10, 22, 40",
      textPrimary: "#f1f5f9",
      textSecondary: "#94a3b8",
      textMuted: "#64748b",
    },
  },
  "charcoal-coral": {
    id: "charcoal-coral",
    name: "Charcoal & Coral",
    description: "Modern energy with vibrant coral on warm burgundy",
    colors: {
      background: "#2d1f1f",
      backgroundSecondary: "#3a2828",
      backgroundCard: "#4a3535",
      primary: "#f97171",
      primaryLight: "#fca5a5",
      primaryDark: "#ef4444",
      primaryRgb: "249, 113, 113",
      backgroundRgb: "45, 31, 31",
      textPrimary: "#fafafa",
      textSecondary: "#d4a3a3",
      textMuted: "#a07373",
    },
  },
  "ink-emerald": {
    id: "ink-emerald",
    name: "Ink & Emerald",
    description: "Fresh sophistication with verdant green on forest dark",
    colors: {
      background: "#0d1f15",
      backgroundSecondary: "#142a1e",
      backgroundCard: "#1c3828",
      primary: "#50c878",
      primaryLight: "#6ed990",
      primaryDark: "#3fb368",
      primaryRgb: "80, 200, 120",
      backgroundRgb: "13, 31, 21",
      textPrimary: "#f0fcf4",
      textSecondary: "#8b9e92",
      textMuted: "#6e8176",
    },
  },
  "obsidian-amber": {
    id: "obsidian-amber",
    name: "Obsidian & Amber",
    description: "Bold warmth with rich amber on pure obsidian black",
    colors: {
      background: "#000000",
      backgroundSecondary: "#0a0a0a",
      backgroundCard: "#141414",
      primary: "#fbbf24",
      primaryLight: "#fcd34d",
      primaryDark: "#f59e0b",
      primaryRgb: "251, 191, 36",
      backgroundRgb: "0, 0, 0",
      textPrimary: "#ffffff",
      textSecondary: "#b3b3b3",
      textMuted: "#808080",
    },
  },
  "slate-teal": {
    id: "slate-teal",
    name: "Slate & Teal",
    description: "Ocean depth with vibrant teal on cool slate",
    colors: {
      background: "#1e293b",
      backgroundSecondary: "#263548",
      backgroundCard: "#334155",
      primary: "#2dd4bf",
      primaryLight: "#5eead4",
      primaryDark: "#14b8a6",
      primaryRgb: "45, 212, 191",
      backgroundRgb: "30, 41, 59",
      textPrimary: "#f8fafc",
      textSecondary: "#94a3b8",
      textMuted: "#64748b",
    },
  },
  "espresso-cream": {
    id: "espresso-cream",
    name: "Espresso & Cream",
    description: "Warm organic feel with cream accents on rich espresso",
    colors: {
      background: "#1c1410",
      backgroundSecondary: "#261c16",
      backgroundCard: "#302420",
      primary: "#f5f5dc",
      primaryLight: "#fffff0",
      primaryDark: "#e8e8c8",
      primaryRgb: "245, 245, 220",
      backgroundRgb: "28, 20, 16",
      textPrimary: "#faf5f0",
      textSecondary: "#b8a89c",
      textMuted: "#8c7a6c",
    },
  },
  "graphite-rose": {
    id: "graphite-rose",
    name: "Graphite & Rose",
    description: "Elegant contrast with soft rose on dusty mauve",
    colors: {
      background: "#241a20",
      backgroundSecondary: "#2e2228",
      backgroundCard: "#3a2c32",
      primary: "#f472b6",
      primaryLight: "#f9a8d4",
      primaryDark: "#ec4899",
      primaryRgb: "244, 114, 182",
      backgroundRgb: "36, 26, 32",
      textPrimary: "#fafafa",
      textSecondary: "#c4a8b4",
      textMuted: "#947080",
    },
  },
  "navy-copper": {
    id: "navy-copper",
    name: "Navy & Copper",
    description: "Refined warmth with copper tones on deep navy",
    colors: {
      background: "#0f172a",
      backgroundSecondary: "#1a2744",
      backgroundCard: "#1e3a5f",
      primary: "#d4a574",
      primaryLight: "#e2bb92",
      primaryDark: "#c48f56",
      primaryRgb: "212, 165, 116",
      backgroundRgb: "15, 23, 42",
      textPrimary: "#f1f5f9",
      textSecondary: "#94a3b8",
      textMuted: "#64748b",
    },
  },
  "carbon-cyan": {
    id: "carbon-cyan",
    name: "Carbon & Cyan",
    description: "Digital edge with electric cyan on carbon black",
    colors: {
      background: "#0c0c0c",
      backgroundSecondary: "#141414",
      backgroundCard: "#1c1c1c",
      primary: "#22d3ee",
      primaryLight: "#67e8f9",
      primaryDark: "#06b6d4",
      primaryRgb: "34, 211, 238",
      backgroundRgb: "12, 12, 12",
      textPrimary: "#fafafa",
      textSecondary: "#a3a3a3",
      textMuted: "#737373",
    },
  },
  "onyx-violet": {
    id: "onyx-violet",
    name: "Onyx & Violet",
    description: "Creative depth with rich violet on deep purple",
    colors: {
      background: "#1a1425",
      backgroundSecondary: "#241c32",
      backgroundCard: "#2e2440",
      primary: "#a78bfa",
      primaryLight: "#c4b5fd",
      primaryDark: "#8b5cf6",
      primaryRgb: "167, 139, 250",
      backgroundRgb: "26, 20, 37",
      textPrimary: "#fafaff",
      textSecondary: "#b4a8c8",
      textMuted: "#857099",
    },
  },
  "shadow-mint": {
    id: "shadow-mint",
    name: "Shadow & Mint",
    description: "Refreshing calm with cool mint on deep teal",
    colors: {
      background: "#0f1f1c",
      backgroundSecondary: "#152a26",
      backgroundCard: "#1c3832",
      primary: "#6ee7b7",
      primaryLight: "#a7f3d0",
      primaryDark: "#34d399",
      primaryRgb: "110, 231, 183",
      backgroundRgb: "15, 31, 28",
      textPrimary: "#f5fffc",
      textSecondary: "#a3c4bc",
      textMuted: "#73948c",
    },
  },
  "coal-tangerine": {
    id: "coal-tangerine",
    name: "Coal & Tangerine",
    description: "Energetic warmth with zesty tangerine on terracotta",
    colors: {
      background: "#241810",
      backgroundSecondary: "#302018",
      backgroundCard: "#3e2a20",
      primary: "#fb923c",
      primaryLight: "#fdba74",
      primaryDark: "#f97316",
      primaryRgb: "251, 146, 60",
      backgroundRgb: "36, 24, 16",
      textPrimary: "#fffaf5",
      textSecondary: "#c8a890",
      textMuted: "#987860",
    },
  },
  "abyss-pearl": {
    id: "abyss-pearl",
    name: "Abyss & Pearl",
    description: "Timeless luxury with lustrous pearl on deep abyss",
    colors: {
      background: "#030303",
      backgroundSecondary: "#0a0a0a",
      backgroundCard: "#141414",
      primary: "#e8e4d9",
      primaryLight: "#f5f3ed",
      primaryDark: "#d4cfc0",
      primaryRgb: "232, 228, 217",
      backgroundRgb: "3, 3, 3",
      textPrimary: "#fafafa",
      textSecondary: "#b0b0b0",
      textMuted: "#808080",
    },
  },
  "raven-lime": {
    id: "raven-lime",
    name: "Raven & Lime",
    description: "Electric energy with vivid lime on olive dark",
    colors: {
      background: "#151a10",
      backgroundSecondary: "#1c2216",
      backgroundCard: "#252e1e",
      primary: "#a3e635",
      primaryLight: "#bef264",
      primaryDark: "#84cc16",
      primaryRgb: "163, 230, 53",
      backgroundRgb: "21, 26, 16",
      textPrimary: "#fcfff5",
      textSecondary: "#b8c4a3",
      textMuted: "#889473",
    },
  },
  "storm-lavender": {
    id: "storm-lavender",
    name: "Storm & Lavender",
    description: "Dreamy serenity with soft lavender on stormy grey",
    colors: {
      background: "#1a1a2e",
      backgroundSecondary: "#22223a",
      backgroundCard: "#2d2d48",
      primary: "#c4b5fd",
      primaryLight: "#ddd6fe",
      primaryDark: "#a78bfa",
      primaryRgb: "196, 181, 253",
      backgroundRgb: "26, 26, 46",
      textPrimary: "#f8f8fc",
      textSecondary: "#9898b8",
      textMuted: "#6868a0",
    },
  },
  "cocoa-sage": {
    id: "cocoa-sage",
    name: "Cocoa & Sage",
    description: "Natural harmony with earthy sage on rich chocolate",
    colors: {
      background: "#261e18",
      backgroundSecondary: "#322820",
      backgroundCard: "#40342a",
      primary: "#a3b18a",
      primaryLight: "#b7c49e",
      primaryDark: "#8fa076",
      primaryRgb: "163, 177, 138",
      backgroundRgb: "38, 30, 24",
      textPrimary: "#f8f4ed",
      textSecondary: "#c8b8a0",
      textMuted: "#988870",
    },
  },
  "iron-blush": {
    id: "iron-blush",
    name: "Iron & Blush",
    description: "Soft romance with delicate blush on dusty rose",
    colors: {
      background: "#201a1c",
      backgroundSecondary: "#2a2224",
      backgroundCard: "#362c2e",
      primary: "#fda4af",
      primaryLight: "#fecdd3",
      primaryDark: "#fb7185",
      primaryRgb: "253, 164, 175",
      backgroundRgb: "32, 26, 28",
      textPrimary: "#fff8f9",
      textSecondary: "#c8b0b4",
      textMuted: "#988084",
    },
  },
  "dusk-marigold": {
    id: "dusk-marigold",
    name: "Dusk & Marigold",
    description: "Golden hour glow with warm marigold on dusky purple",
    colors: {
      background: "#1a1520",
      backgroundSecondary: "#241e2a",
      backgroundCard: "#2e2836",
      primary: "#f59e0b",
      primaryLight: "#fbbf24",
      primaryDark: "#d97706",
      primaryRgb: "245, 158, 11",
      backgroundRgb: "26, 21, 32",
      textPrimary: "#faf8fc",
      textSecondary: "#a8a0b0",
      textMuted: "#787080",
    },
  },
  "void-arctic": {
    id: "void-arctic",
    name: "Void & Arctic",
    description: "Icy contrast with arctic blue on deep ocean",
    colors: {
      background: "#0c1820",
      backgroundSecondary: "#12202a",
      backgroundCard: "#1a2a36",
      primary: "#7dd3fc",
      primaryLight: "#bae6fd",
      primaryDark: "#38bdf8",
      primaryRgb: "125, 211, 252",
      backgroundRgb: "12, 24, 32",
      textPrimary: "#f0faff",
      textSecondary: "#a8c8d8",
      textMuted: "#7098b0",
    },
  },

  // ============================================
  // COLORED DARK THEMES
  // Deep colored backgrounds with light text
  // ============================================

  "ocean-sunrise": {
    id: "ocean-sunrise",
    name: "Ocean & Sunrise",
    description: "Warm sunrise tones on deep ocean blue",
    colors: {
      background: "#0f2942",
      backgroundSecondary: "#153552",
      backgroundCard: "#1c4263",
      primary: "#ff9f6c",
      primaryLight: "#ffb899",
      primaryDark: "#f07d40",
      primaryRgb: "255, 159, 108",
      backgroundRgb: "15, 41, 66",
      textPrimary: "#f8fafc",
      textSecondary: "#a8c4d8",
      textMuted: "#6a94b8",
    },
  },
  "forest-gold": {
    id: "forest-gold",
    name: "Forest & Gold",
    description: "Luxurious gold on deep forest green",
    colors: {
      background: "#1a2e1f",
      backgroundSecondary: "#223b28",
      backgroundCard: "#2c4a34",
      primary: "#e8c547",
      primaryLight: "#f0d56e",
      primaryDark: "#d4af20",
      primaryRgb: "232, 197, 71",
      backgroundRgb: "26, 46, 31",
      textPrimary: "#f5f9f6",
      textSecondary: "#a8c4ad",
      textMuted: "#6a946f",
    },
  },
  "plum-peach": {
    id: "plum-peach",
    name: "Plum & Peach",
    description: "Soft peach warmth on rich plum purple",
    colors: {
      background: "#2e1f3d",
      backgroundSecondary: "#3a284c",
      backgroundCard: "#48325d",
      primary: "#ffb390",
      primaryLight: "#ffc9b0",
      primaryDark: "#f09870",
      primaryRgb: "255, 179, 144",
      backgroundRgb: "46, 31, 61",
      textPrimary: "#fcf8ff",
      textSecondary: "#c4a8d8",
      textMuted: "#9468b8",
    },
  },
  "marine-coral": {
    id: "marine-coral",
    name: "Marine & Coral",
    description: "Vibrant coral on deep marine teal",
    colors: {
      background: "#0f2e30",
      backgroundSecondary: "#163b3e",
      backgroundCard: "#1e4a4e",
      primary: "#ff7f7f",
      primaryLight: "#ffa3a3",
      primaryDark: "#f05555",
      primaryRgb: "255, 127, 127",
      backgroundRgb: "15, 46, 48",
      textPrimary: "#f5fcfc",
      textSecondary: "#a8d4d6",
      textMuted: "#68a4a8",
    },
  },
  "wine-rose": {
    id: "wine-rose",
    name: "Wine & Rose",
    description: "Delicate rose on deep wine red",
    colors: {
      background: "#3d1f2e",
      backgroundSecondary: "#4c283a",
      backgroundCard: "#5d3248",
      primary: "#f8b4c8",
      primaryLight: "#fcd0dc",
      primaryDark: "#f098b0",
      primaryRgb: "248, 180, 200",
      backgroundRgb: "61, 31, 46",
      textPrimary: "#fff8fa",
      textSecondary: "#d8a8b8",
      textMuted: "#b86888",
    },
  },
  "evergreen-mint": {
    id: "evergreen-mint",
    name: "Evergreen & Mint",
    description: "Fresh mint on deep evergreen",
    colors: {
      background: "#152e24",
      backgroundSecondary: "#1c3b2e",
      backgroundCard: "#244a3a",
      primary: "#6bdfb8",
      primaryLight: "#96eacc",
      primaryDark: "#40d4a0",
      primaryRgb: "107, 223, 184",
      backgroundRgb: "21, 46, 36",
      textPrimary: "#f5fcf9",
      textSecondary: "#a8d4c4",
      textMuted: "#68a490",
    },
  },
  "indigo-amber": {
    id: "indigo-amber",
    name: "Indigo & Amber",
    description: "Warm amber glow on deep indigo",
    colors: {
      background: "#1f2248",
      backgroundSecondary: "#282c5a",
      backgroundCard: "#32386e",
      primary: "#ffc247",
      primaryLight: "#ffd070",
      primaryDark: "#f0a820",
      primaryRgb: "255, 194, 71",
      backgroundRgb: "31, 34, 72",
      textPrimary: "#f8f8fc",
      textSecondary: "#a8a8d8",
      textMuted: "#6868b8",
    },
  },
  "burgundy-cream": {
    id: "burgundy-cream",
    name: "Burgundy & Cream",
    description: "Soft cream on rich burgundy",
    colors: {
      background: "#3d1a24",
      backgroundSecondary: "#4c222e",
      backgroundCard: "#5d2c3a",
      primary: "#f5e6d3",
      primaryLight: "#faf2ea",
      primaryDark: "#e8d4bc",
      primaryRgb: "245, 230, 211",
      backgroundRgb: "61, 26, 36",
      textPrimary: "#fcf8f5",
      textSecondary: "#d8b8c0",
      textMuted: "#b87888",
    },
  },
  "sapphire-honey": {
    id: "sapphire-honey",
    name: "Sapphire & Honey",
    description: "Golden honey on deep sapphire blue",
    colors: {
      background: "#1a2852",
      backgroundSecondary: "#223466",
      backgroundCard: "#2c427c",
      primary: "#f0c860",
      primaryLight: "#f5d888",
      primaryDark: "#e8b430",
      primaryRgb: "240, 200, 96",
      backgroundRgb: "26, 40, 82",
      textPrimary: "#f8fafc",
      textSecondary: "#a8b8d8",
      textMuted: "#6888b8",
    },
  },
  "teal-coral": {
    id: "teal-coral",
    name: "Teal & Coral",
    description: "Warm coral on deep teal",
    colors: {
      background: "#153538",
      backgroundSecondary: "#1c4246",
      backgroundCard: "#245256",
      primary: "#f8907c",
      primaryLight: "#fcb0a0",
      primaryDark: "#f07058",
      primaryRgb: "248, 144, 124",
      backgroundRgb: "21, 53, 56",
      textPrimary: "#f5fcfc",
      textSecondary: "#a8d4d4",
      textMuted: "#68a4a4",
    },
  },
  "aubergine-gold": {
    id: "aubergine-gold",
    name: "Aubergine & Gold",
    description: "Rich gold on deep aubergine purple",
    colors: {
      background: "#2e1a38",
      backgroundSecondary: "#3a2246",
      backgroundCard: "#482c56",
      primary: "#e8c860",
      primaryLight: "#f0d888",
      primaryDark: "#d8b430",
      primaryRgb: "232, 200, 96",
      backgroundRgb: "46, 26, 56",
      textPrimary: "#fcf8fc",
      textSecondary: "#c8a8d8",
      textMuted: "#9868a8",
    },
  },
  "petrol-lime": {
    id: "petrol-lime",
    name: "Petrol & Lime",
    description: "Electric lime on petrol blue-green",
    colors: {
      background: "#182830",
      backgroundSecondary: "#20343e",
      backgroundCard: "#28424e",
      primary: "#b8e060",
      primaryLight: "#c8e888",
      primaryDark: "#a0d030",
      primaryRgb: "184, 224, 96",
      backgroundRgb: "24, 40, 48",
      textPrimary: "#f8fcf5",
      textSecondary: "#a8c8c8",
      textMuted: "#689898",
    },
  },
  "maroon-blush": {
    id: "maroon-blush",
    name: "Maroon & Blush",
    description: "Soft blush pink on deep maroon",
    colors: {
      background: "#3a1820",
      backgroundSecondary: "#482028",
      backgroundCard: "#582832",
      primary: "#f8c8d0",
      primaryLight: "#fce0e4",
      primaryDark: "#f0a8b8",
      primaryRgb: "248, 200, 208",
      backgroundRgb: "58, 24, 32",
      textPrimary: "#fcf5f8",
      textSecondary: "#d8b0b8",
      textMuted: "#b87080",
    },
  },
  "cobalt-tangerine": {
    id: "cobalt-tangerine",
    name: "Cobalt & Tangerine",
    description: "Zesty tangerine on deep cobalt blue",
    colors: {
      background: "#1a2448",
      backgroundSecondary: "#222e5a",
      backgroundCard: "#2c3a6e",
      primary: "#ff9040",
      primaryLight: "#ffb070",
      primaryDark: "#f07018",
      primaryRgb: "255, 144, 64",
      backgroundRgb: "26, 36, 72",
      textPrimary: "#f8f8fc",
      textSecondary: "#a8b0d8",
      textMuted: "#6878b8",
    },
  },
  "olive-sand": {
    id: "olive-sand",
    name: "Olive & Sand",
    description: "Warm sand tones on deep olive",
    colors: {
      background: "#282e1a",
      backgroundSecondary: "#343a22",
      backgroundCard: "#42482c",
      primary: "#e8d8a8",
      primaryLight: "#f0e4c0",
      primaryDark: "#d8c888",
      primaryRgb: "232, 216, 168",
      backgroundRgb: "40, 46, 26",
      textPrimary: "#fcfcf5",
      textSecondary: "#c8c8a8",
      textMuted: "#989868",
    },
  },
  "grape-lavender": {
    id: "grape-lavender",
    name: "Grape & Lavender",
    description: "Soft lavender on deep grape purple",
    colors: {
      background: "#2a1a3d",
      backgroundSecondary: "#36224c",
      backgroundCard: "#442c5d",
      primary: "#d4b8f0",
      primaryLight: "#e4d0f8",
      primaryDark: "#c098e0",
      primaryRgb: "212, 184, 240",
      backgroundRgb: "42, 26, 61",
      textPrimary: "#fcf8ff",
      textSecondary: "#c0a8d8",
      textMuted: "#9068a8",
    },
  },
  "hunter-peach": {
    id: "hunter-peach",
    name: "Hunter & Peach",
    description: "Soft peach on hunter green",
    colors: {
      background: "#1a2e20",
      backgroundSecondary: "#223a28",
      backgroundCard: "#2c4832",
      primary: "#ffc4a8",
      primaryLight: "#ffd8c4",
      primaryDark: "#f0a880",
      primaryRgb: "255, 196, 168",
      backgroundRgb: "26, 46, 32",
      textPrimary: "#f8fcf8",
      textSecondary: "#a8c8b0",
      textMuted: "#689878",
    },
  },
  "royal-silver": {
    id: "royal-silver",
    name: "Royal & Silver",
    description: "Cool silver on royal purple",
    colors: {
      background: "#241838",
      backgroundSecondary: "#2e2046",
      backgroundCard: "#3a2856",
      primary: "#d0d4e0",
      primaryLight: "#e4e6ec",
      primaryDark: "#b8bcd0",
      primaryRgb: "208, 212, 224",
      backgroundRgb: "36, 24, 56",
      textPrimary: "#f8f8fc",
      textSecondary: "#b8a8c8",
      textMuted: "#8868a8",
    },
  },
  "cedar-sage": {
    id: "cedar-sage",
    name: "Cedar & Sage",
    description: "Earthy sage on warm cedar brown",
    colors: {
      background: "#2e221a",
      backgroundSecondary: "#3a2c22",
      backgroundCard: "#48382c",
      primary: "#b8c8a0",
      primaryLight: "#ccd8b8",
      primaryDark: "#a0b888",
      primaryRgb: "184, 200, 160",
      backgroundRgb: "46, 34, 26",
      textPrimary: "#fcfaf5",
      textSecondary: "#c8c0b0",
      textMuted: "#989080",
    },
  },
  "steel-rose": {
    id: "steel-rose",
    name: "Steel & Rose",
    description: "Dusty rose on cool steel blue",
    colors: {
      background: "#1e2832",
      backgroundSecondary: "#26323e",
      backgroundCard: "#30404c",
      primary: "#e8a8b8",
      primaryLight: "#f0c0cc",
      primaryDark: "#d88898",
      primaryRgb: "232, 168, 184",
      backgroundRgb: "30, 40, 50",
      textPrimary: "#f8fafc",
      textSecondary: "#a8b8c8",
      textMuted: "#688898",
    },
  },

  // ============================================
  // ADDITIONAL DARK THEMES
  // High contrast and unique color combinations
  // ============================================

  "ember-glow": {
    id: "ember-glow",
    name: "Ember & Glow",
    description: "Warm ember orange on deep charcoal",
    colors: {
      background: "#1a1412",
      backgroundSecondary: "#241c18",
      backgroundCard: "#2e2420",
      primary: "#f97316",
      primaryLight: "#fb923c",
      primaryDark: "#ea580c",
      primaryRgb: "249, 115, 22",
      backgroundRgb: "26, 20, 18",
      textPrimary: "#fef3e2",
      textSecondary: "#d4a574",
      textMuted: "#a07850",
    },
  },
  "arctic-aurora": {
    id: "arctic-aurora",
    name: "Arctic & Aurora",
    description: "Aurora green on deep arctic blue-black",
    colors: {
      background: "#0a1014",
      backgroundSecondary: "#101820",
      backgroundCard: "#18222c",
      primary: "#4ade80",
      primaryLight: "#86efac",
      primaryDark: "#22c55e",
      primaryRgb: "74, 222, 128",
      backgroundRgb: "10, 16, 20",
      textPrimary: "#f0fdf4",
      textSecondary: "#86efac",
      textMuted: "#4ade80",
    },
  },
  "velvet-gold": {
    id: "velvet-gold",
    name: "Velvet & Gold",
    description: "Luxurious gold on rich velvet burgundy",
    colors: {
      background: "#1f0a10",
      backgroundSecondary: "#2d1218",
      backgroundCard: "#3d1a22",
      primary: "#fbbf24",
      primaryLight: "#fcd34d",
      primaryDark: "#f59e0b",
      primaryRgb: "251, 191, 36",
      backgroundRgb: "31, 10, 16",
      textPrimary: "#fef7e0",
      textSecondary: "#e8c090",
      textMuted: "#b89060",
    },
  },
  "cyber-pink": {
    id: "cyber-pink",
    name: "Cyber & Pink",
    description: "Neon pink on dark cyber gray",
    colors: {
      background: "#12101a",
      backgroundSecondary: "#1a1824",
      backgroundCard: "#242030",
      primary: "#ec4899",
      primaryLight: "#f472b6",
      primaryDark: "#db2777",
      primaryRgb: "236, 72, 153",
      backgroundRgb: "18, 16, 26",
      textPrimary: "#fdf2f8",
      textSecondary: "#f9a8d4",
      textMuted: "#a855f7",
    },
  },
  "moss-copper": {
    id: "moss-copper",
    name: "Moss & Copper",
    description: "Oxidized copper on deep moss green",
    colors: {
      background: "#0f1a14",
      backgroundSecondary: "#16241c",
      backgroundCard: "#1e3026",
      primary: "#d97706",
      primaryLight: "#f59e0b",
      primaryDark: "#b45309",
      primaryRgb: "217, 119, 6",
      backgroundRgb: "15, 26, 20",
      textPrimary: "#f5f9f6",
      textSecondary: "#a8c4ad",
      textMuted: "#6a946f",
    },
  },
  "midnight-crimson": {
    id: "midnight-crimson",
    name: "Midnight & Crimson",
    description: "Deep crimson on midnight navy",
    colors: {
      background: "#0c101a",
      backgroundSecondary: "#141a28",
      backgroundCard: "#1c2436",
      primary: "#dc2626",
      primaryLight: "#ef4444",
      primaryDark: "#b91c1c",
      primaryRgb: "220, 38, 38",
      backgroundRgb: "12, 16, 26",
      textPrimary: "#f8fafc",
      textSecondary: "#94a3b8",
      textMuted: "#64748b",
    },
  },
  "thunder-electric": {
    id: "thunder-electric",
    name: "Thunder & Electric",
    description: "Electric yellow on storm gray",
    colors: {
      background: "#141618",
      backgroundSecondary: "#1c1e22",
      backgroundCard: "#26282e",
      primary: "#facc15",
      primaryLight: "#fde047",
      primaryDark: "#eab308",
      primaryRgb: "250, 204, 21",
      backgroundRgb: "20, 22, 24",
      textPrimary: "#fafafa",
      textSecondary: "#a1a1aa",
      textMuted: "#71717a",
    },
  },
  "shadow-jade": {
    id: "shadow-jade",
    name: "Shadow & Jade",
    description: "Rich jade on smoky shadow",
    colors: {
      background: "#101214",
      backgroundSecondary: "#181a1e",
      backgroundCard: "#222428",
      primary: "#10b981",
      primaryLight: "#34d399",
      primaryDark: "#059669",
      primaryRgb: "16, 185, 129",
      backgroundRgb: "16, 18, 20",
      textPrimary: "#f0fdf4",
      textSecondary: "#a3a3a3",
      textMuted: "#737373",
    },
  },
  "volcanic-ash": {
    id: "volcanic-ash",
    name: "Volcanic & Ash",
    description: "Lava orange on volcanic ash gray",
    colors: {
      background: "#1a1816",
      backgroundSecondary: "#242220",
      backgroundCard: "#302e2a",
      primary: "#ea580c",
      primaryLight: "#f97316",
      primaryDark: "#c2410c",
      primaryRgb: "234, 88, 12",
      backgroundRgb: "26, 24, 22",
      textPrimary: "#fafaf9",
      textSecondary: "#a8a29e",
      textMuted: "#78716c",
    },
  },
  "deep-amethyst": {
    id: "deep-amethyst",
    name: "Deep & Amethyst",
    description: "Light amethyst on near-black purple",
    colors: {
      background: "#0e0a14",
      backgroundSecondary: "#16101e",
      backgroundCard: "#201828",
      primary: "#c084fc",
      primaryLight: "#d8b4fe",
      primaryDark: "#a855f7",
      primaryRgb: "192, 132, 252",
      backgroundRgb: "14, 10, 20",
      textPrimary: "#faf5ff",
      textSecondary: "#c4b5fd",
      textMuted: "#8b5cf6",
    },
  },

  // ============================================
  // LIGHT THEMES - PASTEL TINTED BACKGROUNDS
  // Vibrant, modern palettes inspired by Material Design 3,
  // Radix Colors, IBM Carbon, and Tailwind CSS
  // ============================================

  "mint-emerald": {
    id: "mint-emerald",
    name: "Mint & Emerald",
    description: "Vibrant emerald on soft mint green",
    colors: {
      background: "#e6f4f1",
      backgroundSecondary: "#d1ebe5",
      backgroundCard: "#f0faf7",
      primary: "#059669",
      primaryLight: "#10b981",
      primaryDark: "#047857",
      primaryRgb: "5, 150, 105",
      backgroundRgb: "230, 244, 241",
      textPrimary: "#064e3b",
      textSecondary: "#047857",
      textMuted: "#6b7280",
    },
  },
  "sky-sapphire": {
    id: "sky-sapphire",
    name: "Sky & Sapphire",
    description: "Deep sapphire on airy sky blue",
    colors: {
      background: "#e0f2fe",
      backgroundSecondary: "#bae6fd",
      backgroundCard: "#f0f9ff",
      primary: "#2563eb",
      primaryLight: "#3b82f6",
      primaryDark: "#1d4ed8",
      primaryRgb: "37, 99, 235",
      backgroundRgb: "224, 242, 254",
      textPrimary: "#1e3a5f",
      textSecondary: "#1e40af",
      textMuted: "#64748b",
    },
  },
  "lavender-violet": {
    id: "lavender-violet",
    name: "Lavender & Violet",
    description: "Rich violet on dreamy lavender",
    colors: {
      background: "#ede9fe",
      backgroundSecondary: "#ddd6fe",
      backgroundCard: "#f5f3ff",
      primary: "#7c3aed",
      primaryLight: "#8b5cf6",
      primaryDark: "#6d28d9",
      primaryRgb: "124, 58, 237",
      backgroundRgb: "237, 233, 254",
      textPrimary: "#3b0764",
      textSecondary: "#5b21b6",
      textMuted: "#6b7280",
    },
  },
  "peach-sienna": {
    id: "peach-sienna",
    name: "Peach & Sienna",
    description: "Warm sienna on soft peach",
    colors: {
      background: "#fff7ed",
      backgroundSecondary: "#ffedd5",
      backgroundCard: "#fffaf5",
      primary: "#c2410c",
      primaryLight: "#ea580c",
      primaryDark: "#9a3412",
      primaryRgb: "194, 65, 12",
      backgroundRgb: "255, 247, 237",
      textPrimary: "#431407",
      textSecondary: "#9a3412",
      textMuted: "#78716c",
    },
  },
  "sage-olive": {
    id: "sage-olive",
    name: "Sage & Olive",
    description: "Deep olive on fresh sage green",
    colors: {
      background: "#ecfdf5",
      backgroundSecondary: "#d1fae5",
      backgroundCard: "#f0fdf4",
      primary: "#4d7c0f",
      primaryLight: "#65a30d",
      primaryDark: "#3f6212",
      primaryRgb: "77, 124, 15",
      backgroundRgb: "236, 253, 245",
      textPrimary: "#14532d",
      textSecondary: "#166534",
      textMuted: "#6b7280",
    },
  },
  "blush-ruby": {
    id: "blush-ruby",
    name: "Blush & Ruby",
    description: "Bold ruby red on delicate blush",
    colors: {
      background: "#fff1f2",
      backgroundSecondary: "#ffe4e6",
      backgroundCard: "#fff5f6",
      primary: "#dc2626",
      primaryLight: "#ef4444",
      primaryDark: "#b91c1c",
      primaryRgb: "220, 38, 38",
      backgroundRgb: "255, 241, 242",
      textPrimary: "#450a0a",
      textSecondary: "#991b1b",
      textMuted: "#78716c",
    },
  },
  "amber-bronze": {
    id: "amber-bronze",
    name: "Amber & Bronze",
    description: "Rich bronze on golden amber",
    colors: {
      background: "#fffbeb",
      backgroundSecondary: "#fef3c7",
      backgroundCard: "#fefce8",
      primary: "#b45309",
      primaryLight: "#d97706",
      primaryDark: "#92400e",
      primaryRgb: "180, 83, 9",
      backgroundRgb: "255, 251, 235",
      textPrimary: "#451a03",
      textSecondary: "#78350f",
      textMuted: "#78716c",
    },
  },
  "aqua-marine": {
    id: "aqua-marine",
    name: "Aqua & Marine",
    description: "Deep marine blue on refreshing aqua",
    colors: {
      background: "#ecfeff",
      backgroundSecondary: "#cffafe",
      backgroundCard: "#f0fdff",
      primary: "#0891b2",
      primaryLight: "#06b6d4",
      primaryDark: "#0e7490",
      primaryRgb: "8, 145, 178",
      backgroundRgb: "236, 254, 255",
      textPrimary: "#083344",
      textSecondary: "#155e75",
      textMuted: "#6b7280",
    },
  },
  "wisteria-iris": {
    id: "wisteria-iris",
    name: "Wisteria & Iris",
    description: "Vivid iris purple on soft wisteria",
    colors: {
      background: "#faf5ff",
      backgroundSecondary: "#f3e8ff",
      backgroundCard: "#fdfaff",
      primary: "#9333ea",
      primaryLight: "#a855f7",
      primaryDark: "#7e22ce",
      primaryRgb: "147, 51, 234",
      backgroundRgb: "250, 245, 255",
      textPrimary: "#3b0764",
      textSecondary: "#6b21a8",
      textMuted: "#71717a",
    },
  },
  "apricot-rust": {
    id: "apricot-rust",
    name: "Apricot & Rust",
    description: "Earthy rust on warm apricot",
    colors: {
      background: "#fff7ed",
      backgroundSecondary: "#fed7aa",
      backgroundCard: "#fffaf2",
      primary: "#ea580c",
      primaryLight: "#f97316",
      primaryDark: "#c2410c",
      primaryRgb: "234, 88, 12",
      backgroundRgb: "255, 247, 237",
      textPrimary: "#431407",
      textSecondary: "#c2410c",
      textMuted: "#78716c",
    },
  },

  // ============================================
  // LIGHT THEMES - TINTED NEUTRALS
  // Sophisticated, subtle palettes with color accents
  // ============================================

  "zinc-violet": {
    id: "zinc-violet",
    name: "Zinc & Violet",
    description: "Electric violet on cool zinc gray",
    colors: {
      background: "#f4f4f5",
      backgroundSecondary: "#e4e4e7",
      backgroundCard: "#fafafa",
      primary: "#8b5cf6",
      primaryLight: "#a78bfa",
      primaryDark: "#7c3aed",
      primaryRgb: "139, 92, 246",
      backgroundRgb: "244, 244, 245",
      textPrimary: "#18181b",
      textSecondary: "#3f3f46",
      textMuted: "#71717a",
    },
  },
  "stone-amber": {
    id: "stone-amber",
    name: "Stone & Amber",
    description: "Warm amber on natural stone",
    colors: {
      background: "#fafaf9",
      backgroundSecondary: "#e7e5e4",
      backgroundCard: "#ffffff",
      primary: "#d97706",
      primaryLight: "#f59e0b",
      primaryDark: "#b45309",
      primaryRgb: "217, 119, 6",
      backgroundRgb: "250, 250, 249",
      textPrimary: "#1c1917",
      textSecondary: "#44403c",
      textMuted: "#78716c",
    },
  },
  "slate-azure": {
    id: "slate-azure",
    name: "Slate & Azure",
    description: "Bright azure on blue-tinted slate",
    colors: {
      background: "#f8fafc",
      backgroundSecondary: "#e2e8f0",
      backgroundCard: "#ffffff",
      primary: "#0284c7",
      primaryLight: "#0ea5e9",
      primaryDark: "#0369a1",
      primaryRgb: "2, 132, 199",
      backgroundRgb: "248, 250, 252",
      textPrimary: "#0f172a",
      textSecondary: "#334155",
      textMuted: "#64748b",
    },
  },
  "warm-terracotta": {
    id: "warm-terracotta",
    name: "Warm & Terracotta",
    description: "Earthy terracotta on warm gray",
    colors: {
      background: "#faf8f5",
      backgroundSecondary: "#f0ebe4",
      backgroundCard: "#fffefa",
      primary: "#c2410c",
      primaryLight: "#dc2626",
      primaryDark: "#9a3412",
      primaryRgb: "194, 65, 12",
      backgroundRgb: "250, 248, 245",
      textPrimary: "#1c1917",
      textSecondary: "#44403c",
      textMuted: "#78716c",
    },
  },
  "cool-cyan": {
    id: "cool-cyan",
    name: "Cool & Cyan",
    description: "Vibrant cyan on cool gray",
    colors: {
      background: "#f5f7fa",
      backgroundSecondary: "#e5e9f0",
      backgroundCard: "#fafbfc",
      primary: "#0891b2",
      primaryLight: "#06b6d4",
      primaryDark: "#0e7490",
      primaryRgb: "8, 145, 178",
      backgroundRgb: "245, 247, 250",
      textPrimary: "#111827",
      textSecondary: "#374151",
      textMuted: "#6b7280",
    },
  },
  "sand-umber": {
    id: "sand-umber",
    name: "Sand & Umber",
    description: "Deep umber on sandy beige",
    colors: {
      background: "#faf8f0",
      backgroundSecondary: "#f0ece0",
      backgroundCard: "#fefdfb",
      primary: "#78350f",
      primaryLight: "#92400e",
      primaryDark: "#5c2a0a",
      primaryRgb: "120, 53, 15",
      backgroundRgb: "250, 248, 240",
      textPrimary: "#1c1917",
      textSecondary: "#44403c",
      textMuted: "#78716c",
    },
  },
  "rose-magenta": {
    id: "rose-magenta",
    name: "Rose & Magenta",
    description: "Vivid magenta on soft rose",
    colors: {
      background: "#fdf2f8",
      backgroundSecondary: "#fce7f3",
      backgroundCard: "#fff5fa",
      primary: "#db2777",
      primaryLight: "#ec4899",
      primaryDark: "#be185d",
      primaryRgb: "219, 39, 119",
      backgroundRgb: "253, 242, 248",
      textPrimary: "#500724",
      textSecondary: "#9d174d",
      textMuted: "#78716c",
    },
  },
  "seafoam-teal": {
    id: "seafoam-teal",
    name: "Seafoam & Teal",
    description: "Deep teal on fresh seafoam",
    colors: {
      background: "#f0fdfa",
      backgroundSecondary: "#ccfbf1",
      backgroundCard: "#f5fffe",
      primary: "#0d9488",
      primaryLight: "#14b8a6",
      primaryDark: "#0f766e",
      primaryRgb: "13, 148, 136",
      backgroundRgb: "240, 253, 250",
      textPrimary: "#134e4a",
      textSecondary: "#115e59",
      textMuted: "#6b7280",
    },
  },
  "cream-mocha": {
    id: "cream-mocha",
    name: "Cream & Mocha",
    description: "Rich mocha brown on warm cream",
    colors: {
      background: "#fefce8",
      backgroundSecondary: "#fef9c3",
      backgroundCard: "#fffef5",
      primary: "#854d0e",
      primaryLight: "#a16207",
      primaryDark: "#713f12",
      primaryRgb: "133, 77, 14",
      backgroundRgb: "254, 252, 232",
      textPrimary: "#1c1917",
      textSecondary: "#44403c",
      textMuted: "#78716c",
    },
  },
  "ice-ocean": {
    id: "ice-ocean",
    name: "Ice & Ocean",
    description: "Deep ocean blue on icy white",
    colors: {
      background: "#f0f9ff",
      backgroundSecondary: "#e0f2fe",
      backgroundCard: "#f8fcff",
      primary: "#0369a1",
      primaryLight: "#0284c7",
      primaryDark: "#075985",
      primaryRgb: "3, 105, 161",
      backgroundRgb: "240, 249, 255",
      textPrimary: "#0c4a6e",
      textSecondary: "#075985",
      textMuted: "#64748b",
    },
  },

  // ============================================
  // ADDITIONAL LIGHT THEMES
  // Varied palettes with rich accent colors
  // ============================================

  "canvas-ink": {
    id: "canvas-ink",
    name: "Canvas & Ink",
    description: "Rich ink blue on warm canvas",
    colors: {
      background: "#faf8f5",
      backgroundSecondary: "#f0ede8",
      backgroundCard: "#fffefa",
      primary: "#1e3a5f",
      primaryLight: "#2563eb",
      primaryDark: "#1e40af",
      primaryRgb: "30, 58, 95",
      backgroundRgb: "250, 248, 245",
      textPrimary: "#1e293b",
      textSecondary: "#475569",
      textMuted: "#64748b",
    },
  },
  "cotton-coral": {
    id: "cotton-coral",
    name: "Cotton & Coral",
    description: "Vibrant coral on soft cotton",
    colors: {
      background: "#fdfcfb",
      backgroundSecondary: "#f5f3f0",
      backgroundCard: "#ffffff",
      primary: "#f43f5e",
      primaryLight: "#fb7185",
      primaryDark: "#e11d48",
      primaryRgb: "244, 63, 94",
      backgroundRgb: "253, 252, 251",
      textPrimary: "#1c1917",
      textSecondary: "#44403c",
      textMuted: "#78716c",
    },
  },
  "lemon-graphite": {
    id: "lemon-graphite",
    name: "Lemon & Graphite",
    description: "Dark graphite on pale lemon",
    colors: {
      background: "#fefce8",
      backgroundSecondary: "#fef9c3",
      backgroundCard: "#fffef5",
      primary: "#374151",
      primaryLight: "#4b5563",
      primaryDark: "#1f2937",
      primaryRgb: "55, 65, 81",
      backgroundRgb: "254, 252, 232",
      textPrimary: "#1f2937",
      textSecondary: "#4b5563",
      textMuted: "#6b7280",
    },
  },
  "cloud-plum": {
    id: "cloud-plum",
    name: "Cloud & Plum",
    description: "Deep plum on light cloud gray",
    colors: {
      background: "#f9fafb",
      backgroundSecondary: "#f3f4f6",
      backgroundCard: "#ffffff",
      primary: "#7e22ce",
      primaryLight: "#9333ea",
      primaryDark: "#6b21a8",
      primaryRgb: "126, 34, 206",
      backgroundRgb: "249, 250, 251",
      textPrimary: "#111827",
      textSecondary: "#374151",
      textMuted: "#6b7280",
    },
  },
  "pearl-jade": {
    id: "pearl-jade",
    name: "Pearl & Jade",
    description: "Rich jade green on pearly white",
    colors: {
      background: "#f8fafa",
      backgroundSecondary: "#f0f5f4",
      backgroundCard: "#ffffff",
      primary: "#047857",
      primaryLight: "#059669",
      primaryDark: "#065f46",
      primaryRgb: "4, 120, 87",
      backgroundRgb: "248, 250, 250",
      textPrimary: "#064e3b",
      textSecondary: "#065f46",
      textMuted: "#6b7280",
    },
  },
  "dove-burgundy": {
    id: "dove-burgundy",
    name: "Dove & Burgundy",
    description: "Deep burgundy on soft dove gray",
    colors: {
      background: "#f8f7f7",
      backgroundSecondary: "#f0eeee",
      backgroundCard: "#ffffff",
      primary: "#881337",
      primaryLight: "#9f1239",
      primaryDark: "#701a30",
      primaryRgb: "136, 19, 55",
      backgroundRgb: "248, 247, 247",
      textPrimary: "#1c1917",
      textSecondary: "#44403c",
      textMuted: "#78716c",
    },
  },
  "honey-walnut": {
    id: "honey-walnut",
    name: "Honey & Walnut",
    description: "Warm walnut brown on golden honey",
    colors: {
      background: "#fef7e0",
      backgroundSecondary: "#fef0c7",
      backgroundCard: "#fffbf0",
      primary: "#78350f",
      primaryLight: "#92400e",
      primaryDark: "#5c2a0e",
      primaryRgb: "120, 53, 15",
      backgroundRgb: "254, 247, 224",
      textPrimary: "#451a03",
      textSecondary: "#78350f",
      textMuted: "#92400e",
    },
  },
  "mist-evergreen": {
    id: "mist-evergreen",
    name: "Mist & Evergreen",
    description: "Evergreen on misty blue-gray",
    colors: {
      background: "#f4f6f7",
      backgroundSecondary: "#e8edef",
      backgroundCard: "#fafbfc",
      primary: "#166534",
      primaryLight: "#15803d",
      primaryDark: "#14532d",
      primaryRgb: "22, 101, 52",
      backgroundRgb: "244, 246, 247",
      textPrimary: "#14532d",
      textSecondary: "#166534",
      textMuted: "#6b7280",
    },
  },
  "alabaster-copper": {
    id: "alabaster-copper",
    name: "Alabaster & Copper",
    description: "Burnished copper on warm alabaster",
    colors: {
      background: "#faf9f7",
      backgroundSecondary: "#f2f0ec",
      backgroundCard: "#fffffe",
      primary: "#b45309",
      primaryLight: "#d97706",
      primaryDark: "#92400e",
      primaryRgb: "180, 83, 9",
      backgroundRgb: "250, 249, 247",
      textPrimary: "#1c1917",
      textSecondary: "#44403c",
      textMuted: "#78716c",
    },
  },
  "frost-navy": {
    id: "frost-navy",
    name: "Frost & Navy",
    description: "Deep navy on frosty blue-white",
    colors: {
      background: "#f0f5fa",
      backgroundSecondary: "#e2eaf3",
      backgroundCard: "#f8fafc",
      primary: "#1e3a5f",
      primaryLight: "#1e40af",
      primaryDark: "#172554",
      primaryRgb: "30, 58, 95",
      backgroundRgb: "240, 245, 250",
      textPrimary: "#0f172a",
      textSecondary: "#334155",
      textMuted: "#64748b",
    },
  },
};

export const themeIds = Object.keys(themes) as ThemeId[];

export const defaultTheme: ThemeId = "noir-gold";

/**
 * Get theme by ID with fallback to default
 */
export function getTheme(id: string | null | undefined): Theme {
  if (id && id in themes) {
    return themes[id as ThemeId];
  }
  return themes[defaultTheme];
}
