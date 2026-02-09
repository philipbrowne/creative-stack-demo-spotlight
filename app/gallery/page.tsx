import dynamic from "next/dynamic";
import { client, isSanityConfigured } from "@/sanity/client";
import {
  getAllGalleryItemsQuery,
  getAllGalleryCategoriesQuery,
  type SanityGalleryItem,
  type SanityGalleryCategory,
} from "@/sanity/lib/queries";
import SanityBanner from "@/components/SanityBanner";
import GallerySkeleton from "@/components/skeletons/GallerySkeleton";
import Link from "next/link";
import { Camera, Grid3X3, ChevronRight } from "lucide-react";

const GalleryClient = dynamic(() => import("./GalleryClient"), {
  loading: () => <GallerySkeleton />,
});

export const metadata = {
  title: "Gallery | Creative Stack",
  description:
    "A curated collection of portraits, performances, and behind-the-scenes moments.",
};

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

async function getGalleryData(): Promise<{
  items: SanityGalleryItem[];
  categories: SanityGalleryCategory[];
}> {
  if (!isSanityConfigured()) {
    return { items: [], categories: [] };
  }

  try {
    const [items, categories] = await Promise.all([
      client.fetch<SanityGalleryItem[]>(getAllGalleryItemsQuery),
      client.fetch<SanityGalleryCategory[]>(getAllGalleryCategoriesQuery),
    ]);

    return {
      items: items || [],
      categories: categories || [],
    };
  } catch (error) {
    // Hide Sanity warning in production - only log in development
    if (process.env.NODE_ENV !== "production") {
      console.error("Error fetching gallery data:", error);
    }
    return { items: [], categories: [] };
  }
}

// Empty state when gallery has no images
function EmptyGalleryState() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-stroke-subtle pb-16 pt-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 top-40 h-72 w-72 rounded-full bg-[var(--primary)]/5 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-amber-500/5 blur-3xl" />
        </div>

        <div className="container-content relative">
          <nav
            className="mb-8 flex items-center gap-2 text-sm text-content-muted"
            aria-label="Breadcrumb"
          >
            <Link
              href="/"
              className="transition-colors hover:text-content-secondary"
            >
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="text-content-secondary" aria-current="page">
              Gallery
            </span>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <Grid3X3
                className="h-6 w-6 text-[var(--primary)]"
                aria-hidden="true"
              />
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--primary)]">
                Visual Archive
              </span>
            </div>
            <h1 className="mb-6 font-serif text-4xl font-bold text-content md:text-5xl lg:text-6xl">
              Photo{" "}
              <span className="bg-gradient-to-r from-[var(--primary)] to-amber-400 bg-clip-text text-transparent">
                Gallery
              </span>
            </h1>
          </div>
        </div>
      </section>

      {/* Empty state */}
      <section className="section-spacing">
        <div className="container-content">
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-stroke bg-surface-secondary/50">
              <Camera
                className="h-12 w-12 text-content-muted"
                strokeWidth={1}
              />
            </div>
            <h2 className="mb-3 font-serif text-2xl font-medium text-content">
              Gallery Coming Soon
            </h2>
            <p className="mb-8 max-w-md text-content-secondary">
              The photo gallery is being curated. Check back soon for portraits,
              performance shots, and behind-the-scenes moments.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default async function GalleryPage() {
  // Show empty state with warning banner if Sanity is not configured
  if (!isSanityConfigured()) {
    return (
      <>
        <EmptyGalleryState />
        <SanityBanner />
      </>
    );
  }

  const { items, categories } = await getGalleryData();

  // Show empty state if no gallery items exist
  if (items.length === 0) {
    return <EmptyGalleryState />;
  }

  return <GalleryClient items={items} categories={categories} />;
}
