"use client";

import { useState } from "react";
import Image from "next/image";

interface PressKitAsset {
  id: string;
  title: string;
  category:
    | "headshot"
    | "logo"
    | "bio"
    | "press-release"
    | "rider"
    | "one-sheet";
  description?: string;
  thumbnail?: string;
  downloadUrl: string;
  fileSize?: string;
  fileType?: string;
}

interface PressKitProps {
  /** Array of downloadable assets */
  assets: PressKitAsset[];
  /** One-sheet PDF URL */
  oneSheetUrl?: string;
  /** Enable download all as ZIP */
  enableZipDownload?: boolean;
  /** Management/agent contact info */
  managementContact?: {
    name: string;
    company?: string;
    email: string;
    phone?: string;
  };
  /** Additional class names */
  className?: string;
}

const categoryIcons: Record<string, React.ReactNode> = {
  headshot: (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
      />
    </svg>
  ),
  logo: (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z"
      />
    </svg>
  ),
  bio: (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
      />
    </svg>
  ),
  "press-release": (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z"
      />
    </svg>
  ),
  rider: (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5A3.375 3.375 0 0 0 6.375 7.5H5.25m11.9-3.664A2.251 2.251 0 0 0 15 2.25h-1.5a2.251 2.251 0 0 0-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6V4.5c0-.231.035-.454.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v12c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5a9 9 0 0 0-9-9Z"
      />
    </svg>
  ),
  "one-sheet": (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
      />
    </svg>
  ),
};

const categoryLabels: Record<string, string> = {
  headshot: "Headshots",
  logo: "Logos",
  bio: "Bios",
  "press-release": "Press Releases",
  rider: "Tech Riders",
  "one-sheet": "One Sheets",
};

/**
 * PressKit Component
 * Downloadable press assets with ZIP download option
 */
export default function PressKit({
  assets,
  oneSheetUrl,
  enableZipDownload = true,
  managementContact,
  className = "",
}: PressKitProps) {
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  // Group assets by category
  const groupedAssets = assets.reduce<Record<string, PressKitAsset[]>>(
    (acc, asset) => {
      if (!acc[asset.category]) {
        acc[asset.category] = [];
      }
      acc[asset.category].push(asset);
      return acc;
    },
    {},
  );

  const handleDownloadAll = async () => {
    if (!enableZipDownload || assets.length === 0) return;

    setIsDownloadingZip(true);
    setDownloadProgress(0);

    try {
      // Dynamically import JSZip
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();

      // Download each file and add to zip
      for (let i = 0; i < assets.length; i++) {
        const asset = assets[i];
        try {
          const response = await fetch(asset.downloadUrl);
          const blob = await response.blob();

          // Get file extension from URL or default to .jpg
          const urlParts = asset.downloadUrl.split(".");
          const extension =
            urlParts[urlParts.length - 1].split("?")[0] || "jpg";

          // Create folder structure by category
          const folder = categoryLabels[asset.category] || "Other";
          const fileName = `${asset.title.replace(/[^a-z0-9]/gi, "_")}.${extension}`;

          zip.folder(folder)?.file(fileName, blob);
          setDownloadProgress(Math.round(((i + 1) / assets.length) * 100));
        } catch {
          console.error(`Failed to download: ${asset.title}`);
        }
      }

      // Generate and download ZIP
      const content = await zip.generateAsync({ type: "blob" });
      const url = window.URL.createObjectURL(content);
      const a = document.createElement("a");
      a.href = url;
      a.download = "press-kit.zip";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Failed to create ZIP:", error);
      alert(
        "Failed to create ZIP file. Please try downloading files individually.",
      );
    } finally {
      setIsDownloadingZip(false);
      setDownloadProgress(0);
    }
  };

  return (
    <div className={className}>
      {/* Header with Download All */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-serif text-2xl text-content">Press Kit</h2>
          <p className="mt-1 text-sm text-content-secondary">
            {assets.length} downloadable assets
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {/* One Sheet Button */}
          {oneSheetUrl && (
            <a
              href={oneSheetUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-5 py-2.5 text-sm font-medium text-[var(--primary)] transition-all hover:bg-[var(--primary)]/20"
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
                  d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
                />
              </svg>
              One Sheet (PDF)
            </a>
          )}

          {/* Download All ZIP */}
          {enableZipDownload && assets.length > 0 && (
            <button
              onClick={handleDownloadAll}
              disabled={isDownloadingZip}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-black transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: "var(--primary)" }}
            >
              {isDownloadingZip ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  {downloadProgress}%
                </>
              ) : (
                <>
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
                      d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0-3-3m3 3 3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
                    />
                  </svg>
                  Download All (ZIP)
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Assets Grid by Category */}
      <div className="space-y-8">
        {Object.entries(groupedAssets).map(([category, categoryAssets]) => (
          <div key={category}>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-content-muted">
              {categoryIcons[category]}
              {categoryLabels[category] || category}
            </h3>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categoryAssets.map((asset) => (
                <a
                  key={asset.id}
                  href={asset.downloadUrl}
                  download
                  className="group flex items-start gap-4 rounded-xl border border-stroke-subtle bg-surface-secondary/30 p-4 transition-all hover:border-[var(--primary)]/30 hover:bg-surface-tertiary/30"
                >
                  {/* Thumbnail */}
                  {asset.thumbnail ? (
                    <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={asset.thumbnail}
                        alt={`Thumbnail for ${asset.title}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-lg border border-stroke-subtle bg-surface-secondary text-content-muted">
                      {categoryIcons[asset.category]}
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-content group-hover:text-[var(--primary)] truncate">
                      {asset.title}
                    </h4>
                    {asset.description && (
                      <p className="mt-1 text-xs text-content-muted line-clamp-2">
                        {asset.description}
                      </p>
                    )}
                    <div className="mt-2 flex items-center gap-2 text-xs text-content-muted">
                      {asset.fileType && (
                        <span>{asset.fileType.toUpperCase()}</span>
                      )}
                      {asset.fileSize && (
                        <>
                          <span>•</span>
                          <span>{asset.fileSize}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Download Icon */}
                  <svg
                    className="h-5 w-5 flex-shrink-0 text-content-muted transition-colors group-hover:text-[var(--primary)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Management Contact */}
      {managementContact && (
        <div className="mt-12 rounded-xl border border-stroke-subtle bg-surface-secondary/30 p-6">
          <h3 className="mb-4 font-serif text-lg text-content">
            Management Contact
          </h3>
          <div className="space-y-2 text-sm">
            <p className="font-medium text-content">{managementContact.name}</p>
            {managementContact.company && (
              <p className="text-content-secondary">
                {managementContact.company}
              </p>
            )}
            <a
              href={`mailto:${managementContact.email}`}
              className="block text-[var(--primary)] hover:underline"
            >
              {managementContact.email}
            </a>
            {managementContact.phone && (
              <a
                href={`tel:${managementContact.phone.replace(/\D/g, "")}`}
                className="block text-content-secondary hover:text-content"
              >
                {managementContact.phone}
              </a>
            )}
          </div>
        </div>
      )}

      {/* Photo Credit Warning */}
      <div className="mt-8 rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
        <p className="text-xs text-amber-400">
          <span className="font-semibold">Photo Credit Required:</span> All
          photos must be credited to the photographer when used. Credit
          information is included in each download.
        </p>
      </div>
    </div>
  );
}
