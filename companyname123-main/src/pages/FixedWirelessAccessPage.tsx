import { m as motion, useReducedMotion } from 'framer-motion';
import {
  ArrowsClockwise,
  ArrowsLeftRight,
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
} from '@phosphor-icons/react';
import PageSEO from '../utils/PageSEO';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';
import LogoPlate from '../components/brands/LogoPlate';
import { useTranslation, useLocale } from '../i18n';
import { CtaBand, Eyebrow, GradientText, SectionHeader, SectionTitle, SolutionHero } from '../components/solutions/SolutionKit';
import { C, GLASS, HAIRLINE, pad, reveal, useHashScroll } from '../components/solutions/solutionKitUtils';
import { AlternatingRows, EditorialList, HallmarksPanel, PhotoMosaic, RelatedSolutions, SignalProcess, ScrollProgress, SectionRail, SolutionBackdrop, Ticker } from '../components/solutions/SolutionSections';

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
// Staggered mosaic on large screens: wide/narrow, narrow/wide, half/half.
const SOLUTION_SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-6', 'lg:col-span-6'];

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


// ── Coverage map ─────────────────────────────────────────────
// The five cities placed by longitude/latitude (an equirectangular sketch,
// not a border map), with animated radio links out from the Riyadh HQ.

const CITY_POINTS = [
  { x: 252, y: 119, dx: 0, dy: 34, anchor: 'middle' }, // Riyadh (HQ)
  { x: 52, y: 203, dx: -8, dy: -16, anchor: 'start' }, // Jeddah
  { x: 346, y: 78, dx: 0, dy: 26, anchor: 'middle' }, // Al Khobar
  { x: 331, y: 59, dx: -14, dy: 5, anchor: 'end' }, // Jubail
  { x: 140, y: 288, dx: 14, dy: 5, anchor: 'start' }, // Abha
] as const;

function linkPath(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const bend = Math.min(40, len * 0.22);
  // Control point pushed sideways from the midpoint, for a gentle arc.
  return `M${a.x},${a.y} Q${mx - (dy / len) * bend},${my + (dx / len) * bend} ${b.x},${b.y}`;
}

