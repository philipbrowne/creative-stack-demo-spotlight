import Image from "next/image";

export interface HeadshotProps {
  src: string;
  alt: string;
  caption?: string;
  blurDataURL?: string;
  priority?: boolean;
  className?: string;
  /**
   * Show decorative gold border frame offset behind image
   */
  showFrame?: boolean;
}

/**
 * Headshot component with 3:4 aspect ratio
 * Matches web-portfolio styling with optional gold frame
 */
export default function Headshot({
  src,
  alt,
  caption,
  blurDataURL,
  priority = false,
  className = "",
  showFrame = false,
}: HeadshotProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Gold border offset frame - positioned behind and offset */}
      {showFrame && (
        <div
          className="absolute bottom-[-8px] left-2 right-[-8px] top-2 rounded-2xl border border-[var(--primary)]"
          aria-hidden="true"
        />
      )}

      {/* Image wrapper with 3:4 aspect ratio */}
      <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-stroke-subtle bg-surface-secondary shadow-2xl shadow-black/50">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover transition-all duration-500 [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0"
            priority={priority}
            placeholder={blurDataURL ? "blur" : "empty"}
            blurDataURL={blurDataURL}
            sizes="(max-width: 768px) 70vw, (max-width: 1200px) 40vw, 30vw"
            draggable={false}
          />
        ) : (
          /* Empty state placeholder */
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-stroke-subtle">
                <svg
                  className="h-10 w-10 text-content-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                  />
                </svg>
              </div>
              <p className="text-sm text-content-muted">Headshot</p>
            </div>
          </div>
        )}
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-stroke-subtle" />
      </div>

      {/* Optional caption */}
      {caption && (
        <p className="mt-3 text-center text-sm text-content-muted">{caption}</p>
      )}
    </div>
  );
}
