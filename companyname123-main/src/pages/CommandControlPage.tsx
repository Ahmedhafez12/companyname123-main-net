import { useState } from 'react';
import { AnimatePresence, m as motion, LazyMotion, domMax } from 'framer-motion';
import {
  Armchair,
  Bank,
  Brain,
  Briefcase,
  Buildings,
  Car,
  CloudArrowUp,
  ChartBar,
  Code,
  Cpu,
  Drop,
  Factory,
  Gear,
  Globe,
  GraduationCap,
  GridFour,
  HardDrives,
  Heartbeat,
  HouseLine,
  Lifebuoy,
  Lightning,
  MonitorPlay,
  PencilSimple,
  Quotes,
  Rocket,
  ShieldCheck,
  ShieldStar,
  Sliders,
  SlidersHorizontal,
  Storefront,
  Train,
  TrendDown,
} from '@phosphor-icons/react';
import PageSEO from '../utils/PageSEO';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';
import { useTranslation, useLocale } from '../i18n';
import { CtaBand, GradientText, SectionHeader, SolutionHero } from '../components/solutions/SolutionKit';
import { C, EASE, GLASS, HAIRLINE, pad, reveal, useHashScroll } from '../components/solutions/solutionKitUtils';
import { AlternatingRows, EditorialList, PhotoMosaic, RelatedSolutions, SignalProcess, ScrollProgress, SectionRail, SolutionBackdrop, Ticker } from '../components/solutions/SolutionSections';

const CC = '/assets/CommandandControl/';
const TEL = '/assets/Telecommunications/';
const MODERN = 'Modern_premium_corporate_photography_for_a_network_';

const HERO_IMAGE = `${CC}Control_room_with_screens_9c4c709e86.webp`;
const CTA_IMAGE = `${CC}${MODERN}c4c5289792.webp`;

const SOLUTION_VISUALS = [
  { icon: Armchair, image: `${CC}${MODERN}30f0a44d43.webp` },
  { icon: Code, image: `${CC}${MODERN}9802d7d127.webp` },
  { icon: GridFour, image: `${CC}${MODERN}42589d16b5.webp` },
  { icon: HardDrives, image: `${CC}${MODERN}3fbc7ceb1d.webp` },
  { icon: Brain, image: `${CC}${MODERN}db5915e486.webp` },
];

const PROCESS_ICONS = [PencilSimple, Rocket, Gear, Sliders, TrendDown];
const ADVANTAGE_ICONS = [Globe, SlidersHorizontal, ShieldCheck, Cpu, Lifebuoy];
const ADVANTAGE_IMAGE = `${CC}Leadership_team_reviewing_map_5bf849bbcf.webp`;

const TECH_VISUALS = [
  { icon: CloudArrowUp, image: `${CC}${MODERN}0375503d93.webp` },
  { icon: ChartBar, image: `${CC}${MODERN}84801237b1.webp` },
  { icon: HardDrives, image: `${TEL}Network_company_server_corridor_a386952677.webp` },
  { icon: MonitorPlay, image: `${CC}${MODERN}b715a93b98.webp` },
];

const INDUSTRY_GROUPS = [
  { image: `${CC}${MODERN}726d6a0985.webp`, icons: [Buildings, ShieldStar, Train, Heartbeat, Lightning, GraduationCap, Drop] },
  { image: `${CC}${MODERN}f1c5ecea36.webp`, icons: [Bank, Factory, Car, Briefcase, HouseLine, Storefront, Heartbeat] },
];

// Staggered mosaic on large screens: wide/narrow, then three equal.
const SOLUTION_SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4'];

// ── 05 Industries ────────────────────────────────────────────

function Industries() {
  const { t } = useTranslation();
  const cp = t.commandControlPage;
  const groups = cp.industries;
  const [group, setGroup] = useState(0);
  const current = groups[group];
  const visual = INDUSTRY_GROUPS[group] ?? INDUSTRY_GROUPS[0];

  return (
    <section id="industries-served" className="relative py-12 md:py-20 scroll-mt-20">
      <div className="page-container">
        <SectionHeader
          index="05"
          eyebrow={cp.badge}
          lead={cp.industriesTitle}
          highlight={cp.industriesHighlight}
          subtitle={cp.industriesSubtitle}
          aside={
            <div role="tablist" className="flex w-full sm:inline-flex sm:w-auto rounded-2xl sm:rounded-full border border-white/15 bg-[#002C3D]/50 backdrop-blur-md p-1.5">
              {groups.map((g, i) => (
                <button
                  key={g.title}
                  type="button"
                  role="tab"
                  aria-selected={i === group}
                  onClick={() => setGroup(i)}
                  className="relative flex-1 sm:flex-none rounded-xl sm:rounded-full px-3 sm:px-5 py-2.5 min-h-0 font-sans text-xs xs:text-sm font-semibold leading-tight text-center transition-colors"
                  style={{ color: i === group ? '#002C3D' : 'rgba(255,255,255,0.65)' }}
                >
                  {i === group && (
                    <motion.span layoutId="industry-pill" className="absolute inset-0 rounded-xl sm:rounded-full" style={{ background: C.cta }} transition={{ duration: 0.4, ease: EASE }} />
                  )}
                  <span className="relative">{g.title}</span>
                </button>
              ))}
            </div>
          }
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={group}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <div className={`relative overflow-hidden rounded-[1.5rem] min-h-[220px] sm:col-span-2 lg:col-span-1 ${HAIRLINE}`}>
              <img src={visual.image} alt={current.title} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${C.bg}26 0%, ${C.bg}F2 100%)` }} />
              <div className="absolute bottom-0 inset-x-0 p-6">
                <div className="font-sans font-bold text-5xl leading-none mb-2">
                  <GradientText>{pad(current.items.length)}</GradientText>
                </div>
                <div className="font-sans font-bold text-white text-xl leading-snug">{current.title}</div>
              </div>
            </div>

            {current.items.map((item, i) => {
              const Icon = visual.icons[i] ?? Buildings;
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.05 * i, ease: EASE }}
                  className={`group relative overflow-hidden rounded-[1.5rem] ${HAIRLINE} p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#A6CE39]/50`}
                  style={{ background: GLASS }}
                >
                  <span
                    className="inline-flex w-11 h-11 rounded-xl items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-[#A6CE39] group-hover:text-[#002C3D]"
                    style={{ background: `${C.secondary}1F`, color: C.secondary }}
                  >
                    <Icon weight="duotone" size={22} />
                  </span>
                  <h3 className="font-sans font-bold text-white text-lg mb-1.5">{item.name}</h3>
                  <p className="font-body text-sm text-white/65 leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <motion.figure {...reveal(0.1)} className="mt-14 max-w-3xl mx-auto text-center">
          <Quotes weight="fill" size={36} className="mx-auto mb-4" style={{ color: C.cta }} />
          <blockquote className="font-sans font-semibold text-white leading-snug" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.75rem)' }}>
            {cp.industriesFooter}
          </blockquote>
        </motion.figure>
      </div>
    </section>
  );
}

