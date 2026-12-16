import React, { useEffect, useState } from 'react';
import { m as motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation, useLocale } from '../../i18n';
import { DirectionalArrow, Eyebrow, GradientText, SectionHeader, SectionTitle } from './SolutionKit';
import { C, GLASS, HAIRLINE, SOLUTION_PAGES, SolutionKey, pad, reveal } from './solutionKitUtils';

// Section layouts shared by the solution pages (Telecommunications,
// Command & Control, Fixed Wireless Access). Each takes its copy and visuals
// as props, so every page keeps its own content.

type Icon = React.ElementType;
type Item = { title: string; description: string };
type Header = { id: string; index: string; eyebrow: string; lead: string; highlight?: string; subtitle?: string };

const SECTION = 'relative py-12 md:py-20 scroll-mt-20';

// ── Page backdrop ────────────────────────────────────────────

/** Deep navy backdrop with soft glows, so content keeps its contrast all the way down. */
export function SolutionBackdrop() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 pointer-events-none -z-10"
      style={{
        background:
          'radial-gradient(60% 50% at 85% 10%, rgba(68,200,245,0.10), transparent 70%), radial-gradient(50% 45% at 10% 90%, rgba(166,206,57,0.07), transparent 70%), linear-gradient(180deg, #00283A 0%, #00334D 50%, #002536 100%)',
      }}
    />
  );
}

// ── Capability ticker ────────────────────────────────────────

