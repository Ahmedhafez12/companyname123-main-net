import { useRef, useState, useCallback } from "react";
import { m as motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import s from "./CompanyTeaserSection.module.css";
import { withClass } from "../utils/withClass";
import { ArrowRight } from "@phosphor-icons/react";
import { useTranslation, useLocale } from "../i18n";

const MAGNETIC_STRENGTH = 0.25;
const MAGNETIC_MAX = 12;

const Section = withClass('section', s.section);

const ImageColumn = withClass(motion.div, s.imageColumn);

const ImageLayer = withClass(motion.div, s.imageLayer);

const ContentColumn = withClass('div', s.contentColumn);

const ContentInner = withClass('div', s.contentInner);

const Label = withClass('span', s.label);

const Heading = withClass('h2', s.heading);

const Paragraph = withClass('p', s.paragraph);

const CtaButton = withClass(motion(Link), s.ctaButton);

const DEFAULT_IMAGE = "/assets/Telecommunications/Network_company_server_corridor_a386952677.webp";

interface CompanyTeaserSectionProps {
  backgroundImage?: string;
}

function clamp(value: number, max: number) {
  return Math.max(-max, Math.min(max, value));
}

export default function CompanyTeaserSection({ backgroundImage = DEFAULT_IMAGE }: CompanyTeaserSectionProps) {
  const { t } = useTranslation();
  const { localePath, isRTL } = useLocale();
  const imageRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const isInView = useInView(imageRef, { once: true, amount: 0.2 });
  const [magnetic, setMagnetic] = useState({ x: 0, y: 0 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const el = buttonRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * MAGNETIC_STRENGTH;
      const deltaY = (e.clientY - centerY) * MAGNETIC_STRENGTH;
      setMagnetic({
        x: clamp(deltaX, MAGNETIC_MAX),
        y: clamp(deltaY, MAGNETIC_MAX),
      });
    },
    []
  );

  const onMouseLeave = useCallback(() => {
    setMagnetic({ x: 0, y: 0 });
  }, []);

  return (
    <Section>
      <ImageColumn ref={imageRef}>
        <ImageLayer
          initial={{ scale: 1 }}
          animate={isInView ? { scale: 1.08 } : { scale: 1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <img
            src={backgroundImage}
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        </ImageLayer>
      </ImageColumn>
      <ContentColumn>
        <ContentInner>
          <Label className="font-sans">{t.companyTeaser.label}</Label>
          <Heading className="font-sans">{t.companyTeaser.heading}</Heading>
          <Paragraph className="font-body">
            {t.companyTeaser.body}
          </Paragraph>
          <CtaButton
            ref={buttonRef}
            to={localePath("/about/overview")}
            className="font-sans"
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            animate={{ x: magnetic.x, y: magnetic.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>{t.companyTeaser.cta}</span>
            <span className={`inline-flex ${isRTL ? "rtl-flip" : ""}`}>
              <ArrowRight weight="bold" size={20} />
            </span>
          </CtaButton>
        </ContentInner>
      </ContentColumn>
    </Section>
  );
}