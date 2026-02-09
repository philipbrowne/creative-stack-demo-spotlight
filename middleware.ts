import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Middleware for security and access control
 *
 * - Protects /studio route in production (requires auth or specific conditions)
 * - Adds security headers
 * - Redirects legacy routes if needed
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Block direct access to admin/studio in production unless from allowed sources
  // The /studio route is handled by Sanity Studio's built-in auth
  // This adds an extra layer by hiding it from casual discovery
  if (pathname.startsWith("/studio") || pathname.startsWith("/admin")) {
    // In production, hide admin routes from discovery by bots/crawlers
    if (process.env.NODE_ENV === "production") {
      // Check for a secret header or query param that authorized users would know
      const adminSecret = process.env.ADMIN_SECRET;
      const providedSecret =
        request.headers.get("x-admin-secret") ||
        request.nextUrl.searchParams.get("secret");

      // If no admin secret is configured, allow access (Sanity handles its own auth)
      // If admin secret IS configured, require it to access these routes
      if (adminSecret && providedSecret !== adminSecret) {
        // Return 404 to hide existence of admin routes
        return NextResponse.rewrite(new URL("/404", request.url));
      }
    }
  }

  // Protect API routes from CSRF by checking origin
  if (pathname.startsWith("/api/")) {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");

    // In production, verify origin matches host for non-GET requests
    if (
      process.env.NODE_ENV === "production" &&
      request.method !== "GET" &&
      origin &&
      host &&
      !origin.includes(host)
    ) {
      return new NextResponse("Forbidden", { status: 403 });
    }
  }

  // Add security headers to response
  const response = NextResponse.next();

  // Prevent clickjacking
  response.headers.set("X-Frame-Options", "SAMEORIGIN");

  // Prevent MIME type sniffing
  response.headers.set("X-Content-Type-Options", "nosniff");

  // Enable XSS filter
  response.headers.set("X-XSS-Protection", "1; mode=block");

  return response;
}

/**
 * Configure which routes this middleware runs on
 * Excludes static files and images for performance
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
