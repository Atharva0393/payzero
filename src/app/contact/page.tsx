import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/ui/Container";
import ConsultationForm from "@/components/contact/ConsultationForm";
import JsonLd from "@/components/seo/JsonLd";
import { HeroEntrance } from "@/components/motion/MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Book a Solar Consultation",
  description:
    "Request a solar consultation with Payzero. Share your location and electricity requirements to discuss suitable solar solutions.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_CONFIG.url}/contact`,
    title: "Book a Solar Consultation | Payzero",
    description:
      "Request a solar consultation with Payzero. Share your location and electricity requirements to discuss suitable solar solutions.",
    siteName: "Payzero",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Book a Solar Consultation | Payzero",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Solar Consultation | Payzero",
    description:
      "Request a solar consultation with Payzero. Share your location and electricity requirements to discuss suitable solar solutions.",
    images: ["/og-image.png"],
  },
};

export default function ContactPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Book a Consultation", path: "/contact" },
  ]);

  return (
    <main className="min-h-screen pt-28 pb-20 bg-transparent text-[#102B50]">
      <JsonLd data={breadcrumbSchema} />

      <section className="py-8 sm:py-12">
        <Container size="default">
          <HeroEntrance className="bg-white border border-[#E8D8A5] rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
              {/* Left Column: Solar Family Photograph */}
              <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[320px] lg:min-h-[500px] rounded-2xl overflow-hidden bg-[#FFF0B8]/40">
                <Image
                  src="/contact/solar-family-consultation.webp"
                  alt="Indian family standing beneath an elevated residential rooftop solar installation"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Right Column: Consultation Copy & Form */}
              <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-4 space-y-6">
                <div className="space-y-2.5">
                  <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#102B50] tracking-tight leading-[1.12]">
                    Switch to Solar with Payzero
                  </h1>
                  <p className="text-sm sm:text-base text-[#536171] leading-relaxed">
                    Explore a smarter way to power your home or business with solar energy.
                  </p>
                </div>

                <div className="pt-1 border-t border-[#E8D8A5]/60 space-y-4">
                  <p className="text-sm font-semibold text-[#102B50]">
                    Book a free consultation and let our team understand your energy requirements.
                  </p>
                  <ConsultationForm />
                </div>
              </div>
            </div>
          </HeroEntrance>
        </Container>
      </section>
    </main>
  );
}

