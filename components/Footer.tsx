"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/SocialLinks";
import { ThemeSwatches } from "@/components/ThemeSwitcher";

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();
  const isDev = process.env.NODE_ENV === "development";

  // Hide footer on contact page since BigContact has similar content
  if (pathname === "/contact") {
    return null;
  }

  return (
    <footer
      data-testid="footer"
      className="relative z-50 mt-auto border-t border-stroke bg-surface-secondary px-content-sm pb-safe sm:px-content-md md:px-content-lg"
    >
      <div className="mx-auto max-w-5xl py-section-sm">
        <div className="flex flex-col items-center gap-content-md md:gap-content-lg">
          {/* Brand */}
          <Link
            href="/"
            className="focus-ring rounded-sm font-serif text-xl font-bold tracking-tight transition-opacity hover:opacity-80"
            aria-label={`${siteConfig.name} - Go to homepage`}
          >
            <span className="text-content">
              {siteConfig.name.split(" ")[0]}
            </span>{" "}
            <span className="text-[var(--primary)]">
              {siteConfig.name.split(" ").slice(1).join(" ")}
            </span>
          </Link>

          {/* Social icons with h-12 w-12 circles */}
          <SocialLinks iconClassName="h-12 w-12" />

          {/* Theme swatches - dev only */}
          {isDev && (
            <div className="flex flex-col items-center gap-content-xs">
              <span className="text-xs uppercase tracking-wider text-content-muted">
                Theme
              </span>
              <ThemeSwatches />
            </div>
          )}

          {/* Built with badges - Next.js & Sanity */}
          <div className="flex items-center gap-content-sm">
            <span className="text-xs uppercase tracking-wider text-content-muted">
              Built with
            </span>
            <div className="flex items-center gap-content-xs">
              {/* Next.js */}
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring rounded-sm text-content-muted transition-colors hover:text-content"
                title="Next.js"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.251 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.572 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z" />
                </svg>
              </a>
              {/* Sanity */}
              <a
                href="https://sanity.io"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring rounded-sm text-content-muted transition-colors hover:text-[#f03e2f]"
                title="Sanity"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M7.394 4.398c0 2.01 1.189 3.215 3.592 3.959l2.455.744c2.221.69 3.559 1.964 3.559 4.181 0 .234-.02.461-.054.681V7.606c-.006-1.752-1.102-3.2-3.543-3.96l-2.066-.61C9.052 2.332 7.394.994 7.394.994v3.404zm9.208 8.395c0-1.884-1.075-3.13-3.505-3.874l-2.48-.758C8.454 7.52 7.138 6.37 7.01 4.398v6.35c0 1.783 1.102 3.18 3.518 3.925l2.065.607c2.285.702 3.943 2.073 4.009 4.046v-6.533z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Separator line */}
          <div className="w-content-xl border-t border-stroke" />

          {/* Copyright - centered with reduced opacity */}
          <p className="text-center text-xs tabular-nums text-content-muted/50">
            &copy; {currentYear} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
