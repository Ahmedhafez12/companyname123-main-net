import {
  ArrowsLeftRight,
  Broadcast,
  Lifebuoy,
  PlugsConnected,
  Rocket,
  ShareNetwork,
  ShieldCheck,
  TreeStructure,
} from '@phosphor-icons/react';
import PageSEO from '../utils/PageSEO';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';
import { useTranslation, useLocale } from '../i18n';
import { CtaBand, GradientText, SolutionHero } from '../components/solutions/SolutionKit';
import { useHashScroll } from '../components/solutions/solutionKitUtils';
import { AlternatingRows, HallmarksPanel, RelatedSolutions, ScrollProgress, SectionRail, SolutionBackdrop, Ticker } from '../components/solutions/SolutionSections';

const IMG = '/assets/Telecommunications/';
const MODERN = 'Modern_premium_corporate_photography_for_a_network_';

// Anchor ids are linked from the navbar, footer and home page.
const UNITS = [
  { id: 'system-integration', icon: TreeStructure, image: `${IMG}${MODERN}63fec3bc12.webp` },
  { id: 'connectivity-transmission', icon: Broadcast, image: `${IMG}Telecom_tower_with_glowing_waves_ae5fd516ef.webp` },
  { id: 'unified-communication', icon: ShareNetwork, image: `${IMG}${MODERN}3c849b12e7.webp` },
  { id: 'access-lan-osp', icon: PlugsConnected, image: `${IMG}${MODERN}45a0fc7f40.webp` },
  { id: 'military-critical-communication', icon: ShieldCheck, image: `${IMG}Satellite_dish_array_signal_beams_facef61a0d.webp` },
];

const STANDARD_ICONS = [ArrowsLeftRight, Rocket, Lifebuoy];

const HERO_IMAGE = `${IMG}${MODERN}fb8c7d724c.webp`;
const STANDARDS_IMAGE = `${IMG}Network_company_server_corridor_78627a8092.webp`;
const CTA_IMAGE = `${IMG}Telecom_tower_with_glowing_waves_2c069c0613.webp`;

// ── Page ─────────────────────────────────────────────────────

function TelecommunicationsPage() {
  const { t } = useTranslation();
  const { localePath } = useLocale();
  const tp = t.telecomPage;
  useHashScroll();

  const breadcrumbs = [
    { name: tp.breadcrumbs.home, path: localePath('/') },
    { name: tp.breadcrumbs.telecom, path: localePath('/what-we-do/telecommunications') },
  ];

  const units = tp.businessUnits;
  const navItems = units.map((u, i) => ({ id: UNITS[i]?.id ?? `unit-${i}`, label: u.title }));

  return (
    <div className="relative">
      <PageSEO
        title={tp.seoTitle}
        description={tp.seoDescription}
        path={localePath('/what-we-do/telecommunications')}
        breadcrumbs={breadcrumbs}
        faq={tp.faq}
      />

      <SolutionBackdrop />
      <ScrollProgress />
      <SectionRail items={navItems} label={`${tp.coreSolutionsTitle} ${tp.coreSolutionsHighlight}`} />

      <SolutionHero
        breadcrumbs={breadcrumbs}
        badge={tp.badge}
        title={
          <>
            <GradientText>{tp.headlineHighlight}</GradientText> {tp.headlineSuffix}
          </>
        }
        subtitle={tp.subheadline}
        image={HERO_IMAGE}
        imageAlt={tp.heroImageAlt}
        primaryCta={{ to: localePath('/contact'), label: t.common.contactUs }}
        secondaryCta={{ targetId: 'business-unit', label: `${tp.coreSolutionsTitle} ${tp.coreSolutionsHighlight}` }}
        navItems={navItems}
        navLabel={`${tp.coreSolutionsTitle} ${tp.coreSolutionsHighlight}`}
      />

      <Ticker items={units.map((u) => u.title)} />

      <AlternatingRows
        header={{ id: 'business-unit', index: '01', eyebrow: tp.badge, lead: tp.coreSolutionsTitle, highlight: tp.coreSolutionsHighlight, subtitle: tp.coreSolutionsSubtitle }}
        items={units}
        visuals={UNITS}
        itemIds={units.map((_, i) => UNITS[i]?.id ?? `unit-${i}`)}
      />

      <HallmarksPanel
        header={{ id: 'service-Standards', index: '02', eyebrow: tp.badge, lead: tp.serviceStandardsTitle, highlight: tp.serviceStandardsHighlight }}
        items={tp.serviceStandards}
        icons={STANDARD_ICONS}
        image={STANDARDS_IMAGE}
      />

      <FAQSection items={tp.faq} subtitle={tp.faqSubtitle} />

      <RelatedSolutions current="telecom" />

      <CtaBand image={CTA_IMAGE} secondary={{ to: localePath('/what-we-do/command-control'), label: t.homePage.exploreCommandControl }} />

      <Footer />
    </div>
  );
}

export default TelecommunicationsPage;
