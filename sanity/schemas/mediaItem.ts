import { defineField, defineType } from "sanity";
import type { SlugValidationContext } from "sanity";

/**
 * MediaItem Schema
 * For audio, video, and image content
 */
export const mediaItem = defineType({
  name: "mediaItem",
  title: "Media Item",
  type: "document",
  icon: () => "🎬",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Title of the media item",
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
          const query = `!defined(*[_type == "mediaItem" && slug.current == $slug && !(_id in [$draft, $published])][0]._id)`;
          return await client.fetch(query, params);
        },
      },
      validation: (Rule) => Rule.required().error("A URL slug is required"),
    }),
    defineField({
      name: "type",
      title: "Media Type",
      type: "string",
      options: {
        list: [
          { title: "Audio", value: "audio" },
          { title: "Video", value: "video" },
          { title: "Image", value: "image" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "url",
      title: "Media URL",
      type: "url",
      description: "URL for external media (YouTube, Vimeo, SoundCloud, etc.)",
      validation: (Rule) =>
        Rule.uri({
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "file",
      title: "Uploaded File",
      type: "file",
      description:
        "Upload: Click to browse or drag & drop. Supported audio: MP3, WAV, M4A. Supported video: MP4, MOV, WebM. Max recommended: 100MB for audio, 500MB for video.",
      options: {
        accept:
          "audio/mpeg,audio/wav,audio/mp4,audio/x-m4a,video/mp4,video/quicktime,video/webm",
      },
    }),
    defineField({
      name: "thumbnail",
      title: "Thumbnail",
      type: "image",
      description:
        "Preview image for video/audio, or the image itself for image type. Recommended: 1280x720px (16:9) for video thumbnails, 800x800px (1:1) for audio.",
      options: {
        hotspot: true,
        accept: "image/*",
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Describe this image for accessibility",
          validation: (Rule) => Rule.required().error("Alt text is required"),
        }),
      ],
      validation: (Rule) =>
        Rule.required().error("A thumbnail image is required"),
    }),
    defineField({
      name: "coverArt",
      title: "Cover Art",
      type: "image",
      description:
        "Album/single cover art for audio tracks. Recommended: 1400x1400px (1:1) square format.",
      options: {
        hotspot: true,
        accept: "image/*",
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Describe this cover art for accessibility",
          validation: (Rule) =>
            Rule.required().error("Alt text is required for accessibility"),
        }),
      ],
      hidden: ({ parent }) => parent?.type !== "audio",
    }),
    defineField({
      name: "allowDownload",
      title: "Allow Download",
      type: "boolean",
      description: "Allow users to download this audio file",
      initialValue: false,
      hidden: ({ parent }) => parent?.type !== "audio",
    }),
    defineField({
      name: "isLive",
      title: "Live Recording",
      type: "boolean",
      description: "Mark as a live recording",
      initialValue: false,
      hidden: ({ parent }) => parent?.type !== "audio",
    }),
    defineField({
      name: "albumTitle",
      title: "Album Title",
      type: "string",
      description: "Album or EP title for this track",
      hidden: ({ parent }) => parent?.type !== "audio",
    }),
    defineField({
      name: "releaseYear",
      title: "Release Year",
      type: "number",
      description: "Year this track was released",
      validation: (Rule) => Rule.min(1900).max(2100),
      hidden: ({ parent }) => parent?.type !== "audio",
    }),
    defineField({
      name: "spotifyId",
      title: "Spotify Track ID",
      type: "string",
      description:
        "Spotify track ID for embedding (e.g., '4iV5W9uYEdYUVa79Axb7Rh'). Find in Spotify share URL after /track/",
      hidden: ({ parent }) => parent?.type !== "audio",
    }),
    defineField({
      name: "vimeoId",
      title: "Vimeo Video ID",
      type: "string",
      description:
        "Vimeo video ID for embedding (e.g., '123456789'). Find in Vimeo URL after vimeo.com/",
      hidden: ({ parent }) => parent?.type !== "video",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description: "Description or caption for the media",
      rows: 3,
    }),
    defineField({
      name: "duration",
      title: "Duration",
      type: "string",
      description: "Duration for audio/video (e.g., '3:45' or '1:23:45')",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Performance Reel", value: "reel" },
          { title: "Demo Reel", value: "demo" },
          { title: "Live Performance", value: "live" },
          { title: "Studio Recording", value: "studio" },
          { title: "Headshot", value: "headshot" },
          { title: "Production Photo", value: "production" },
          { title: "Behind the Scenes", value: "bts" },
          { title: "Press", value: "press" },
          { title: "Other", value: "other" },
        ],
      },
    }),
    defineField({
      name: "credits",
      title: "Credits",
      type: "text",
      description:
        "Credits for this media (composer, performers, photographer, etc.)",
      rows: 2,
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      description: "Year the media was created/recorded",
      validation: (Rule) => Rule.min(1900).max(2100),
    }),
    defineField({
      name: "isFeatured",
      title: "Featured",
      type: "boolean",
      description: "Show this media prominently",
      initialValue: false,
    }),
    defineField({
      name: "sortOrder",
      title: "Sort Order",
      type: "number",
      description: "Custom sort order (lower = first)",
      initialValue: 100,
    }),
    defineField({
      name: "isArchived",
      title: "Archived",
      type: "boolean",
      description:
        "Archive this media item to hide it from the site without deleting",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Custom Sort",
      name: "sortOrder",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
    {
      title: "Year, Newest",
      name: "yearDesc",
      by: [{ field: "year", direction: "desc" }],
    },
    {
      title: "Title",
      name: "title",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      type: "type",
      category: "category",
      media: "thumbnail",
      isArchived: "isArchived",
    },
    prepare({ title, type, category, media, isArchived }) {
      const typeEmoji =
        type === "audio" ? "🎵" : type === "video" ? "🎬" : "📷";
      const archivedBadge = isArchived ? "🗄️ " : "";
      return {
        title: `${archivedBadge}${typeEmoji} ${title}`,
        subtitle: category || type,
        media,
      };
    },
  },
});
