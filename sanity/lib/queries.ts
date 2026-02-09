/**
 * GROQ Queries for Sanity Content
 *
 * These queries fetch data from the Sanity CMS.
 * Import the client and use these queries with client.fetch()
 */

// ============================================
// Site Settings Query (Singleton)
// ============================================

/**
 * Get site settings
 */
export const getSiteSettingsQuery = `
  *[_type == "siteSettings"][0] {
    _id,
    siteName,
    tagline,
    bio,
    location,
    contactEmail,
    socialLinks[] {
      platform,
      customPlatform,
      url,
      username
    },
    defaultTheme,
    "ogImageUrl": ogImage.asset->url,
    heroImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt,
      hotspot
    },
    heroVideo,
    servicesHeroImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt,
      hotspot
    },
    bookingOpen,
    responseTime,
    web3formsKey,
    footerText,
    keywords,
    "pressKitUrl": pressKit.asset->url,
    management {
      managerName,
      company,
      email,
      phone,
      website
    }
  }
`;

// ============================================
// About Page Query (Singleton)
// ============================================

/**
 * Get about page content
 */
export const getAboutPageQuery = `
  *[_type == "about"][0] {
    _id,
    headline,
    quote {
      text,
      attribution
    },
    headshot {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt,
      caption,
      hotspot
    },
    heroImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt,
      hotspot
    },
    fullBio,
    "signatureUrl": signature.asset->url,
    resumeSections[] {
      sectionTitle,
      items[] {
        title,
        organization,
        year,
        description
      }
    },
    skills,
    training[] {
      institution,
      program,
      year,
      honors
    },
    education[] {
      institution,
      degree,
      field,
      year,
      location,
      honors,
      "logoUrl": logo.asset->url
    },
    careerStart,
    affiliations[] {
      name,
      "logo": logo.asset->url,
      href
    },
    highlights[] {
      year,
      title,
      subtitle,
      description,
      isHighlight
    }
  }
`;

// ============================================
// Event Queries
// ============================================

/**
 * Get all upcoming events (date >= today)
 */
export const upcomingEventsQuery = `
  *[_type == "event" && date >= now() && isArchived != true] | order(date asc) {
    _id,
    title,
    slug,
    date,
    endDate,
    venue,
    venueAddress,
    venueUrl,
    description,
    image,
    link,
    linkText,
    category,
    isFeatured,
    ticketPrice,
    ticketCurrency
  }
`;

/**
 * Get all past events
 */
export const pastEventsQuery = `
  *[_type == "event" && date < now() && isArchived != true] | order(date desc) {
    _id,
    title,
    slug,
    date,
    endDate,
    venue,
    venueAddress,
    venueUrl,
    description,
    image,
    link,
    linkText,
    category,
    isFeatured,
    ticketPrice,
    ticketCurrency
  }
`;

/**
 * Get featured events for homepage
 */
export const featuredEventsQuery = `
  *[_type == "event" && isFeatured == true && date >= now() && isArchived != true] | order(date asc) [0...3] {
    _id,
    title,
    slug,
    date,
    venue,
    image,
    link,
    linkText
  }
`;

/**
 * Get single event by slug
 */
export const eventBySlugQuery = `
  *[_type == "event" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    date,
    endDate,
    venue,
    venueAddress,
    venueUrl,
    description,
    image,
    link,
    linkText,
    category,
    isFeatured,
    ticketPrice,
    ticketCurrency
  }
`;

// ============================================
// Credit Queries
// ============================================

/**
 * Get all credits, grouped by category
 */
export const allCreditsQuery = `
  *[_type == "credit" && isArchived != true] | order(year desc, sortOrder asc) {
    _id,
    title,
    role,
    organization,
    year,
    endYear,
    category,
    director,
    description,
    image,
    link,
    isFeatured
  }
`;

/**
 * Get credits by category
 */
