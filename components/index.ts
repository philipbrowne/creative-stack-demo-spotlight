// UI Components
export {
  default as Button,
  ArrowIcon,
  type ButtonProps,
  type ButtonVariant,
  type ButtonSize,
} from "./Button";
export { default as Card, type CardProps, type CardVariant } from "./Card";
export {
  default as Badge,
  type BadgeProps,
  type BadgeVariant,
  type BadgeSize,
} from "./Badge";
export { FloatingInput, FloatingTextarea, FloatingSelect } from "./Input";
export { default as Link } from "./Link";

// Layout Components
export { default as NavBar } from "./NavBar";
export { default as Header } from "./Header";
export { default as Footer } from "./Footer";
export { default as Hero, splitName, type HeroProps } from "./Hero";
export { default as ScrollIndicator } from "./ScrollIndicator";
export { default as Section } from "./Section";
export { default as SectionHeader } from "./SectionHeader";
export { default as ScrollToTop } from "./ScrollToTop";
export { default as MobileMenu } from "./MobileMenu";
export {
  default as ActionSheet,
  useActionSheet,
  type ActionSheetOption,
} from "./ActionSheet";
export { default as SwipeCard, SwipeCardStack } from "./SwipeCard";
export {
  default as Wrapper,
  PageWrapper,
  SectionWrapper,
  NarrowWrapper,
  type WrapperProps,
} from "./Wrapper";
export {
  default as Text,
  Text as Typography,
  HeadingText,
  preventWidows,
  smartBreaks,
  formatText,
  textWrapClasses,
  type TextProps,
  type HeadingTextProps,
} from "./Typography";

// Content Components
export { default as Bio } from "./Bio";
export { default as Headshot } from "./Headshot";
export { default as PortableText } from "./PortableText";
export { default as PressKit } from "./PressKit";
export {
  default as TestimonialCarousel,
  type Testimonial,
  type TestimonialCarouselProps,
} from "./TestimonialCarousel";
export { default as PricingTable } from "./PricingTable";

// About/Bio Components
export {
  default as PullQuote,
  InlinePullQuote,
  HeroPullQuote,
  type PullQuoteProps,
} from "./PullQuote";
export {
  default as Signature,
  SignatureWithDate,
  type SignatureProps,
} from "./Signature";
export {
  default as Timeline,
  type TimelineEvent,
  type TimelineProps,
} from "./Timeline";
export {
  default as BioExpander,
  ParagraphExpander,
  type BioExpanderProps,
} from "./BioExpander";
export {
  default as Stats,
  YearsActiveStat,
  StatBadge,
  QuickStats,
  calculateYearsActive,
  type StatItem,
  type StatsProps,
} from "./Stats";
export {
  default as EducationList,
  EducationBadges,
  type EducationItem,
  type EducationListProps,
} from "./EducationList";

// Interactive Components
export { default as TopBanner, type TopBannerProps } from "./TopBanner";
export {
  default as ProcessSteps,
  type ProcessStep,
  type ProcessStepsProps,
} from "./ProcessSteps";
export {
  default as Accordion,
  AccordionSingle,
  type AccordionItem,
  type AccordionProps,
} from "./Accordion";

// Audio Components
export {
  default as AudioPlayerProvider,
  useAudioPlayer,
  PlayButton,
  type AudioTrack,
} from "./AudioPlayer";
export { default as AudioProgress, AudioProgressMini } from "./AudioProgress";
export {
  default as Waveform,
  Waveform as WaveformSVG,
  EqualizerBars,
} from "./Waveform";
export { default as AlbumArt, type AlbumArtProps } from "./AlbumArt";
export {
  default as AudioTrackComponent,
  AudioTrack as AudioTrackItem,
  type AudioTrackProps,
} from "./AudioTrack";
export {
  default as AudioPlaylist,
  type AudioPlaylistProps,
} from "./AudioPlaylist";

// Theme Components
export { ThemeProvider, useTheme } from "./ThemeProvider";
export { ThemeSwitcher } from "./ThemeSwitcher";

// Utility Components
export {
  default as SortDropdown,
  type SortDropdownProps,
  type SortOption,
} from "./SortDropdown";
export { default as Toast } from "./Toast";
export { default as SocialLinks } from "./SocialLinks";
export {
  default as ServiceCard,
  formatPricing,
  formatPriceRange,
} from "./ServiceCard";

// Loading/Skeleton Components
export {
  default as Skeleton,
  Skeleton as SkeletonBase,
  SkeletonText,
  SkeletonGrid,
  type SkeletonProps,
  type SkeletonTextProps,
  type SkeletonGridProps,
} from "./Skeleton";

// Animation & Effects Components
export { default as GrainOverlay, GrainFilter } from "./GrainOverlay";
export { default as CustomCursor, useCustomCursor } from "./CustomCursor";
export {
  default as StatsCounter,
  CountUp,
  StatCard,
  StatsGrid,
  useCountUp,
} from "./StatsCounter";
export { default as LogoWall, TechStack } from "./LogoWall";
export { default as TourMap } from "./TourMap";

// Event Components
export { EmptyEvents } from "./EmptyEvents";
export { EventCard, GroupedEventCard } from "./EventCard";
export { AddToCalendar } from "./AddToCalendar";
export { Separator, GoldSeparator } from "./Separator";

// Error Handling Components
export {
  ErrorBoundary,
  type ErrorBoundaryProps,
  type ErrorBoundaryState,
} from "./ErrorBoundary";

// SEO Components
export { default as SEO, type SEOProps } from "./SEO";
