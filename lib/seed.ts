/**
 * Seed Data Template
 *
 * This file provides sample content structure for creative professionals.
 * Use this as a reference when populating the site with real content.
 *
 * For Sanity CMS integration, this data can be imported as seed documents.
 * For static sites, these patterns show the expected data shapes.
 */

export interface FeaturedWork {
  id: string;
  title: string;
  category: "film" | "theater" | "music" | "commercial" | "voice";
  year: number;
  role: string;
  director?: string;
  company?: string;
  description: string;
  imageUrl?: string;
  videoUrl?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  venue: string;
  city: string;
  description: string;
  ticketUrl?: string;
  isFeatured?: boolean;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "headshot" | "production" | "bts" | "press";
  photographer?: string;
  year?: number;
}

export interface MediaItem {
  id: string;
  type: "video" | "audio" | "press";
  title: string;
  source?: string;
  url: string;
  thumbnailUrl?: string;
  date?: string;
  description?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  iconName: "mic" | "camera" | "music" | "film" | "sparkles";
}

export interface Credit {
  id: string;
  title: string;
  role: string;
  year: number;
  category: "film" | "tv" | "theater" | "commercial" | "voice" | "music";
  company?: string;
  director?: string;
}

export interface Biography {
  id: string;
  type: "short" | "medium" | "full";
  content: string[];
  imageUrl?: string;
}

