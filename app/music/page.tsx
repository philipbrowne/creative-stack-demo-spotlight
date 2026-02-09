import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Music",
  description: `Explore the musical work of ${siteConfig.name}. Discography, recordings, and featured performances.`,
  alternates: {
    canonical: `${siteConfig.url}/music`,
  },
};

// Discography configuration - replace with CMS data
const discography = [
  {
    id: "album-1",
    title: "Album Title",
    artist: siteConfig.name,
    releaseYear: 2024,
    coverImage: "/images/album-cover-placeholder.jpg",
    description: "Description of the album and its musical themes.",
    tracks: [
      { title: "Track 1", duration: "4:32" },
      { title: "Track 2", duration: "3:45" },
      { title: "Track 3", duration: "5:12" },
    ],
    links: {
      spotify: "#",
      apple: "#",
      bandcamp: "#",
    },
    featured: true,
  },
  {
    id: "album-2",
    title: "Second Album",
    artist: siteConfig.name,
    releaseYear: 2022,
    coverImage: "/images/album-cover-placeholder.jpg",
    description: "Another album description.",
    tracks: [
      { title: "Track 1", duration: "3:21" },
      { title: "Track 2", duration: "4:56" },
    ],
    links: {
      spotify: "#",
      apple: "#",
    },
    featured: false,
  },
];

