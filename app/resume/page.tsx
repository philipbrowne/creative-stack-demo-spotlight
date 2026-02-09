import { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import { client, isSanityConfigured } from "@/sanity/client";
import { allCreditsQuery } from "@/sanity/lib/queries";
import type { SanityCredit } from "@/sanity/lib/queries";
import ResumeGrid from "@/components/ResumeGrid";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Professional acting resume for ${siteConfig.name}. Film, television, theater, and voice over credits.`,
};

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

async function getResumeData() {
  if (!isSanityConfigured()) {
    return { credits: [] };
  }

  const credits = await client.fetch<SanityCredit[]>(allCreditsQuery);
  return { credits: credits || [] };
}

// Demo credits for when Sanity isn't configured
const demoCredits: SanityCredit[] = [
  // Film
  {
    _id: "f1",
    title: "The Last Light",
    role: "Sarah Chen",
    organization: "A24",
    year: 2024,
    category: "film",
    director: "Christopher Nolan",
    isFeatured: true,
    sortOrder: 1,
  },
  {
    _id: "f2",
    title: "Midnight Sun",
    role: "Dr. Emily Hart",
    organization: "Netflix",
    year: 2023,
    category: "film",
    director: "Denis Villeneuve",
    sortOrder: 2,
  },
  {
    _id: "f3",
    title: "The Inheritance",
    role: "Young Clara",
    organization: "Focus Features",
    year: 2022,
    category: "film",
    director: "Greta Gerwig",
    sortOrder: 3,
  },
  // Television
  {
    _id: "t1",
    title: "Chicago Fire",
    role: "Detective Maria Santos",
    organization: "NBC",
    year: 2024,
    category: "television",
    director: "Various",
    description: "Recurring, 6 episodes",
    sortOrder: 1,
  },
  {
    _id: "t2",
    title: "Mare of Easttown",
    role: "Jessica Ryan",
    organization: "HBO",
    year: 2021,
    endYear: 2022,
    category: "television",
    director: "Craig Zobel",
    description: "Series Regular",
    sortOrder: 2,
  },
  {
    _id: "t3",
    title: "The Morning Show",
    role: "Guest Anchor",
    organization: "Apple TV+",
    year: 2023,
    category: "television",
    director: "Mimi Leder",
    sortOrder: 3,
  },
  // Broadway
  {
    _id: "b1",
    title: "Hadestown",
    role: "Eurydice",
    organization: "Walter Kerr Theatre",
    year: 2022,
    endYear: 2023,
    category: "broadway",
    director: "Rachel Chavkin",
    isFeatured: true,
    sortOrder: 1,
  },
  {
    _id: "b2",
    title: "The Notebook",
    role: "Allie",
    organization: "Gerald Schoenfeld Theatre",
    year: 2024,
    category: "broadway",
    director: "Michael Greif",
    sortOrder: 2,
  },
  // Off-Broadway
  {
    _id: "ob1",
    title: "Merrily We Roll Along",
    role: "Mary Flynn",
    organization: "New York Theatre Workshop",
    year: 2021,
    category: "off-broadway",
    director: "Maria Friedman",
    sortOrder: 1,
  },
  // Theater
  {
    _id: "th1",
    title: "Romeo and Juliet",
    role: "Juliet",
    organization: "Delacorte Theater",
    year: 2020,
    category: "theater",
    director: "Kenny Leon",
    description: "Shakespeare in the Park",
    sortOrder: 1,
  },
  // Voice Over
  {
    _id: "v1",
    title: "Arcane: Season 2",
    role: "Caitlyn",
    organization: "Netflix/Riot Games",
    year: 2024,
    category: "voice-over",
    director: "Various",
    sortOrder: 1,
  },
  {
    _id: "v2",
    title: "National Geographic",
    role: "Narrator",
    organization: "Disney+",
    year: 2023,
    category: "voice-over",
    description: "Documentary Series",
    sortOrder: 2,
  },
] as SanityCredit[];

export default async function ResumePage() {
  const { credits } = await getResumeData();
  const displayCredits = credits.length > 0 ? credits : demoCredits;

  return (
    <div className="min-h-dvh">
      {/* Hero Section */}
      <section className="relative overflow-hidden pb-8 pt-32 md:pb-12 md:pt-40">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -left-48 top-0 h-[500px] w-[500px] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(var(--primary-rgb), 0.05) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="container-content relative">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--primary)]">
                Professional Resume
              </p>
              <h1 className="text-4xl font-black uppercase tracking-tight text-content md:text-5xl lg:text-6xl">
                {siteConfig.name}
              </h1>
              <p className="mt-4 text-lg text-content-secondary">
                {siteConfig.role?.join(" • ")}
              </p>
              <p className="mt-2 text-sm text-content-muted">
                {siteConfig.location}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              {siteConfig.resumeUrl && (
                <Link
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-[var(--primary)] bg-[var(--primary)] px-6 py-3 text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-transparent hover:text-[var(--primary)]"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </Link>
              )}
              {siteConfig.links.imdb && (
                <a
                  href={siteConfig.links.imdb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-stroke px-6 py-3 text-sm font-bold uppercase tracking-wider text-content transition-all hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  IMDb
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Resume Grid Section */}
      <section className="pb-section-lg pt-8">
        <div className="container-content">
          <ResumeGrid credits={displayCredits} showFilters={true} />
        </div>
      </section>
    </div>
  );
}
