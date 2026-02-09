import { defineField, defineType } from "sanity";

/**
 * Credit Schema
 * For professional credits, repertoire, filmography, etc.
 */
export const credit = defineType({
  name: "credit",
  title: "Credit",
  type: "document",
  icon: () => "🎭",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Name of the production, show, or work",
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      description: "Your role or character name",
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: "organization",
      title: "Organization",
      type: "string",
      description: "Company, orchestra, theater, studio, etc.",
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      description: "Year of the credit",
      validation: (Rule) => Rule.required().min(1900).max(2100),
    }),
    defineField({
      name: "endYear",
      title: "End Year",
      type: "number",
      description: "Optional end year for recurring roles",
      validation: (Rule) => Rule.min(1900).max(2100),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      description: "Type of credit",
      options: {
        list: [
          // Actor-focused categories (Spotlight template)
          { title: "Film", value: "film" },
          { title: "Television", value: "television" },
          { title: "Broadway", value: "broadway" },
          { title: "Off-Broadway", value: "off-broadway" },
          { title: "Theater", value: "theater" },
          { title: "Musical Theater", value: "musical-theater" },
          { title: "Web Series", value: "web-series" },
          { title: "Voice Over", value: "voice-over" },
          { title: "Commercial", value: "commercial" },
          // Music-focused categories (Maestro templates)
          { title: "Opera", value: "opera" },
          { title: "Orchestral", value: "orchestral" },
          { title: "Chamber Music", value: "chamber" },
          { title: "Recording", value: "recording" },
          { title: "Dance", value: "dance" },
          { title: "Other", value: "other" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "director",
      title: "Director",
      type: "string",
      description: "Director or conductor name",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description: "Additional details about this credit",
      rows: 3,
    }),
    defineField({
      name: "image",
      title: "Production Image",
      type: "image",
      description:
        "Upload: Click to browse or drag & drop. Recommended: 1200x800px (3:2 landscape). Supported: JPG, PNG, WebP. Max: 10MB.",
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
        defineField({
          name: "credit",
          title: "Photo Credit",
          type: "string",
          description: "Photographer name",
        }),
      ],
    }),
    defineField({
      name: "link",
      title: "Link",
      type: "url",
      description: "Link to more info, video, or review",
      validation: (Rule) =>
        Rule.uri({
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "isFeatured",
      title: "Featured Credit",
      type: "boolean",
      description: "Highlight this credit on the homepage",
      initialValue: false,
    }),
    defineField({
      name: "sortOrder",
      title: "Sort Order",
      type: "number",
      description: "Custom sort order within category (lower = first)",
      initialValue: 100,
    }),
    defineField({
      name: "isArchived",
      title: "Archived",
      type: "boolean",
      description:
        "Archive this credit to hide it from the site without deleting",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Year, Newest",
      name: "yearDesc",
      by: [{ field: "year", direction: "desc" }],
    },
    {
      title: "Year, Oldest",
      name: "yearAsc",
      by: [{ field: "year", direction: "asc" }],
    },
    {
      title: "Custom Sort",
      name: "sortOrder",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      role: "role",
      organization: "organization",
      year: "year",
      media: "image",
      isArchived: "isArchived",
    },
    prepare({ title, role, organization, year, media, isArchived }) {
      const archivedBadge = isArchived ? "🗄️ " : "";
      return {
        title: `${archivedBadge}${title} (${year})`,
        subtitle: `${role} - ${organization}`,
        media,
      };
    },
  },
});