const streamingPlatforms = [
  {
    name: "Spotify",
    url: "#",
    icon: (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
  {
    name: "Apple Music",
    url: "#",
    icon: (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.401-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.042-1.785-.384-2.16-1.257a1.956 1.956 0 01-.188-1.006c.06-.722.495-1.277 1.14-1.59.375-.183.78-.29 1.193-.36.447-.076.9-.136 1.35-.2.205-.03.388-.093.518-.278.062-.09.076-.192.075-.29-.005-.942-.005-1.885-.002-2.828V7.466c0-.083-.013-.169-.051-.243-.056-.107-.15-.173-.264-.187-.115-.015-.23-.01-.345.004-.457.048-.912.107-1.368.16a1171.77 1171.77 0 01-5.028.594 1.13 1.13 0 00-.148.022c-.283.065-.372.165-.38.46-.002.043-.002.086-.002.13-.006 2.654-.013 5.308-.016 7.962-.001.44-.03.878-.163 1.3-.267.844-.78 1.424-1.627 1.68-.333.1-.675.15-1.022.18-.8.067-1.553-.103-2.17-.654-.498-.444-.706-1.022-.671-1.68.036-.683.364-1.224.9-1.635.348-.267.742-.436 1.163-.538.5-.12 1.008-.19 1.514-.27.21-.034.4-.1.514-.289.05-.083.066-.176.066-.27V5.286c0-.08.008-.16.027-.238.056-.221.18-.343.403-.38.252-.041.505-.07.758-.103l3.148-.387c1.037-.127 2.074-.253 3.11-.38.173-.02.347-.035.521-.047.225-.015.403.076.488.292.035.09.047.186.047.283l.002 5.81z" />
      </svg>
    ),
  },
  {
    name: "YouTube Music",
    url: "#",
    icon: (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path
          fillRule="evenodd"
          d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: "Bandcamp",
    url: "#",
    icon: (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M0 18.75l7.437-13.5H24l-7.438 13.5H0z" />
      </svg>
    ),
  },
];

export default function MusicPage() {
  const featuredAlbum = discography.find((a) => a.featured);

  return (
    <>
      {/* Hero Section */}
      <section className="section-spacing border-b border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-content-muted">
              Music & Recordings
            </p>
            <h1 className="mb-6 font-serif text-content">Listen</h1>
            <p className="text-xl text-content-secondary">
              Explore recordings, albums, and featured performances.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Album */}
      {featuredAlbum && (
        <section className="section-spacing">
          <div className="container-content">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              {/* Album Cover */}
              <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl border border-stroke shadow-2xl lg:mx-0">
                <Image
                  src={featuredAlbum.coverImage}
                  alt={`Album cover for ${featuredAlbum.title} by ${featuredAlbum.artist}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                {/* Vinyl Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/30" />
              </div>

              {/* Album Info */}
              <div className="text-center lg:text-left">
                <span className="mb-2 inline-block text-sm font-medium text-[var(--primary)]">
                  Featured Release
                </span>
                <h2 className="mb-2 font-serif text-3xl text-content md:text-4xl">
                  {featuredAlbum.title}
                </h2>
                <p className="mb-4 text-lg text-content-secondary">
                  {featuredAlbum.artist} • {featuredAlbum.releaseYear}
                </p>
                <p className="mb-6 text-content-secondary">
                  {featuredAlbum.description}
                </p>

                {/* Track List */}
                <div className="mb-6 rounded-xl border border-stroke-subtle bg-surface-secondary/50 p-4">
                  <h3 className="mb-3 text-sm font-medium text-content-secondary">
                    Track List
                  </h3>
                  <ul className="space-y-2">
                    {featuredAlbum.tracks.map((track, index) => (
                      <li
                        key={index}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-content">
                          <span className="mr-3 text-content-muted">
                            {index + 1}.
                          </span>
                          {track.title}
                        </span>
                        <span className="font-mono text-content-muted">
                          {track.duration}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Streaming Links */}
                <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                  {featuredAlbum.links.spotify && (
                    <a
                      href={featuredAlbum.links.spotify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1DB954] px-5 py-2 text-sm font-medium text-black transition-transform hover:scale-105"
                    >
                      {streamingPlatforms[0].icon}
                      Play on Spotify
                    </a>
                  )}
                  {featuredAlbum.links.apple && (
                    <a
                      href={featuredAlbum.links.apple}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-stroke px-5 py-2 text-sm font-medium text-content transition-colors hover:bg-surface-tertiary"
                    >
                      {streamingPlatforms[1].icon}
                      Apple Music
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Discography Section */}
      <section className="section-spacing border-t border-stroke-subtle">
        <div className="container-content">
          <h2 className="mb-10 text-center font-serif text-3xl text-content">
            Discography
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {discography.map((album) => (
              <article
                key={album.id}
                className="group overflow-hidden rounded-xl border border-stroke-subtle bg-surface-secondary/50 transition-all duration-300 hover:border-stroke"
              >
                {/* Cover */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={album.coverImage}
                    alt={`Album cover for ${album.title}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <button className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)] text-black">
                      <svg
                        className="ml-1 h-6 w-6"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-medium text-content">{album.title}</h3>
                  <p className="text-sm text-content-secondary">
                    {album.releaseYear}
                  </p>
                  <div className="mt-3 flex gap-2">
                    {album.links.spotify && (
                      <a
                        href={album.links.spotify}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-secondary/30 text-content-secondary transition-colors hover:bg-surface-tertiary hover:text-content"
                        aria-label={`Listen to ${album.title} on Spotify`}
                      >
                        {streamingPlatforms[0].icon}
                      </a>
                    )}
                    {album.links.apple && (
                      <a
                        href={album.links.apple}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-secondary/30 text-content-secondary transition-colors hover:bg-surface-tertiary hover:text-content"
                        aria-label={`Listen to ${album.title} on Apple Music`}
                      >
                        {streamingPlatforms[1].icon}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Streaming Platforms */}
      <section className="section-spacing border-t border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 font-serif text-2xl text-content">
              Stream Everywhere
            </h2>
            <p className="mb-8 text-content-secondary">
              Find my music on all major streaming platforms.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {streamingPlatforms.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl border border-stroke bg-surface-secondary/30 px-5 py-3 text-content-secondary transition-all hover:border-[var(--primary)]/50 hover:bg-[var(--primary)]/10 hover:text-content"
                >
                  {platform.icon}
                  {platform.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing">
        <div className="container-content">
          <div className="rounded-2xl border border-stroke-subtle bg-surface-secondary/50 px-8 py-12 text-center md:px-16">
            <h2 className="mb-4 font-serif text-2xl text-content md:text-3xl">
              Looking for Live Performances?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-content-secondary">
              Check out the events page for upcoming concerts and performances.
            </p>
            <Link href="/events" className="btn-primary">
              View Events
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
