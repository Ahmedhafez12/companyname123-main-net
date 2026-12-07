import { useState, useEffect, useRef } from "react";
import { m as motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import s from "./HeroCarousel.module.css";
import { withClass } from "../utils/withClass";
import { Link } from "react-router-dom";
import HeroCustomersBanner from "./HeroCustomersBanner";
import { useTranslation, useLocale } from "../i18n";

// Brand Color Variables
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
  },
  blackOpacity: {
    "90": "rgba(0, 0, 0, 0.9)",
    "80": "rgba(0, 0, 0, 0.8)",
    "75": "rgba(0, 0, 0, 0.75)",
    "60": "rgba(0, 0, 0, 0.6)",
    "50": "rgba(0, 0, 0, 0.5)",
    "40": "rgba(0, 0, 0, 0.4)",
    "30": "rgba(0, 0, 0, 0.3)",
    "20": "rgba(0, 0, 0, 0.2)",
    "10": "rgba(0, 0, 0, 0.1)",
    "05": "rgba(0, 0, 0, 0.05)",
  },
  primaryOpacity: {
    "80": "rgba(0, 94, 150, 0.8)",
    "60": "rgba(0, 94, 150, 0.6)",
    "40": "rgba(0, 94, 150, 0.4)",
    "20": "rgba(0, 94, 150, 0.2)",
    "15": "rgba(0, 94, 150, 0.15)",
    "10": "rgba(0, 94, 150, 0.1)",
    "05": "rgba(0, 94, 150, 0.05)",
  },
};

// Slide data (local assets from /assets/Telecommunications and /assets/Command & Control)
type Slide = {
  id: number;
  department: string;
  title: string;
  subline: string;
  image: string;
  link: string;
};

const SLIDE_IMAGES = [
  "/assets/Telecommunications/Modern_premium_corporate_photography_for_a_network_delpmaspu.webp",
  "/assets/CommandandControl/Control_room_with_screens_37be293209.webp",
  "/assets/Telecommunications/Modern_premium_corporate_photography_for_a_network_delpmaspu12.webp",
];

const SLIDE_LINKS = [
  "/what-we-do/telecommunications",
  "/what-we-do/command-control",
  "/",
];

/* Extend background to cover padding and any viewport gap so no section background shows at top/bottom */
const SlideContainer = withClass('div', s.slideContainer);

const BackgroundImage = withClass<'div', { $imageUrl: string; $zoomActive: boolean; $slideDurationMs: number }>('div', s.backgroundImage, { data: ['$zoomActive'], vars: { $imageUrl: '--bg-image', $slideDurationMs: '--slide-duration-ms' } });

const BackgroundImageMotionWrap = withClass(motion.div, s.backgroundImageMotionWrap);

const Overlay = withClass(motion.div, s.overlay);

const ContentContainer = withClass('div', s.contentContainer);

const GlassCard = withClass(motion.div, s.glassCard);

const SlideTitle = withClass(motion.h1, s.slideTitle);

const SlideDepartment = withClass<typeof motion.div, { $color: string }>(motion.div, s.slideDepartment, { vars: { $color: '--dept-color' } });

const SlideSubline = withClass(motion.p, s.slideSubline);

const CTAButtonWrapper = withClass(motion.div, s.cTAButtonWrapper);

const CTAButton = withClass(Link, s.cTAButton);

const ProgressContainer = withClass('div', s.progressContainer);

/* Outer element is the 44px tap/keyboard target; inner track holds the visual 3px bar */
const ProgressBar = withClass<'div', { $isActive: boolean }>('div', s.progressBar, { drop: ['$isActive'] });

const ProgressBarTrack = withClass<'div', { $isActive: boolean }>('div', s.progressBarTrack, { data: ['$isActive'] });

const ProgressFill = withClass(motion.div, s.progressFill);

const BannerWrapper = withClass('div', s.bannerWrapper);

const HeroSection = withClass('section', s.heroSection);

