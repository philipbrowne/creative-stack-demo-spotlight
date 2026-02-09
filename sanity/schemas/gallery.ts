import { defineField, defineType } from "sanity";
import type { SlugValidationContext } from "sanity";

/**
 * Gallery Schema
 * For portfolio items, headshots, performance photos, etc.
 */
export const gallery = defineType({
  name: "gallery",
  title: "Gallery Item",
  type: "document",
  icon: () => "🖼️",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Title or name of this gallery item",
      validation: (Rule) =>
        Rule.required()
          .min(2)
          .max(200)
          .error("Title must be between 2 and 200 characters"),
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
          const query = `!defined(*[_type == "gallery" && slug.current == $slug && !(_id in [$draft, $published])][0]._id)`;
          return await client.fetch(query, params);
        },
      },
      validation: (Rule) => Rule.required().error("A URL slug is required"),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      description:
        "The gallery image. Upload: Click to browse or drag & drop. Recommended: 1600px minimum on longest edge. For headshots, use portrait (3:4). For performance shots, use landscape (16:9 or 3:2). Supported: JPG, PNG, WebP. Max: 20MB.",
      options: {
        hotspot: true,
        accept: "image/jpeg,image/png,image/webp",
        metadata: ["exif", "lqip"],
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Describe this image for accessibility and SEO",
          validation: (Rule) =>
            Rule.required().error("Alt text is required for accessibility"),
        }),
      ],
      validation: (Rule) => Rule.required().error("An image is required"),
    }),
    defineField({
      name: "category",
      title: "Category (Quick Select)",
      type: "string",
      description: "Quick category selection for common types",
      options: {
        list: [
          { title: "Headshot", value: "headshot" },
          { title: "Performance", value: "performance" },
          { title: "Behind the Scenes", value: "behind-the-scenes" },
          { title: "Press", value: "press" },
          { title: "Personal", value: "personal" },
        ],
        layout: "dropdown",
      },
    }),
    defineField({
      name: "categoryRef",
      title: "Category (Dynamic)",
      type: "reference",
      description: "Link to a dynamic category for more flexibility",
      to: [{ type: "galleryCategory" }],
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "text",
      description: "Caption or description for this image",
      rows: 3,
    }),
    defineField({
      name: "credit",
      title: "Photographer Credit",
      type: "string",
      description: "Photo credit (photographer name)",
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      description: "Date the photo was taken",
      options: {
        dateFormat: "MMMM D, YYYY",
      },
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      description: "Show this image prominently in the gallery",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      description: "Custom sort order (lower = first)",
      initialValue: 100,
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      description: "Tags for filtering and organization",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "isArchived",
      title: "Archived",
      type: "boolean",
      description:
        "Archive this image to hide it from the gallery without deleting",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Custom Sort",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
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
      title: "Title",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      category: "category",
      categoryRefTitle: "categoryRef.title",
      featured: "featured",
      media: "image",
      isArchived: "isArchived",
    },
    prepare({
      title,
      category,
      categoryRefTitle,
      featured,
      media,
      isArchived,
    }) {
      const displayCategory = categoryRefTitle || category || "Uncategorized";
      const archivedBadge = isArchived ? "🗄️ " : "";
      const featuredBadge = featured ? " ⭐" : "";
      return {
        title: `${archivedBadge}${title}${featuredBadge}`,
        subtitle: displayCategory,
        media,
      };
    },
  },
});
