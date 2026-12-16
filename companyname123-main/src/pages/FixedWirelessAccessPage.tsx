import { m as motion, useReducedMotion } from 'framer-motion';
import {
  ArrowsClockwise,
  Broadcast,
  Buildings,
  CellTower,
  ChartLineUp,
  CheckCircle,
  Factory,
  Gauge,
  Handshake,
  HardHat,
  Lifebuoy,
  MagnifyingGlass,
  MapPin,
  PencilRuler,
  Plugs,
  SealCheck,
  ShieldStar,
  Stack,
  Strategy,
  Target,
  Toolbox,
  Train,
  Waveform,
  WifiHigh,
  Wrench,
  ArrowsLeftRight,
} from '@phosphor-icons/react';
import PageSEO from '../utils/PageSEO';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';
import LogoPlate from '../components/brands/LogoPlate';
import { useTranslation, useLocale } from '../i18n';
import { CtaBand, GradientText, SectionHeader, SolutionHero } from '../components/solutions/SolutionKit';
import { C, pad, reveal, useHashScroll } from '../components/solutions/solutionKitUtils';

const TEL = '/assets/Telecommunications/';
const CC = '/assets/CommandandControl/';
const MODERN = 'Modern_premium_corporate_photography_for_a_network_';

const PATH = '/what-we-do/fixed-wireless-access';
const HERO_IMAGE = `${TEL}Telecom_tower_connecting_landscape_7cdb458686.webp`;
const CTA_IMAGE = `${TEL}${MODERN}delpmaspu.webp`;
const EDGE_IMAGE = `${TEL}${MODERN}926ae64b7c.webp`;
const HALLMARKS_IMAGE = `${TEL}Network_company_server_corridor_a386952677.webp`;

const STRENGTH_ICONS = [PencilRuler, CellTower, SealCheck];

const SOLUTION_VISUALS = [
  { icon: CellTower, image: `${TEL}Telecom_tower_with_glowing_waves_ae5fd516ef.webp` },
  { icon: Broadcast, image: `${TEL}${MODERN}17ab39d0a6.webp` },
  { icon: ArrowsLeftRight, image: `${TEL}Satellite_dish_array_signal_beams_15aa8e2a0d.webp` },
  { icon: WifiHigh, image: `${CC}${MODERN}0375503d93.webp` },
  { icon: Plugs, image: `${TEL}${MODERN}45a0fc7f40.webp` },
  { icon: Toolbox, image: `${TEL}${MODERN}3245f7ce8c.webp` },
];

const PROCESS_ICONS = [Handshake, MagnifyingGlass, PencilRuler, HardHat, Wrench];
const EDGE_ICONS = [Target, Stack, Waveform, ArrowsClockwise, Lifebuoy];
const HALLMARK_ICONS = [CheckCircle, Gauge, Strategy];

const TECH_VISUALS = [
  { icon: Broadcast, image: `${TEL}${MODERN}541700df21.webp` },
  { icon: ArrowsLeftRight, image: `${TEL}Satellite_dish_array_signal_beams_facef61a0d.webp` },
  { icon: Plugs, image: `${TEL}${MODERN}delpmaspu12.webp` },
  { icon: ChartLineUp, image: `${CC}${MODERN}9802d7d127.webp` },
];

const INDUSTRY_ICONS = [CellTower, Buildings, Train, ShieldStar, Factory];

const PARTNER_LOGOS: Record<string, string> = {
  Nokia: '/assets/logos/nokia.svg',
  'Cambium Networks': '/assets/Cambium-Networks-Logo.webp',
};

const cardBg = 'linear-gradient(160deg, rgba(0,94,150,0.32), rgba(0,44,61,0.80))';

// ── 01 Introduction ──────────────────────────────────────────

