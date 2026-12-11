import type { Metadata } from "next";
import { JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/portfolio";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hiteshsaiportfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.roleLine}`,
    template: `%s | ${profile.name}`,
  },
  description:
    "AI/ML Engineer and B.Tech CSE (AI/ML) student at VIT Bhopal (2027) building practical AI systems, LLM applications, RAG pipelines, and full-stack software.",
  keywords: [
    "Hitesh Sai B",
    "AI/ML Engineer",
    "Applied AI Engineer",
    "Generative AI Engineer",
    "LLM Engineer",
    "AI Systems Engineer",
    "VIT Bhopal",
    "PyTorch",
    "Next.js",
    "FastAPI",
    "Machine Learning Portfolio",
  ],
  authors: [{ name: profile.name, url: profile.contacts.github.href }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${profile.name} — ${profile.roleLine}`,
    description: profile.headline,
    siteName: `${profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.roleLine}`,
    description: profile.headline,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  image: `${siteUrl}${profile.avatarUrl}`,
  email: profile.contacts.email.value,
  jobTitle: "AI/ML Engineer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.institution,
  },
  sameAs: [profile.contacts.github.href, profile.contacts.linkedin.href],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[hsl(var(--primary))] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-black"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
