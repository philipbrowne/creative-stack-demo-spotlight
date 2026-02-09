import { defineField, defineType } from "sanity";
import type { SlugValidationContext } from "sanity";

/**
 * GalleryCategory Schema
 * Dynamic categories for organizing gallery/portfolio items
 */
export const galleryCategory = defineType({
  name: "galleryCategory",
  title: "Gallery Category",
  type: "document",
  icon: () => "📁",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Display name for this category",
      validation: (Rule) =>
        Rule.required()
          .min(2)
          .max(100)
          .error("Title must be between 2 and 100 characters"),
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
          const query = `!defined(*[_type == "galleryCategory" && slug.current == $slug && !(_id in [$draft, $published])][0]._id)`;
          return await client.fetch(query, params);
        },
      },
      validation: (Rule) => Rule.required().error("A URL slug is required"),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description: "Optional description for this category",
      rows: 2,
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      description: "Display order (lower = first)",
      initialValue: 100,
      validation: (Rule) => Rule.integer().positive(),
    }),
    defineField({
      name: "isArchived",
      title: "Archived",
      type: "boolean",
      description:
        "Archive this category to hide it from the site without deleting",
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
      title: "Title",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      order: "order",
      isArchived: "isArchived",
    },
    prepare({ title, order, isArchived }) {
      const archivedBadge = isArchived ? "🗄️ " : "";
      return {
        title: `${archivedBadge}${title}`,
        subtitle: `Order: ${order ?? "—"}`,
      };
    },
  },
});