export const creditsByCategoryQuery = `
  *[_type == "credit" && category == $category && isArchived != true] | order(year desc, sortOrder asc) {
    _id,
    title,
    role,
    organization,
    year,
    endYear,
    director,
    description,
    image,
    link
  }
`;

/**
 * Get featured credits for homepage
 */
export const featuredCreditsQuery = `
  *[_type == "credit" && isFeatured == true && isArchived != true] | order(year desc) [0...6] {
    _id,
    title,
    role,
    organization,
    year,
    category,
    image
  }
`;

/**
 * Get unique credit categories
 */
export const creditCategoriesQuery = `
  array::unique(*[_type == "credit"].category)
`;

// ============================================
// Media Item Queries
// ============================================

/**
 * Get all media items
 */
export const allMediaQuery = `
  *[_type == "mediaItem" && isArchived != true] | order(sortOrder asc, year desc) {
    _id,
    title,
    slug,
    type,
    url,
    "fileUrl": file.asset->url,
    thumbnail,
    coverArt,
    description,
    duration,
    category,
    credits,
    year,
    releaseYear,
    albumTitle,
    allowDownload,
    isLive,
    spotifyId,
    vimeoId,
    isFeatured
  }
`;

/**
 * Get media items by type (audio, video, image)
 */
export const mediaByTypeQuery = `
  *[_type == "mediaItem" && type == $type && isArchived != true] | order(sortOrder asc, year desc) {
    _id,
    title,
    slug,
    url,
    "fileUrl": file.asset->url,
    thumbnail,
    coverArt,
    description,
    duration,
    category,
    credits,
    year,
    releaseYear,
    albumTitle,
    allowDownload,
    isLive,
    spotifyId,
    vimeoId
  }
`;

/**
 * Get featured media for homepage
 */
export const featuredMediaQuery = `
  *[_type == "mediaItem" && isFeatured == true && isArchived != true] | order(sortOrder asc) [0...4] {
    _id,
    title,
    slug,
    type,
    url,
    "fileUrl": file.asset->url,
    thumbnail,
    description,
    duration
  }
`;

/**
 * Get single media item by slug
 */
export const mediaBySlugQuery = `
  *[_type == "mediaItem" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    type,
    url,
    "fileUrl": file.asset->url,
    thumbnail,
    coverArt,
    description,
    duration,
    category,
    credits,
    year,
    releaseYear,
    albumTitle,
    allowDownload,
    isLive,
    spotifyId,
    vimeoId
  }
`;

/**
 * Get gallery images only
 */
export const galleryImagesQuery = `
  *[_type == "mediaItem" && type == "image" && isArchived != true] | order(sortOrder asc, year desc) {
    _id,
    title,
    thumbnail,
    description,
    category,
    year
  }
`;

// ============================================
// Service Queries
// ============================================

/**
 * Get all active services
 */
export const allServicesQuery = `
  *[_type == "service" && isActive == true && isArchived != true] | order(order asc) {
    _id,
    title,
    slug,
    icon,
    shortDescription,
    fullDescription,
    features,
    pricing,
    image,
    bookingUrl,
    contactOverride,
    featured,
    popular
  }
`;

/**
 * Get featured services for homepage
 */
export const featuredServicesQuery = `
  *[_type == "service" && featured == true && isActive == true && isArchived != true] | order(order asc) [0...4] {
    _id,
    title,
    slug,
    icon,
    shortDescription,
    pricing,
    bookingUrl
  }
`;

/**
 * Get single service by slug
 */
export const serviceBySlugQuery = `
  *[_type == "service" && slug.current == $slug && isActive == true && isArchived != true][0] {
    _id,
    title,
    slug,
    icon,
    shortDescription,
    fullDescription,
    features,
    pricing,
    image,
    bookingUrl,
    contactOverride
  }
`;

/**
 * Get services for cards (minimal data)
 */
export const serviceCardsQuery = `
  *[_type == "service" && isActive == true && isArchived != true] | order(order asc) {
    _id,
    title,
    slug,
    icon,
    shortDescription,
    pricing {
      type,
      amount,
      currency,
      unit
    }
  }
`;

