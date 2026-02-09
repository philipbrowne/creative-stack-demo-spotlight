import { Metadata } from "next";
import { siteConfig } from "@/config/site";
import VideoReel from "@/components/VideoReel";
import type { VideoReelItem } from "@/components/VideoReel";

export const metadata: Metadata = {
  title: "Demo Reel",
  description: `Watch ${siteConfig.name}'s demo reel featuring film, television, and theater performances.`,
};

// Demo videos for when Sanity isn't configured
const demoVideos: VideoReelItem[] = [
  {
    id: "1",
    title: "Full Demo Reel",
    description: "A compilation of recent film, television, and theater work.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=450&fit=crop",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Placeholder
    duration: "3:45",
    category: "Featured",
    year: 2024,
    featured: true,
  },
  {
    id: "2",
    title: "Dramatic Reel",
    description: "Scenes from dramatic roles in film and television.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&h=450&fit=crop",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    duration: "2:30",
    category: "Drama",
    year: 2024,
  },
  {
    id: "3",
    title: "Comedy Reel",
    description: "A selection of comedic performances and timing.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800&h=450&fit=crop",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    duration: "2:15",
    category: "Comedy",
    year: 2024,
  },
  {
    id: "4",
    title: "Voice Over Reel",
    description: "Character voices, narration, and commercial work.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=450&fit=crop",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    duration: "1:45",
    category: "Voice Over",
    year: 2024,
  },
  {
    id: "5",
    title: "Musical Theater",
    description: "Performances from Broadway and Off-Broadway productions.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800&h=450&fit=crop",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    duration: "4:00",
    category: "Musical",
    year: 2023,
  },
  {
    id: "6",
    title: "Commercial Reel",
    description: "National and regional commercial spots.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=450&fit=crop",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    duration: "1:30",
    category: "Commercial",
    year: 2023,
  },
];

export default function ReelPage() {
  // In production, this would fetch from Sanity
  const videos = demoVideos;

  return (
    <div className="min-h-dvh">
      {/* Hero Section */}
      <section className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -right-48 top-0 h-[500px] w-[500px] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(var(--primary-rgb), 0.05) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="container-content relative">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--primary)]">
              Demo Reel
            </p>
            <h1 className="text-4xl font-black uppercase tracking-tight text-content md:text-5xl lg:text-6xl">
              Watch My Work
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-content-secondary">
              A curated selection of performances across film, television,
              theater, and voice over work.
            </p>
          </div>
        </div>
      </section>

      {/* Video Grid Section */}
      <section className="pb-section-lg">
        <div className="container-content">
          <VideoReel videos={videos} columns={2} showCategories={true} />
        </div>
      </section>
    </div>
  );
}
