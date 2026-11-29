"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileDown,
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  Calculator,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

// Verified brochure PDF and dedicated WhatsApp number are not yet present in public/ or SITE_CONFIG.
const BROCHURE_URL: string | null = null;
const WHATSAPP_NUMBER: string | null = null;
const WHATSAPP_PREFILL = encodeURIComponent(
  "Hello Payzero, I would like to know more about your solar solutions."
);

export const FloatingContactSidebar: React.FC = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [heroPastViewport, setHeroPastViewport] = useState(false);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const heroEl = document.getElementById("home-hero");
    if (!heroEl) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setHeroPastViewport(!entry.isIntersecting);
        }
      },
      {
        root: null,
        rootMargin: "-80px 0px 0px 0px",
        threshold: 0.05,
      }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [isHome]);

  const isVisible = !isHome || heroPastViewport;

  const handleCalculatorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      const calcEl = document.getElementById("solar-calculator");
      if (calcEl) {
        e.preventDefault();
        calcEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const buttonBase =
    "group relative flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 text-white transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFC928]";
  const interactiveHover =
    "hover:bg-[#FFC928] hover:text-[#102B50] active:scale-95";
  const tooltipClass =
    "pointer-events-none hidden sm:flex items-center whitespace-nowrap absolute right-full mr-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-[#102B50] text-white text-xs font-medium shadow-md border border-[#FFC928]/25 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-150";

  return (
    <aside
      aria-label="Quick contact and solar tools"
      aria-hidden={!isVisible}
      className={`fixed right-[env(safe-area-inset-right)] bottom-6 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-40 transition-all duration-300 ${
        isVisible
          ? "opacity-100 translate-x-0 pointer-events-auto"
          : "opacity-0 translate-x-full pointer-events-none"
      }`}
    >
      <nav
        aria-label="Floating contact actions"
        className="flex flex-col divide-y divide-white/15 bg-[#102B50]/90 backdrop-blur-md border-l border-y border-[#FFC928]/25 rounded-l-xl shadow-lg overflow-visible"
      >
        {/* 1. Download Brochure */}
        {BROCHURE_URL ? (
          <a
            href={BROCHURE_URL}
            download
            aria-label="Download Brochure"
            tabIndex={isVisible ? 0 : -1}
            className={`${buttonBase} ${interactiveHover} rounded-tl-xl`}
          >
            <FileDown className="w-4 h-4 sm:w-[19px] sm:h-[19px] transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
            <span className={tooltipClass}>Download Brochure</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            aria-label="Download Brochure (Unavailable)"
            tabIndex={-1}
            className={`${buttonBase} opacity-45 cursor-not-allowed rounded-tl-xl`}
          >
            <FileDown className="w-4 h-4 sm:w-[19px] sm:h-[19px]" strokeWidth={1.75} aria-hidden="true" />
            <span className={tooltipClass}>Download Brochure (Coming Soon)</span>
          </button>
        )}

        {/* 2. Call Payzero */}
        <a
          href={SITE_CONFIG.phoneHref}
          aria-label={`Call Payzero at ${SITE_CONFIG.phoneDisplay}`}
          tabIndex={isVisible ? 0 : -1}
          className={`${buttonBase} ${interactiveHover}`}
        >
          <Phone className="w-4 h-4 sm:w-[19px] sm:h-[19px] transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
          <span className={tooltipClass}>Call Payzero</span>
        </a>

        {/* 3. WhatsApp */}
        {WHATSAPP_NUMBER ? (
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_PREFILL}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            tabIndex={isVisible ? 0 : -1}
            className={`${buttonBase} ${interactiveHover}`}
          >
            <MessageCircle className="w-4 h-4 sm:w-[19px] sm:h-[19px] transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
            <span className={tooltipClass}>WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            aria-label="WhatsApp (Number pending verification)"
            tabIndex={-1}
            className={`${buttonBase} opacity-45 cursor-not-allowed`}
          >
            <MessageCircle className="w-4 h-4 sm:w-[19px] sm:h-[19px]" strokeWidth={1.75} aria-hidden="true" />
            <span className={tooltipClass}>WhatsApp (Pending Verification)</span>
          </button>
        )}

        {/* 4. Location / Find Us */}
        <a
          href={SITE_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Find Us on Google Maps"
          tabIndex={isVisible ? 0 : -1}
          className={`${buttonBase} ${interactiveHover}`}
        >
          <MapPin className="w-4 h-4 sm:w-[19px] sm:h-[19px] transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
          <span className={tooltipClass}>Find Us</span>
        </a>

        {/* 5. Email Us */}
        <a
          href={SITE_CONFIG.emailHref}
          aria-label={`Email Us at ${SITE_CONFIG.email}`}
          tabIndex={isVisible ? 0 : -1}
          className={`${buttonBase} ${interactiveHover}`}
        >
          <Mail className="w-4 h-4 sm:w-[19px] sm:h-[19px] transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
          <span className={tooltipClass}>Email Us</span>
        </a>

        {/* 6. Solar Calculator */}
        <Link
          href="/#solar-calculator"
          onClick={handleCalculatorClick}
          aria-label="Open Solar Calculator"
          tabIndex={isVisible ? 0 : -1}
          className={`${buttonBase} ${interactiveHover} rounded-bl-xl`}
        >
          <Calculator className="w-4 h-4 sm:w-[19px] sm:h-[19px] transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
          <span className={tooltipClass}>Solar Calculator</span>
        </Link>
      </nav>
    </aside>
  );
};

export default FloatingContactSidebar;