// ============================================
// Gallery Queries
// ============================================

/**
 * Get all gallery items
 */
export const getAllGalleryItemsQuery = `
  *[_type == "gallery" && isArchived != true] | order(order asc, date desc) {
    _id,
    title,
    slug,
    image {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip,
          exif {
            Make,
            Model,
            LensModel,
            FocalLength,
            FNumber,
            ISO,
            ExposureTime
          }
        }
      },
      hotspot
    },
    category,
    categoryRef->{
      _id,
      title,
      slug
    },
    caption,
    credit,
    date,
    featured,
    order,
    tags
  }
`;

/**
 * Get featured gallery items
 */
export const getFeaturedGalleryItemsQuery = `
  *[_type == "gallery" && featured == true && isArchived != true] | order(order asc) [0...8] {
    _id,
    title,
    slug,
    image {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      hotspot
    },
    category,
    caption,
    credit
  }
`;

/**
 * Get gallery items by category (static category string)
 */
export const getGalleryByCategoryQuery = `
  *[_type == "gallery" && category == $category && isArchived != true] | order(order asc, date desc) {
    _id,
    title,
    slug,
    image {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      hotspot
    },
    category,
    caption,
    credit,
    date,
    tags
  }
`;

/**
 * Get gallery items by dynamic category reference
 */
export const getGalleryByCategoryRefQuery = `
  *[_type == "gallery" && categoryRef._ref == $categoryId && isArchived != true] | order(order asc, date desc) {
    _id,
    title,
    slug,
    image {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      hotspot
    },
    categoryRef->{
      _id,
      title,
      slug
    },
    caption,
    credit,
    date,
    tags
  }
`;

/**
 * Get all gallery categories
 */
export const getAllGalleryCategoriesQuery = `
  *[_type == "galleryCategory"] | order(order asc) {
    _id,
    title,
    slug,
    description,
    order,
    "count": count(*[_type == "gallery" && categoryRef._ref == ^._id])
  }
`;

/**
 * Get single gallery item by slug
 */
export const getGalleryItemBySlugQuery = `
  *[_type == "gallery" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    image {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      hotspot
    },
    category,
    categoryRef->{
      _id,
      title,
      slug
    },
    caption,
    credit,
    date,
    featured,
    tags
  }
`;

// ============================================
// Media Kit Queries
// ============================================

/**
 * Get all media kit items
 */
export const getMediaKitItemsQuery = `
  *[_type == "mediaKit" && isArchived != true] | order(category asc, lastUpdated desc) {
    _id,
    title,
    slug,
    category,
    "fileUrl": file.asset->url,
    "fileName": file.asset->originalFilename,
    "fileSize": file.asset->size,
    thumbnail {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      hotspot
    },
    description,
    downloadCount,
    featured,
    lastUpdated
  }
`;

/**
 * Get featured media kit items
 */
export const getFeaturedMediaKitItemsQuery = `
  *[_type == "mediaKit" && featured == true && isArchived != true] | order(lastUpdated desc) [0...4] {
    _id,
    title,
    slug,
    category,
    "fileUrl": file.asset->url,
    thumbnail {
      asset->{
        _id,
        url
      }
    },
    description
  }
`;

/**
 * Get media kit items by category
 */
export const getMediaKitByCategoryQuery = `
  *[_type == "mediaKit" && category == $category && isArchived != true] | order(lastUpdated desc) {
    _id,
    title,
    slug,
    "fileUrl": file.asset->url,
    "fileName": file.asset->originalFilename,
    "fileSize": file.asset->size,
    thumbnail {
      asset->{
        _id,
        url
      }
    },
    description,
    lastUpdated
  }
`;

// ============================================
// Press Item Queries
// ============================================

/**
 * Get all press items
 */
export const getPressItemsQuery = `
  *[_type == "pressItem" && isArchived != true] | order(date desc) {
    _id,
    outlet,
    title,
    date,
    url,
    quote,
    logo {
      asset->{
        _id,
        url,
        metadata {
          lqip
        }
      },
      hotspot
    }
  }
`;

