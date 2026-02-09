/**
 * Service Icon Mapping
 *
 * Centralized icon registry using Lucide React icons.
 * Used by ServiceCard and other components that need consistent iconography.
 */

import {
  GraduationCap,
  Users,
  MessageSquare,
  Music,
  Mic,
  Theater,
  Sparkles,
  Camera,
  Video,
  Calendar,
  BookOpen,
  Briefcase,
  Heart,
  Star,
  Palette,
  Headphones,
  Radio,
  Film,
  Presentation,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

/**
 * Map of icon names to Lucide components
 * Add new icons here as services expand
 */
export const serviceIcons: Record<string, LucideIcon> = {
  // Teaching & Coaching
  teaching: GraduationCap,
  coaching: Users,
  consulting: MessageSquare,
  lessons: BookOpen,
  "book-open": BookOpen,

  // Performance
  music: Music,
  voice: Mic,
  mic: Mic,
  acting: Theater,
  performance: Star,

  // Media
  photography: Camera,
  video: Video,
  film: Film,
  podcast: Radio,
  audio: Headphones,

  // Professional
  business: Briefcase,
  creative: Palette,
  events: Calendar,
  wellness: Heart,
  presentation: Presentation,
  users: Users,

  // Default
  default: Sparkles,
};

/**
 * Additional utility icons for UI elements
 */
export const uiIcons = {
  arrowRight: ArrowRight,
} as const;

/**
 * Get a Lucide icon component by name
 * Returns the default sparkles icon if not found
 */
export function getServiceIcon(iconName?: string): LucideIcon {
  if (!iconName) return serviceIcons.default;
  const normalizedName = iconName.toLowerCase().trim();
  return serviceIcons[normalizedName] || serviceIcons.default;
}

/**
 * Icon component wrapper with consistent styling
 */
export function ServiceIcon({
  name,
  className = "h-8 w-8",
}: {
  name?: string;
  className?: string;
}) {
  const Icon = getServiceIcon(name);
  return <Icon className={className} aria-hidden="true" />;
}

export default serviceIcons;
