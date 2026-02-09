import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  ChevronLeft,
  Calendar,
  User,
  Tag,
  ArrowLeft,
} from "lucide-react";
import { client, urlFor, isSanityConfigured } from "@/sanity/client";
import {
  getGalleryItemBySlugQuery,
  getAllGalleryItemsQuery,
  type SanityGalleryItem,
} from "@/sanity/lib/queries";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params for all gallery items
export async function generateStaticParams() {
  if (!isSanityConfigured()) {
    return [];
  }

  try {
    const items = await client.fetch<SanityGalleryItem[]>(
      getAllGalleryItemsQuery,
    );
    return (items || []).map((item) => ({
      slug: item.slug.current,
    }));
  } catch {
    return [];
  }
}

// Generate metadata for the page
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;

  if (!isSanityConfigured()) {
    return { title: "Gallery | Creative Stack" };
  }

  try {
    const item = await client.fetch<SanityGalleryItem>(
      getGalleryItemBySlugQuery,
      {
        slug,
      },
    );

    if (!item) {
      return { title: "Image Not Found | Creative Stack" };
    }

    return {
      title: `${item.title} | Gallery | Creative Stack`,
      description: item.caption || `View ${item.title} in the gallery`,
    };
  } catch {
    return { title: "Gallery | Creative Stack" };
  }
}

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

async function getGalleryItem(slug: string): Promise<SanityGalleryItem | null> {
  if (!isSanityConfigured()) {
    return null;
  }

  try {
    const item = await client.fetch<SanityGalleryItem>(
      getGalleryItemBySlugQuery,
      {
        slug,
      },
    );
    return item;
  } catch (error) {
    console.error("Error fetching gallery item:", error);
    return null;
  }
}

async function getAdjacentItems(
  currentSlug: string,
): Promise<{ prev: SanityGalleryItem | null; next: SanityGalleryItem | null }> {
  if (!isSanityConfigured()) {
    return { prev: null, next: null };
  }

  try {
    const items = await client.fetch<SanityGalleryItem[]>(
      getAllGalleryItemsQuery,
    );
    if (!items || items.length === 0) {
      return { prev: null, next: null };
    }

    const currentIndex = items.findIndex(
      (item) => item.slug.current === currentSlug,
    );
    if (currentIndex === -1) {
      return { prev: null, next: null };
    }

    return {
      prev:
        currentIndex > 0 ? items[currentIndex - 1] : items[items.length - 1],
      next:
        currentIndex < items.length - 1 ? items[currentIndex + 1] : items[0],
    };
  } catch {
    return { prev: null, next: null };
  }
}

export default async function GalleryItemPage({ params }: PageProps) {
  const { slug } = await params;
  const item = await getGalleryItem(slug);

  if (!item) {
    notFound();
  }

  const { prev, next } = await getAdjacentItems(slug);

  // Get optimized image URL
  const imageUrl = item.image?.asset
    ? urlFor(item.image).width(1920).quality(90).url()
    : null;

  const blurDataURL = item.image?.asset?.metadata?.lqip;
  const dimensions = item.image?.asset?.metadata?.dimensions;
  const categoryLabel = item.categoryRef?.title || item.category || "Gallery";
  const yearLabel = item.date
    ? new Date(item.date).getFullYear().toString()
    : "";

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Header */}
      <section className="border-b border-stroke-subtle pb-8 pt-32">
        <div className="container-content">
          {/* Breadcrumb */}
          <nav
            className="mb-6 flex items-center gap-2 text-sm text-content-muted"
            aria-label="Breadcrumb"
          >
            <Link
              href="/"
              className="transition-colors hover:text-content-secondary"
            >
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <Link
              href="/gallery"
              className="transition-colors hover:text-content-secondary"
            >
              Gallery
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="text-content-secondary" aria-current="page">
              {item.title}
            </span>
          </nav>

          {/* Back link */}
          <Link
            href="/gallery"
            className="mb-6 inline-flex items-center gap-2 text-sm text-content-secondary transition-colors hover:text-content"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Gallery
          </Link>
        </div>
      </section>

      {/* Main content */}
      <section className="section-spacing">
        <div className="container-content">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Image */}
            <div className="lg:col-span-2">
              {imageUrl ? (
                <div
                  className="relative overflow-hidden rounded-xl border border-stroke bg-surface-secondary"
                  style={{
                    aspectRatio: dimensions
                      ? `${dimensions.width} / ${dimensions.height}`
                      : "4 / 3",
                  }}
                >
                  <Image
                    src={imageUrl}
                    alt={item.title || "Gallery image"}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    placeholder={blurDataURL ? "blur" : "empty"}
                    blurDataURL={blurDataURL}
                    priority
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-stroke bg-surface-secondary">
                  <p className="text-content-muted">Image not available</p>
                </div>
              )}

              {/* Navigation - matching web-portfolio arrow style */}
              <div className="mt-6 flex items-center justify-between">
                {prev ? (
                  <Link
                    href={`/gallery/${prev.slug.current}`}
                    className="flex min-h-[44px] items-center gap-2 rounded-full border border-stroke bg-white/5 px-4 py-2.5 text-sm text-content-secondary transition-colors hover:bg-white/10 hover:text-content md:px-5"
                  >
                    <ChevronLeft className="h-5 w-5" />
                    <span className="hidden sm:inline">Previous</span>
                  </Link>
                ) : (
                  <div />
                )}
                {next ? (
                  <Link
                    href={`/gallery/${next.slug.current}`}
                    className="flex min-h-[44px] items-center gap-2 rounded-full border border-stroke bg-white/5 px-4 py-2.5 text-sm text-content-secondary transition-colors hover:bg-white/10 hover:text-content md:px-5"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="h-5 w-5" />
                  </Link>
                ) : (
                  <div />
                )}
              </div>
            </div>

            {/* Details sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-6">
                {/* Category badge */}
                <span className="inline-block rounded-full bg-[var(--primary)]/20 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[var(--primary)]">
                  {categoryLabel}
                </span>

                {/* Title */}
                <h1 className="font-serif text-3xl font-bold text-content md:text-4xl">
                  {item.title}
                </h1>

                {/* Caption */}
                {item.caption && (
                  <p className="text-lg text-content-secondary">
                    {item.caption}
                  </p>
                )}

                {/* Metadata */}
                <div className="space-y-4 border-t border-stroke pt-6">
                  {yearLabel && (
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-content-muted" />
                      <span className="text-content-secondary">
                        {yearLabel}
                      </span>
                    </div>
                  )}

                  {item.credit && (
                    <div className="flex items-center gap-3">
                      <User className="h-4 w-4 text-content-muted" />
                      <span className="text-content-secondary">
                        Photo by {item.credit}
                      </span>
                    </div>
                  )}

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex items-start gap-3">
                      <Tag className="mt-1 h-4 w-4 flex-shrink-0 text-content-muted" />
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-content-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="border-t border-stroke pt-6">
                  <Link
                    href="/gallery"
                    className="inline-flex w-full items-center justify-center rounded-full border border-stroke px-6 py-3 text-sm font-medium text-content transition-colors hover:bg-white/5"
                  >
                    View All Images
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
