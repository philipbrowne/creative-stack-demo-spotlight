import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

/**
 * Content Security Policy Headers
 * Restricts sources for scripts, styles, images, etc.
 */
const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  // CSP disabled for demo deployments - re-enable for production with custom domain
  // {
  //   key: "Content-Security-Policy",
  //   value: [
  //     "default-src 'self'",
  //     "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://va.vercel-scripts.com",
  //     "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  //     "img-src 'self' data: blob: https: http:",
  //     "font-src 'self' https://fonts.gstatic.com",
  //     "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com",
  //     "connect-src 'self' https://cdn.sanity.io https://*.sanity.io https://www.google-analytics.com https://vitals.vercel-insights.com https://va.vercel-scripts.com https://api.web3forms.com",
  //     "media-src 'self' https://cdn.sanity.io",
  //     "object-src 'none'",
  //     "base-uri 'self'",
  //     "form-action 'self' https://api.web3forms.com",
  //     "frame-ancestors 'self'",
  //     "manifest-src 'self'",
  //   ].join("; "),
  // },
];

const nextConfig: NextConfig = {
  // Set turbopack root to this directory (for monorepo/client subfolder setups)
  turbopack: {
    root: __dirname,
  },
  // Normalize URLs by removing trailing slashes
  // This prevents duplicate content issues and ensures consistent routing
  trailingSlash: false,
  // Redirect URLs with trailing slashes to non-trailing slash versions
  skipTrailingSlashRedirect: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    // Optimize image formats
    formats: ["image/avif", "image/webp"],
    // Device sizes for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    // Image sizes for responsive images
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Minimize layout shift
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
  // Enable compression
  compress: true,
  // Power pack features
  poweredByHeader: false,
  // Strict mode for better debugging
  reactStrictMode: true,
  // Experimental features for performance
  experimental: {
    // Optimize package imports for better tree-shaking
    // These packages benefit from automatic import optimization
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "@sanity/ui",
      "@sanity/icons",
      "zod",
    ],
    // Enable CSS optimization for smaller bundle sizes
    optimizeCss: true,
  },
  // Security headers
  async headers() {
    return [
      {
        // Apply security headers to all routes
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Cache static assets for 1 year
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache Next.js static files
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
