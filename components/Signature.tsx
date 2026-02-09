"use client";

import Image from "next/image";

export interface SignatureProps {
  /** Path to signature image (SVG recommended) */
  src?: string;
  /** Alternative text name for the signature */
  name?: string;
  /** Width of the signature */
  width?: number;
  /** Height of the signature */
  height?: number;
  /** Color for text fallback */
  color?: string;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Signature Component
 * Displays a handwritten signature image or styled text fallback
 *
 * PLACEHOLDER: Replace the default signature with your own:
 * 1. Add your signature image to /public/images/signature.svg (or .png)
 * 2. Pass the src prop: <Signature src="/images/signature.svg" />
 *
 * For best results, use an SVG signature with transparent background
 */
export default function Signature({
  src,
  name = "Your Name",
  width = 200,
  height = 80,
  color,
  className = "",
}: SignatureProps) {
  // If a signature image is provided, use it
  if (src) {
    return (
      <div className={`inline-block ${className}`}>
        <Image
          src={src}
          alt={`${name}'s signature`}
          width={width}
          height={height}
          className="opacity-80 invert dark:invert-0"
          style={{ filter: color ? `drop-shadow(0 0 0 ${color})` : undefined }}
        />
      </div>
    );
  }

  // Text fallback with handwriting-style font
  return (
    <div
      className={`inline-block ${className}`}
      style={{ color: color || "var(--primary)" }}
    >
      <span
        className="font-serif text-3xl italic opacity-80"
        style={{
          fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
        }}
      >
        {name}
      </span>
    </div>
  );
}

/**
 * Signature with date line (for letters/documents)
 */
export function SignatureWithDate({
  src,
  name,
  date,
  className = "",
}: SignatureProps & { date?: string }) {
  return (
    <div className={`space-y-2 ${className}`}>
      <Signature src={src} name={name} />
      {date && <p className="text-sm text-content-muted">{date}</p>}
    </div>
  );
}