// ── Page ─────────────────────────────────────────────────────

function CommandControlPage() {
  const { t } = useTranslation();
  const { localePath } = useLocale();
  const cp = t.commandControlPage;
  useHashScroll();

  const breadcrumbs = [
    { name: cp.breadcrumbs.home, path: localePath('/') },
    { name: cp.breadcrumbs.commandControl, path: localePath('/what-we-do/command-control') },
  ];

  const navItems = [
    { id: 'core-solutions', label: `${cp.coreSolutionsTitle} ${cp.coreSolutionsHighlight}` },
    { id: 'approach', label: `${cp.processTitle} ${cp.processHighlight}` },
    { id: 'advantages', label: `${cp.advantagesTitle} ${cp.advantagesHighlight}` },
    { id: 'tech-stack', label: cp.techStackHighlight },
    { id: 'industries-served', label: `${cp.industriesTitle} ${cp.industriesHighlight}` },
  ];

  return (
    <div className="relative">
      <PageSEO
        title={cp.seoTitle}
        description={cp.seoDescription}
        path={localePath('/what-we-do/command-control')}
        breadcrumbs={breadcrumbs}
        faq={cp.faq}
      />

      <SolutionBackdrop />
      <ScrollProgress />
      <SectionRail items={navItems} label={cp.badge} />

      <SolutionHero
        breadcrumbs={breadcrumbs}
        badge={cp.badge}
        title={
          <>
            {cp.headline} <GradientText>{cp.headlineHighlight}</GradientText>
          </>
        }
        subtitle={cp.subheadline}
        image={HERO_IMAGE}
        imageAlt={cp.heroImageAlt}
        primaryCta={{ to: localePath('/contact'), label: t.common.contactUs }}
        secondaryCta={{ targetId: 'core-solutions', label: `${cp.coreSolutionsTitle} ${cp.coreSolutionsHighlight}` }}
        navItems={navItems}
        navLabel={cp.badge}
      />

      <Ticker items={cp.coreSolutions.map((s) => s.title)} />

      <PhotoMosaic
        header={{ id: 'core-solutions', index: '01', eyebrow: cp.badge, lead: cp.coreSolutionsTitle, highlight: cp.coreSolutionsHighlight, subtitle: cp.coreSolutionsSubtitle }}
        items={cp.coreSolutions}
        visuals={SOLUTION_VISUALS}
        spans={SOLUTION_SPANS}
      />
      <SignalProcess
        header={{ id: 'approach', index: '02', eyebrow: cp.badge, lead: cp.processTitle, highlight: cp.processHighlight }}
        steps={cp.processSteps}
        icons={PROCESS_ICONS}
      />
      <EditorialList
        header={{ id: 'advantages', index: '03', eyebrow: cp.badge, lead: cp.advantagesTitle, highlight: cp.advantagesHighlight }}
        items={cp.technicalAdvantages}
        icons={ADVANTAGE_ICONS}
        image={ADVANTAGE_IMAGE}
      />
      <AlternatingRows
        header={{ id: 'tech-stack', index: '04', eyebrow: cp.badge, lead: cp.techStackTitle, highlight: cp.techStackHighlight, subtitle: cp.techStackSubtitle || undefined }}
        items={cp.techStack}
        visuals={TECH_VISUALS}
      />
      <Industries />

      <FAQSection items={cp.faq} subtitle={cp.faqSubtitle} />

      <RelatedSolutions current="commandControl" />

      <CtaBand image={CTA_IMAGE} secondary={{ to: localePath('/what-we-do/telecommunications'), label: t.homePage.exploreTelecom }} />

      <Footer />
    </div>
  );
}

// This page uses layout animations, which need framer-motion's larger
// domMax feature set. Loading it here keeps it out of the shared bundle.
function CommandControlPageWithLayoutFeatures() {
  return (
    <LazyMotion features={domMax}>
      <CommandControlPage />
    </LazyMotion>
  );
}

export default CommandControlPageWithLayoutFeatures;