/**
 * Get recent press items (for homepage)
 */
export const getRecentPressItemsQuery = `
  *[_type == "pressItem" && isArchived != true] | order(date desc) [0...6] {
    _id,
    outlet,
    title,
    date,
    url,
    quote,
    logo {
      asset->{
        _id,
        url
      }
    }
  }
`;

// ============================================
// Contact Page Query (Singleton)
// ============================================

/**
 * Get contact page content
 */
export const getContactPageQuery = `
  *[_type == "contact"][0] {
    _id,
    headline,
    subheadline,
    heroImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt,
      hotspot
    },
    contactEmail,
    phone,
    address,
    formSettings {
      title,
      buttonText,
      successMessage,
      inquiryTypes
    },
    expectations,
    alternateContact {
      enabled,
      title,
      name,
      company,
      email,
      phone
    },
    useSiteSettingsSocials
  }
`;

// ============================================
// TypeScript Types for Query Results
// ============================================

/**
 * Portable Text block type for rich text content
 */
export interface PortableTextBlock {
  _type: "block";
  _key: string;
  style?: string;
  markDefs?: Array<{
    _key: string;
    _type: string;
    [key: string]: unknown;
  }>;
  children: Array<{
    _type: string;
    _key: string;
    text?: string;
    marks?: string[];
    [key: string]: unknown;
  }>;
}

export interface SanityEvent {
  _id: string;
  title: string;
  slug: { current: string };
  date: string;
  endDate?: string;
  venue: string;
  venueAddress?: string;
  venueUrl?: string;
  description?: string;
  image?: SanityImage;
  link?: string;
  linkText?: string;
  category?: string;
  isFeatured?: boolean;
  ticketPrice?: number;
  ticketCurrency?: string;
}

export interface SanityCredit {
  _id: string;
  title: string;
  role: string;
  organization: string;
  year: number;
  endYear?: number;
  category: string;
  director?: string;
  description?: string;
  image?: SanityImage;
  link?: string;
  isFeatured?: boolean;
  sortOrder?: number;
  isArchived?: boolean;
}

export interface SanityMediaItem {
  _id: string;
  title: string;
  slug: { current: string };
  type: "audio" | "video" | "image";
  url?: string;
  fileUrl?: string;
  thumbnail: SanityImage;
  coverArt?: SanityImage;
  description?: string;
  duration?: string;
  category?: string;
  credits?: string;
  year?: number;
  releaseYear?: number;
  albumTitle?: string;
  allowDownload?: boolean;
  isLive?: boolean;
  spotifyId?: string;
  vimeoId?: string;
  isFeatured?: boolean;
}

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
}

export interface SanityServicePricing {
  type: "hourly" | "session" | "package" | "contact";
  amount?: number;
  currency?: string;
  unit?: string;
}

export interface SanityService {
  _id: string;
  title: string;
  slug: { current: string };
  icon?: string;
  shortDescription: string;
  fullDescription?: PortableTextBlock[]; // Portable Text blocks
  features?: string[];
  pricing?: SanityServicePricing;
  image?: SanityImage;
  bookingUrl?: string;
  contactOverride?: string;
  featured?: boolean;
  popular?: boolean;
  order?: number;
  isActive?: boolean;
}

export interface SanitySocialLink {
  platform: string;
  customPlatform?: string;
  url: string;
  username?: string;
}

export type SanitySocialLinks = SanitySocialLink[];

export interface SanitySiteSettings {
  _id: string;
  siteName: string;
  tagline?: string;
  bio?: string;
  location?: string;
  contactEmail: string;
  socialLinks?: SanitySocialLinks;
  defaultTheme:
    | "gold"
    | "emerald"
    | "sapphire"
    | "ruby"
    | "amethyst"
    | "copper";
  ogImageUrl?: string;
  heroImage?: SanityImageWithAsset;
  heroVideo?: string;
  servicesHeroImage?: SanityImageWithAsset;
  bookingOpen?: boolean;
  responseTime?: string;
  web3formsKey?: string;
  footerText?: string;
  keywords?: string[];
}

