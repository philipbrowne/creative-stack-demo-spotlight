import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { siteConfig } from "@/config/site";

export const runtime = "edge";

/**
 * Dynamic OG Image Generator
 * Generates social media preview images with site branding
 *
 * Usage: /api/og?title=Page%20Title&subtitle=Optional%20Subtitle
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const title = searchParams.get("title") || siteConfig.name;
  const subtitle = searchParams.get("subtitle") || siteConfig.tagline;

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#050505",
        backgroundImage:
          "radial-gradient(circle at 25% 25%, #1a1a1a 0%, #050505 50%)",
      }}
    >
      {/* Decorative accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "6px",
          background: "linear-gradient(90deg, #d4a855, #b8942d, #d4a855)",
        }}
      />

      {/* Content container */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 80px",
          maxWidth: "100%",
        }}
      >
        {/* Title */}
        <div
          style={{
            fontSize: title.length > 30 ? 56 : 72,
            fontWeight: 700,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.1,
            marginBottom: "24px",
            maxWidth: "1000px",
          }}
        >
          {title}
        </div>

        {/* Subtitle */}
        {subtitle && (
          <div
            style={{
              fontSize: 32,
              color: "#d4a855",
              textAlign: "center",
              fontWeight: 400,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {subtitle}
          </div>
        )}
      </div>

      {/* Site name in corner */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          right: 60,
          fontSize: 24,
          color: "#666666",
        }}
      >
        {siteConfig.url.replace("https://", "")}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    },
  );
}
