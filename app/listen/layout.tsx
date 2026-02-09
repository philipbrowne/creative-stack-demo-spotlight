import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Listen",
  description: `Videos, recordings, and multimedia content featuring ${siteConfig.name}. Explore performances, interviews, and behind-the-scenes content.`,
  alternates: {
    canonical: `${siteConfig.url}/listen`,
  },
  openGraph: {
    title: `Listen | ${siteConfig.name}`,
    description: `Videos, recordings, and multimedia content featuring ${siteConfig.name}.`,
  },
};

export default function MediaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
