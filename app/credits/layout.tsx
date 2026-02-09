import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Credits",
  description: `Professional credits and repertoire for ${siteConfig.name} - opera, concert, recital, and recording work.`,
  alternates: {
    canonical: `${siteConfig.url}/credits`,
  },
};

export default function CreditsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