function Introduction() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="introduction" className="relative py-20 md:py-28 scroll-mt-20">
      <div className="page-container">
        <SectionHeader index="01" eyebrow={fp.badge} lead={fp.introTitle} highlight={fp.introHighlight} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7">
            <motion.p {...reveal(0.05)} className="font-body text-white/80 text-base lg:text-lg leading-[1.85] mb-10">
              {fp.introBody}
            </motion.p>

            <ul className="flex flex-col gap-4">
              {fp.strengths.map((s, i) => {
                const Icon = STRENGTH_ICONS[i] ?? CheckCircle;
                return (
                  <motion.li
                    key={s.title}
                    {...reveal(0.08 + i * 0.08, 18)}
                    className="flex gap-5 rounded-[1.25rem] border border-white/10 p-5 lg:p-6"
                    style={{ background: cardBg }}
                  >
                    <span className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${C.cta}1F`, color: C.cta, border: `1px solid ${C.cta}40` }}>
                      <Icon weight="duotone" size={24} />
                    </span>
                    <div>
                      <h3 className="font-sans font-bold text-white text-lg mb-1.5">{s.title}</h3>
                      <p className="font-body text-sm text-white/70 leading-relaxed">{s.description}</p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            {fp.stats.map((s, i) => (
              <motion.div
                key={s.label}
                {...reveal(0.1 + i * 0.08, 18)}
                className="rounded-[1.25rem] border border-white/10 p-6 lg:p-7 flex items-center gap-6"
                style={{ background: 'rgba(0,44,61,0.55)', backdropFilter: 'blur(10px)' }}
              >
                <span className="font-sans font-bold leading-none tabular-nums flex-shrink-0" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.25rem)' }}>
                  <GradientText>{s.value}</GradientText>
                </span>
                <span className="font-body text-sm lg:text-base text-white/75 leading-snug">{s.label}</span>
              </motion.div>
            ))}

            <motion.div {...reveal(0.35, 18)} className="rounded-[1.25rem] border border-white/10 p-6 lg:p-7" style={{ background: 'rgba(0,44,61,0.55)' }}>
              <span className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/55 mb-4">
                <MapPin weight="fill" size={16} style={{ color: C.cta }} />
                {fp.locationsLabel}
              </span>
              <ul className="flex flex-wrap gap-2">
                {fp.locations.map((city) => (
                  <li key={city} className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-sans text-sm font-medium text-white/90">
                    {city}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 02 Solutions ─────────────────────────────────────────────

function Solutions() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="solutions" className="relative py-16 md:py-24 scroll-mt-20">
      <div className="page-container">
        <SectionHeader index="02" eyebrow={fp.badge} lead={fp.solutionsTitle} highlight={fp.solutionsHighlight} subtitle={fp.solutionsSubtitle} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {fp.solutions.map((item, i) => {
            const visual = SOLUTION_VISUALS[i] ?? SOLUTION_VISUALS[0];
            const Icon = visual.icon;
            return (
              <motion.article
                key={item.title}
                {...reveal(0.06 * (i % 3), 26)}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 flex flex-col transition-all duration-500 hover:-translate-y-1 hover:border-white/25"
                style={{ background: cardBg, boxShadow: '0 30px 60px -30px rgba(0,0,0,0.55)' }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={visual.image} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 35%, ${C.bg}F0 100%)` }} />
                  <span className="absolute top-4 start-4 rounded-full border border-white/20 bg-black/25 backdrop-blur-md px-3 py-1 font-sans text-xs font-bold tabular-nums" style={{ color: C.cta }}>
                    {pad(i + 1)}
                  </span>
                </div>
                <div className="relative p-6 lg:p-7 -mt-9 flex-1">
                  <span
                    className="inline-flex w-12 h-12 rounded-2xl items-center justify-center mb-4 transition-transform duration-300 group-hover:-translate-y-1"
                    style={{ background: C.cta, color: C.bg, boxShadow: `0 14px 30px -10px ${C.cta}99` }}
                  >
                    <Icon weight="duotone" size={24} />
                  </span>
                  <h3 className="font-sans font-bold text-white text-xl leading-snug mb-2.5">{item.title}</h3>
                  <p className="font-body text-sm text-white/70 leading-relaxed">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── 03 Delivery process ──────────────────────────────────────

function Delivery() {
  const { t } = useTranslation();
  const { isRTL } = useLocale();
  const reduceMotion = useReducedMotion();
  const fp = t.fwaPage;

  return (
    <section id="delivery" className="relative py-16 md:py-24 scroll-mt-20">
      <div className="page-container">
        <SectionHeader index="03" eyebrow={fp.badge} lead={fp.processTitle} highlight={fp.processHighlight} subtitle={fp.processSubtitle} center />

        <div className="relative">
          <div aria-hidden className="hidden lg:block absolute top-8 inset-x-[10%] h-[2px] bg-white/10 overflow-hidden rounded-full">
            <motion.div
              className={`absolute inset-0 ${isRTL ? 'origin-right' : 'origin-left'}`}
              style={{ background: `linear-gradient(${isRTL ? '270deg' : '90deg'}, ${C.secondary}, ${C.cta})` }}
              initial={{ scaleX: reduceMotion ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.6 }}
            />
          </div>
          <div aria-hidden className="lg:hidden absolute top-8 bottom-8 start-8 w-[2px] bg-gradient-to-b from-[#44C8F5] to-[#A6CE39] opacity-60" />

          <ol className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6">
            {fp.processSteps.map((step, i) => {
              const Icon = PROCESS_ICONS[i] ?? Wrench;
              return (
                <motion.li key={step.title} {...reveal(0.15 + i * 0.12, 20)} className="group relative flex lg:flex-col items-start lg:items-center gap-5 lg:text-center">
                  <span
                    className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ background: C.bg, color: C.cta, border: `2px solid ${C.cta}`, boxShadow: `0 0 0 8px ${C.bg}80, 0 0 30px ${C.cta}40` }}
                  >
                    <Icon weight="duotone" size={26} />
                  </span>
                  <div className="lg:mt-3">
                    <span className="block font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45 mb-1.5 tabular-nums">{pad(i + 1)}</span>
                    <h3 className="font-sans font-bold text-white text-xl mb-2">{step.title}</h3>
                    <p className="font-body text-sm text-white/65 leading-relaxed max-w-[16rem] lg:mx-auto">{step.description}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ── 04 Competitive edge (bento) ──────────────────────────────

function CompetitiveEdge() {
  const { t } = useTranslation();
  const { isRTL } = useLocale();
  const fp = t.fwaPage;
  const spans = ['lg:col-span-2 sm:col-span-2', '', '', '', ''];

  return (
    <section id="competitive-edge" className="relative py-16 md:py-24 scroll-mt-20">
      <div className="page-container">
        <SectionHeader index="04" eyebrow={fp.badge} lead={fp.edgeTitle} highlight={fp.edgeHighlight} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fp.edge.map((item, i) => {
            const Icon = EDGE_ICONS[i] ?? Target;
            const featured = i === 0;
            return (
              <motion.article
                key={item.title}
                {...reveal(0.06 * i, 24)}
                className={`group relative overflow-hidden rounded-[1.5rem] border border-white/10 p-7 lg:p-8 flex flex-col min-h-[240px] transition-all duration-500 hover:-translate-y-1 hover:border-white/25 ${spans[i]}`}
                style={{
                  background: featured ? C.bg : 'linear-gradient(160deg, rgba(0,94,150,0.35), rgba(0,44,61,0.78))',
                  backdropFilter: featured ? undefined : 'blur(10px)',
                  boxShadow: '0 30px 60px -30px rgba(0,0,0,0.55)',
                }}
              >
                {featured && (
                  <>
                    <img src={EDGE_IMAGE} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(${isRTL ? '270deg' : '90deg'}, ${C.bg}F7 0%, ${C.bg}CC 50%, ${C.bg}40 100%)` }} />
                  </>
                )}
                <div
                  aria-hidden
                  className="absolute top-0 inset-x-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${C.cta}, ${C.secondary}, transparent)` }}
                />
                <div className="relative flex items-center justify-between mb-auto">
                  <span className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${C.cta}1F`, color: C.cta, border: `1px solid ${C.cta}40` }}>
                    <Icon weight="duotone" size={24} />
                  </span>
                  <span className="font-sans text-xs font-semibold tabular-nums text-white/40">{pad(i + 1)}</span>
                </div>
                <div className={`relative mt-8 ${featured ? 'max-w-md' : ''}`}>
                  <h3 className={`font-sans font-bold text-white leading-snug mb-3 ${featured ? 'text-2xl lg:text-3xl' : 'text-lg lg:text-xl'}`}>{item.title}</h3>
                  <p className={`font-body text-white/70 leading-relaxed ${featured ? 'text-base' : 'text-sm'}`}>{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── 05 Service hallmarks ─────────────────────────────────────

function Hallmarks() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="service-hallmarks" className="relative py-16 md:py-24 scroll-mt-20">
      <div className="page-container">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <img src={HALLMARKS_IMAGE} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${C.bg}E6 0%, ${C.bg}F2 100%)` }} />

          <div className="relative">
            <SectionHeader index="05" eyebrow={fp.badge} lead={fp.hallmarksTitle} highlight={fp.hallmarksHighlight} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {fp.hallmarks.map((h, i) => {
                const Icon = HALLMARK_ICONS[i] ?? CheckCircle;
                return (
                  <motion.div key={h.title} {...reveal(0.08 * i, 20)} className="border-t border-white/15 pt-6">
                    <Icon weight="duotone" size={34} className="mb-4" style={{ color: C.cta }} />
                    <h3 className="font-sans font-bold text-white text-xl leading-snug mb-3">{h.title}</h3>
                    <p className="font-body text-sm lg:text-[0.95rem] text-white/75 leading-[1.75]">{h.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 06 Tech stack ────────────────────────────────────────────

function TechStack() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="tech-stack" className="relative py-16 md:py-24 scroll-mt-20">
      <div className="page-container">
        <SectionHeader index="06" eyebrow={fp.badge} lead={fp.techStackTitle} highlight={fp.techStackHighlight} subtitle={fp.techStackSubtitle} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {fp.techStack.map((item, i) => {
            const visual = TECH_VISUALS[i] ?? TECH_VISUALS[0];
            const Icon = visual.icon;
            return (
              <motion.article
                key={item.title}
                {...reveal(0.08 * (i % 2), 28)}
                className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 flex flex-col transition-all duration-500 hover:border-white/25"
                style={{ background: 'linear-gradient(180deg, rgba(0,94,150,0.30), rgba(0,44,61,0.85))', boxShadow: '0 40px 80px -40px rgba(0,0,0,0.6)' }}
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={visual.image} alt={item.title} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, ${C.bg}E6 100%)` }} />
                  <span className="absolute top-5 start-5 rounded-full border border-white/20 bg-black/25 backdrop-blur-md px-3 py-1 font-sans text-xs font-bold tabular-nums" style={{ color: C.cta }}>
                    {pad(i + 1)}
                  </span>
                </div>
                <div className="relative p-7 lg:p-8 -mt-10">
                  <span
                    className="inline-flex w-14 h-14 rounded-2xl items-center justify-center mb-5 transition-transform duration-300 group-hover:-translate-y-1"
                    style={{ background: C.cta, color: C.bg, boxShadow: `0 14px 30px -10px ${C.cta}99` }}
                  >
                    <Icon weight="duotone" size={26} />
                  </span>
                  <h3 className="font-sans font-bold text-white text-2xl leading-tight mb-2">{item.title}</h3>
                  <p className="font-sans text-sm font-semibold mb-3" style={{ color: C.secondary }}>{item.vendors}</p>
                  <p className="font-body text-sm lg:text-[0.95rem] text-white/70 leading-[1.75]">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── 07 Industries ────────────────────────────────────────────

function Industries() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="industries" className="relative py-16 md:py-24 scroll-mt-20">
      <div className="page-container">
        <SectionHeader index="07" eyebrow={fp.badge} lead={fp.industriesTitle} highlight={fp.industriesHighlight} subtitle={fp.industriesSubtitle} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {fp.industries.map((item, i) => {
            const Icon = INDUSTRY_ICONS[i] ?? Buildings;
            // Three cards on the first row, two wider ones on the second.
            const span = i < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <motion.div
                key={item.title}
                {...reveal(0.05 * i, 18)}
                className={`group relative overflow-hidden rounded-[1.5rem] border border-white/10 p-6 lg:p-7 transition-all duration-400 hover:-translate-y-1 hover:border-white/25 ${span} ${i === 4 ? 'sm:col-span-2' : ''}`}
                style={{ background: cardBg, backdropFilter: 'blur(10px)' }}
              >
                <span
                  className="inline-flex w-11 h-11 rounded-xl items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-[#A6CE39] group-hover:text-[#002C3D]"
                  style={{ background: `${C.secondary}1F`, color: C.secondary }}
                >
                  <Icon weight="duotone" size={22} />
                </span>
                <h3 className="font-sans font-bold text-white text-lg mb-1.5">{item.title}</h3>
                <p className="font-body text-sm text-white/65 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── 08 Partners ──────────────────────────────────────────────

function Partners() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="partners" className="relative py-16 md:py-24 scroll-mt-20">
      <div className="page-container">
        <SectionHeader index="08" eyebrow={fp.badge} lead={fp.partnersTitle} highlight={fp.partnersHighlight} subtitle={fp.partnersSubtitle} />

        <div className="flex flex-col gap-10">
          {fp.partnerGroups.map((group, gi) => (
            <motion.div key={group.title} {...reveal(0.06 * gi, 20)}>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/55 mb-4">{group.title}</h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {group.partners.map((p) => (
                  <li key={p.name} className="overflow-hidden rounded-[1.25rem] border border-white/10" style={{ background: cardBg }}>
                    <LogoPlate name={p.name} logo={PARTNER_LOGOS[p.name]} className="aspect-[16/9]" imgClassName="max-h-[42%] max-w-[64%]" />
                    <p className="px-4 py-3 font-body text-xs sm:text-sm text-white/75 leading-snug">{p.role}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Page ─────────────────────────────────────────────────────

export default function FixedWirelessAccessPage() {
  const { t } = useTranslation();
  const { localePath } = useLocale();
  const fp = t.fwaPage;
  useHashScroll();

  const breadcrumbs = [
    { name: fp.breadcrumbs.home, path: localePath('/') },
    { name: fp.breadcrumbs.fwa, path: localePath(PATH) },
  ];

  const navItems = [
    { id: 'introduction', label: `${fp.introTitle} ${fp.introHighlight}` },
    { id: 'solutions', label: `${fp.solutionsTitle} ${fp.solutionsHighlight}` },
    { id: 'delivery', label: `${fp.processTitle} ${fp.processHighlight}` },
    { id: 'competitive-edge', label: `${fp.edgeTitle} ${fp.edgeHighlight}` },
    { id: 'tech-stack', label: `${fp.techStackTitle} ${fp.techStackHighlight}` },
    { id: 'industries', label: `${fp.industriesTitle} ${fp.industriesHighlight}` },
    { id: 'partners', label: `${fp.partnersTitle} ${fp.partnersHighlight}` },
  ];

  return (
    <div className="relative">
      <PageSEO title={fp.seoTitle} description={fp.seoDescription} path={localePath(PATH)} breadcrumbs={breadcrumbs} faq={fp.faq} />

      <div className="fixed inset-0 bg-[#005E96] opacity-20 pointer-events-none -z-10" />

      <SolutionHero
        breadcrumbs={breadcrumbs}
        badge={fp.badge}
        title={
          <>
            {fp.headline} <GradientText>{fp.headlineHighlight}</GradientText>
          </>
        }
        subtitle={fp.subheadline}
        image={HERO_IMAGE}
        imageAlt={fp.heroImageAlt}
        primaryCta={{ to: localePath('/contact'), label: t.common.contactUs }}
        secondaryCta={{ targetId: 'solutions', label: `${fp.solutionsTitle} ${fp.solutionsHighlight}` }}
        navItems={navItems}
        navLabel={fp.badge}
      />

      <Introduction />
      <Solutions />
      <Delivery />
      <CompetitiveEdge />
      <Hallmarks />
      <TechStack />
      <Industries />
      <Partners />

      <FAQSection items={fp.faq} subtitle={fp.faqSubtitle} />

      <CtaBand image={CTA_IMAGE} secondary={{ to: localePath('/what-we-do/telecommunications'), label: t.homePage.exploreTelecom }} />

      <Footer />
    </div>
  );
}
