import type { Metadata, Viewport } from "next";
import { Playfair_Display, Lato, Fira_Code } from "next/font/google";
import dynamic from "next/dynamic";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Header from "@/components/Header";
import MobileMenu from "@/components/MobileMenu";
import { ThemeProvider } from "@/components/ThemeProvider";
import MotionProvider from "@/components/MotionProvider";
import { LayoutJsonLd } from "@/components/JsonLd";
import { GrainOverlay } from "@/components/GrainOverlay";
import { siteConfig } from "@/config/site";

// Lazy-load non-critical components to reduce initial JS bundle
// Note: Using ssr: true because layout.tsx is a Server Component
const Footer = dynamic(() => import("@/components/Footer"), {
  ssr: true,
});

// ScrollToTop is purely interactive, lazy-load for code splitting
const ScrollToTop = dynamic(() => import("@/components/ScrollToTop"), {
  ssr: true, // Must be true in Server Components, component handles client-only logic
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d4a855" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
};

// Variable fonts with optimized configurations - Latin subset only for smaller bundle
// LCP Optimization: Reduced font weights to minimize initial download size
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "600", "700"], // Reduced from 6 weights to 3 critical weights
  style: ["normal"], // Removed italic for initial load - can be loaded on demand
  preload: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: true,
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
  weight: ["400", "700"], // Reduced from 3 to 2 weights
  preload: true,
  fallback: ["system-ui", "-apple-system", "sans-serif"],
  adjustFontFallback: true,
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
  weight: ["400"], // Reduced to single weight - mono rarely needs bold
  preload: false, // Mono font not critical for LCP
  fallback: ["Consolas", "Monaco", "monospace"],
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.bio,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteConfig.url,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.svg", type: "image/svg+xml" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.bio,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
    images: siteConfig.ogImage
      ? [
          {
            url: siteConfig.ogImage,
            width: 1200,
            height: 630,
            alt: siteConfig.name,
          },
        ]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.links.twitter
      ? "@" + siteConfig.links.twitter.split("/").pop()
      : undefined,
    title: siteConfig.title,
    description: siteConfig.bio,
    creator: siteConfig.links.twitter
      ? "@" + siteConfig.links.twitter.split("/").pop()
      : undefined,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${lato.variable} ${firaCode.variable}`}
      style={{ backgroundColor: "var(--bg-primary)" }}
      suppressHydrationWarning
    >
      <head>
        {/* Built with Creative Stack - https://github.com/yourusername/creative-stack */}
        {/* Powered by Claude Code - https://claude.ai/code */}
        <LayoutJsonLd />
        {/* Preconnect to critical origins for faster resource loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
        {/* Prevent theme flash by setting data-theme before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('creative-stack-theme');
                  var themes = ['noir-gold','midnight-silver','charcoal-coral','ink-emerald','obsidian-amber','slate-teal','espresso-cream','graphite-rose','navy-copper','carbon-cyan','onyx-violet','shadow-mint','coal-tangerine','abyss-pearl','raven-lime','storm-lavender','cocoa-sage','iron-blush','dusk-marigold','void-arctic','ocean-sunrise','forest-gold','plum-peach','marine-coral','wine-rose','evergreen-mint','indigo-amber','burgundy-cream','sapphire-honey','teal-coral','aubergine-gold','petrol-lime','maroon-blush','cobalt-tangerine','olive-sand','grape-lavender','hunter-peach','royal-silver','cedar-sage','steel-rose','mint-emerald','sky-sapphire','lavender-violet','peach-sienna','sage-olive','blush-ruby','amber-bronze','aqua-marine','wisteria-iris','apricot-rust','zinc-violet','stone-amber','slate-azure','warm-terracotta','cool-cyan','sand-umber','rose-magenta','seafoam-teal','cream-mocha','ice-ocean','ember-glow','arctic-aurora','velvet-gold','cyber-pink','moss-copper','midnight-crimson','thunder-electric','shadow-jade','volcanic-ash','deep-amethyst','canvas-ink','cotton-coral','lemon-graphite','cloud-plum','pearl-jade','dove-burgundy','honey-walnut','mist-evergreen','alabaster-copper','frost-navy'];
                  if (theme && themes.includes(theme)) {
                    document.documentElement.setAttribute('data-theme', theme);
                  }
                  // Load theme effect preferences
                  var effects = ['grid-bg', 'glassmorphism', 'gradient-buttons', 'monochrome', 'radius'];
                  effects.forEach(function(effect) {
                    var value = localStorage.getItem('creative-stack-' + effect);
                    if (value) {
                      document.documentElement.setAttribute('data-' + effect, value);
                    }
                  });
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="noise-bg relative flex min-h-screen flex-col overflow-x-hidden bg-surface font-sans text-content antialiased selection:bg-[var(--primary)] selection:text-white">
        <ThemeProvider>
          <MotionProvider>
            {/* Grain overlay for film texture effect */}
            <GrainOverlay fixed opacity={0.03} />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-black"
            >
              Skip to content
            </a>
            <Header />
            <MobileMenu variant="full-screen" showThemeSwitcher={false} />
            {/* LCP Optimization: Removed page-fade-in animation that delayed content visibility */}
            <main
              id="main-content"
              className="relative z-10 flex flex-1 flex-col min-h-0 pb-safe"
            >
              {children}
            </main>
            <Footer />
            <ScrollToTop />
            {process.env.VERCEL && <SpeedInsights />}
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
