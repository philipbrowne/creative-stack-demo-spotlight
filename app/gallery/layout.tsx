import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photo gallery featuring ${siteConfig.name} - portraits, performances, and behind-the-scenes moments.`,
  alternates: {
    canonical: `${siteConfig.url}/gallery`,
  },
  openGraph: {
    title: `Gallery | ${siteConfig.name}`,
    description: `Photo gallery featuring ${siteConfig.name} - portraits, performances, and behind-the-scenes.`,
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
