import { defineField, defineType } from "sanity";
import type { SlugValidationContext } from "sanity";

/**
 * Media Kit Schema
 * Downloadable assets for press and media
 */
export const mediaKit = defineType({
  name: "mediaKit",
  title: "Media Kit",
  type: "document",
  icon: () => "📦",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "metadata", title: "Metadata" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description:
        "Name of the media kit asset (e.g., 'High-Resolution Headshot' or '2024 Press Bio')",
      group: "content",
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
        "URL-friendly identifier. Click 'Generate' to create from title automatically.",
      group: "metadata",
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
          const query = `!defined(*[_type == "mediaKit" && slug.current == $slug && !(_id in [$draft, $published])][0]._id)`;
          return await client.fetch(query, params);
        },
      },
      validation: (Rule) =>
        Rule.required().error("A URL slug is required for media kit items"),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      description:
        "Select the type of media kit asset. This helps organize downloads for press contacts.",
      group: "content",
      options: {
        list: [
          { title: "Headshot", value: "headshot" },
          { title: "Logo", value: "logo" },
          { title: "Bio", value: "bio" },
          { title: "Press Release", value: "press-release" },
          { title: "Rider", value: "rider" },
          { title: "One Sheet", value: "one-sheet" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required().error("Please select a category"),
    }),
    defineField({
      name: "file",
      title: "File",
      type: "file",
      description:
        "Upload: Click to browse or drag & drop. Supported: PDF, Word (.doc/.docx), ZIP, PNG, JPG. Max recommended: 20MB. For high-res headshots, use ZIP archives.",
      group: "content",
      options: {
        accept: ".pdf,.doc,.docx,.zip,.png,.jpg,.jpeg",
      },
      validation: (Rule) =>
        Rule.required().error("A downloadable file is required"),
    }),
    defineField({
      name: "thumbnail",
      title: "Thumbnail",
      type: "image",
      description:
        "Preview image shown in the media kit grid. Recommended: 400x400px minimum, square aspect ratio works best.",
      group: "content",
      options: {
        hotspot: true,
        accept: "image/*",
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Describe this image for screen readers and SEO",
          validation: (Rule) =>
            Rule.required().error("Alt text is required for accessibility"),
        }),
      ],
    }),
    defineField({
      name: "photoCredit",
      title: "Photo Credit",
      type: "string",
      description:
        "Photographer credit for images (required when using photos)",
      group: "content",
    }),
    defineField({
      name: "dimensions",
      title: "Dimensions",
      type: "string",
      description:
        "Image dimensions or file specs (e.g., '3000x4000px, 300dpi')",
      group: "content",
    }),
    defineField({
      name: "fileSize",
      title: "File Size",
      type: "string",
      description: "Approximate file size (e.g., '2.4 MB')",
      group: "metadata",
    }),
    defineField({
      name: "usageRights",
      title: "Usage Rights",
      type: "text",
      description:
        "Specify usage rights and restrictions (e.g., 'Editorial use only', 'Credit required')",
      group: "metadata",
      rows: 2,
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description:
        "Brief description shown to visitors before they download. Include file format, resolution, or usage notes.",
      group: "content",
      rows: 3,
      validation: (Rule) =>
        Rule.max(500).warning(
          "Keep descriptions concise (under 500 characters)",
        ),
    }),
    defineField({
      name: "downloadCount",
      title: "Download Count",
      type: "number",
      description:
        "Automatically tracked download count. This field is updated by the system.",
      group: "metadata",
      initialValue: 0,
      readOnly: true,
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      description:
        "Featured items appear at the top of the media kit page. Use sparingly for your most important assets.",
      group: "metadata",
      initialValue: false,
    }),
    defineField({
      name: "sortOrder",
      title: "Sort Order",
      type: "number",
      description:
        "Lower numbers appear first. Use to customize the display order within categories.",
      group: "metadata",
      initialValue: 100,
      validation: (Rule) => Rule.integer().positive(),
    }),
    defineField({
      name: "lastUpdated",
      title: "Last Updated",
      type: "datetime",
      description:
        "When this asset was last modified. Useful for press contacts to know if they have the latest version.",
      group: "metadata",
    }),
    defineField({
      name: "isArchived",
      title: "Archived",
      type: "boolean",
      description:
        "Archive this media kit item to hide it from the site without deleting",
      group: "metadata",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Category",
      name: "categoryAsc",
      by: [{ field: "category", direction: "asc" }],
    },
    {
      title: "Most Downloaded",
      name: "downloadDesc",
      by: [{ field: "downloadCount", direction: "desc" }],
    },
    {
      title: "Recently Updated",
      name: "updatedDesc",
      by: [{ field: "lastUpdated", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      category: "category",
      media: "thumbnail",
      isArchived: "isArchived",
    },
    prepare({ title, category, media, isArchived }) {
      const categoryLabels: Record<string, string> = {
        headshot: "Headshot",
        logo: "Logo",
        bio: "Bio",
        "press-release": "Press Release",
        rider: "Rider",
        "one-sheet": "One Sheet",
      };
      const archivedBadge = isArchived ? "🗄️ " : "";
      return {
        title: `${archivedBadge}${title}`,
        subtitle: categoryLabels[category] || category,
        media,
      };
    },
  },
});
