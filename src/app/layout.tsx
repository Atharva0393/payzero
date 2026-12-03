import type { Metadata, Viewport } from "next";
import "@fontsource/open-sauce-sans/300.css";
import "@fontsource/open-sauce-sans/400.css";
import "@fontsource/open-sauce-sans/400-italic.css";
import "@fontsource/open-sauce-sans/500.css";
import "@fontsource/open-sauce-sans/600.css";
import "@fontsource/open-sauce-sans/600-italic.css";
import "@fontsource/open-sauce-sans/700.css";
import "@fontsource/open-sauce-sans/800.css";
import "./globals.css";
import { MotionProvider, PageTransition } from "@/components/motion/MotionPrimitives";
import { SmoothScrollProvider, ScrollProgressBar } from "@/components/motion/SmoothScrollProvider";
import { SolarGlowBackground } from "@/components/ui/background-components";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContactSidebar from "@/components/layout/FloatingContactSidebar";
import SolarCursor from "@/components/ui/SolarCursor";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/data/site";
import { getWebSiteSchema, getOrganizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Payzero | Solar EPC Company in Chhatrapati Sambhajinagar, Maharashtra",
    template: "%s | Payzero",
  },
  description:
    "Payzero is a full-service solar EPC company in Chhatrapati Sambhajinagar, Maharashtra. We deliver residential, commercial, industrial and ground-mounted solar solutions, with MSEDCL net metering and government subsidy assistance.",
  keywords: [
    "Payzero",
    "Solar Energy Expert",
    "Solar EPC Company Chhatrapati Sambhajinagar",
    "Solar Installation Maharashtra",
    "Commercial Solar Infrastructure",
    "Residential Solar Rooftop",
    "Industrial Solar Rooftops",
    "Ground Mounted Solar",
    "Solar Net Metering",
    "Solar Subsidy Assistance",
    "Industrial Battery Storage",
  ],
  authors: [{ name: "Payzero Energy Expert" }],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    other: [
      { rel: "icon", url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { rel: "icon", url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    title: "Payzero | Solar EPC Company in Chhatrapati Sambhajinagar, Maharashtra",
    description:
      "Turnkey solar EPC solutions for residential rooftops, commercial buildings, industrial facilities, and ground-mounted power plants across Maharashtra.",
    siteName: "Payzero",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Payzero – Solar Energy Expert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Payzero | Solar EPC Company in Chhatrapati Sambhajinagar, Maharashtra",
    description:
      "Turnkey solar EPC solutions for residential rooftops, commercial buildings, industrial facilities, and ground-mounted power plants across Maharashtra.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF8E7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const websiteSchema = getWebSiteSchema();
  const organizationSchema = getOrganizationSchema();

  return (
    <html
      lang="en"
      className="antialiased"
    >
      <head>
        <JsonLd data={websiteSchema} />
        <JsonLd data={organizationSchema} />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] font-primary relative">
        <MotionProvider>
          <SmoothScrollProvider>
            <SolarGlowBackground />
            <ScrollProgressBar />
            <SolarCursor />
            <Header />
            <FloatingContactSidebar />
            <main className="relative z-10 flex-1 w-full">
              <PageTransition>{children}</PageTransition>
            </main>
            <div className="relative z-10">
              <Footer />
            </div>
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
