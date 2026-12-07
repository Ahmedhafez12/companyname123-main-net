import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Lightning,
  WifiHigh,
  Cloud,
  ShareNetwork,
  Shield,
  HardDrives,
  Globe,
  Rocket,
  Monitor,
  Code,
  GridFour,
  Brain,
} from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import ContactContent from "../components/ContactContent";
import PageSEO from "../utils/PageSEO";
import HeroCarousel from "../components/HeroCarousel";
import HeroScrollIndicator from "../components/HeroScrollIndicator";
import NetworkHeroCanvas from "../components/NetworkHeroCanvas";
import CompanyTeaserSection from "../components/CompanyTeaserSection";
import HomeServicesShowcase from "../components/HomeServicesShowcase";
import { useTranslation, useLocale } from "../i18n";

// --- Brand Color Variables ---
const BRAND_COLORS = {
  primary: "#005E96",
  secondary: "#44C8F5",
  highlight: "#7CCCBF",
  cta: "#A6CE39",
  background: "#002C3D",
  white: "#FFFFFF",
  whiteOpacity: {
    "90": "rgba(255, 255, 255, 0.9)",
    "80": "rgba(255, 255, 255, 0.8)",
    "75": "rgba(255, 255, 255, 0.75)",
    "60": "rgba(255, 255, 255, 0.6)",
    "50": "rgba(255, 255, 255, 0.5)",
    "40": "rgba(255, 255, 255, 0.4)",
    "30": "rgba(255, 255, 255, 0.3)",
    "20": "rgba(255, 255, 255, 0.2)",
    "10": "rgba(255, 255, 255, 0.1)",
    "05": "rgba(255, 255, 255, 0.05)",
    "03": "rgba(255, 255, 255, 0.03)",
  },
  secondaryOpacity: {
    "20": "rgba(68, 200, 245, 0.2)",
    "10": "rgba(68, 200, 245, 0.1)",
  },
  highlightOpacity: {
    "20": "rgba(124, 204, 191, 0.2)",
    "10": "rgba(124, 204, 191, 0.1)",
  },
  ctaOpacity: {
    "10": "rgba(166, 206, 57, 0.1)",
  },
  primaryOpacity: {
    "20": "rgba(0, 94, 150, 0.2)",
    "15": "rgba(0, 94, 150, 0.15)",
    "10": "rgba(0, 94, 150, 0.1)",
    "05": "rgba(0, 94, 150, 0.05)",
  },
  blackOpacity: {
    "37": "rgba(0, 0, 0, 0.37)",
    "20": "rgba(0, 0, 0, 0.2)",
    "15": "rgba(0, 0, 0, 0.15)",
    "10": "rgba(0, 0, 0, 0.1)",
  },
};

// --- Typography Variables ---
const TYPOGRAPHY = {
  heading: '"Rubik", system-ui, sans-serif',
  body: '"Inter", system-ui, sans-serif',
};

// --- Services constant and icon map for dynamic rendering ---
const PHOSPHOR_ICON_MAP: Record<string, React.ElementType> = {
  WifiHigh,
  Cloud,
  ShareNetwork,
  Shield,
  Monitor,
  Code,
  GridFour,
  HardDrives,
  Brain,
  Lightning,
  Globe,
  Rocket,
};

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  iconName: string;
  href: string;
};

export type CustomerItem = {
  id: string;
  name: string;
  logoUrl: string;
  industry: string;
  slug: string;
};

export function ServiceCard({
  id,
  title,
  description,
  iconName,
  href,
}: ServiceItem) {
  const IconComponent = PHOSPHOR_ICON_MAP[iconName] ?? Shield;
  const { t } = useTranslation();
  const { isRTL } = useLocale();
  return (
    <ServiceCardGlassWrapper
      to={href}
      data-service-id={id}
      aria-labelledby={`${id}-title`}
      className="group transition-all duration-300 ease-in-out hover:-translate-y-2"
    >
      <span className="absolute inset-0 z-0" aria-hidden />
      <div className="relative z-10 flex flex-col items-center flex-1 w-full">
        <div className="text-cta group-hover:text-secondary transition-all duration-300 ease-in-out mb-3 flex items-center justify-center flex-shrink-0 [&_svg]:w-8 [&_svg]:h-8">
          <IconComponent weight="bold" size={32} />
        </div>
        <ServiceTitle id={`${id}-title`} className="mb-2">
          {title}
        </ServiceTitle>
        <p className="font-body text-sm sm:text-base text-white/80 leading-snug m-0 line-clamp-2 flex-1">
          {description}
        </p>
        <span className="inline-flex items-center gap-1.5 mt-4 text-cta font-sans text-sm font-medium">
          {t.common.learnMore}
          <span
            className={`inline-flex transition-transform duration-300 ease-in-out group-hover:translate-x-1 ${isRTL ? "rtl-flip" : ""}`}
          >
            <ArrowRight weight="bold" size={16} />
          </span>
        </span>
      </div>
    </ServiceCardGlassWrapper>
  );
}

