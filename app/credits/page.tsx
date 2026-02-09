import { Metadata } from "next";
import { client, urlFor, isSanityConfigured } from "@/sanity/client";
import { allCreditsQuery, creditCategoriesQuery } from "@/sanity/lib/queries";
import type { SanityCredit, SanityImage } from "@/sanity/lib/queries";
import CreditsClient from "./CreditsClient";
import ResumeCard from "@/components/ResumeCard";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Credits & Repertoire",
  description:
    "A selection of performances spanning theater, film, TV, and more with leading organizations worldwide.",
};

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

function buildImageUrl(image: SanityImage | undefined): string | null {
  if (!image) return null;
  try {
    return urlFor(image).width(800).height(450).url();
  } catch {
    return null;
  }
}

async function getCreditsData() {
  if (!isSanityConfigured()) {
    return { credits: [], categories: [] };
  }

  const [rawCredits, categories] = await Promise.all([
    client.fetch<SanityCredit[]>(allCreditsQuery),
    client.fetch<string[]>(creditCategoriesQuery),
  ]);

  // Pre-process image URLs on server (functions can't be passed to client components)
  const credits = (rawCredits || []).map((credit) => ({
    ...credit,
    imageUrl: buildImageUrl(credit.image),
  }));

  return {
    credits,
    categories: (categories || []).filter(Boolean),
  };
}

export default async function CreditsPage() {
  const { credits, categories } = await getCreditsData();
  const hasData = credits.length > 0;

  return (
    <div className="min-h-dvh">
      {/* Hero Section */}
      <section className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-48 top-0 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-gold-500/5 via-gold-500/3 to-transparent blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full bg-gradient-to-tl from-gold-500/5 to-transparent blur-3xl" />
          {/* Decorative lines */}
          <div className="absolute left-1/4 top-32 h-px w-48 bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
          <div className="absolute right-1/3 top-48 h-px w-32 bg-gradient-to-r from-transparent via-gold-500/10 to-transparent" />
        </div>

        <div className="container-content relative">
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-gold-500">
              Professional History
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-content md:text-6xl lg:text-7xl">
              Credits & Repertoire
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-content-secondary md:text-xl">
              A selection of performances spanning theater, film, TV, and more
              with leading organizations worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Grid Section */}
      <section className="section-spacing">
        <div className="container-content">
          {hasData ? (
            <CreditsClient
              credits={credits}
              categories={categories}
              resumeUrl={siteConfig.resumeUrl}
            />
          ) : (
            <PlaceholderContent />
          )}
        </div>
      </section>
    </div>
  );
}

function PlaceholderContent() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-xl">
        <ResumeCard
          resumeUrl={siteConfig.resumeUrl}
          title="View Full Resume"
          description="Credits will be displayed here once added to the CMS. In the meantime, download my complete resume for a full list of professional credits."
        />
      </div>
    </div>
  );
}