// Sample seed data - replace with actual client content
export const sampleSeedData = {
  featuredWorks: [
    {
      id: "1",
      title: "Production Title",
      category: "theater" as const,
      year: 2024,
      role: "Lead Role",
      company: "Theater Company",
      director: "Director Name",
      description:
        "A brief description of the production and your involvement.",
      imageUrl: "/images/productions/show-1.jpg",
    },
    {
      id: "2",
      title: "Film Project",
      category: "film" as const,
      year: 2023,
      role: "Supporting Role",
      director: "Film Director",
      description: "Description of the film project.",
      imageUrl: "/images/productions/film-1.jpg",
    },
  ] satisfies FeaturedWork[],

  upcomingEvents: [
    {
      id: "1",
      title: "Upcoming Performance",
      date: "2026-03-15",
      endDate: "2026-03-22",
      venue: "Venue Name",
      city: "City, State",
      description: "Details about the upcoming performance.",
      ticketUrl: "https://tickets.example.com",
      isFeatured: true,
    },
  ] satisfies Event[],

  galleryImages: [
    {
      id: "1",
      src: "/images/gallery/headshot-1.jpg",
      alt: "Professional headshot",
      category: "headshot" as const,
      photographer: "Photographer Name",
      year: 2024,
    },
    {
      id: "2",
      src: "/images/gallery/production-1.jpg",
      alt: "Production still from show",
      category: "production" as const,
      photographer: "Production Photos Inc.",
      year: 2024,
    },
  ] satisfies GalleryImage[],

  mediaItems: [
    {
      id: "1",
      type: "video" as const,
      title: "Performance Reel",
      url: "https://youtube.com/watch?v=example",
      thumbnailUrl: "/images/media/reel-thumb.jpg",
      description: "A compilation of recent performances.",
    },
    {
      id: "2",
      type: "audio" as const,
      title: "Voice Demo",
      url: "/audio/voice-demo.mp3",
      description: "Voice acting demonstration.",
    },
    {
      id: "3",
      type: "press" as const,
      title: "Featured in Publication",
      source: "Arts Magazine",
      url: "https://publication.example.com/article",
      date: "2024-06-15",
    },
  ] satisfies MediaItem[],

  services: [
    {
      id: "1",
      title: "Live Performance",
      description:
        "Bringing characters to life on stage with compelling performances.",
      features: [
        "Theater productions",
        "Musical theater",
        "Concert performances",
        "Corporate events",
      ],
      iconName: "mic" as const,
    },
    {
      id: "2",
      title: "Voice Over",
      description: "Professional voice work for various media.",
      features: [
        "Commercial voice over",
        "Animation & video games",
        "Audiobook narration",
        "Documentary narration",
      ],
      iconName: "sparkles" as const,
    },
    {
      id: "3",
      title: "Private Instruction",
      description: "One-on-one coaching for aspiring performers.",
      features: [
        "Acting technique",
        "Audition preparation",
        "Voice training",
        "Career guidance",
      ],
      iconName: "music" as const,
    },
  ] satisfies Service[],

  credits: [
    {
      id: "1",
      title: "Hamilton",
      role: "Aaron Burr",
      year: 2024,
      category: "theater" as const,
      company: "Broadway National Tour",
      director: "Thomas Kail",
    },
    {
      id: "2",
      title: "Wicked",
      role: "Elphaba (Standby)",
      year: 2024,
      category: "theater" as const,
      company: "Broadway",
      director: "Joe Mantello",
    },
    {
      id: "3",
      title: "Blue Bloods",
      role: "Detective Martinez",
      year: 2023,
      category: "tv" as const,
      company: "CBS",
      director: "Various",
    },
    {
      id: "4",
      title: "Law & Order: SVU",
      role: "ADA Sarah Chen",
      year: 2023,
      category: "tv" as const,
      company: "NBC Universal",
      director: "Michael Smith",
    },
    {
      id: "5",
      title: "The Gilded Age",
      role: "Ensemble",
      year: 2022,
      category: "tv" as const,
      company: "HBO",
      director: "Michael Engler",
    },
    {
      id: "6",
      title: "A Star Is Born",
      role: "Concert Singer",
      year: 2022,
      category: "film" as const,
      company: "Warner Bros.",
      director: "Bradley Cooper",
    },
    {
      id: "7",
      title: "Les Misérables",
      role: "Éponine",
      year: 2021,
      category: "theater" as const,
      company: "Paper Mill Playhouse",
      director: "Mark Brokaw",
    },
    {
      id: "8",
      title: "Chicago",
      role: "Velma Kelly",
      year: 2021,
      category: "theater" as const,
      company: "City Center Encores!",
      director: "Walter Bobbie",
    },
    {
      id: "9",
      title: "The Marvelous Mrs. Maisel",
      role: "Nightclub Performer",
      year: 2020,
      category: "tv" as const,
      company: "Amazon Studios",
      director: "Amy Sherman-Palladino",
    },
    {
      id: "10",
      title: "West Side Story",
      role: "Anita",
      year: 2019,
      category: "theater" as const,
      company: "Guthrie Theater",
      director: "Joseph Haj",
    },
  ] satisfies Credit[],

  biographies: [
    {
      id: "short",
      type: "short" as const,
      content: [
        "A versatile performer based in the city, known for work in theater, film, and voice over.",
      ],
    },
    {
      id: "medium",
      type: "medium" as const,
      content: [
        "A versatile performer based in the city, known for work in theater, film, and voice over.",
        "Recent credits include productions at major regional theaters and independent films.",
        "Training includes programs at prestigious institutions.",
      ],
    },
    {
      id: "full",
      type: "full" as const,
      content: [
        "A versatile performer based in the city, known for work in theater, film, and voice over.",
        "Recent credits include productions at major regional theaters and independent films. Notable roles include lead characters in acclaimed productions.",
        "Training includes programs at prestigious institutions, with additional study in specialized techniques.",
        "Beyond performing, they are dedicated to mentoring emerging artists and contributing to the creative community.",
      ],
      imageUrl: "/images/bio/full-bio-image.jpg",
    },
  ] satisfies Biography[],
};

/**
 * Helper function to get biography by type
 */
export function getBiography(type: Biography["type"]): Biography | undefined {
  return sampleSeedData.biographies.find((bio) => bio.type === type);
}

/**
 * Helper function to filter credits by category
 */
export function getCreditsByCategory(category: Credit["category"]): Credit[] {
  return sampleSeedData.credits.filter(
    (credit) => credit.category === category,
  );
}

/**
 * Helper function to get featured events
 */
export function getFeaturedEvents(): Event[] {
  return sampleSeedData.upcomingEvents.filter((event) => event.isFeatured);
}