const ServiceCardGlassWrapper = styled(Link)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 100%;
  height: 100%;
  min-height: 0;
  padding: clamp(1rem, 2.5vw, 1.75rem);
  background: ${BRAND_COLORS.primaryOpacity["20"]};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid ${BRAND_COLORS.primaryOpacity["20"]};
  border-radius: clamp(0.5rem, 1.25vw, 1rem);
  box-shadow: 0 4px 24px ${BRAND_COLORS.primaryOpacity["20"]};
  text-decoration: none;
  color: inherit;
  overflow: hidden;
  transition: all 0.3s ease-in-out;

  @media (max-width: 639px) {
    padding: 1rem 0.875rem;
    border-radius: 0.625rem;
  }

  &:hover {
    border-color: ${BRAND_COLORS.primaryOpacity["20"]};
    box-shadow: 0 12px 32px ${BRAND_COLORS.primaryOpacity["20"]};
  }
`;

const ServiceTitle = styled.h3`
  font-family: ${TYPOGRAPHY.heading};
  font-size: clamp(0.875rem, 1.75vw, 1.375rem);
  font-weight: 700;
  color: ${BRAND_COLORS.white};
  margin-bottom: clamp(0.25rem, 0.75vh, 0.5rem);
  margin-top: 0;
  line-height: 1.25;
  word-wrap: break-word;
  overflow-wrap: break-word;

  @media (max-width: 639px) {
    font-size: 0.9375rem;
  }
`;

function HomePage() {
  const { t } = useTranslation();
  const { localePath, isRTL } = useLocale();
  const scrollSnapRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const isLastSectionInView = useInView(contactRef, {
    once: false,
    amount: 0.2,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // --- UPDATED: Integrated min-h-[100dvh] and transform fix for mobile viewport and GPU acceleration
  const sectionClass =
    "snap-section min-h-[100dvh] flex flex-col justify-center snap-start relative overflow-hidden [transform:translateZ(0)]";

  const DecorativeBlob = ({ className = "" }: { className?: string }) => (
    <div
      className={`absolute rounded-full blur-3xl opacity-25 pointer-events-none z-0 ${className}`}
      style={{
        background: "var(--color-primary)",
        width: "min(20rem, 70vw)",
        height: "min(20rem, 70vw)",
      }}
      aria-hidden
    />
  );

  return (
    <div className="relative overflow-x-hidden">
      <PageSEO
        title={t.homePage.seoTitle}
        description={t.homePage.seoDescription}
        path={localePath("/")}
        breadcrumbs={[{ name: t.common.home, path: localePath("/") }]}
      />

      <div
        className="fixed inset-0 bg-primary opacity-20 pointer-events-none -z-10"
        style={{ transform: "translateZ(0)" }}
      />

      <HeroScrollIndicator
        sectionIds={[
          "network-hero-scroll",
          "hero",
          "about-cta",
          "telecommunications",
          "command-control",
          "contact",
        ]}
      />

      {/* --- UPDATED: Replaced md:h-screen with md:h-[100dvh] to prevent mobile address bar cutoff --- */}
      <div
        ref={scrollSnapRef}
        className="scroll-snap-page md:h-[100dvh] md:overflow-y-scroll overflow-x-hidden"
      >
        <NetworkHeroCanvas scrollScrollerRef={scrollSnapRef} />

        <section id="hero" className={`${sectionClass} z-[15]`}>
          <DecorativeBlob className="-top-24 -right-24" />
          <HeroCarousel />
        </section>

        {/* Company Teaser / Our Story */}
        <section id="about-cta" className={sectionClass}>
          <CompanyTeaserSection />
        </section>

        {/* What We Do - Telecommunications */}
        <section id="telecommunications" className={sectionClass}>
          <DecorativeBlob className="top-1/2 -translate-y-1/2 -right-32 opacity-20" />
          <HomeServicesShowcase category="telecommunications" />
        </section>

        {/* What We Do - Command & Control */}
        <section id="command-control" className={sectionClass}>
          <DecorativeBlob className="bottom-0 left-0 -translate-x-1/4 translate-y-1/4 opacity-20" />
          <HomeServicesShowcase category="command-control" reversed />
        </section>

        {/* Contact (last section) — Orbital snap-scroll layout */}
        <section id="contact" ref={contactRef} className={sectionClass}>
          <motion.button
            type="button"
            className={`explore-more-btn group absolute top-12 z-[100] pt-[0.5in] flex items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-full ${isRTL ? "left-4 sm:left-6 md:left-8 pl-[0.75in]" : "right-4 sm:right-6 md:right-8 pr-[0.75in]"}`}
            initial={{ opacity: 0 }}
            animate={isLastSectionInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            onClick={() => window.dispatchEvent(new CustomEvent("open-menu"))}
            aria-label="Open menu"
          >
            <span className="text-white/60 group-hover:text-white text-[11px] sm:text-xs tracking-[0.25em] uppercase font-medium transition-colors duration-300">
              {t.homePage.exploreMore}
            </span>
            <motion.span
              className="inline-flex text-white/60 group-hover:text-white transition-colors duration-300"
              animate={isLastSectionInView ? { x: isRTL ? -4 : 4, y: -4 } : { x: 0, y: 0 }}
              transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            >
              {isRTL ? <ArrowUpLeft weight="regular" size={16} /> : <ArrowUpRight weight="regular" size={16} />}
            </motion.span>
          </motion.button>
          <DecorativeBlob className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
          <div className="w-full flex flex-col justify-center bg-transparent px-0 py-16 sm:py-10 md:py-0 md:h-full">
            <ContactContent compact />
          </div>
        </section>
      </div>
    </div>
  );
}

export default HomePage;
