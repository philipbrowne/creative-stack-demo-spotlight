// Static map component - uses div with gradient instead of Image for performance

interface MapProps {
  /** Location name for alt text and label */
  location: string;
  /** Optional address to display */
  address?: string;
  /** Latitude for the map center */
  latitude?: number;
  /** Longitude for the map center */
  longitude?: number;
  /** Zoom level (1-20) */
  zoom?: number;
  /** Map width */
  width?: number;
  /** Map height */
  height?: number;
  /** Custom class name */
  className?: string;
  /** Show location pin overlay */
  showPin?: boolean;
  /** Link to open in Google Maps */
  linkToMaps?: boolean;
}

/**
 * Map Component
 * Displays a static map image with optional location pin
 * Uses a placeholder dark map style for performance
 */
export default function Map({
  location,
  address,
  latitude: _latitude = 40.7128,
  longitude: _longitude = -74.006,
  zoom: _zoom = 14,
  width = 600,
  height = 300,
  className = "",
  showPin = true,
  linkToMaps = true,
}: MapProps) {
  // Generate Google Maps link
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address || location,
  )}`;

  // Static map placeholder (dark themed)
  // In production, you'd use a real static map API
  const mapContent = (
    <div
      className={`relative overflow-hidden rounded-xl ${className}`}
      style={{ width: "100%", maxWidth: width, height }}
    >
      {/* Dark map background with grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "#1a1a1a",
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Subtle radial gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      {/* Location Pin */}
      {showPin && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
          <div className="relative">
            {/* Pin shadow */}
            <div className="absolute -bottom-1 left-1/2 h-2 w-4 -translate-x-1/2 rounded-full bg-black/30 blur-sm" />
            {/* Pin icon */}
            <svg
              className="h-10 w-10 drop-shadow-lg"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                fill="var(--primary)"
              />
              <circle cx="12" cy="9" r="2.5" fill="#000" opacity="0.3" />
            </svg>
          </div>
        </div>
      )}

      {/* Location Label */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <p className="font-medium text-content">{location}</p>
        {address && (
          <p className="mt-0.5 text-sm text-content-secondary">{address}</p>
        )}
      </div>

      {/* Border overlay */}
      <div className="absolute inset-0 rounded-xl border border-stroke-subtle" />
    </div>
  );

  if (linkToMaps) {
    return (
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block transition-transform hover:scale-[1.02]"
        aria-label={`Open ${location} in Google Maps`}
      >
        {mapContent}
      </a>
    );
  }

  return mapContent;
}
