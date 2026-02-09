import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { client, urlFor, isSanityConfigured } from "@/sanity/client";
import PhotoGrid from "@/components/PhotoGrid";
import BioTabs from "@/components/BioTabs";
import PressLogos from "@/components/PressLogos";
import PressKit from "@/components/PressKit";

export const metadata: Metadata = {
  title: `Media Kit | ${siteConfig.name}`,
  description: `Press resources, high-resolution photos, and downloadable assets for ${siteConfig.name}.`,
  alternates: {
    canonical: `${siteConfig.url}/media-kit`,
  },
};

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

// Sanity queries
const mediaKitQuery = `*[_type == "mediaKit" && !isArchived] | order(sortOrder asc) {
  _id,
  title,
  "slug": slug.current,
  category,
  "file": file.asset->url,
  "thumbnail": thumbnail.asset->url,
  "thumbnailAlt": thumbnail.alt,
  description,
  featured,
  sortOrder
}`;

const siteSettingsQuery = `*[_type == "siteSettings"][0] {
  mediaKitBios,
  mediaKitPhotos,
  mediaKitLogos,
  reelUrl,
  reelThumbnail,
  oneSheetFile,
  managementContact
}`;

interface SanityMediaKitItem {
  _id: string;
  title: string;
  slug: string;
  category:
    | "headshot"
    | "logo"
    | "bio"
    | "press-release"
    | "rider"
    | "one-sheet";
  file: string;
  thumbnail?: string;
  thumbnailAlt?: string;
  description?: string;
  featured?: boolean;
  sortOrder?: number;
}

interface SanitySettings {
  mediaKitBios?: {
    short?: string;
    medium?: string;
    long?: string;
  };
  mediaKitPhotos?: Array<{
    _key: string;
    title?: string;
    credit?: string;
    image: { asset: { _ref: string } };
    downloadFile?: { asset: { _ref: string } };
  }>;
  mediaKitLogos?: Array<{
    _key: string;
    name: string;
    logo: { asset: { _ref: string } };
    url?: string;
  }>;
  reelUrl?: string;
  reelThumbnail?: { asset: { _ref: string } };
  oneSheetFile?: { asset: { _ref: string; url?: string } };
  managementContact?: {
    name: string;
    company?: string;
    email: string;
    phone?: string;
  };
}

async function getMediaKitData() {
  if (!isSanityConfigured()) {
    return { assets: [], settings: null };
  }

  try {
    const [assets, settings] = await Promise.all([
      client.fetch<SanityMediaKitItem[]>(mediaKitQuery),
      client.fetch<SanitySettings>(siteSettingsQuery),
    ]);
    return { assets: assets || [], settings };
  } catch (error) {
    console.error("Error fetching media kit:", error);
    return { assets: [], settings: null };
  }
}

// Placeholder data for preview
const placeholderBios = [
  {
    id: "short",
    label: "Short",
    wordCount: 50,
    content:
      "A versatile creative professional with expertise spanning performance, music, and the arts. Known for captivating audiences and bringing unique perspectives to every project.",
  },
  {
    id: "medium",
    label: "Medium",
    wordCount: 150,
    content:
      "A versatile creative professional with expertise spanning performance, music, and the arts. Known for captivating audiences and bringing unique perspectives to every project.\n\nWith years of experience in the industry, they have collaborated with leading directors, producers, and fellow artists to create memorable work that resonates with audiences worldwide. Their dedication to craft and continuous growth has established them as a respected voice in their field.",
  },
  {
    id: "long",
    label: "Long",
    wordCount: 300,
    content:
      "A versatile creative professional with expertise spanning performance, music, and the arts. Known for captivating audiences and bringing unique perspectives to every project.\n\nWith years of experience in the industry, they have collaborated with leading directors, producers, and fellow artists to create memorable work that resonates with audiences worldwide. Their dedication to craft and continuous growth has established them as a respected voice in their field.\n\nTheir journey began with formal training at prestigious institutions, followed by professional engagements that have taken them across the country and beyond. From intimate venues to grand stages, they bring the same level of commitment and artistry to every performance.\n\nBeyond performance, they are passionate about education and mentorship, working with emerging artists to help them develop their skills and find their unique voice. This commitment to the next generation reflects their belief in the transformative power of the arts.",
  },
];