export interface SanityResumeItem {
  title: string;
  organization: string;
  year?: string;
  description?: string;
}

export interface SanityResumeSection {
  sectionTitle: string;
  items: SanityResumeItem[];
}

export interface SanityTrainingItem {
  institution: string;
  program: string;
  year?: string;
  honors?: string;
}

export interface SanityExifData {
  Make?: string;
  Model?: string;
  LensModel?: string;
  FocalLength?: number;
  FNumber?: number;
  ISO?: number;
  ExposureTime?: number;
}

export interface SanityImageAsset {
  _id: string;
  url: string;
  metadata?: {
    dimensions?: { width: number; height: number };
    lqip?: string;
    exif?: SanityExifData;
  };
}

export interface SanityImageWithAsset {
  asset: SanityImageAsset;
  alt?: string;
  caption?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
}

export interface SanityQuote {
  text?: string;
  attribution?: string;
}

export interface SanityEducationItem {
  institution: string;
  degree: string;
  field?: string;
  year?: string;
  location?: string;
  honors?: string;
  logoUrl?: string;
}

export interface SanityHighlightItem {
  year: string;
  title: string;
  subtitle?: string;
  description?: string;
  isHighlight?: boolean;
}

export interface SanityAffiliationItem {
  name: string;
  logo?: string;
  href?: string;
}

export interface SanityAboutPage {
  _id: string;
  headline: string;
  quote?: SanityQuote;
  headshot: SanityImageWithAsset;
  heroImage?: SanityImageWithAsset;
  fullBio: PortableTextBlock[]; // Portable Text blocks
  signatureUrl?: string; // Optional handwritten signature image URL
  resumeSections?: SanityResumeSection[];
  skills?: string[];
  training?: SanityTrainingItem[];
  education?: SanityEducationItem[];
  careerStart?: number;
  affiliations?: SanityAffiliationItem[];
  highlights?: SanityHighlightItem[];
}

export interface SanityGalleryCategory {
  _id: string;
  title: string;
  slug: { current: string };
  description?: string;
  order?: number;
  count?: number;
}

export interface SanityGalleryItem {
  _id: string;
  title: string;
  slug: { current: string };
  image: SanityImageWithAsset;
  category?:
    | "headshot"
    | "performance"
    | "behind-the-scenes"
    | "press"
    | "personal";
  categoryRef?: SanityGalleryCategory;
  caption?: string;
  credit?: string;
  date?: string;
  featured?: boolean;
  order?: number;
  tags?: string[];
}

export interface SanityMediaKitItem {
  _id: string;
  title: string;
  slug: { current: string };
  category:
    | "headshot"
    | "logo"
    | "bio"
    | "press-release"
    | "rider"
    | "one-sheet";
  fileUrl: string;
  fileName?: string;
  fileSize?: number;
  thumbnail?: SanityImageWithAsset;
  description?: string;
  downloadCount?: number;
  featured?: boolean;
  lastUpdated?: string;
}

export interface SanityPressItem {
  _id: string;
  outlet: string;
  title: string;
  date: string;
  url?: string;
  quote?: string;
  logo?: SanityImageWithAsset;
}

export interface SanityFormSettings {
  title?: string;
  buttonText?: string;
  successMessage?: string;
  inquiryTypes?: string[];
}

export interface SanityAlternateContact {
  enabled?: boolean;
  title?: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
}

export interface SanityContactPage {
  _id: string;
  headline?: string;
  subheadline?: string;
  heroImage?: SanityImageWithAsset;
  contactEmail?: string;
  phone?: string;
  address?: string;
  formSettings?: SanityFormSettings;
  expectations?: string[];
  alternateContact?: SanityAlternateContact;
  useSiteSettingsSocials?: boolean;
}
