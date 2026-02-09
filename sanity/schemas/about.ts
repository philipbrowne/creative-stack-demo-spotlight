import { defineField, defineType, defineArrayMember } from "sanity";

/**
 * About Schema (Singleton)
 * Contains all content for the About/Bio page
 */
export const about = defineType({
  name: "about",
  title: "About Page",
  type: "document",
  icon: () => "👤",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      description: "Main headline or tagline for the about page",
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: "quote",
      title: "Pull Quote",
      type: "object",
      description: "Featured quote displayed prominently on the about page",
      fields: [
        defineField({
          name: "text",
          title: "Quote Text",
          type: "text",
          description: "The quote itself (without quotation marks)",
          rows: 2,
          validation: (Rule) => Rule.max(300),
        }),
        defineField({
          name: "attribution",
          title: "Attribution",
          type: "string",
          description: "Who said this quote (e.g., 'Robert Schumann')",
        }),
      ],
    }),
    defineField({
      name: "headshot",
      title: "Headshot",
      type: "image",
      description:
        "Primary professional headshot photo. Recommended: 800x1000px minimum (4:5 portrait ratio). For best quality, upload at 2x size (1600x2000px).",
      options: {
        hotspot: true,
        accept: "image/*",
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description:
            "Describe the image for accessibility (e.g., 'Professional headshot of [Name] smiling')",
          validation: (Rule) =>
            Rule.required().error("Alt text is required for accessibility"),
        }),
        defineField({
          name: "caption",
          title: "Caption",
          type: "string",
          description: "Optional photo credit (e.g., 'Photo by John Smith')",
        }),
      ],
      validation: (Rule) =>
        Rule.required().error("A headshot image is required"),
    }),
    defineField({
      name: "heroImage",
      title: "Hero Banner Image",
      type: "image",
      description:
        "Banner image for the about page hero section. Separate from headshot. Recommended size: 1920x600px.",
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
      name: "fullBio",
      title: "Full Biography",
      type: "array",
      description: "Complete biography with rich text formatting",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
              { title: "Underline", value: "underline" },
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
                  {
                    name: "openInNewTab",
                    type: "boolean",
                    title: "Open in new tab",
                    initialValue: true,
                  },
                ],
              },
            ],
          },
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "signature",
      title: "Signature Image",
      type: "image",
      description:
        "Optional handwritten signature image (SVG recommended for best quality). Displayed at the end of the bio for a personal touch.",
      options: {
        accept: "image/svg+xml,image/png,image/jpeg",
      },
    }),
    defineField({
      name: "resumeSections",
      title: "Resume Sections",
      type: "array",
      description: "Organized sections of professional experience",
      of: [
        defineArrayMember({
          type: "object",
          name: "resumeSection",
          title: "Resume Section",
          fields: [
            defineField({
              name: "sectionTitle",
              title: "Section Title",
              type: "string",
              description: "e.g., 'Opera', 'Concert', 'Musical Theater'",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "items",
              title: "Items",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "resumeItem",
                  title: "Resume Item",
                  fields: [
                    defineField({
                      name: "title",
                      title: "Title/Role",
                      type: "string",
                      description: "Role or production name",
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: "organization",
                      title: "Organization",
                      type: "string",
                      description: "Company, venue, or institution",
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: "year",
                      title: "Year",
                      type: "string",
                      description:
                        "Year or date range (e.g., '2024' or '2023-2024')",
                    }),
                    defineField({
                      name: "description",
                      title: "Description",
                      type: "text",
                      description:
                        "Additional details (conductor, director, etc.)",
                      rows: 2,
                    }),
                  ],
                  preview: {
                    select: {
                      title: "title",
                      organization: "organization",
                      year: "year",
                    },
                    prepare({ title, organization, year }) {
                      return {
                        title,
                        subtitle: `${organization}${year ? ` (${year})` : ""}`,
                      };
                    },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {
              title: "sectionTitle",
              items: "items",
            },
            prepare({ title, items }) {
              const count = items?.length || 0;
              return {
                title,
                subtitle: `${count} item${count === 1 ? "" : "s"}`,
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: "skills",
      title: "Skills",
      type: "array",
      description: "List of professional skills",
      of: [
        defineArrayMember({
          type: "string",
        }),
      ],
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "training",
      title: "Training & Education",
      type: "array",
      description: "Formal training and educational background",
      of: [
        defineArrayMember({
          type: "object",
          name: "trainingItem",
          title: "Training",
          fields: [
            defineField({
              name: "institution",
              title: "Institution",
              type: "string",
              description: "School, conservatory, or program name",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "program",
              title: "Program/Degree",
              type: "string",
              description: "Degree, certificate, or program name",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "year",
              title: "Year",
              type: "string",
              description: "Graduation year or date range",
            }),
            defineField({
              name: "honors",
              title: "Honors/Notes",
              type: "string",
              description: "Optional honors, awards, or additional notes",
            }),
          ],
          preview: {
            select: {
              institution: "institution",
              program: "program",
              year: "year",
            },
            prepare({ institution, program, year }) {
              return {
                title: institution,
                subtitle: `${program}${year ? ` (${year})` : ""}`,
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: "education",
      title: "Education (with Logos)",
      type: "array",
      description:
        "Formal education with optional institution logos for visual display",
      of: [
        defineArrayMember({
          type: "object",
          name: "educationItem",
          title: "Education",
          fields: [
            defineField({
              name: "institution",
              title: "Institution",
              type: "string",
              description: "University, college, or school name",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "degree",
              title: "Degree",
              type: "string",
              description: "e.g., 'Bachelor of Music', 'Master of Arts'",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "field",
              title: "Field of Study",
              type: "string",
              description: "e.g., 'Music Performance', 'Computer Science'",
            }),
            defineField({
              name: "year",
              title: "Year",
              type: "string",
              description:
                "Graduation year or date range (e.g., '2020' or '2018-2020')",
            }),
            defineField({
              name: "location",
              title: "Location",
              type: "string",
              description: "City, State/Country",
            }),
            defineField({
              name: "honors",
              title: "Honors",
              type: "string",
              description: "e.g., 'Summa Cum Laude', 'Dean's List'",
            }),
            defineField({
              name: "logo",
              title: "Institution Logo",
              type: "image",
              description:
                "Logo of the institution (square format recommended)",
              options: {
                hotspot: false,
              },
            }),
          ],
          preview: {
            select: {
              institution: "institution",
              degree: "degree",
              year: "year",
              media: "logo",
            },
            prepare({ institution, degree, year, media }) {
              return {
                title: institution,
                subtitle: `${degree}${year ? ` (${year})` : ""}`,
                media,
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: "careerStart",
      title: "Career Start Year",
      type: "number",
      description:
        "Year you started your professional career (used for 'Years Active' calculation)",
      validation: (Rule) => Rule.min(1900).max(new Date().getFullYear()),
    }),
    defineField({
      name: "affiliations",
      title: "Organizations Worked With",
      type: "array",
      description:
        "Organizations, companies, or ensembles you've worked with (for logo cloud display)",
      of: [
        defineArrayMember({
          type: "object",
          name: "affiliationItem",
          title: "Organization",
          fields: [
            defineField({
              name: "name",
              title: "Name",
              type: "string",
              description: "Organization name",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "logo",
              title: "Logo",
              type: "image",
              description:
                "Organization logo (square format recommended, will display in grayscale)",
              options: {
                hotspot: false,
              },
            }),
            defineField({
              name: "href",
              title: "Website URL",
              type: "url",
              description: "Optional link to organization website",
            }),
          ],
          preview: {
            select: {
              title: "name",
              media: "logo",
            },
            prepare({ title, media }) {
              return {
                title,
                media,
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: "highlights",
      title: "Career Highlights",
      type: "array",
      description: "Key milestones and achievements for timeline display",
      of: [
        defineArrayMember({
          type: "object",
          name: "highlightItem",
          title: "Highlight",
          fields: [
            defineField({
              name: "year",
              title: "Year",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              description: "Brief title of the achievement",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "subtitle",
              title: "Subtitle",
              type: "string",
              description: "Organization or additional context",
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 2,
            }),
            defineField({
              name: "isHighlight",
              title: "Featured Highlight",
              type: "boolean",
              description: "Mark as a major achievement",
              initialValue: false,
            }),
          ],
          preview: {
            select: {
              title: "title",
              year: "year",
              isHighlight: "isHighlight",
            },
            prepare({ title, year, isHighlight }) {
              return {
                title: `${isHighlight ? "⭐ " : ""}${title}`,
                subtitle: year,
              };
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      headline: "headline",
      media: "headshot",
    },
    prepare({ headline, media }) {
      return {
        title: "About Page",
        subtitle: headline || "No headline set",
        media,
      };
    },
  },
});