const HeroCarousel = () => {
  const { t } = useTranslation();
  const { localePath, isRTL } = useLocale();
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [key, setKey] = useState<number>(0); // Key to restart zoom in/out cycle when slide changes
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const slides: Slide[] = t.heroCarousel.slides.map((s, i) => ({
    id: i + 1,
    department: s.department,
    title: s.title,
    subline: s.subline,
    image: SLIDE_IMAGES[i],
    link: localePath(SLIDE_LINKS[i]),
  }));

  const slideDuration = 8000; // 8 seconds
  const transitionDuration = 700; // 0.7 seconds

  useEffect(() => {
    // Reset key to restart zoom in / zoom out cycle
    setKey((prev) => prev + 1);

    // Auto-advance slides
    const timeoutId = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, slideDuration);

    intervalRef.current = timeoutId;

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [currentSlide, slides.length]);

  const goToSlide = (index: number) => {
    // Validate index
    if (index < 0 || index >= slides.length) return;

    // Clear existing timeout
    if (intervalRef.current) {
      clearTimeout(intervalRef.current);
      intervalRef.current = null;
    }

    // Update slide and restart animations
    setCurrentSlide(index);
    setKey((prev) => prev + 1);
  };

  // Department color per slide: 1st = primary, 3rd = cta, others = secondary
  const getDepartmentColor = (index: number) => {
    if (index === 0) return BRAND_COLORS.cta;
    if (index === 1) return BRAND_COLORS.highlight;
    if (index === 2) return BRAND_COLORS.secondary;
    return BRAND_COLORS.secondary;
  };

  // First word gradient, rest white
  const getHighlightedTitle = (title: string) => {
    const words = title.split(" -");
    return words.map((word, i) =>
      i === 0 ? (
        <span key={i} className="gradient-text">
          {word}{" "}
        </span>
      ) : (
        <span key={i}>{word} </span>
      ),
    );
  };

  return (
    <HeroSection>
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;

        return (
          <SlideContainer
            key={slide.id}
            style={{
              opacity: isActive ? 1 : 0,
              pointerEvents: isActive ? "auto" : "none",
              zIndex: isActive ? 1 : 0,
            }}
          >
            <BackgroundImageMotionWrap
              key={`bg-${slide.id}-${isActive ? key : "hidden"}`}
              initial={false}
              animate={{ opacity: isActive ? 1 : 0 }}
              transition={{
                duration: transitionDuration / 1000,
                ease: "easeInOut",
              }}
            >
              <BackgroundImage
                $imageUrl={`url("${slide.image}")`}
                $zoomActive={isActive}
                $slideDurationMs={slideDuration}
              />
            </BackgroundImageMotionWrap>
            <Overlay
              initial={false}
              animate={isActive ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: transitionDuration / 1000 }}
            />
            <ContentContainer>
              <GlassCard
                initial={false}
                animate={
                  isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }
                }
                transition={{ duration: transitionDuration / 1000 }}
                style={{
                  position: "relative",
                  willChange: isActive ? "transform, opacity" : "auto",
                }}
              >
                <SlideDepartment
                  $color={getDepartmentColor(index)}
                  initial={false}
                  animate={
                    isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  {slide.department}
                </SlideDepartment>
                <SlideTitle
                  initial={false}
                  animate={
                    isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {getHighlightedTitle(slide.title)}
                </SlideTitle>
                <SlideSubline
                  initial={false}
                  animate={
                    isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  {slide.subline}
                </SlideSubline>
                <CTAButtonWrapper
                  initial={false}
                  animate={
                    isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <CTAButton to={slide.link}>
                    <span>
                      {index === 2
                        ? t.heroCarousel.comingSoon
                        : t.heroCarousel.exploreDepartment}
                    </span>
                    <div className={`p-0.5 ${isRTL ? "rtl-flip" : ""}`}>
                      <ArrowRight weight="thin" size={20} />
                    </div>
                  </CTAButton>
                </CTAButtonWrapper>
              </GlassCard>
            </ContentContainer>
          </SlideContainer>
        );
      })}

      <BannerWrapper>
        <HeroCustomersBanner fullWidth />
      </BannerWrapper>

      <ProgressContainer role="tablist" aria-label="Carousel navigation">
        {slides.map((slide, index) => (
          <ProgressBar
            key={index}
            $isActive={index === currentSlide}
            onClick={() => goToSlide(index)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                goToSlide(index);
              }
            }}
            role="tab"
            aria-selected={index === currentSlide}
            aria-label={`Go to slide ${index + 1}: ${slide.title}`}
            tabIndex={0}
          >
            <ProgressBarTrack $isActive={index === currentSlide}>
              {index === currentSlide && (
                <ProgressFill
                  key={`progress-${index}-${key}`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: slideDuration / 1000,
                    ease: "linear",
                  }}
                  aria-hidden="true"
                />
              )}
            </ProgressBarTrack>
          </ProgressBar>
        ))}
      </ProgressContainer>
    </HeroSection>
  );
};

export default HeroCarousel;