/** Scrolling band of short labels. Laid out left-to-right in both languages (it scrolls the other way in Arabic). */
export function Ticker({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((c) => (
        <li
          key={c}
          className="flex items-center gap-6 px-6 font-sans font-semibold uppercase tracking-[0.18em] rtl:tracking-normal text-sm sm:text-base text-white/80 whitespace-nowrap"
        >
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

// ── Photo mosaic ─────────────────────────────────────────────

/** Image-filled cards in a staggered grid. `spans` sets each card's width on large screens (12 columns). */
export function PhotoMosaic({
  header,
  items,
  visuals,
  spans,
  itemIds,
}: {
  header: Header;
  items: Item[];
  visuals: { icon: Icon; image: string }[];
  spans: string[];
  itemIds?: string[];
}) {
  return (
    <section id={header.id} className={SECTION}>
      <div className="page-container">
        <SectionHeader index={header.index} eyebrow={header.eyebrow} lead={header.lead} highlight={header.highlight} subtitle={header.subtitle} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5">
          {items.map((item, i) => {
            const visual = visuals[i] ?? visuals[0];
            const Icon = visual.icon;
            const lastOdd = i === items.length - 1 && items.length % 2 === 1;
            return (
              <motion.article
                key={item.title}
                id={itemIds?.[i]}
                {...reveal(0.05 * (i % 2), 24)}
                className={`group relative overflow-hidden rounded-[1.75rem] ${HAIRLINE} min-h-[340px] lg:min-h-[400px] flex flex-col justify-end scroll-mt-28 ${spans[i] ?? 'lg:col-span-6'} ${lastOdd ? 'md:col-span-2' : ''}`}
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
                <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${C.bg}10 0%, ${C.bg}66 35%, ${C.bg}F2 72%, ${C.bg} 100%)` }} />

                <div className="absolute top-5 inset-x-5 flex items-start justify-between">
                  <span className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: C.cta, color: C.bg }}>
                    <Icon weight="bold" size={22} />
                  </span>
                  <span className="font-sans font-bold text-sm tabular-nums text-white/70">{pad(i + 1)}</span>
                </div>

                <div className="relative p-6 sm:p-7 lg:p-8 pt-24">
                  <h3 className="font-sans font-bold text-white leading-tight mb-3" style={{ fontSize: 'clamp(1.3rem, 1.6vw, 1.7rem)' }}>
                    {item.title}
                  </h3>
                  <p className="font-body text-sm lg:text-[0.95rem] text-white/75 leading-relaxed max-w-2xl">{item.description}</p>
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

// ── Signal-path process ──────────────────────────────────────

/** Numbered steps joined by a line with a travelling pulse, in a dark panel. */
export function SignalProcess({ header, steps, icons }: { header: Header; steps: Item[]; icons: Icon[] }) {
  const { isRTL } = useLocale();
  const reduceMotion = useReducedMotion();
  const side = isRTL ? 'right' : 'left';
  const cols = steps.length >= 5 ? 'lg:grid-cols-5' : steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3';

  return (
    <section id={header.id} className={SECTION}>
      <div className="page-container">
        <div
          className={`relative overflow-hidden rounded-[2rem] ${HAIRLINE} px-6 py-12 sm:px-10 lg:px-14 lg:py-16`}
          style={{ background: `radial-gradient(80% 120% at 50% 0%, rgba(68,200,245,0.16), transparent 60%), ${C.bg}` }}
        >
          <SectionHeader index={header.index} eyebrow={header.eyebrow} lead={header.lead} highlight={header.highlight} subtitle={header.subtitle} center />

          <div className="relative">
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

            <ol className={`grid grid-cols-1 ${cols} gap-9 lg:gap-6`}>
              {steps.map((step, i) => {
                const StepIcon = icons[i] ?? icons[0];
                return (
                  <motion.li key={step.title} {...reveal(0.1 + i * 0.1, 18)} className="group relative flex lg:flex-col items-start lg:items-center gap-5 lg:text-center">
                    <span className="relative z-10 flex-shrink-0 w-14 h-14 lg:w-[5.5rem] lg:h-[5.5rem] rounded-full flex items-center justify-center" style={{ background: C.bg }}>
                      <span
                        className="w-14 h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{ background: `linear-gradient(140deg, ${C.cta}, ${C.accent})`, color: C.bg, boxShadow: `0 12px 30px -8px ${C.cta}88` }}
                      >
                        <StepIcon weight="bold" size={24} />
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

// ── Editorial list beside a pinned photo ─────────────────────

export function EditorialList({ header, items, icons, image }: { header: Header; items: Item[]; icons: Icon[]; image: string }) {
  return (
    <section id={header.id} className={SECTION}>
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.div {...reveal()}>
                <Eyebrow index={header.index} label={header.eyebrow} />
                <SectionTitle lead={header.lead} highlight={header.highlight} />
                {header.subtitle && <p className="mt-4 font-body text-white/65 text-base sm:text-lg leading-relaxed">{header.subtitle}</p>}
              </motion.div>
              <motion.div {...reveal(0.1)} className={`relative mt-8 overflow-hidden rounded-[1.75rem] ${HAIRLINE} aspect-[4/3] lg:aspect-[4/5]`}>
                <img src={image} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 50%, ${C.bg}D9 100%)` }} />
                <div className="absolute bottom-0 inset-x-0 p-6 flex items-end gap-4">
                  <span className="font-sans font-bold leading-none" style={{ fontSize: '4rem' }}>
                    <GradientText>{pad(items.length)}</GradientText>
                  </span>
                  <span className="font-sans font-semibold text-white/85 text-sm leading-snug pb-2 max-w-[12rem]">
                    {header.lead} {header.highlight}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          <ol className="lg:col-span-7 flex flex-col">
            {items.map((item, i) => {
              const ItemIcon = icons[i] ?? icons[0];
              return (
                <motion.li key={item.title} {...reveal(0.05 * i, 18)} className="group relative grid grid-cols-[auto_1fr] gap-x-5 sm:gap-x-7 py-7 lg:py-9 border-t border-white/10 last:border-b">
                  <span
                    className="font-sans font-bold tabular-nums leading-none text-white/20 transition-colors duration-300 group-hover:text-[#A6CE39]"
                    style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}
                  >
                    {pad(i + 1)}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-3 font-sans font-bold text-white text-xl lg:text-2xl leading-snug mb-2">
                      <ItemIcon weight="duotone" size={24} style={{ color: C.secondary }} className="flex-shrink-0" />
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

// ── Gradient-bordered panel ──────────────────────────────────

export function HallmarksPanel({ header, items, icons, image }: { header: Header; items: Item[]; icons: Icon[]; image: string }) {
  return (
    <section id={header.id} className={SECTION}>
      <div className="page-container">
        <div className="rounded-[2rem] p-px" style={{ background: `linear-gradient(135deg, ${C.cta}99, transparent 35%, transparent 65%, ${C.secondary}99)` }}>
          <div className="relative overflow-hidden rounded-[calc(2rem-1px)] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
            <img src={image} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${C.bg}E8 0%, ${C.bg}F5 100%)` }} />

            <div className="relative">
              <SectionHeader index={header.index} eyebrow={header.eyebrow} lead={header.lead} highlight={header.highlight} subtitle={header.subtitle} center />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
                {items.map((h, i) => {
                  const ItemIcon = icons[i] ?? icons[0];
                  return (
                    <motion.div key={h.title} {...reveal(0.08 * i, 20)} className="text-center">
                      <span className="mx-auto mb-6 w-16 h-16 rounded-2xl flex items-center justify-center rotate-45" style={{ background: `${C.cta}1A`, border: `1px solid ${C.cta}55` }}>
                        <ItemIcon weight="duotone" size={30} className="-rotate-45" style={{ color: C.cta }} />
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

// ── Alternating image / text rows ────────────────────────────

export function AlternatingRows({
  header,
  items,
  visuals,
  itemIds,
}: {
  header: Header;
  items: (Item & { vendors?: string })[];
  visuals: { icon: Icon; image: string }[];
  itemIds?: string[];
}) {
  return (
    <section id={header.id} className={SECTION}>
      <div className="page-container">
        <SectionHeader index={header.index} eyebrow={header.eyebrow} lead={header.lead} highlight={header.highlight} subtitle={header.subtitle} />

        <div className="flex flex-col gap-10 lg:gap-12">
          {items.map((item, i) => {
            const visual = visuals[i] ?? visuals[0];
            const ItemIcon = visual.icon;
            const flip = i % 2 === 1;
            return (
              <motion.article key={item.title} id={itemIds?.[i]} {...reveal(0.05, 28)} className="group grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center scroll-mt-28">
                <div
                  className={`lg:col-span-5 relative overflow-hidden rounded-[1.75rem] ${HAIRLINE} aspect-[16/10] ${flip ? 'lg:order-2' : ''}`}
                  style={{ boxShadow: '0 40px 80px -40px rgba(0,0,0,0.7)' }}
                >
                  <img src={visual.image} alt={item.title} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 55%, ${C.bg}99 100%)` }} />
                </div>
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-4 mb-5">
                    <span className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: C.cta, color: C.bg }}>
                      <ItemIcon weight="bold" size={22} />
                    </span>
                    <span className="font-sans font-bold text-sm tabular-nums tracking-[0.2em] text-white/40">
                      {pad(i + 1)} / {pad(items.length)}
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-white leading-tight mb-4" style={{ fontSize: 'clamp(1.5rem, 2.2vw, 2.1rem)' }}>
                    {item.title}
                  </h3>
                  {item.vendors && (
                    <ul className="flex flex-wrap gap-2 mb-5">
                      {item.vendors.split(' · ').map((v) => (
                        <li
                          key={v}
                          className="rounded-full px-3.5 py-1 font-sans text-xs sm:text-sm font-semibold"
                          style={{ color: C.secondary, background: `${C.secondary}14`, border: `1px solid ${C.secondary}40` }}
                        >
                          {v}
                        </li>
                      ))}
                    </ul>
                  )}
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

// ── Links to the other solution pages ────────────────────────

export function RelatedSolutions({ current }: { current: SolutionKey }) {
  const { t } = useTranslation();
  const { localePath } = useLocale();
  const copy: Record<SolutionKey, { title: string; text: string; cta: string }> = {
    telecom: { title: t.telecomPage.badge, text: t.telecomPage.subheadline, cta: t.homePage.exploreTelecom },
    commandControl: { title: t.commandControlPage.badge, text: t.commandControlPage.subheadline, cta: t.homePage.exploreCommandControl },
    fwa: { title: t.fwaPage.badge, text: t.fwaPage.subheadline, cta: t.homePage.exploreFwa },
  };
  const others = SOLUTION_PAGES.filter((p) => p.key !== current);
  const s = t.solutionsShared;

  return (
    <section className={SECTION}>
      <div className="page-container">
        <motion.div {...reveal()} className="mb-10 lg:mb-14">
          <Eyebrow label={s.relatedEyebrow} />
          <SectionTitle lead={s.relatedTitle} highlight={s.relatedHighlight} />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {others.map((p, i) => {
            const c = copy[p.key];
            return (
              <motion.div key={p.key} {...reveal(0.06 * i, 24)}>
                <Link
                  to={localePath(p.path)}
                  className={`group relative flex flex-col justify-end overflow-hidden rounded-[1.75rem] ${HAIRLINE} min-h-[300px] lg:min-h-[340px] p-7 lg:p-9`}
                  style={{ background: GLASS, boxShadow: '0 40px 80px -40px rgba(0,0,0,0.7)' }}
                >
                  <img src={p.image} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover opacity-70 transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${C.bg}33 0%, ${C.bg}D9 60%, ${C.bg} 100%)` }} />
                  <div className="relative">
                    <h3 className="font-sans font-bold text-white leading-tight mb-3" style={{ fontSize: 'clamp(1.5rem, 2.2vw, 2.1rem)' }}>
                      {c.title}
                    </h3>
                    <p className="font-body text-sm lg:text-[0.95rem] text-white/70 leading-relaxed max-w-lg line-clamp-3">{c.text}</p>
                    <span className="mt-6 inline-flex items-center gap-2 font-sans font-semibold text-sm" style={{ color: C.cta }}>
                      {c.cta}
                      <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                        <DirectionalArrow size={16} />
                      </span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Reading progress ─────────────────────────────────────────

/** Thin bar along the top of the window that fills as the page is read. */
export function ScrollProgress() {
  const { isRTL } = useLocale();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      className={`fixed top-0 inset-x-0 h-[3px] z-[70] pointer-events-none ${isRTL ? 'origin-right' : 'origin-left'}`}
      style={{ scaleX, background: `linear-gradient(${isRTL ? '270deg' : '90deg'}, ${C.cta}, ${C.secondary})` }}
    />
  );
}

// ── Section rail ─────────────────────────────────────────────

/** Fixed dots at the side of wide screens: shows the section in view and jumps to any other. */
export function SectionRail({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);

  // Keyed on the ids, so a new array with the same sections doesn't reconnect the observer.
  const ids = items.map((i) => i.id).join(',');

  useEffect(() => {
    // The hero and the FAQ are watched too: reaching either hides the rail.
    const els = ['overview', ...ids.split(','), 'faq']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id === 'overview' || hit.target.id === 'faq' ? null : hit.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 90, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label={label}
      className={`hidden xl:flex fixed top-1/2 -translate-y-1/2 end-5 z-40 flex-col gap-3 transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
    >
      {items.map((item, i) => {
        const isActive = item.id === active;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => go(item.id)}
            aria-current={isActive ? 'true' : undefined}
            className="group relative flex items-center justify-end min-h-0 h-5"
          >
            <span className="absolute end-7 whitespace-nowrap rounded-full border border-white/15 bg-[#002C3D]/90 backdrop-blur-md px-3 py-1 font-sans text-xs font-semibold text-white opacity-0 translate-x-1 rtl:-translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 transition-all duration-300 pointer-events-none">
              <span style={{ color: C.cta }}>{pad(i + 1)}</span> {item.label}
            </span>
            <span
              className="block rounded-full transition-all duration-300"
              style={{
                width: isActive ? 10 : 7,
                height: isActive ? 22 : 7,
                background: isActive ? C.cta : 'rgba(255,255,255,0.35)',
                boxShadow: isActive ? `0 0 12px ${C.cta}88` : 'none',
              }}
            />
          </button>
        );
      })}
    </nav>
  );
}
