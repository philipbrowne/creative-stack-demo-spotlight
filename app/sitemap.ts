import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  // Generate sitemap entries from nav config
  const navEntries = siteConfig.nav.map((item) => ({
    url: item.href === "/" ? baseUrl : `${baseUrl}${item.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));

  return navEntries;
}
