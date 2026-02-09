import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { client, isSanityConfigured } from "@/sanity/client";
import {
  allMediaQuery,
  featuredMediaQuery,
  type SanityMediaItem,
} from "@/sanity/lib/queries";
import MediaPageWrapper from "./MediaPageWrapper";

export const metadata: Metadata = {
  title: "Listen",
  description: `Videos, audio recordings, and media content featuring ${siteConfig.name}`,
  alternates: {
    canonical: `${siteConfig.url}/listen`,
  },
};

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

async function getMediaData(): Promise<{
  allMedia: SanityMediaItem[];
  featuredMedia: SanityMediaItem[];
}> {
  if (!isSanityConfigured()) {
    return { allMedia: [], featuredMedia: [] };
  }

  try {
    const [allMedia, featuredMedia] = await Promise.all([
      client.fetch<SanityMediaItem[]>(allMediaQuery),
      client.fetch<SanityMediaItem[]>(featuredMediaQuery),
    ]);
    return { allMedia: allMedia || [], featuredMedia: featuredMedia || [] };
  } catch (error) {
    console.error("Error fetching media data:", error);
    return { allMedia: [], featuredMedia: [] };
  }
}

export default async function MediaPage() {
  const { allMedia, featuredMedia } = await getMediaData();

  return (
    <MediaPageWrapper mediaItems={allMedia} featuredMedia={featuredMedia} />
  );
}
