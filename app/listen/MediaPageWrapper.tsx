"use client";

import dynamic from "next/dynamic";
import MediaSkeleton from "@/components/skeletons/MediaSkeleton";
import type { SanityMediaItem } from "@/sanity/lib/queries";

const MediaPageClient = dynamic(() => import("./MediaPageClient"), {
  loading: () => <MediaSkeleton />,
  ssr: false, // Has audio player that uses browser APIs
});

interface MediaPageWrapperProps {
  mediaItems: SanityMediaItem[];
  featuredMedia: SanityMediaItem[];
}

export default function MediaPageWrapper({
  mediaItems,
  featuredMedia,
}: MediaPageWrapperProps) {
  return (
    <MediaPageClient mediaItems={mediaItems} featuredMedia={featuredMedia} />
  );
}