function CoverageMap({ cities, label }: { cities: string[]; label: string }) {
  const reduceMotion = useReducedMotion();
  const hq = CITY_POINTS[0];

  return (
    <svg viewBox="0 0 400 330" role="img" aria-label={`${label}: ${cities.join(', ')}`} className="w-full h-auto" style={{ direction: 'ltr' }}>
      <defs>
        <pattern id="fwa-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill="rgba(255,255,255,0.10)" />
        </pattern>
        <linearGradient id="fwa-link" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.cta} />
          <stop offset="1" stopColor={C.secondary} />
        </linearGradient>
        <radialGradient id="fwa-glow">
          <stop offset="0" stopColor={C.secondary} stopOpacity="0.35" />
          <stop offset="1" stopColor={C.secondary} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="330" fill="url(#fwa-dots)" />
      <circle cx={hq.x} cy={hq.y} r="120" fill="url(#fwa-glow)" />

      {CITY_POINTS.slice(1).map((p, i) => {
        const d = linkPath(hq, p);
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <motion.path
              d={d}
              fill="none"
              stroke="url(#fwa-link)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="3 9"
              initial={{ strokeDashoffset: 0 }}
              animate={reduceMotion ? undefined : { strokeDashoffset: -24 }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
            />
          </g>
        );
      })}

      {!reduceMotion &&
        [0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={hq.x}
            cy={hq.y}
            fill="none"
            stroke={C.cta}
            strokeWidth="1.5"
            initial={{ r: 8, opacity: 0.7 }}
            animate={{ r: 56, opacity: 0 }}
            transition={{ duration: 3, delay: i, repeat: Infinity, ease: 'easeOut' }}
          />
        ))}

      {CITY_POINTS.map((p, i) => {
        const isHq = i === 0;
        return (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={isHq ? 14 : 10} fill={isHq ? C.cta : C.secondary} opacity="0.18" />
            <circle cx={p.x} cy={p.y} r={isHq ? 7 : 5} fill={isHq ? C.cta : C.secondary} stroke={C.bg} strokeWidth="2" />
            <text
              x={p.x + p.dx}
              y={p.y + p.dy}
              textAnchor={p.anchor}
              fill={isHq ? C.cta : 'rgba(255,255,255,0.9)'}
              fontSize={isHq ? 15 : 13}
              fontWeight={isHq ? 700 : 600}
              fontFamily="inherit"
            >
              {cities[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ── 01 Introduction ──────────────────────────────────────────

function Introduction() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="introduction" className="relative py-12 md:py-20 scroll-mt-20">
      <div className="page-container">
        <motion.div {...reveal()} className="mb-10 lg:mb-14">
          <Eyebrow index="01" label={fp.badge} />
          <SectionTitle lead={fp.introTitle} highlight={fp.introHighlight} />
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <motion.p {...reveal(0.08)} className="font-body text-white/75 text-base lg:text-[1.05rem] leading-[1.85]">
              {fp.introBody}
            </motion.p>

            <ul className="mt-10 flex flex-col">
              {fp.strengths.map((s, i) => {
                const Icon = STRENGTH_ICONS[i] ?? CheckCircle;
                return (
                  <motion.li key={s.title} {...reveal(0.12 + i * 0.08, 16)} className="flex gap-5 py-5 border-t border-white/10 last:border-b">
                    <span className="flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center" style={{ background: C.cta, color: C.bg }}>
                      <Icon weight="bold" size={20} />
                    </span>
                    <div>
                      <h3 className="font-sans font-bold text-white text-lg mb-1">{s.title}</h3>
                      <p className="font-body text-sm text-white/65 leading-relaxed">{s.description}</p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          <motion.div {...reveal(0.1)} className="lg:col-span-6">
            <div
              className={`relative overflow-hidden rounded-[2rem] ${HAIRLINE} p-6 sm:p-8`}
              style={{ background: `radial-gradient(120% 90% at 70% 30%, rgba(0,94,150,0.45), ${C.bg} 70%)`, boxShadow: `0 50px 100px -40px rgba(0,0,0,0.7), 0 0 120px -50px ${C.secondary}66` }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">{fp.locationsLabel}</span>
                <span className="flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: C.cta }}>
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inset-0 rounded-full animate-ping" style={{ background: C.cta, opacity: 0.6 }} />
                    <span className="relative w-2 h-2 rounded-full" style={{ background: C.cta }} />
                  </span>
                  {pad(fp.locations.length)}
                </span>
              </div>
              <CoverageMap cities={fp.locations} label={fp.locationsLabel} />
            </div>
          </motion.div>
        </div>

        {/* Stats band */}
        <motion.dl {...reveal(0.1)} className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-3 border-y border-white/10">
          {fp.stats.map((s, i) => (
            <div key={s.label} className={`py-8 sm:px-8 sm:first:ps-0 ${i > 0 ? 'border-t sm:border-t-0 sm:border-s border-white/10' : ''}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-sans font-bold leading-none tabular-nums mb-3" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', letterSpacing: '-0.03em' }}>
                <GradientText>{s.value}</GradientText>
              </dd>
              <dd className="font-body text-sm lg:text-base text-white/70 leading-snug max-w-[18rem]">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

// ── 07 Industries ────────────────────────────────────────

function Industries() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="industries" className="relative py-12 md:py-20 scroll-mt-20">
      <div className="page-container">
        <SectionHeader index="07" eyebrow={fp.badge} lead={fp.industriesTitle} highlight={fp.industriesHighlight} subtitle={fp.industriesSubtitle} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {fp.industries.map((item, i) => {
            const Icon = INDUSTRY_ICONS[i] ?? Buildings;
            return (
              <motion.div
                key={item.title}
                {...reveal(0.05 * i, 18)}
                className={`group relative overflow-hidden rounded-[1.5rem] ${HAIRLINE} p-6 flex flex-col transition-all duration-500 hover:-translate-y-1.5 hover:border-[#A6CE39]/50 ${i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
                style={{ background: GLASS }}
              >
                <span aria-hidden className="absolute top-0 inset-x-0 h-[3px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rtl:origin-right" style={{ background: `linear-gradient(90deg, ${C.cta}, ${C.secondary})` }} />
                <Icon aria-hidden weight="thin" size={150} className="absolute -bottom-8 -end-8 text-white/[0.05] transition-colors duration-500 group-hover:text-[#A6CE39]/[0.12]" />
                <div className="relative flex items-center justify-between mb-6">
                  <span className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300 group-hover:bg-[#A6CE39] group-hover:text-[#002C3D]" style={{ background: `${C.secondary}1F`, color: C.secondary }}>
                    <Icon weight="duotone" size={24} />
                  </span>
                  <span className="font-sans text-xs font-bold tabular-nums text-white/35">{pad(i + 1)}</span>
                </div>
                <h3 className="relative font-sans font-bold text-white text-lg leading-snug mb-2">{item.title}</h3>
                <p className="relative font-body text-sm text-white/65 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── 08 Partners ──────────────────────────────────────────

function Partners() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="partners" className="relative py-12 md:py-20 scroll-mt-20">
      <div className="page-container">
        <SectionHeader index="08" eyebrow={fp.badge} lead={fp.partnersTitle} highlight={fp.partnersHighlight} subtitle={fp.partnersSubtitle} />

        <div className="flex flex-col gap-10">
          {fp.partnerGroups.map((group, gi) => (
            <motion.div key={group.title} {...reveal(0.06 * gi, 20)}>
              <div className="flex items-center gap-4 mb-5">
                <h3 className="font-sans font-bold text-white text-lg lg:text-xl">{group.title}</h3>
                <span className="flex-1 h-px bg-white/10" />
                <span className="font-sans font-bold text-sm tabular-nums" style={{ color: C.cta }}>{pad(group.partners.length)}</span>
              </div>
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
                {group.partners.map((p) => (
                  <li key={p.name} className="group overflow-hidden rounded-[1.25rem] bg-white transition-transform duration-300 hover:-translate-y-1" style={{ boxShadow: '0 24px 50px -28px rgba(0,0,0,0.7)' }}>
                    <LogoPlate name={p.name} logo={PARTNER_LOGOS[p.name]} className="aspect-[16/9]" imgClassName="max-h-[40%] max-w-[64%]" />
                    <p className="px-4 py-2.5 font-sans text-xs font-semibold text-[#005E96] border-t border-[#002C3D]/10 leading-snug">{p.role}</p>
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

      <SolutionBackdrop />
      <ScrollProgress />
      <SectionRail items={navItems} label={fp.badge} />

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

      <Ticker items={fp.capabilities} />
      <Introduction />
      <PhotoMosaic
        header={{ id: 'solutions', index: '02', eyebrow: fp.badge, lead: fp.solutionsTitle, highlight: fp.solutionsHighlight, subtitle: fp.solutionsSubtitle }}
        items={fp.solutions}
        visuals={SOLUTION_VISUALS}
        spans={SOLUTION_SPANS}
      />
      <SignalProcess
        header={{ id: 'delivery', index: '03', eyebrow: fp.badge, lead: fp.processTitle, highlight: fp.processHighlight, subtitle: fp.processSubtitle }}
        steps={fp.processSteps}
        icons={PROCESS_ICONS}
      />
      <EditorialList
        header={{ id: 'competitive-edge', index: '04', eyebrow: fp.badge, lead: fp.edgeTitle, highlight: fp.edgeHighlight }}
        items={fp.edge}
        icons={EDGE_ICONS}
        image={EDGE_IMAGE}
      />
      <HallmarksPanel
        header={{ id: 'service-hallmarks', index: '05', eyebrow: fp.badge, lead: fp.hallmarksTitle, highlight: fp.hallmarksHighlight }}
        items={fp.hallmarks}
        icons={HALLMARK_ICONS}
        image={HALLMARKS_IMAGE}
      />
      <AlternatingRows
        header={{ id: 'tech-stack', index: '06', eyebrow: fp.badge, lead: fp.techStackTitle, highlight: fp.techStackHighlight, subtitle: fp.techStackSubtitle }}
        items={fp.techStack}
        visuals={TECH_VISUALS}
      />
      <Industries />
      <Partners />

      <FAQSection items={fp.faq} subtitle={fp.faqSubtitle} />

      <RelatedSolutions current="fwa" />

      <CtaBand image={CTA_IMAGE} secondary={{ to: localePath('/what-we-do/telecommunications'), label: t.homePage.exploreTelecom }} />

      <Footer />
    </div>
  );
}
