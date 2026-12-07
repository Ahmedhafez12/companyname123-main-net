import { useEffect, useRef } from "react";
import { m as motion, useInView } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight } from "@phosphor-icons/react";
import ContactContent from "../components/ContactContent";
import PageSEO from "../utils/PageSEO";
import HeroCarousel from "../components/HeroCarousel";
import HeroScrollIndicator from "../components/HeroScrollIndicator";
import NetworkHeroCanvas from "../components/NetworkHeroCanvas";
import CompanyTeaserSection from "../components/CompanyTeaserSection";
import HomeServicesShowcase from "../components/HomeServicesShowcase";
import { useTranslation, useLocale } from "../i18n";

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