const placeholderPhotos = [
  {
    id: "1",
    src: "/images/placeholder-headshot-1.jpg",
    alt: "Professional headshot",
    title: "Headshot - Color",
    downloadUrl: "/images/placeholder-headshot-1.jpg",
    credit: "Photographer Name",
  },
  {
    id: "2",
    src: "/images/placeholder-headshot-2.jpg",
    alt: "Professional headshot - black and white",
    title: "Headshot - B&W",
    downloadUrl: "/images/placeholder-headshot-2.jpg",
    credit: "Photographer Name",
  },
  {
    id: "3",
    src: "/images/placeholder-performance.jpg",
    alt: "Performance shot",
    title: "Performance Shot",
    downloadUrl: "/images/placeholder-performance.jpg",
    credit: "Photographer Name",
  },
];

const placeholderAssets = [
  {
    id: "1",
    title: "High-Resolution Headshot",
    category: "headshot" as const,
    description: "Professional headshot, 300dpi, suitable for print",
    downloadUrl: "/images/placeholder-headshot-1.jpg",
    fileSize: "2.4 MB",
    fileType: "jpg",
  },
  {
    id: "2",
    title: "Short Bio",
    category: "bio" as const,
    description: "50-word biography for program notes",
    downloadUrl: "/bio-short.txt",
    fileSize: "1 KB",
    fileType: "txt",
  },
];

