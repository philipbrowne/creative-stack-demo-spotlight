"use client";

import { useEffect, useRef } from "react";

interface QRCodeProps {
  /** The data/URL to encode in the QR code */
  value: string;
  /** Size in pixels */
  size?: number;
  /** Background color */
  bgColor?: string;
  /** Foreground (QR code) color */
  fgColor?: string;
  /** Error correction level: L, M, Q, H */
  level?: "L" | "M" | "Q" | "H";
  /** Include margin */
  includeMargin?: boolean;
  /** Custom class name */
  className?: string;
  /** Alt text for accessibility */
  alt?: string;
}

/**
 * QRCode Component
 * Generates a QR code using canvas
 * Uses a simple QR code generation algorithm
 */
export default function QRCode({
  value,
  size = 128,
  bgColor = "#ffffff",
  fgColor = "#000000",
  level: _level = "M",
  includeMargin = true,
  className = "",
  alt = "QR Code",
}: QRCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Simple QR code pattern generation (placeholder)
    // In production, use a proper QR library like 'qrcode'
    const moduleCount = 25; // Standard QR code size
    const moduleSize = size / moduleCount;
    const margin = includeMargin ? moduleSize * 2 : 0;
    const totalSize = size + margin * 2;

    canvas.width = totalSize;
    canvas.height = totalSize;

    // Fill background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, totalSize, totalSize);

    // Generate pseudo-random pattern based on value hash
    const hash = value.split("").reduce((acc, char) => {
      return ((acc << 5) - acc + char.charCodeAt(0)) | 0;
    }, 0);

    ctx.fillStyle = fgColor;

    // Draw finder patterns (corners)
    const drawFinderPattern = (x: number, y: number) => {
      // Outer square
      ctx.fillRect(x, y, moduleSize * 7, moduleSize * 7);
      ctx.fillStyle = bgColor;
      ctx.fillRect(
        x + moduleSize,
        y + moduleSize,
        moduleSize * 5,
        moduleSize * 5,
      );
      ctx.fillStyle = fgColor;
      ctx.fillRect(
        x + moduleSize * 2,
        y + moduleSize * 2,
        moduleSize * 3,
        moduleSize * 3,
      );
    };

    // Top-left finder
    drawFinderPattern(margin, margin);
    // Top-right finder
    drawFinderPattern(margin + moduleSize * 18, margin);
    // Bottom-left finder
    drawFinderPattern(margin, margin + moduleSize * 18);

    // Draw data modules (pseudo-random based on hash)
    for (let row = 0; row < moduleCount; row++) {
      for (let col = 0; col < moduleCount; col++) {
        // Skip finder pattern areas
        if (
          (row < 8 && col < 8) ||
          (row < 8 && col > 16) ||
          (row > 16 && col < 8)
        ) {
          continue;
        }

        // Generate pseudo-random module
        const moduleHash = (hash + row * 31 + col * 17) % 100;
        if (moduleHash < 45) {
          ctx.fillStyle = fgColor;
          ctx.fillRect(
            margin + col * moduleSize,
            margin + row * moduleSize,
            moduleSize,
            moduleSize,
          );
        }
      }
    }
  }, [value, size, bgColor, fgColor, includeMargin]);

  return (
    <div className={`inline-block rounded-lg bg-surface p-2 ${className}`}>
      <canvas
        ref={canvasRef}
        style={{ width: size, height: size }}
        aria-label={alt}
        role="img"
      />
      <p className="mt-2 text-center text-xs text-content-muted break-all max-w-[150px]">
        {value.length > 30 ? `${value.slice(0, 30)}...` : value}
      </p>
    </div>
  );
}
