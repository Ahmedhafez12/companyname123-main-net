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

const glass = 'linear-gradient(160deg, rgba(0,94,150,0.28), rgba(0,30,45,0.72))';
const hairline = 'border border-white/[0.08]';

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

// ── Capability ticker ────────────────────────────────────────

function CapabilityTicker() {
  const { t } = useTranslation();
  const items = t.fwaPage.capabilities;
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((c) => (
        <li key={c} className="flex items-center gap-6 px-6 font-sans font-semibold uppercase tracking-[0.18em] rtl:tracking-normal text-sm sm:text-base text-white/80 whitespace-nowrap">
          {c}
          <span aria-hidden className="w-1.5 h-1.5 rotate-45" style={{ background: C.cta }} />
        </li>
      ))}
    </ul>
  );

  return (
    <div dir="ltr" className="relative border-y border-white/10 py-5 overflow-hidden" style={{ background: 'rgba(0,30,45,0.55)' }}>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10" style={{ background: 'linear-gradient(90deg, #00283A, transparent)' }} />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10" style={{ background: 'linear-gradient(270deg, #00283A, transparent)' }} />
      <div className="flex w-max marquee-track motion-reduce:[animation:none]" style={{ animationDuration: '40s' }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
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
              className={`relative overflow-hidden rounded-[2rem] ${hairline} p-6 sm:p-8`}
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

// ── 02 Solutions (mosaic) ────────────────────────────────────

function Solutions() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="solutions" className="relative py-12 md:py-20 scroll-mt-20">
      <div className="page-container">
        <SectionHeader index="02" eyebrow={fp.badge} lead={fp.solutionsTitle} highlight={fp.solutionsHighlight} subtitle={fp.solutionsSubtitle} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5">
          {fp.solutions.map((item, i) => {
            const visual = SOLUTION_VISUALS[i] ?? SOLUTION_VISUALS[0];
            const Icon = visual.icon;
            return (
              <motion.article
                key={item.title}
                {...reveal(0.05 * (i % 2), 24)}
                className={`group relative overflow-hidden rounded-[1.75rem] ${hairline} min-h-[340px] lg:min-h-[400px] flex flex-col justify-end ${SOLUTION_SPANS[i] ?? 'lg:col-span-6'}`}
                style={{ background: C.bg, boxShadow: '0 40px 80px -40px rgba(0,0,0,0.7)' }}
              >
                <img
                  src={visual.image}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${C.bg}10 0%, ${C.bg}66 40%, ${C.bg}F2 78%, ${C.bg} 100%)` }} />

                <div className="absolute top-5 inset-x-5 flex items-start justify-between">
                  <span className="w-12 h-12 rounded-2xl flex items-center justify-center backdrop-blur-md" style={{ background: `${C.cta}`, color: C.bg }}>
                    <Icon weight="bold" size={22} />
                  </span>
                  <span className="font-sans font-bold text-sm tabular-nums text-white/70">{pad(i + 1)}</span>
                </div>

                <div className="relative p-6 sm:p-7 lg:p-8">
                  <h3 className="font-sans font-bold text-white leading-tight mb-3" style={{ fontSize: 'clamp(1.3rem, 1.6vw, 1.7rem)' }}>
                    {item.title}
                  </h3>
                  <p className="font-body text-sm lg:text-[0.95rem] text-white/75 leading-relaxed max-w-xl">{item.description}</p>
                  <span
                    aria-hidden
                    className="block mt-5 h-[2px] w-12 rounded-full transition-all duration-500 group-hover:w-28"
                    style={{ background: `linear-gradient(90deg, ${C.cta}, ${C.secondary})` }}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── 03 Delivery (signal path) ────────────────────────────────

function Delivery() {
  const { t } = useTranslation();
  const { isRTL } = useLocale();
  const reduceMotion = useReducedMotion();
  const fp = t.fwaPage;
  const side = isRTL ? 'right' : 'left';

  return (
    <section id="delivery" className="relative py-12 md:py-20 scroll-mt-20">
      <div className="page-container">
        <div
          className={`relative overflow-hidden rounded-[2rem] ${hairline} px-6 py-12 sm:px-10 lg:px-14 lg:py-16`}
          style={{ background: `radial-gradient(80% 120% at 50% 0%, rgba(68,200,245,0.16), transparent 60%), ${C.bg}` }}
        >
          <SectionHeader index="03" eyebrow={fp.badge} lead={fp.processTitle} highlight={fp.processHighlight} subtitle={fp.processSubtitle} center />

          <div className="relative">
            {/* Path with a travelling pulse (desktop) */}
            <div aria-hidden className="hidden lg:block absolute top-[2.75rem] inset-x-[10%] h-px bg-white/15">
              <div className="absolute inset-0" style={{ background: `linear-gradient(${isRTL ? '270deg' : '90deg'}, ${C.secondary}, ${C.cta})`, opacity: 0.7 }} />
              {!reduceMotion && (
                <motion.span
                  className="absolute -top-[5px] w-[11px] h-[11px] rounded-full"
                  style={{ background: C.cta, boxShadow: `0 0 0 4px ${C.cta}33, 0 0 20px ${C.cta}` }}
                  initial={{ [side]: '0%' }}
                  animate={{ [side]: '100%' }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
                />
              )}
            </div>
            <div aria-hidden className="lg:hidden absolute top-6 bottom-6 start-[1.75rem] w-px" style={{ background: `linear-gradient(180deg, ${C.secondary}, ${C.cta})`, opacity: 0.6 }} />

            <ol className="grid grid-cols-1 lg:grid-cols-5 gap-9 lg:gap-6">
              {fp.processSteps.map((step, i) => {
                const Icon = PROCESS_ICONS[i] ?? Wrench;
                return (
                  <motion.li key={step.title} {...reveal(0.1 + i * 0.1, 18)} className="group relative flex lg:flex-col items-start lg:items-center gap-5 lg:text-center">
                    <span className="relative z-10 flex-shrink-0 w-14 h-14 lg:w-[5.5rem] lg:h-[5.5rem] rounded-full flex items-center justify-center" style={{ background: C.bg }}>
                      <span
                        className="w-14 h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{ background: `linear-gradient(140deg, ${C.cta}, ${C.accent})`, color: C.bg, boxShadow: `0 12px 30px -8px ${C.cta}88` }}
                      >
                        <Icon weight="bold" size={24} />
                      </span>
                    </span>
                    <div className="lg:mt-2">
                      <span className="block font-sans text-xs font-bold tabular-nums tracking-[0.2em] mb-1.5" style={{ color: C.secondary }}>
                        {pad(i + 1)}
                      </span>
                      <h3 className="font-sans font-bold text-white text-xl mb-2">{step.title}</h3>
                      <p className="font-body text-sm text-white/65 leading-relaxed max-w-[15rem] lg:mx-auto">{step.description}</p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 04 Competitive edge (pinned image + editorial list) ──────

function CompetitiveEdge() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="competitive-edge" className="relative py-12 md:py-20 scroll-mt-20">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.div {...reveal()}>
                <Eyebrow index="04" label={fp.badge} />
                <SectionTitle lead={fp.edgeTitle} highlight={fp.edgeHighlight} />
              </motion.div>
              <motion.div {...reveal(0.1)} className={`relative mt-8 overflow-hidden rounded-[1.75rem] ${hairline} aspect-[4/3] lg:aspect-[4/5]`}>
                <img src={EDGE_IMAGE} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 50%, ${C.bg}D9 100%)` }} />
                <div className="absolute bottom-0 inset-x-0 p-6 flex items-end gap-4">
                  <span className="font-sans font-bold leading-none" style={{ fontSize: '4rem' }}>
                    <GradientText>{pad(fp.edge.length)}</GradientText>
                  </span>
                  <span className="font-sans font-semibold text-white/85 text-sm leading-snug pb-2 max-w-[12rem]">
                    {fp.edgeTitle} {fp.edgeHighlight}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          <ol className="lg:col-span-7 flex flex-col">
            {fp.edge.map((item, i) => {
              const Icon = EDGE_ICONS[i] ?? Target;
              return (
                <motion.li
                  key={item.title}
                  {...reveal(0.05 * i, 18)}
                  className="group relative grid grid-cols-[auto_1fr] gap-x-5 sm:gap-x-7 py-7 lg:py-9 border-t border-white/10 last:border-b"
                >
                  <span className="font-sans font-bold tabular-nums leading-none text-white/20 transition-colors duration-300 group-hover:text-[#A6CE39]" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}>
                    {pad(i + 1)}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-3 font-sans font-bold text-white text-xl lg:text-2xl leading-snug mb-2">
                      <Icon weight="duotone" size={24} style={{ color: C.secondary }} className="flex-shrink-0" />
                      {item.title}
                    </h3>
                    <p className="font-body text-sm lg:text-base text-white/65 leading-relaxed max-w-xl">{item.description}</p>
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

// ── 05 Service hallmarks ─────────────────────────────────────

function Hallmarks() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="service-hallmarks" className="relative py-12 md:py-20 scroll-mt-20">
      <div className="page-container">
        <div className="rounded-[2rem] p-px" style={{ background: `linear-gradient(135deg, ${C.cta}99, transparent 35%, transparent 65%, ${C.secondary}99)` }}>
          <div className="relative overflow-hidden rounded-[calc(2rem-1px)] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
            <img src={HALLMARKS_IMAGE} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${C.bg}E8 0%, ${C.bg}F5 100%)` }} />

            <div className="relative">
              <SectionHeader index="05" eyebrow={fp.badge} lead={fp.hallmarksTitle} highlight={fp.hallmarksHighlight} center />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
                {fp.hallmarks.map((h, i) => {
                  const Icon = HALLMARK_ICONS[i] ?? CheckCircle;
                  return (
                    <motion.div key={h.title} {...reveal(0.08 * i, 20)} className="text-center">
                      <span
                        className="mx-auto mb-6 w-16 h-16 rounded-2xl flex items-center justify-center rotate-45"
                        style={{ background: `${C.cta}1A`, border: `1px solid ${C.cta}55` }}
                      >
                        <Icon weight="duotone" size={30} className="-rotate-45" style={{ color: C.cta }} />
                      </span>
                      <h3 className="font-sans font-bold text-white text-xl leading-snug mb-3">{h.title}</h3>
                      <p className="font-body text-sm lg:text-[0.95rem] text-white/70 leading-[1.75] max-w-sm mx-auto">{h.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 06 Tech stack (alternating rows) ─────────────────────────

function TechStack() {
  const { t } = useTranslation();
  const fp = t.fwaPage;

  return (
    <section id="tech-stack" className="relative py-12 md:py-20 scroll-mt-20">
      <div className="page-container">
        <SectionHeader index="06" eyebrow={fp.badge} lead={fp.techStackTitle} highlight={fp.techStackHighlight} subtitle={fp.techStackSubtitle} />

        <div className="flex flex-col gap-10 lg:gap-12">
          {fp.techStack.map((item, i) => {
            const visual = TECH_VISUALS[i] ?? TECH_VISUALS[0];
            const Icon = visual.icon;
            const flip = i % 2 === 1;
            return (
              <motion.article key={item.title} {...reveal(0.05, 28)} className="group grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
                <div className={`lg:col-span-5 relative overflow-hidden rounded-[1.75rem] ${hairline} aspect-[16/10] ${flip ? 'lg:order-2' : ''}`} style={{ boxShadow: '0 40px 80px -40px rgba(0,0,0,0.7)' }}>
                  <img src={visual.image} alt={item.title} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 55%, ${C.bg}99 100%)` }} />
                </div>
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-4 mb-5">
                    <span className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: C.cta, color: C.bg }}>
                      <Icon weight="bold" size={22} />
                    </span>
                    <span className="font-sans font-bold text-sm tabular-nums tracking-[0.2em] text-white/40">
                      {pad(i + 1)} / {pad(fp.techStack.length)}
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-white leading-tight mb-4" style={{ fontSize: 'clamp(1.5rem, 2.2vw, 2.1rem)' }}>
                    {item.title}
                  </h3>
                  <ul className="flex flex-wrap gap-2 mb-5">
                    {item.vendors.split(' · ').map((v) => (
                      <li key={v} className="rounded-full px-3.5 py-1 font-sans text-xs sm:text-sm font-semibold" style={{ color: C.secondary, background: `${C.secondary}14`, border: `1px solid ${C.secondary}40` }}>
                        {v}
                      </li>
                    ))}
                  </ul>
                  <p className="font-body text-sm lg:text-base text-white/70 leading-[1.8]">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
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
                className={`group relative overflow-hidden rounded-[1.5rem] ${hairline} p-6 flex flex-col transition-all duration-500 hover:-translate-y-1.5 hover:border-[#A6CE39]/50 ${i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
                style={{ background: glass }}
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

      {/* Deep navy backdrop with soft glows, so the content keeps its contrast all the way down. */}
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none -z-10"
        style={{
          background: `radial-gradient(60% 50% at 85% 10%, rgba(68,200,245,0.10), transparent 70%), radial-gradient(50% 45% at 10% 90%, rgba(166,206,57,0.07), transparent 70%), linear-gradient(180deg, #00283A 0%, #00334D 50%, #002536 100%)`,
        }}
      />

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

      <CapabilityTicker />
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
