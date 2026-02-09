"use client";

import dynamic from "next/dynamic";
import type { LucideProps } from "lucide-react";
import { type ComponentType, type SVGProps } from "react";

/**
 * Icon Components
 *
 * This module provides both dynamically imported Lucide icons and
 * custom SVG icons for social media platforms.
 *
 * @module components/Icons
 *
 * @example
 * ```tsx
 * import { MusicIcon, GithubSvgIcon, SunSvgIcon } from "@/components/Icons";
 *
 * <MusicIcon className="h-6 w-6" />
 * <GithubSvgIcon className="h-5 w-5" />
 * ```
 */

// =============================================================================
// SVG Icon Props
// =============================================================================

export interface SvgIconProps extends SVGProps<SVGSVGElement> {
  /** CSS class name for styling */
  className?: string;
  /** Icon size (applies to both width and height) */
  size?: number | string;
}

// =============================================================================
// Social Media SVG Icons
// =============================================================================

/**
 * GitHub brand icon (SVG)
 */
export function GithubSvgIcon({
  className = "h-5 w-5",
  size,
  ...props
}: SvgIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/**
 * LinkedIn brand icon (SVG)
 */
export function LinkedinSvgIcon({
  className = "h-5 w-5",
  size,
  ...props
}: SvgIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/**
 * Instagram brand icon (SVG)
 */
export function InstagramSvgIcon({
  className = "h-5 w-5",
  size,
  ...props
}: SvgIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      <path
        fillRule="evenodd"
        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/**
 * Twitter/X brand icon (SVG)
 */
export function TwitterSvgIcon({
  className = "h-5 w-5",
  size,
  ...props
}: SvgIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/**
 * YouTube brand icon (SVG)
 */
export function YoutubeSvgIcon({
  className = "h-5 w-5",
  size,
  ...props
}: SvgIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      <path
        fillRule="evenodd"
        d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/**
 * Email/envelope icon (SVG)
 */
export function EmailSvgIcon({
  className = "h-5 w-5",
  size,
  ...props
}: SvgIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}

// =============================================================================
// UI SVG Icons
// =============================================================================

/**
 * Sun icon for light mode toggle (SVG)
 */
export function SunSvgIcon({
  className = "h-5 w-5",
  size,
  ...props
}: SvgIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  );
}

/**
 * Moon icon for dark mode toggle (SVG)
 */
export function MoonSvgIcon({
  className = "h-5 w-5",
  size,
  ...props
}: SvgIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
      />
    </svg>
  );
}

/**
 * Computer/Desktop icon for system mode toggle (SVG)
 */
export function ComputerDesktopSvgIcon({
  className = "h-5 w-5",
  size,
  ...props
}: SvgIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"
      />
    </svg>
  );
}

/**
 * Arrow icon with direction support (SVG)
 */
export function ArrowSvgIcon({
  className = "h-4 w-4",
  direction = "right",
  size,
  ...props
}: SvgIconProps & { direction?: "left" | "right" | "up" | "down" }) {
  const rotations = {
    right: "rotate-0",
    down: "rotate-90",
    left: "rotate-180",
    up: "-rotate-90",
  };

  return (
    <svg
      className={`${className} ${rotations[direction]}`}
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 8l4 4m0 0l-4 4m4-4H3"
      />
    </svg>
  );
}

/**
 * Map of social icon names to components
 */
export const socialSvgIcons = {
  github: GithubSvgIcon,
  linkedin: LinkedinSvgIcon,
  instagram: InstagramSvgIcon,
  twitter: TwitterSvgIcon,
  youtube: YoutubeSvgIcon,
  email: EmailSvgIcon,
} as const;

// =============================================================================
// Dynamic Lucide Icons
// =============================================================================

// Loading placeholder for icons
const IconPlaceholder = ({ className }: { className?: string }) => (
  <div
    className={`animate-pulse rounded bg-surface-secondary ${className || "h-6 w-6"}`}
  />
);

// Helper to create dynamic icon imports
function createDynamicIcon(iconName: string): ComponentType<LucideProps> {
  return dynamic(
    () =>
      import("lucide-react").then(
        (mod) =>
          mod[iconName as keyof typeof mod] as ComponentType<LucideProps>,
      ),
    {
      loading: () => <IconPlaceholder />,
      ssr: false,
    },
  );
}

// Social Media Icons
export const GithubIcon = createDynamicIcon("Github");
export const LinkedinIcon = createDynamicIcon("Linkedin");
export const InstagramIcon = createDynamicIcon("Instagram");
export const TwitterIcon = createDynamicIcon("Twitter");
export const YoutubeIcon = createDynamicIcon("Youtube");

// Navigation Icons
export const MenuIcon = createDynamicIcon("Menu");
export const XIcon = createDynamicIcon("X");
export const ChevronDownIcon = createDynamicIcon("ChevronDown");
export const ChevronRightIcon = createDynamicIcon("ChevronRight");
export const ArrowRightIcon = createDynamicIcon("ArrowRight");
export const ArrowLeftIcon = createDynamicIcon("ArrowLeft");
export const ExternalLinkIcon = createDynamicIcon("ExternalLink");

// Service Icons
export const MusicIcon = createDynamicIcon("Music");
export const MicIcon = createDynamicIcon("Mic");
export const BookOpenIcon = createDynamicIcon("BookOpen");
export const UsersIcon = createDynamicIcon("Users");
export const PresentationIcon = createDynamicIcon("Presentation");
export const HeadphonesIcon = createDynamicIcon("Headphones");
export const VideoIcon = createDynamicIcon("Video");
export const CalendarIcon = createDynamicIcon("Calendar");
export const ClockIcon = createDynamicIcon("Clock");
export const StarIcon = createDynamicIcon("Star");
export const SparklesIcon = createDynamicIcon("Sparkles");
export const HeartIcon = createDynamicIcon("Heart");
export const AwardIcon = createDynamicIcon("Award");
export const TargetIcon = createDynamicIcon("Target");

// UI Icons
export const PlayIcon = createDynamicIcon("Play");
export const PauseIcon = createDynamicIcon("Pause");
export const MailIcon = createDynamicIcon("Mail");
export const PhoneIcon = createDynamicIcon("Phone");
export const MapPinIcon = createDynamicIcon("MapPin");
export const DownloadIcon = createDynamicIcon("Download");
export const CopyIcon = createDynamicIcon("Copy");
export const CheckIcon = createDynamicIcon("Check");
export const AlertCircleIcon = createDynamicIcon("AlertCircle");
export const InfoIcon = createDynamicIcon("Info");
export const SettingsIcon = createDynamicIcon("Settings");
export const SearchIcon = createDynamicIcon("Search");
export const FilterIcon = createDynamicIcon("Filter");
export const GridIcon = createDynamicIcon("Grid3X3");
export const ListIcon = createDynamicIcon("List");
export const ImageIcon = createDynamicIcon("Image");
export const FileTextIcon = createDynamicIcon("FileText");

// Theme Icons
export const SunIcon = createDynamicIcon("Sun");
export const MoonIcon = createDynamicIcon("Moon");
export const PaletteIcon = createDynamicIcon("Palette");

/**
 * Icon component that dynamically loads any Lucide icon by name
 * Use this for icons that are determined at runtime (e.g., from CMS)
 *
 * @example
 * ```tsx
 * <DynamicIcon name="Music" className="h-6 w-6" />
 * ```
 */
export function DynamicIcon({
  name,
  className,
  ...props
}: {
  name: string;
  className?: string;
} & Omit<LucideProps, "ref">) {
  const IconComponent = createDynamicIcon(name);
  return <IconComponent className={className} {...props} />;
}

/**
 * Map of icon names to components for service icons
 * Useful when icon name comes from Sanity CMS
 */
export const serviceIconMap: Record<string, ComponentType<LucideProps>> = {
  music: MusicIcon,
  mic: MicIcon,
  "book-open": BookOpenIcon,
  users: UsersIcon,
  presentation: PresentationIcon,
  headphones: HeadphonesIcon,
  video: VideoIcon,
  calendar: CalendarIcon,
  clock: ClockIcon,
  star: StarIcon,
  sparkles: SparklesIcon,
  heart: HeartIcon,
  award: AwardIcon,
  target: TargetIcon,
};
