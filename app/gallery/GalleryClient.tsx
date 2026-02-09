"use client";

import { useState, useCallback, useMemo, memo } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { ZoomIn, Camera, Grid3X3, ChevronRight } from "lucide-react";
import { Button } from "@/components/Button";
import { imageUrl, getBlurDataUrl, getImageDimensions } from "@/lib/image";
import type {
  SanityGalleryItem,
  SanityGalleryCategory,
} from "@/sanity/lib/queries";
import {
  fadeInUp,
  staggerItem,
  galleryFade,
  imageZoomSubtle,
  easings,
} from "@/lib/animations";

// Dynamically import the heavy Lightbox component
const Lightbox = dynamic(() => import("@/components/Lightbox"), {
  ssr: false,
});

interface GalleryClientProps {
  items: SanityGalleryItem[];
  categories: SanityGalleryCategory[];
}

const ITEMS_PER_PAGE = 12;

// Skeleton component for loading states - using surface tokens for consistency
function ImageSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-white/5 bg-surface">
      <div className="aspect-[3/4] bg-[var(--bg-secondary)]" />
      <div className="px-5 pb-5 pt-4">
        <div className="h-3 w-24 rounded bg-[var(--bg-secondary)]" />
        <div className="mt-2 h-5 w-3/4 rounded bg-[var(--bg-secondary)]" />
        <div className="mt-3 h-3 w-full rounded bg-[var(--bg-secondary)]" />
        <div className="mt-1 h-3 w-2/3 rounded bg-[var(--bg-secondary)]" />
      </div>
    </div>
  );
}

