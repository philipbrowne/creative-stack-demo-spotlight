import { defineField, defineType } from "sanity";
import type { SlugValidationContext } from "sanity";

/**
 * Service Schema
 * For teaching, coaching, consulting, and other services offered
 */
export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  icon: () => "🎯",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description:
        "Name of the service (e.g., 'Voice Lessons', 'Acting Coaching')",
      validation: (Rule) =>
        Rule.required()
          .min(3)
          .max(100)
          .error("Title must be between 3 and 100 characters"),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description:
        "URL-friendly identifier. Click 'Generate' to create from title.",
      options: {
        source: "title",
        maxLength: 96,
        isUnique: async (slug: string, context: SlugValidationContext) => {
          const { document, getClient } = context;
          const client = getClient({ apiVersion: "2024-01-01" });
          const id = document?._id.replace(/^drafts\./, "");
          const params = {
            draft: `drafts.${id}`,
            published: id,
            slug,
          };
          const query = `!defined(*[_type == "service" && slug.current == $slug && !(_id in [$draft, $published])][0]._id)`;
          return await client.fetch(query, params);
        },
      },
      validation: (Rule) => Rule.required().error("A URL slug is required"),
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      description:
        "Icon name from Lucide icons (e.g., 'music', 'mic', 'video', 'book-open')",
      options: {
        list: [
          { title: "Music Note", value: "music" },
          { title: "Microphone", value: "mic" },
          { title: "Video Camera", value: "video" },
          { title: "Book Open", value: "book-open" },
          { title: "Users", value: "users" },
          { title: "Presentation", value: "presentation" },
          { title: "Headphones", value: "headphones" },
          { title: "Piano", value: "piano" },
          { title: "Drama Masks", value: "drama" },
          { title: "Star", value: "star" },
          { title: "Sparkles", value: "sparkles" },
          { title: "Heart", value: "heart" },
          { title: "Calendar", value: "calendar" },
          { title: "Clock", value: "clock" },
          { title: "Award", value: "award" },
          { title: "Target", value: "target" },
        ],
      },
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "string",
      description:
        "Brief description for cards and previews (max 160 characters)",
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: "fullDescription",
      title: "Full Description",
      type: "array",
      description: "Detailed description of the service",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H3", value: "h3" },
            { title: "H4", value: "h4" },
            { title: "Quote", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (Rule) =>
                      Rule.uri({
                        scheme: ["http", "https", "mailto", "tel"],
                      }),
                  },
                ],
              },
            ],
          },
        },
      ],
    }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      description: "List of what's included or key benefits",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "pricing",
      title: "Pricing",
      type: "object",
      description: "Pricing information for the service",
      fields: [
        {
          name: "type",
          title: "Pricing Type",
          type: "string",
          options: {
            list: [
              { title: "Hourly Rate", value: "hourly" },
              { title: "Per Session", value: "session" },
              { title: "Package", value: "package" },
              { title: "Contact for Pricing", value: "contact" },
            ],
            layout: "radio",
          },
          initialValue: "contact",
        },
        {
          name: "amount",
          title: "Amount",
          type: "number",
          description: "Price amount (leave empty for 'Contact for Pricing')",
          validation: (Rule) => Rule.positive(),
        },
        {
          name: "currency",
          title: "Currency",
          type: "string",
          description: "Currency code",
          options: {
            list: [
              { title: "USD ($)", value: "USD" },
              { title: "EUR (€)", value: "EUR" },
              { title: "GBP (£)", value: "GBP" },
              { title: "CAD (C$)", value: "CAD" },
              { title: "AUD (A$)", value: "AUD" },
            ],
          },
          initialValue: "USD",
        },
        {
          name: "unit",
          title: "Per Unit",
          type: "string",
          description:
            "What the price is per (e.g., 'hour', '60-min session', '4-week package')",
        },
      ],
    }),
    defineField({
      name: "image",
      title: "Service Image",
      type: "image",
      description:
        "Upload: Click to browse or drag & drop. Recommended: 800x600px (4:3 ratio). Supported: JPG, PNG, WebP. Max: 5MB.",
      options: {
        hotspot: true,
        accept: "image/jpeg,image/png,image/webp",
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Describe this image for accessibility",
          validation: (Rule) =>
            Rule.required().error("Alt text is required for accessibility"),
        }),
      ],
    }),
    defineField({
      name: "bookingUrl",
      title: "Booking URL",
      type: "url",
      description: "Link to booking page (Calendly, Acuity, etc.)",
      validation: (Rule) =>
        Rule.uri({
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "contactOverride",
      title: "Contact Override",
      type: "string",
      description:
        "Custom contact method if not using booking URL (e.g., 'Email for availability')",
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      description: "Show this service prominently on the homepage",
      initialValue: false,
    }),
    defineField({
      name: "popular",
      title: "Most Popular",
      type: "boolean",
      description: "Display 'Most Popular' ribbon on pricing table",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      description: "Display order (lower numbers appear first)",
      initialValue: 100,
      validation: (Rule) => Rule.integer().positive(),
    }),
    defineField({
      name: "isActive",
      title: "Active",
      type: "boolean",
      description: "Whether this service is currently offered",
      initialValue: true,
    }),
    defineField({
      name: "isArchived",
      title: "Archived",
      type: "boolean",
      description:
        "Archive this service to hide it from the site without deleting",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Sort Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
    {
      title: "Title A-Z",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      shortDescription: "shortDescription",
      icon: "icon",
      featured: "featured",
      popular: "popular",
      isActive: "isActive",
      isArchived: "isArchived",
      media: "image",
    },
    prepare({
      title,
      shortDescription,
      icon,
      featured,
      popular,
      isActive,
      isArchived,
      media,
    }) {
      const archivedBadge = isArchived ? "🗄️ " : "";
      const popularBadge = popular ? "🔥 " : "";
      const status = !isActive ? "🚫 " : featured ? "⭐ " : "";
      const iconEmoji = getIconEmoji(icon);
      return {
        title: `${archivedBadge}${status}${popularBadge}${iconEmoji} ${title}`,
        subtitle: shortDescription,
        media,
      };
    },
  },
});

/**
 * Helper to convert icon names to emoji for preview
 */
function getIconEmoji(icon?: string): string {
  const iconMap: Record<string, string> = {
    music: "🎵",
    mic: "🎤",
    video: "🎬",
    "book-open": "📖",
    users: "👥",
    presentation: "📊",
    headphones: "🎧",
    piano: "🎹",
    drama: "🎭",
    star: "⭐",
    sparkles: "✨",
    heart: "❤️",
    calendar: "📅",
    clock: "⏰",
    award: "🏆",
    target: "🎯",
  };
  return iconMap[icon || ""] || "📋";
}
