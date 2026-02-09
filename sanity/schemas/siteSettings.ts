import { defineField, defineType } from "sanity";

/**
 * Available theme options for the site
 */
const themeOptions = [
  { title: "Gold", value: "gold" },
  { title: "Emerald", value: "emerald" },
  { title: "Sapphire", value: "sapphire" },
  { title: "Ruby", value: "ruby" },
  { title: "Amethyst", value: "amethyst" },
  { title: "Copper", value: "copper" },
];

/**
 * Site Settings Schema (Singleton)
 *
 * Global configuration for the site. This is a singleton document,
 * meaning only one instance should exist. The document ID is fixed
 * to 'siteSettings' to enforce this pattern.
 *
 * To fetch: *[_type == "siteSettings"][0]
 */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  // Singleton: this icon helps identify it in the studio
  icon: () => "⚙️",
  fields: [
    defineField({
      name: "siteName",
      title: "Site Name",
      type: "string",
      description: "The name displayed in the header and browser tab",
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      description: "A short tagline or title suffix (e.g., 'Actor & Musician')",
      validation: (Rule) => Rule.max(150),
    }),
    defineField({
      name: "bio",
      title: "Bio",
      type: "text",
      description: "A brief biography or description for the homepage and SEO",
      rows: 4,
      validation: (Rule) => Rule.max(500),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "City and state/country (e.g., 'Los Angeles, CA')",
      validation: (Rule) => Rule.max(100),
    }),
    defineField({
      name: "contactEmail",
      title: "Contact Email",
      type: "string",
      description: "Primary contact email address",
      validation: (Rule) =>
        Rule.required()
          .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { name: "email", invert: false })
          .error("Please enter a valid email address"),
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      description:
        "Links to social media profiles. Add any platform - common ones include presets.",
      of: [
        {
          type: "object",
          name: "socialLink",
          title: "Social Link",
          fields: [
            defineField({
              name: "platform",
              title: "Platform",
              type: "string",
              description:
                "Select a platform or choose 'Other' to enter custom",
              options: {
                list: [
                  { title: "Instagram", value: "instagram" },
                  { title: "Twitter / X", value: "twitter" },
                  { title: "Facebook", value: "facebook" },
                  { title: "YouTube", value: "youtube" },
                  { title: "TikTok", value: "tiktok" },
                  { title: "LinkedIn", value: "linkedin" },
                  { title: "GitHub", value: "github" },
                  { title: "Spotify", value: "spotify" },
                  { title: "Apple Music", value: "apple-music" },
                  { title: "SoundCloud", value: "soundcloud" },
                  { title: "Bandcamp", value: "bandcamp" },
                  { title: "Vimeo", value: "vimeo" },
                  { title: "IMDb", value: "imdb" },
                  { title: "Other", value: "other" },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "customPlatform",
              title: "Custom Platform Name",
              type: "string",
              description: "Enter the platform name if 'Other' is selected",
              hidden: ({ parent }) => parent?.platform !== "other",
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              description: "Full URL to your profile",
              validation: (Rule) =>
                Rule.required()
                  .uri({ scheme: ["https", "http"] })
                  .error("Must be a valid URL"),
            }),
            defineField({
              name: "username",
              title: "Username/Handle",
              type: "string",
              description: "Optional: Display name (e.g., @username)",
            }),
          ],
          preview: {
            select: {
              platform: "platform",
              customPlatform: "customPlatform",
              url: "url",
              username: "username",
            },
            prepare({ platform, customPlatform, url, username }) {
              const platformLabels: Record<string, string> = {
                instagram: "Instagram",
                twitter: "Twitter / X",
                facebook: "Facebook",
                youtube: "YouTube",
                tiktok: "TikTok",
                linkedin: "LinkedIn",
                github: "GitHub",
                spotify: "Spotify",
                "apple-music": "Apple Music",
                soundcloud: "SoundCloud",
                bandcamp: "Bandcamp",
                vimeo: "Vimeo",
                imdb: "IMDb",
                other: customPlatform || "Other",
              };
              const platformIcons: Record<string, string> = {
                instagram: "📸",
                twitter: "🐦",
                facebook: "📘",
                youtube: "🎬",
                tiktok: "🎵",
                linkedin: "💼",
                github: "💻",
                spotify: "🎧",
                "apple-music": "🎵",
                soundcloud: "☁️",
                bandcamp: "🎸",
                vimeo: "🎥",
                imdb: "🎬",
                other: "🔗",
              };
              return {
                title: `${platformIcons[platform] || "🔗"} ${platformLabels[platform] || platform}`,
                subtitle: username || url,
              };
            },
          },
        },
      ],
      options: {
        sortable: true,
      },
    }),
    defineField({
      name: "defaultTheme",
      title: "Default Theme",
      type: "string",
      description: "The default color theme for the site",
      options: {
        list: themeOptions,
        layout: "radio",
      },
      initialValue: "gold",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ogImage",
      title: "Default OG Image",
      type: "image",
      description:
        "Default image for social media sharing. Required size: 1200x630px (1.91:1 ratio). This image appears when your site is shared on Facebook, Twitter, LinkedIn, and other platforms.",
      options: {
        hotspot: true,
        accept: "image/*",
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Brief description of the image for accessibility",
          validation: (Rule) =>
            Rule.required().error("Alt text is required for accessibility"),
        }),
      ],
    }),
    defineField({
      name: "bookingOpen",
      title: "Accepting Bookings",
      type: "boolean",
      description:
        "Toggle to show whether you're currently accepting new bookings/projects",
      initialValue: true,
    }),
    defineField({
      name: "availabilityStatus",
      title: "Availability Status",
      type: "object",
      description:
        "Detailed availability status displayed on the contact section",
      fields: [
        defineField({
          name: "status",
          title: "Status",
          type: "string",
          options: {
            list: [
              { title: "Available", value: "available" },
              { title: "Limited Availability", value: "limited" },
              { title: "Busy", value: "busy" },
              { title: "On Break", value: "on-break" },
              { title: "By Referral Only", value: "referral" },
            ],
            layout: "radio",
          },
          initialValue: "available",
        }),
        defineField({
          name: "customText",
          title: "Custom Status Text",
          type: "string",
          description:
            "Optional: Custom text to display (e.g., 'Available for Spring 2025 bookings')",
          validation: (Rule) => Rule.max(100),
        }),
        defineField({
          name: "showOnSite",
          title: "Show on Site",
          type: "boolean",
          description: "Display the availability badge on the site",
          initialValue: true,
        }),
      ],
    }),
    defineField({
      name: "responseTime",
      title: "Typical Response Time",
      type: "string",
      description:
        "How quickly you typically respond to inquiries (e.g., '24 hours', '2-3 days')",
      initialValue: "24 hours",
      validation: (Rule) => Rule.max(50),
    }),
    defineField({
      name: "web3formsKey",
      title: "Web3Forms Access Key",
      type: "string",
      description:
        "Your Web3Forms access key for the contact form (get one at web3forms.com)",
      validation: (Rule) => Rule.max(100),
    }),
    defineField({
      name: "footerText",
      title: "Footer Text",
      type: "string",
      description:
        "Optional custom footer text (copyright is added automatically)",
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: "keywords",
      title: "SEO Keywords",
      type: "array",
      of: [{ type: "string" }],
      description:
        "Keywords for SEO meta tags. Add relevant terms that describe the site content.",
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "pressKit",
      title: "Press Kit",
      type: "file",
      description: "Downloadable press kit PDF for media and industry contacts",
      options: {
        accept: "application/pdf",
      },
    }),
    // Media Kit Fields
    defineField({
      name: "mediaKitBios",
      title: "Media Kit Bios",
      type: "object",
      description: "Biography versions of different lengths for press use",
      fields: [
        defineField({
          name: "short",
          title: "Short Bio (50 words)",
          type: "text",
          description: "Brief bio for program notes and quick mentions",
          rows: 3,
        }),
        defineField({
          name: "medium",
          title: "Medium Bio (150 words)",
          type: "text",
          description: "Standard bio for press releases and websites",
          rows: 5,
        }),
        defineField({
          name: "long",
          title: "Long Bio (300+ words)",
          type: "text",
          description:
            "Full biography for feature articles and detailed profiles",
          rows: 10,
        }),
      ],
    }),
    defineField({
      name: "mediaKitPhotos",
      title: "Media Kit Photos",
      type: "array",
      description: "High-resolution photos for press use",
      of: [
        {
          type: "object",
          name: "mediaKitPhoto",
          title: "Photo",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              description: "Photo title/description (e.g., 'Headshot - Color')",
            }),
            defineField({
              name: "image",
              title: "Image",
              type: "image",
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "downloadFile",
              title: "High-Res Download",
              type: "file",
              description:
                "Optional: Upload a higher resolution version for download",
              options: { accept: "image/*" },
            }),
            defineField({
              name: "credit",
              title: "Photo Credit",
              type: "string",
              description: "Photographer credit (required for use)",
            }),
          ],
          preview: {
            select: {
              title: "title",
              media: "image",
              credit: "credit",
            },
            prepare({ title, media, credit }) {
              return {
                title: title || "Untitled Photo",
                subtitle: credit ? `Photo: ${credit}` : undefined,
                media,
              };
            },
          },
        },
      ],
    }),
    defineField({
      name: "mediaKitLogos",
      title: "Press Logos",
      type: "array",
      description:
        "Logos of publications, venues, or partners for 'As Seen In' section",
      of: [
        {
          type: "object",
          name: "pressLogo",
          title: "Logo",
          fields: [
            defineField({
              name: "name",
              title: "Name",
              type: "string",
              description: "Publication or company name",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "logo",
              title: "Logo Image",
              type: "image",
              description: "Logo image (preferably PNG with transparency)",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "url",
              title: "Link URL",
              type: "url",
              description: "Optional: Link to the publication or article",
            }),
          ],
          preview: {
            select: {
              title: "name",
              media: "logo",
            },
          },
        },
      ],
    }),
    defineField({
      name: "reelUrl",
      title: "Reel/Demo Video URL",
      type: "url",
      description: "YouTube, Vimeo, or direct video URL for your reel/demo",
    }),
    defineField({
      name: "reelThumbnail",
      title: "Reel Thumbnail",
      type: "image",
      description:
        "Custom thumbnail for the reel (optional, used if video URL doesn't embed)",
      options: { hotspot: true },
    }),
    defineField({
      name: "oneSheetFile",
      title: "One Sheet PDF",
      type: "file",
      description: "Downloadable one-sheet/EPK PDF",
      options: {
        accept: "application/pdf",
      },
    }),
    defineField({
      name: "managementContact",
      title: "Management Contact (Media Kit)",
      type: "object",
      description: "Contact information displayed on the media kit page",
      fields: [
        defineField({
          name: "name",
          title: "Contact Name",
          type: "string",
        }),
        defineField({
          name: "company",
          title: "Company/Agency",
          type: "string",
        }),
        defineField({
          name: "email",
          title: "Email",
          type: "string",
          validation: (Rule) =>
            Rule.regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
              name: "email",
              invert: false,
            }).error("Please enter a valid email address"),
        }),
        defineField({
          name: "phone",
          title: "Phone",
          type: "string",
        }),
      ],
    }),
    // Hero Image Fields
    defineField({
      name: "heroImage",
      title: "Home Hero Image",
      type: "image",
      description:
        "Background image for the homepage hero section. Recommended size: 1920x1080px. Will display with overlay for text readability.",
      options: {
        hotspot: true,
        accept: "image/*",
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Brief description of the image for accessibility",
        }),
      ],
    }),
    defineField({
      name: "heroVideo",
      title: "Home Hero Video URL",
      type: "url",
      description:
        "Optional video URL for homepage hero (MP4 recommended). Takes precedence over hero image when set.",
      validation: (Rule) =>
        Rule.uri({ scheme: ["https", "http"] }).error("Must be a valid URL"),
    }),
    defineField({
      name: "servicesHeroImage",
      title: "Services Hero Image",
      type: "image",
      description:
        "Banner image for the services page. Recommended size: 1920x600px.",
      options: {
        hotspot: true,
        accept: "image/*",
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Brief description of the image for accessibility",
        }),
      ],
    }),
    defineField({
      name: "management",
      title: "Management / Representation",
      type: "object",
      description: "Contact information for management, agent, or publicist",
      fields: [
        defineField({
          name: "managerName",
          title: "Manager/Agent Name",
          type: "string",
          description: "Name of manager or agent",
        }),
        defineField({
          name: "company",
          title: "Company/Agency",
          type: "string",
          description: "Management company or agency name",
        }),
        defineField({
          name: "email",
          title: "Booking Email",
          type: "string",
          description: "Email for booking inquiries",
          validation: (Rule) =>
            Rule.regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
              name: "email",
              invert: false,
            }).error("Please enter a valid email address"),
        }),
        defineField({
          name: "phone",
          title: "Phone",
          type: "string",
          description: "Contact phone number",
        }),
        defineField({
          name: "website",
          title: "Website",
          type: "url",
          description: "Management company website",
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "siteName",
      subtitle: "tagline",
    },
    prepare({ title, subtitle }) {
      return {
        title: title || "Site Settings",
        subtitle: subtitle || "Global configuration",
      };
    },
  },
});

/**
 * Singleton document ID - use this when fetching or creating the document
 */
export const SITE_SETTINGS_ID = "siteSettings";

/**
 * Query to fetch site settings
 */
export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  siteName,
  tagline,
  bio,
  location,
  contactEmail,
  socialLinks[]{
    platform,
    customPlatform,
    url,
    username
  },
  defaultTheme,
  "ogImage": ogImage.asset->url,
  bookingOpen,
  availabilityStatus{
    status,
    customText,
    showOnSite
  },
  responseTime,
  web3formsKey,
  footerText,
  keywords,
  "pressKitUrl": pressKit.asset->url,
  management{
    managerName,
    company,
    email,
    phone,
    website
  }
}`;
