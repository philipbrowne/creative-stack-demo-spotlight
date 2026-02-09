import { defineField, defineType } from "sanity";

/**
 * Contact Page Schema (Singleton)
 *
 * Contains all content for the Contact page including hero,
 * form settings, and alternative contact information.
 *
 * To fetch: *[_type == "contact"][0]
 */
export const contact = defineType({
  name: "contact",
  title: "Contact Page",
  type: "document",
  icon: () => "📧",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      description: "Main headline for the contact page",
      initialValue: "Let's Work Together",
      validation: (Rule) => Rule.max(100),
    }),
    defineField({
      name: "subheadline",
      title: "Subheadline",
      type: "text",
      description: "Supporting text below the headline",
      rows: 2,
      initialValue:
        "Whether you're looking for a collaborator, instructor, or just want to say hello, I'd love to hear from you.",
      validation: (Rule) => Rule.max(300),
    }),
    defineField({
      name: "heroImage",
      title: "Hero Banner Image",
      type: "image",
      description:
        "Optional banner image for the contact page. Recommended size: 1920x600px.",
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
      name: "contactEmail",
      title: "Contact Email",
      type: "string",
      description: "Primary contact email (overrides site settings if set)",
      validation: (Rule) =>
        Rule.regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
          name: "email",
          invert: false,
        }).error("Please enter a valid email address"),
    }),
    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
      description: "Optional phone number to display",
    }),
    defineField({
      name: "address",
      title: "Address",
      type: "text",
      description: "Optional physical address or location",
      rows: 3,
    }),
    defineField({
      name: "formSettings",
      title: "Contact Form Settings",
      type: "object",
      description: "Customize the contact form appearance and behavior",
      fields: [
        defineField({
          name: "title",
          title: "Form Title",
          type: "string",
          description: "Title displayed above the form",
          initialValue: "Send a Message",
        }),
        defineField({
          name: "buttonText",
          title: "Submit Button Text",
          type: "string",
          initialValue: "Send Message",
        }),
        defineField({
          name: "successMessage",
          title: "Success Message",
          type: "text",
          description: "Message shown after successful form submission",
          rows: 2,
          initialValue:
            "Thank you for your message! I'll get back to you as soon as possible.",
        }),
        defineField({
          name: "inquiryTypes",
          title: "Inquiry Types",
          type: "array",
          description: "Options for the inquiry type dropdown",
          of: [{ type: "string" }],
          options: {
            layout: "tags",
          },
          initialValue: [
            "General Inquiry",
            "Booking Request",
            "Collaboration",
            "Lesson Inquiry",
            "Other",
          ],
        }),
      ],
    }),
    defineField({
      name: "expectations",
      title: "What to Expect",
      type: "array",
      description: "List of items explaining what happens after contact",
      of: [{ type: "string" }],
      initialValue: [
        "Confirmation email within 24 hours",
        "Detailed response to your inquiry",
        "Clear next steps for collaboration",
      ],
    }),
    defineField({
      name: "alternateContact",
      title: "Alternate Contact (Agent/Management)",
      type: "object",
      description: "Optional secondary contact for management or agent",
      fields: [
        defineField({
          name: "enabled",
          title: "Show Alternate Contact",
          type: "boolean",
          initialValue: false,
        }),
        defineField({
          name: "title",
          title: "Section Title",
          type: "string",
          initialValue: "For Booking Inquiries",
          hidden: ({ parent }) => !parent?.enabled,
        }),
        defineField({
          name: "name",
          title: "Contact Name",
          type: "string",
          hidden: ({ parent }) => !parent?.enabled,
        }),
        defineField({
          name: "company",
          title: "Company/Agency",
          type: "string",
          hidden: ({ parent }) => !parent?.enabled,
        }),
        defineField({
          name: "email",
          title: "Email",
          type: "string",
          hidden: ({ parent }) => !parent?.enabled,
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
          hidden: ({ parent }) => !parent?.enabled,
        }),
      ],
    }),
    defineField({
      name: "useSiteSettingsSocials",
      title: "Show Social Links",
      type: "boolean",
      description:
        "Display social media links from site settings on the contact page",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      headline: "headline",
    },
    prepare({ headline }) {
      return {
        title: "Contact Page",
        subtitle: headline || "Contact settings",
      };
    },
  },
});

/**
 * Singleton document ID - use this when fetching or creating the document
 */
export const CONTACT_ID = "contact";