export default async function MediaKitPage() {
  const { assets, settings } = await getMediaKitData();

  // Transform Sanity data or use placeholders
  const bios = settings?.mediaKitBios
    ? ([
        settings.mediaKitBios.short && {
          id: "short",
          label: "Short",
          wordCount: settings.mediaKitBios.short.split(/\s+/).length,
          content: settings.mediaKitBios.short,
        },
        settings.mediaKitBios.medium && {
          id: "medium",
          label: "Medium",
          wordCount: settings.mediaKitBios.medium.split(/\s+/).length,
          content: settings.mediaKitBios.medium,
        },
        settings.mediaKitBios.long && {
          id: "long",
          label: "Long",
          wordCount: settings.mediaKitBios.long.split(/\s+/).length,
          content: settings.mediaKitBios.long,
        },
      ].filter(Boolean) as typeof placeholderBios)
    : placeholderBios;

  const photos =
    settings?.mediaKitPhotos?.map((photo) => ({
      id: photo._key,
      src: urlFor(photo.image).width(800).height(800).url(),
      alt: photo.title || "Photo",
      title: photo.title,
      downloadUrl: photo.downloadFile
        ? urlFor(photo.downloadFile).url()
        : urlFor(photo.image).url(),
      credit: photo.credit,
    })) || placeholderPhotos;

  const pressLogos =
    settings?.mediaKitLogos?.map((logo) => ({
      id: logo._key,
      name: logo.name,
      logo: urlFor(logo.logo).width(200).height(80).url(),
      url: logo.url,
    })) || [];

  const pressKitAssets =
    assets.length > 0
      ? assets.map((item) => ({
          id: item._id,
          title: item.title,
          category: item.category,
          description: item.description,
          thumbnail: item.thumbnail,
          downloadUrl: item.file,
          fileType: item.file?.split(".").pop()?.split("?")[0],
        }))
      : placeholderAssets;

  const oneSheetUrl = settings?.oneSheetFile
    ? urlFor(settings.oneSheetFile).url()
    : undefined;

  return (
    <>
      {/* Hero Section */}
      <section className="section-spacing border-b border-white/5">
        <div className="container-content">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              For Press & Media
            </p>
            <h1 className="mb-6 font-serif text-white">Media Kit</h1>
            <p className="text-xl text-zinc-300">
              High-resolution photos, bios, and press materials for media use.
            </p>
          </div>
        </div>
      </section>

      {/* Photo Grid Section */}
      <section className="section-spacing">
        <div className="container-content">
          <h2 className="mb-8 font-serif text-2xl text-white">Photos</h2>
          <PhotoGrid
            photos={photos}
            columns={3}
            showDownloadOverlay={true}
            showCredits={true}
          />

          {/* Photo Credit Warning */}
          <div className="mt-6 rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
            <p className="text-xs text-amber-400">
              <span className="font-semibold">Photo Credit Required:</span> All
              photos must be credited to the photographer when used in
              publications or online.
            </p>
          </div>
        </div>
      </section>

      {/* Bio Tabs Section */}
      <section className="section-spacing border-t border-white/5">
        <div className="container-content">
          <h2 className="mb-8 font-serif text-2xl text-white">Biography</h2>
          <BioTabs bios={bios} showWordCount={true} showCopyButton={true} />
        </div>
      </section>

      {/* Reel Section */}
      {settings?.reelUrl && (
        <section className="section-spacing border-t border-white/5">
          <div className="container-content">
            <h2 className="mb-8 font-serif text-2xl text-white">Reel</h2>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
              {settings.reelUrl.includes("youtube") ||
              settings.reelUrl.includes("youtu.be") ? (
                <iframe
                  src={settings.reelUrl
                    .replace("watch?v=", "embed/")
                    .replace("youtu.be/", "youtube.com/embed/")}
                  title="Reel"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : settings.reelUrl.includes("vimeo") ? (
                <iframe
                  src={settings.reelUrl.replace(
                    "vimeo.com/",
                    "player.vimeo.com/video/",
                  )}
                  title="Reel"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <video
                  src={settings.reelUrl}
                  controls
                  className="absolute inset-0 h-full w-full object-cover"
                  poster={
                    settings.reelThumbnail
                      ? urlFor(settings.reelThumbnail).url()
                      : undefined
                  }
                >
                  <track
                    kind="captions"
                    srcLang="en"
                    label="English captions"
                  />
                </video>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Press Logos Section */}
      {pressLogos.length > 0 && (
        <section className="section-spacing border-t border-white/5">
          <div className="container-content">
            <PressLogos
              title="As Seen In"
              logos={pressLogos}
              columns={4}
              size="md"
            />
          </div>
        </section>
      )}

      {/* Downloads Section */}
      <section className="section-spacing border-t border-white/5">
        <div className="container-content">
          <PressKit
            assets={pressKitAssets}
            oneSheetUrl={oneSheetUrl}
            enableZipDownload={true}
            managementContact={settings?.managementContact}
          />
        </div>
      </section>

      {/* Management Contact Block */}
      {settings?.managementContact && (
        <section className="section-spacing border-t border-white/5">
          <div className="container-content">
            <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-zinc-900/30 p-8 text-center">
              <h2 className="mb-2 font-serif text-xl text-white">
                Booking & Inquiries
              </h2>
              <p className="mb-6 text-sm text-zinc-400">
                For bookings, press inquiries, and all professional matters,
                please contact:
              </p>
              <div className="space-y-2">
                <p className="font-medium text-white">
                  {settings.managementContact.name}
                </p>
                {settings.managementContact.company && (
                  <p className="text-zinc-400">
                    {settings.managementContact.company}
                  </p>
                )}
                <a
                  href={`mailto:${settings.managementContact.email}`}
                  className="block text-lg text-[var(--primary)] transition-colors hover:opacity-80"
                >
                  {settings.managementContact.email}
                </a>
                {settings.managementContact.phone && (
                  <a
                    href={`tel:${settings.managementContact.phone.replace(/\D/g, "")}`}
                    className="block text-zinc-400 transition-colors hover:text-white"
                  >
                    {settings.managementContact.phone}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section-spacing border-t border-white/5">
        <div className="container-content">
          <div className="rounded-2xl border border-white/5 bg-zinc-900/30 px-8 py-12 text-center">
            <h2 className="mb-4 font-serif text-2xl text-white">
              Need Something Else?
            </h2>
            <p className="mx-auto mb-6 max-w-lg text-zinc-400">
              Can&apos;t find what you&apos;re looking for? Contact us for
              custom materials, interview requests, or additional assets.
            </p>
            <a
              href={`mailto:${siteConfig.links.email}?subject=${encodeURIComponent("Media Kit Request")}`}
              className="btn-primary"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
