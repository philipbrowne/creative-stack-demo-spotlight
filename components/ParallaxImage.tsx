"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useScroll, useTransform, useSpring } from "framer-motion";
import { useReducedMotion } from "@/lib/useAnimations";

interface ParallaxImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  placeholder?: "blur" | "empty";
  blurDataURL?: string;
  className?: string;
  containerClassName?: string;
  speed?: number;
  scale?: boolean;
  grayscaleOnHover?: boolean;
}

/**
 * Parallax Image Component
 * Creates a subtle parallax scrolling effect on images
 */
export function ParallaxImage({
  src,
  alt,
  fill = true,
  priority = false,
  placeholder = "empty",
  blurDataURL,
  className = "",
  containerClassName = "",
  speed = 0.15,
  scale = true,
  grayscaleOnHover = true,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax Y movement
  const y = useTransform(scrollYProgress, [0, 1], [-30 * speed, 30 * speed]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  // Subtle scale effect
  const scaleValue = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1.05, 1, 1.05],
  );
  const smoothScale = useSpring(scaleValue, { stiffness: 100, damping: 30 });

  if (prefersReducedMotion) {
    return (
      <div
        ref={ref}
        className={`relative overflow-hidden ${containerClassName}`}
      >
        <Image
          src={src}
          alt={alt}
          fill={fill}
          priority={priority}
          placeholder={blurDataURL ? placeholder : "empty"}
          blurDataURL={blurDataURL}
          className={`object-cover ${className}`}
        />
      </div>
    );
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${containerClassName}`}>
      <m.div
        style={{
          y: smoothY,
          scale: scale ? smoothScale : 1,
        }}
        className="h-full w-full"
      >
        <Image
          src={src}
          alt={alt}
          fill={fill}
          priority={priority}
          placeholder={blurDataURL ? placeholder : "empty"}
          blurDataURL={blurDataURL}
          className={`object-cover transition-all duration-500 ${
            grayscaleOnHover
              ? "[@media(hover:hover)]:grayscale [@media(hover:hover)]:hover:grayscale-0"
              : ""
          } ${className}`}
        />
      </m.div>
    </div>
  );
}

export default ParallaxImage;
