import React from "react";
import type { Metadata } from "next";
import PerspectiveTunnelHero from "@/components/ui/perspective-tunnel-hero";
import ProjectsCatalogSection from "@/components/projects/ProjectsCatalogSection";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/data/site";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Commercial & Industrial Solar Projects in Maharashtra",
  description:
    "Explore Payzero's commercial, industrial, residential, and utility-scale solar project configurations and architectural system layouts across Maharashtra.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_CONFIG.url}/projects`,
    title: "Commercial & Industrial Solar Projects in Maharashtra | Payzero",
    description:
      "Explore Payzero's commercial, industrial, residential, and utility-scale solar project configurations and architectural system layouts across Maharashtra.",
    siteName: "Payzero",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Payzero Projects Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial & Industrial Solar Projects in Maharashtra | Payzero",
    description:
      "Explore Payzero's commercial, industrial, residential, and utility-scale solar project configurations and architectural system layouts across Maharashtra.",
    images: ["/og-image.png"],
  },
};

export default function ProjectsPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Projects", path: "/projects" },
  ]);

  return (
    <div className="w-full bg-transparent text-[#102B50]">
      <JsonLd data={breadcrumbSchema} />
      <PerspectiveTunnelHero />
      <ProjectsCatalogSection />
    </div>
  );
}
