import { siteConfig } from "@/config/site";

export interface SEOProps {
  /** Page title */
  title: string;
  /** Page description */
  description: string;
  /** Open Graph image URL (absolute or relative) */
  image?: string;
  /** Page type for structured data and Open Graph */
  type?: "website" | "article" | "profile";
  /** Canonical URL (absolute or relative) */
  url?: string;
}

interface PersonStructuredData {
  "@context": "https://schema.org";
  "@type": "Person";
  name: string;
  url: string;
  description: string;
  email?: string;
  sameAs?: string[];
  image?: string;
}

interface OrganizationStructuredData {
  "@context": "https://schema.org";
  "@type": "Organization";
  name: string;
  url: string;
  description: string;
  logo?: string;
  sameAs?: string[];
}

interface ArticleStructuredData {
  "@context": "https://schema.org";
  "@type": "Article";
  headline: string;
  description: string;
  author: {
    "@type": "Person";
    name: string;
    url: string;
  };
  publisher: {
    "@type": "Organization";
    name: string;
    url: string;
  };
  image?: string;
  url?: string;
}

type StructuredData =
  | PersonStructuredData
  | OrganizationStructuredData
  | ArticleStructuredData;

/**
 * Get the full URL for a path
 */
function getFullUrl(path?: string): string {
  if (!path) return siteConfig.url;
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Get the full image URL
 */
function getFullImageUrl(image?: string): string | undefined {
  if (!image)
    return siteConfig.ogImage ? getFullUrl(siteConfig.ogImage) : undefined;
  return getFullUrl(image);
}

/**
 * Get social profile links for sameAs
 */
function getSocialLinks(): string[] {
  return [
    siteConfig.links.instagram,
    siteConfig.links.linkedin,
    siteConfig.links.youtube,
    siteConfig.links.twitter,
    siteConfig.links.github,
  ].filter((link): link is string => Boolean(link));
}

/**
 * Generate JSON-LD structured data based on page type
 */
function generateStructuredData(props: SEOProps): StructuredData {
  const { title, description, image, type = "website", url } = props;
  const fullUrl = getFullUrl(url);
  const fullImageUrl = getFullImageUrl(image);
  const socialLinks = getSocialLinks();

  if (type === "profile") {
    const personData: PersonStructuredData = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: siteConfig.name,
      url: fullUrl,
      description,
      email: siteConfig.links.email,
      sameAs: socialLinks.length > 0 ? socialLinks : undefined,
      image: fullImageUrl,
    };
    return personData;
  }

  if (type === "article") {
    const articleData: ArticleStructuredData = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      author: {
        "@type": "Person",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      image: fullImageUrl,
      url: fullUrl,
    };
    return articleData;
  }

  // Default: website/organization
  const orgData: OrganizationStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: fullUrl,
    description,
    logo: fullImageUrl,
    sameAs: socialLinks.length > 0 ? socialLinks : undefined,
  };
  return orgData;
}

/**
 * SEO Component
 *
 * Generates structured data (JSON-LD) and meta tags for SEO optimization.
 * Includes:
 * - JSON-LD structured data for Person/Organization/Article
 * - Open Graph meta tags
 * - Twitter Card meta tags
 * - Canonical URL
 *
 * @example
 * ```tsx
 * <SEO
 *   title="About Me"
 *   description="Learn more about my background and experience"
 *   type="profile"
 * />
 * ```
 */
export function SEO(props: SEOProps) {
  const { title, description, image, type = "website", url } = props;

  const fullUrl = getFullUrl(url);
  const fullImageUrl = getFullImageUrl(image);
  const structuredData = generateStructuredData(props);

  // Map type to Open Graph type
  const ogType = type === "profile" ? "profile" : type;

  // Get Twitter handle from config
  const twitterHandle = siteConfig.links.twitter
    ? "@" + siteConfig.links.twitter.split("/").pop()
    : undefined;

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content={siteConfig.name} />
      {fullImageUrl && (
        <>
          <meta property="og:image" content={fullImageUrl} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content={title} />
        </>
      )}

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {fullImageUrl && <meta name="twitter:image" content={fullImageUrl} />}
      {twitterHandle && (
        <>
          <meta name="twitter:site" content={twitterHandle} />
          <meta name="twitter:creator" content={twitterHandle} />
        </>
      )}
    </>
  );
}

export default SEO;
