import { defineField, defineType } from "sanity";

/**
 * Press Item Schema
 * For press mentions, reviews, and media coverage
 */
export const pressItem = defineType({
  name: "pressItem",
  title: "Press Item",
  type: "document",
  icon: () => "📰",
  fields: [
    defineField({
      name: "outlet",
      title: "Outlet",
      type: "string",
      description:
        "Name of the publication or media outlet (e.g., 'The New York Times', 'Opera News')",
      validation: (Rule) =>
        Rule.required()
          .min(2)
          .max(200)
          .error("Outlet name must be between 2 and 200 characters"),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Article or feature title as it appears in the publication",
      validation: (Rule) =>
        Rule.required()
          .min(5)
          .max(300)
          .error("Title must be between 5 and 300 characters"),
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      description: "Publication date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      description: "Link to the article",
      validation: (Rule) =>
        Rule.uri({
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      description:
        "Notable quote or excerpt from the piece. Keep concise for best display.",
      rows: 4,
      validation: (Rule) =>
        Rule.max(500).warning(
          "Consider trimming quotes over 500 characters for better display",
        ),
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      description:
        "Show this press item prominently on the homepage or press section",
      initialValue: false,
    }),
    defineField({
      name: "sortOrder",
      title: "Sort Order",
      type: "number",
      description:
        "Custom sort order (lower numbers appear first). Useful for organizing featured items.",
      initialValue: 100,
      validation: (Rule) => Rule.integer().positive(),
    }),
    defineField({
      name: "logo",
      title: "Outlet Logo",
      type: "image",
      description:
        "Logo of the publication or outlet. Upload: Drag & drop or click to browse. Recommended: PNG with transparent background, 200x200px minimum. SVG preferred for logos.",
      options: {
        hotspot: true,
        accept: "image/*,.svg",
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description:
            "Describe this logo for accessibility (e.g., 'The New York Times logo')",
          validation: (Rule) =>
            Rule.required().error("Alt text is required for accessibility"),
        }),
      ],
    }),
    defineField({
      name: "isArchived",
      title: "Archived",
      type: "boolean",
      description:
        "Archive this press item to hide it from the site without deleting",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Custom Sort",
      name: "sortOrderAsc",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
    {
      title: "Date, Newest",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
    {
      title: "Date, Oldest",
      name: "dateAsc",
      by: [{ field: "date", direction: "asc" }],
    },
    {
      title: "Outlet Name",
      name: "outletAsc",
      by: [{ field: "outlet", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      outlet: "outlet",
      date: "date",
      featured: "featured",
      media: "logo",
      isArchived: "isArchived",
    },
    prepare({ title, outlet, date, featured, media, isArchived }) {
      const formattedDate = date
        ? new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "";
      const archivedBadge = isArchived ? "🗄️ " : "";
      const featuredBadge = featured ? " ⭐" : "";
      return {
        title: `${archivedBadge}${title || "Untitled"}${featuredBadge}`,
        subtitle: `${outlet}${formattedDate ? ` • ${formattedDate}` : ""}`,
        media,
      };
    },
  },
});
