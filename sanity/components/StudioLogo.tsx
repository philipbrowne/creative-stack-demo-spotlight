/**
 * Custom Studio Logo
 * Branding component for Sanity Studio navbar
 */
export function StudioLogo() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontWeight: 600,
        fontSize: "14px",
      }}
    >
      <span
        style={{
          width: "24px",
          height: "24px",
          borderRadius: "6px",
          background:
            "linear-gradient(135deg, #d4af37 0%, #f4d03f 50%, #d4af37 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "12px",
        }}
      >
        ✦
      </span>
      <span style={{ color: "#fff" }}>Creative Stack</span>
    </div>
  );
}

/**
 * Custom Studio Icon (for favicon/tab)
 */
export function StudioIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="6" fill="url(#gold-gradient)" />
      <path d="M16 8L20 14L16 12L12 14L16 8Z" fill="#000" fillOpacity="0.8" />
      <path d="M16 24L12 18L16 20L20 18L16 24Z" fill="#000" fillOpacity="0.8" />
      <defs>
        <linearGradient id="gold-gradient" x1="0" y1="0" x2="32" y2="32">
          <stop stopColor="#d4af37" />
          <stop offset="0.5" stopColor="#f4d03f" />
          <stop offset="1" stopColor="#d4af37" />
        </linearGradient>
      </defs>
    </svg>
  );
}
