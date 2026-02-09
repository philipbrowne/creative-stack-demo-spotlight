/**
 * View Live Site Action
 * Custom document action to open the published page in a new tab
 */

import type { DocumentActionProps } from "sanity";

interface DocumentWithSlug {
  slug?: {
    current?: string;
  };
  _type: string;
}

/**
 * Get the live site URL for a document
 */
function getLiveSiteUrl(doc: DocumentWithSlug): string {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  // Singleton pages
  if (doc._type === "siteSettings") return baseUrl;
  if (doc._type === "about") return `${baseUrl}/about`;

  // Pages with slugs
  if (!doc?.slug?.current) return baseUrl;

  const typeToPath: Record<string, string> = {
    event: "events",
    credit: "credits",
    mediaItem: "listen",
    gallery: "gallery",
    service: "services",
    pressItem: "press",
  };

  const path = typeToPath[doc._type] || doc._type;
  return `${baseUrl}/${path}/${doc.slug.current}`;
}

/**
 * Custom action to view the live site
 */
export function ViewLiveSiteAction(props: DocumentActionProps) {
  const { published, draft } = props;
  const doc = (published || draft) as DocumentWithSlug | null;

  if (!doc) {
    return null;
  }

  const url = getLiveSiteUrl(doc);

  return {
    label: "View Live",
    icon: () => <span style={{ fontSize: "16px" }}>🌐</span>,
    onHandle: () => {
      window.open(url, "_blank", "noopener,noreferrer");
    },
    // Only show if published
    disabled: !published,
    title: published
      ? `Open ${url} in a new tab`
      : "Publish the document first to view it live",
  };
}

/**
 * Preview Draft Action
 * Opens the draft preview URL in a new tab
 */
export function PreviewDraftAction(props: DocumentActionProps) {
  const { draft, published } = props;
  const doc = (draft || published) as DocumentWithSlug | null;

  if (!doc) {
    return null;
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  // Build preview URL with draft mode
  const previewUrl = new URL("/api/preview", baseUrl);
  previewUrl.searchParams.set("type", doc._type);
  if (doc.slug?.current) {
    previewUrl.searchParams.set("slug", doc.slug.current);
  }

  return {
    label: "Preview Draft",
    icon: () => <span style={{ fontSize: "16px" }}>👁️</span>,
    onHandle: () => {
      window.open(previewUrl.toString(), "_blank", "noopener,noreferrer");
    },
    // Only show if there's a draft
    disabled: !draft,
    title: draft
      ? "Open draft preview in a new tab"
      : "No unpublished changes to preview",
  };
}