// Gallery image card with Sanity data
function GalleryCard({
  item,
  index,
  onClick,
  tabIndex,
}: {
  item: SanityGalleryItem;
  index: number;
  onClick: () => void;
  tabIndex?: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Determine aspect ratio from image dimensions
  const dimensions = getImageDimensions(item.image);
  const aspectRatio = dimensions?.aspectRatio ?? 1;

  // Classify aspect ratio for grid layout
  const isPortrait = aspectRatio < 0.9;
  const isLandscape = aspectRatio > 1.2;

  const aspectClass = isPortrait
    ? "aspect-[3/4] row-span-2"
    : isLandscape
      ? "aspect-[4/3]"
      : "aspect-square";

  // Get optimized image URL using preset
  const optimizedImageUrl = imageUrl(item.image, { preset: "galleryThumb" });

  // Get LQIP blur placeholder
  const blurDataURL = getBlurDataUrl(item.image);

  // Category display
  const categoryLabel = item.categoryRef?.title || item.category || "Gallery";
  const yearLabel = item.date
    ? new Date(item.date).getFullYear().toString()
    : "";

  return (
    <m.article
      variants={staggerItem}
      initial="hidden"
      animate="visible"
      custom={index}
      transition={{ delay: index * 0.05 }}
      className={`group relative cursor-pointer overflow-hidden rounded-lg ${aspectClass}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      tabIndex={tabIndex ?? 0}
      role="button"
      aria-label={`View ${item.title || "gallery image"}`}
    >
      {/* Image */}
      {optimizedImageUrl ? (
        <>
          <Image
            src={optimizedImageUrl}
            alt={item.title || "Gallery image"}
            fill
            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            placeholder={blurDataURL ? "blur" : "empty"}
            blurDataURL={blurDataURL}
            onLoad={() => setImageLoaded(true)}
          />
          {/* Loading placeholder */}
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[var(--bg-secondary)] to-surface" />
          )}
        </>
      ) : (
        /* Placeholder for missing image */
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[var(--bg-secondary)] to-surface p-4">
          <Camera
            className="mb-3 h-8 w-8 text-[var(--text-muted)]"
            strokeWidth={1.5}
          />
          <span className="text-center text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            No Image
          </span>
        </div>
      )}

      {/* Border effect */}
      <div className="absolute inset-0 rounded-lg border border-white/5 transition-colors group-hover:border-white/10" />

      {/* Hover overlay */}
      <m.div
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
        variants={galleryFade}
        initial="enter"
        animate={isHovered ? "center" : "enter"}
      >
        {/* Content on hover */}
        <div className="absolute inset-0 flex flex-col justify-end p-4">
          <m.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.1, ease: easings.smoothOut }}
          >
            <span className="mb-1 inline-block rounded-full bg-[var(--primary)]/20 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--primary)]">
              {categoryLabel}
            </span>
            <h3 className="font-serif text-lg font-medium text-white">
              {item.title}
            </h3>
            {yearLabel && (
              <p className="text-xs text-[var(--text-secondary)]">
                {yearLabel}
              </p>
            )}
            {item.caption && (
              <p className="mt-1 text-xs text-[var(--text-secondary)]/80 line-clamp-2">
                {item.caption}
              </p>
            )}
            {item.credit && (
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Photo: {item.credit}
              </p>
            )}
          </m.div>
        </div>

        {/* Zoom icon */}
        <m.div
          className="absolute right-2 top-2 sm:right-3 sm:top-3"
          variants={imageZoomSubtle}
          initial="idle"
          animate={isHovered ? "hover" : "idle"}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 backdrop-blur-md">
            <ZoomIn className="h-4 w-4 text-white" />
          </div>
        </m.div>
      </m.div>

      {/* Corner accent */}
      <div className="absolute bottom-0 left-0 h-16 w-16 overflow-hidden">
        <m.div
          className="absolute -bottom-8 -left-8 h-16 w-16 rotate-45 bg-[var(--primary)]/20"
          initial={{ scale: 0 }}
          animate={{ scale: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3, ease: easings.snappyOut }}
        />
      </div>
    </m.article>
  );
}

function GalleryClientInner({ items, categories }: GalleryClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<SanityGalleryItem | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE);

  // Build category options including "All" - memoized for performance
  const categoryOptions = useMemo(
    () => [
      { id: "all", title: "All", count: items.length },
      ...categories.map((cat) => ({
        id: cat._id,
        title: cat.title,
        count: cat.count || 0,
      })),
    ],
    [items.length, categories],
  );

  // Filter items based on selected category - memoized for performance
  const filteredItems = useMemo(
    () =>
      activeCategory === "all"
        ? items
        : items.filter((item) => item.categoryRef?._id === activeCategory),
    [activeCategory, items],
  );

  const handleCategoryChange = (categoryId: string) => {
    setIsLoading(true);
    setActiveCategory(categoryId);
    setDisplayCount(ITEMS_PER_PAGE); // Reset pagination on category change
    setTimeout(() => setIsLoading(false), 200);
  };

  // Items to display (paginated)
  const displayedItems = useMemo(
    () => filteredItems.slice(0, displayCount),
    [filteredItems, displayCount],
  );

  const remainingCount = filteredItems.length - displayCount;
  const hasMore = remainingCount > 0;

  const handleLoadMore = () => {
    setDisplayCount((prev) => prev + ITEMS_PER_PAGE);
  };

  const handleImageClick = (item: SanityGalleryItem) => {
    setSelectedItem(item);
  };

  const handlePrevImage = useCallback(() => {
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex(
      (img) => img._id === selectedItem._id,
    );
    const prevIndex =
      currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1;
    setSelectedItem(filteredItems[prevIndex]);
  }, [selectedItem, filteredItems]);

  const handleNextImage = useCallback(() => {
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex(
      (img) => img._id === selectedItem._id,
    );
    const nextIndex =
      currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0;
    setSelectedItem(filteredItems[nextIndex]);
  }, [selectedItem, filteredItems]);

  return (
    <div
      className="min-h-screen bg-[var(--bg-primary)]"
      data-testid="gallery-page"
    >
      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-white/5 pb-16 pt-32">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 top-40 h-72 w-72 rounded-full bg-[var(--primary)]/5 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-amber-500/5 blur-3xl" />
          <div className="absolute right-20 top-32 h-px w-32 bg-gradient-to-r from-transparent via-[var(--primary)]/30 to-transparent" />
          <div className="absolute left-1/4 top-1/2 h-20 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        </div>

        <div className="container-content relative">
          {/* Breadcrumb */}
          <m.nav
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mb-8 flex items-center gap-2 text-sm text-[var(--text-muted)]"
            aria-label="Breadcrumb"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[var(--text-secondary)]"
            >
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="text-[var(--text-secondary)]" aria-current="page">
              Gallery
            </span>
          </m.nav>

          {/* Title */}
          <m.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="max-w-3xl"
          >
            <div className="mb-4 flex items-center gap-3">
              <Grid3X3
                className="h-6 w-6 text-[var(--primary)]"
                aria-hidden="true"
              />
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--primary)]">
                Visual Archive
              </span>
            </div>
            <h1 className="mb-6 font-serif text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              Photo{" "}
              <span className="bg-gradient-to-r from-[var(--primary)] to-amber-400 bg-clip-text text-transparent">
                Gallery
              </span>
            </h1>
            <p className="text-lg text-[var(--text-secondary)] md:text-xl">
              A curated collection of portraits, performances, and
              behind-the-scenes moments captured throughout the creative
              journey.
            </p>
          </m.div>

          {/* Stats */}
          <m.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mt-10 flex flex-wrap gap-8"
          >
            <div>
              <div className="font-serif text-3xl font-bold text-white">
                {items.length}
              </div>
              <div className="text-sm text-[var(--text-muted)]">Images</div>
            </div>
            <div>
              <div className="font-serif text-3xl font-bold text-white">
                {categories.length}
              </div>
              <div className="text-sm text-[var(--text-muted)]">
                Collections
              </div>
            </div>
          </m.div>
        </div>
      </section>

      {/* Gallery section - Edge-to-edge on mobile */}
      <section className="section-spacing">
        {/* Category filters - contained */}
        <div className="container-content">
          <m.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mb-6 sm:mb-10"
          >
            {/* Horizontally scrollable filter pills on mobile */}
            <div className="filter-pills-container -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="filter-pills flex gap-2 sm:flex-wrap">
                {categoryOptions.map((category) => {
                  const isActive = activeCategory === category.id;

                  return (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryChange(category.id)}
                      className={`relative min-h-[36px] whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium transition-all duration-200 min-[400px]:min-h-[44px] min-[400px]:px-3.5 min-[400px]:py-2 min-[400px]:text-sm ${
                        isActive
                          ? "bg-[var(--primary)] text-black"
                          : "border border-white/20 bg-transparent text-[var(--text-secondary)] md:hover:border-white/40 md:hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {category.title}
                      <span
                        className={`ml-2 rounded-full px-1.5 py-0.5 text-xs ${
                          isActive
                            ? "bg-black/20 text-black"
                            : "bg-white/10 text-[var(--text-muted)]"
                        }`}
                      >
                        {category.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </m.div>
        </div>

        {/* Masonry grid - Edge-to-edge on mobile, contained on larger screens */}
        <div className="px-0 sm:container-content">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <m.div
                key="loading"
                variants={galleryFade}
                initial="enter"
                animate="center"
                exit="exit"
                className="grid grid-cols-2 gap-0.5 sm:columns-2 sm:gap-4 sm:block lg:columns-3 xl:columns-4"
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="sm:mb-4 sm:break-inside-avoid">
                    <ImageSkeleton />
                  </div>
                ))}
              </m.div>
            ) : (
              <m.div
                key={activeCategory}
                variants={galleryFade}
                initial="enter"
                animate="center"
                exit="exit"
                className="grid grid-cols-2 gap-0.5 sm:columns-2 sm:gap-4 sm:block lg:columns-3 xl:columns-4"
                role="list"
                aria-label="Gallery images"
                data-testid="gallery-grid"
              >
                {displayedItems.map((item, index) => (
                  <div
                    key={item._id}
                    className="sm:mb-4 sm:break-inside-avoid"
                    role="listitem"
                  >
                    <GalleryCard
                      item={item}
                      index={index}
                      onClick={() => handleImageClick(item)}
                      tabIndex={0}
                    />
                  </div>
                ))}
              </m.div>
            )}
          </AnimatePresence>

          {/* Load More Button */}
          {hasMore && !isLoading && (
            <m.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="mt-8 flex justify-center sm:mt-12"
            >
              <Button variant="outline" onClick={handleLoadMore}>
                Load More ({remainingCount} remaining)
              </Button>
            </m.div>
          )}
        </div>

        {/* Empty state */}
        <div className="container-content">
          {filteredItems.length === 0 && !isLoading && (
            <m.div
              variants={galleryFade}
              initial="enter"
              animate="center"
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="mb-4 rounded-full bg-surface p-6">
                <Camera className="h-8 w-8 text-[var(--text-muted)]" />
              </div>
              <h3 className="mb-2 font-serif text-xl text-[var(--text-secondary)]">
                No images found
              </h3>
              <p className="text-[var(--text-muted)]">
                {items.length === 0
                  ? "Add images in Sanity Studio to populate the gallery."
                  : "No images in this category."}
              </p>
            </m.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <Lightbox
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
            onPrev={handlePrevImage}
            onNext={handleNextImage}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Memoize the component to prevent unnecessary re-renders
const GalleryClient = memo(GalleryClientInner);
export default GalleryClient;
