import { defineField, defineType } from "sanity";
import type { SlugValidationContext } from "sanity";

/**
 * Event Schema
 * For performances, exhibitions, concerts, etc.
 */
export const event = defineType({
  name: "event",
  title: "Event",
  type: "document",
  icon: () => "📅",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Name of the event or performance",
      validation: (Rule) =>
        Rule.required()
          .min(3)
          .max(200)
          .error("Title must be between 3 and 200 characters"),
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
          const query = `!defined(*[_type == "event" && slug.current == $slug && !(_id in [$draft, $published])][0]._id)`;
          return await client.fetch(query, params);
        },
      },
      validation: (Rule) => Rule.required().error("A URL slug is required"),
    }),
    defineField({
      name: "date",
      title: "Date & Time",
      type: "datetime",
      description:
        "Event date and time. Default time is 7:30 PM - adjust as needed.",
      options: {
        dateFormat: "MMMM D, YYYY",
        timeFormat: "h:mm A",
        timeStep: 15,
      },
      initialValue: () => {
        // Default to today at 19:30 (7:30 PM)
        const now = new Date();
        now.setHours(19, 30, 0, 0);
        return now.toISOString();
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "End Date",
      type: "datetime",
      description: "Optional end date for multi-day events",
    }),
    defineField({
      name: "venue",
      title: "Venue",
      type: "string",
      description: "Location or venue name",
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: "venueAddress",
      title: "Venue Address",
      type: "string",
      description: "Full address of the venue",
    }),
    defineField({
      name: "venueUrl",
      title: "Venue URL",
      type: "url",
      description: "Link to venue website or Google Maps",
      validation: (Rule) =>
        Rule.uri({
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description: "Details about the event",
      rows: 4,
    }),
    defineField({
      name: "image",
      title: "Event Image",
      type: "image",
      description:
        "Featured image for this event. Upload: Click to browse or drag & drop. Recommended: 1200x630px (16:9 ratio). Supported formats: JPG, PNG, WebP. ⚠️ Keep under 2MB for best performance (max 20MB).",
      options: {
        hotspot: true,
        accept: "image/jpeg,image/png,image/webp",
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description:
            "Describe this image for accessibility (required for SEO and screen readers)",
          validation: (Rule) =>
            Rule.required().error("Alt text is required for accessibility"),
        }),
      ],
      validation: (Rule) =>
        Rule.custom(async (value, context) => {
          if (!value?.asset?._ref) return true;
          try {
            const client = context.getClient({ apiVersion: "2024-01-01" });
            const asset = await client.fetch(`*[_id == $id][0]{ size }`, {
              id: value.asset._ref,
            });
            if (asset?.size > 2 * 1024 * 1024) {
              return {
                message: `Image is ${(asset.size / (1024 * 1024)).toFixed(1)}MB. Consider compressing to under 2MB for better page load performance.`,
                level: "warning",
              };
            }
            return true;
          } catch {
            return true;
          }
        }),
    }),
    defineField({
      name: "link",
      title: "Link",
      type: "url",
      description: "Ticket link or more info URL",
      validation: (Rule) =>
        Rule.uri({
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "linkText",
      title: "Link Text",
      type: "string",
      description:
        "Button text for the link (e.g., 'Get Tickets', 'View Event Details')",
      initialValue: "View Event Details",
    }),
    defineField({
      name: "ticketPrice",
      title: "Ticket Price",
      type: "number",
      description:
        "Ticket price (for SEO structured data). Leave empty for free events.",
    }),
    defineField({
      name: "ticketCurrency",
      title: "Currency",
      type: "string",
      description: "Currency code for ticket price",
      initialValue: "USD",
      options: {
        list: [
          { title: "USD ($)", value: "USD" },
          { title: "EUR (€)", value: "EUR" },
          { title: "GBP (£)", value: "GBP" },
          { title: "CAD (C$)", value: "CAD" },
          { title: "AUD (A$)", value: "AUD" },
        ],
      },
      hidden: ({ document }) => !document?.ticketPrice,
    }),
    defineField({
      name: "isFeatured",
      title: "Featured Event",
      type: "boolean",
      description: "Show this event prominently on the homepage",
      initialValue: false,
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Concert", value: "concert" },
          { title: "Recital", value: "recital" },
          { title: "Opera", value: "opera" },
          { title: "Musical Theater", value: "musical-theater" },
          { title: "Film", value: "film" },
          { title: "Television", value: "television" },
          { title: "Workshop", value: "workshop" },
          { title: "Masterclass", value: "masterclass" },
          { title: "Other", value: "other" },
        ],
      },
    }),
    defineField({
      name: "isArchived",
      title: "Archived",
      type: "boolean",
      description:
        "Archive this event to hide it from the site without deleting",
      initialValue: false,
      hidden: ({ currentUser }) =>
        !currentUser?.roles?.some((r) => r.name === "administrator"),
    }),
  ],
  orderings: [
    {
      title: "Event Date, Newest",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
    {
      title: "Event Date, Oldest",
      name: "dateAsc",
      by: [{ field: "date", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      date: "date",
      venue: "venue",
      media: "image",
      isArchived: "isArchived",
    },
    prepare({ title, date, venue, media, isArchived }) {
      const formattedDate = date
        ? new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "No date";
      const formattedTime = date
        ? new Date(date).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          })
        : "";
      const archivedBadge = isArchived ? "🗄️ " : "";
      const dateTime = formattedTime
        ? `${formattedDate} @ ${formattedTime}`
        : formattedDate;
      return {
        title: `${archivedBadge}${title}`,
        subtitle: `${dateTime} at ${venue || "TBD"}`,
        media,
      };
    },
  },
});
