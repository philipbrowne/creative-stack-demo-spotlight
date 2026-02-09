import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

/**
 * Preview API Route
 * Enables draft mode for previewing unpublished Sanity content
 *
 * Usage: /api/preview?type=event&slug=my-event
 */

const typeToPath: Record<string, string> = {
  event: "events",
  credit: "credits",
  mediaItem: "listen",
  gallery: "gallery",
  service: "services",
  pressItem: "press",
  siteSettings: "",
  about: "about",
};

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const type = searchParams.get("type");
  const slug = searchParams.get("slug");
  const secret = searchParams.get("secret");

  // Verify preview secret for security
  const previewSecret = process.env.SANITY_PREVIEW_SECRET;
  if (previewSecret && secret !== previewSecret) {
    return new Response(JSON.stringify({ error: "Invalid preview secret" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Validate type parameter against whitelist to prevent path traversal
  if (type && !Object.keys(typeToPath).includes(type)) {
    return new Response(JSON.stringify({ error: "Invalid content type" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Validate slug format (alphanumeric and hyphens only)
  if (slug && !/^[a-z0-9-]+$/i.test(slug)) {
    return new Response(JSON.stringify({ error: "Invalid slug format" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Enable draft mode
  const draft = await draftMode();
  draft.enable();

  // Build redirect URL
  let redirectPath = "/";

  if (type === "siteSettings") {
    redirectPath = "/";
  } else if (type === "about") {
    redirectPath = "/about";
  } else if (type && slug) {
    const basePath = typeToPath[type] || type;
    redirectPath = `/${basePath}/${slug}`;
  } else if (type) {
    const basePath = typeToPath[type] || type;
    redirectPath = `/${basePath}`;
  }

  // Redirect to the preview page
  redirect(redirectPath);
}

/**
 * Disable preview mode
 */
export async function DELETE() {
  const draft = await draftMode();
  draft.disable();

  return new Response(JSON.stringify({ revalidated: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
