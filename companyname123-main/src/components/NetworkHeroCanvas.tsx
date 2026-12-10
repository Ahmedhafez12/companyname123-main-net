import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { useTranslation, useLocale } from "../i18n";


// ─── Design Tokens ────────────────────────────────────────────────────────────

const COLOR_ACCENT = "#A6CE39";
const COLOR_TEAL = "#7CCCBF";
const COLOR_SKY = "#44C8F5";

// ─── Sequence config ─────────────────────────────────────────────────────────

const FRAME_COUNT = 50;
const SEQUENCE_BASE = "/images/hero-sequence";
// Same frames at 1280px (about half the bytes), for screens where the canvas
// needs at most SMALL_FRAMES_MAX_PX device pixels across, e.g. 1366x768 and
// 1280px laptops at normal pixel density.
const SEQUENCE_BASE_1280 = "/images/hero-sequence-1280";
const SMALL_FRAMES_MAX_PX = 1400;
// Portrait phones only ever see the middle of each 1920px frame, so they load
// an 800px centre crop (same sharpness, about half the bytes).
// Portrait-phone crop of frame 1. Only frame 1 exists here: these screens
// fall under STATIC_HERO_QUERY, where the hero never scrubs through frames.
const SEQUENCE_BASE_MOBILE = "/images/hero-sequence-mobile";
const MOBILE_FRAMES_QUERY = "(max-width: 767px) and (max-aspect-ratio: 3/4)";
// Matches the index.css rule that collapses the hero to one viewport on small
// screens. There is nothing to scroll through there, so only frame 1 shows.
const STATIC_HERO_QUERY = "(max-width: 767px)";
// Bottom strip cut from every frame, in pixels of a 1088px-tall frame (scaled
// for the smaller set).
const SOURCE_CROP_BOTTOM_PX = 50;
const SOURCE_FULL_HEIGHT = 1088;

// ─── Scroll-animation config ─────────────────────────────────────────────────

const HERO_TITLE_MOTION_END = 0.28;
const HERO_TITLE_SCALE_MAX = 1.1;
const HERO_COPY_Y_MAX = 90;
const NAV_CLEARANCE = "pt-16 sm:pt-20";

// ─── Types ────────────────────────────────────────────────────────────────────

// width/height are each logo's real proportions, so the strip reserves the
// right space before the images load and does not reflow (layout shift).
type Partner = { name: string; src: string; width: number; height: number };

const PARTNERS: Partner[] = [
  {
    name: "Saudi Ministry of Defense",
    src: "/assets/logos/saudi-ministry-of-defense.svg",
    width: 290,
    height: 300,
  },
  {
    name: "STC",
    src: "/assets/logos/stc.svg",
    width: 1000,
    height: 500,
  },
  {
    name: "HP",
    src: "/assets/logos/hpe.svg",
    width: 424,
    height: 177,
  },
  {
    name: "Microsoft",
    src: "/assets/logos/microsoft.webp",
    width: 216,
    height: 46,
  },
  {
    name: "IBM",
    src: "/assets/logos/ibm.svg",
    width: 1075,
    height: 401,
  },
  { name: "Oracle", src: "/assets/oracle-logo.svg", width: 136, height: 18 },
];

// ─── Utilities ────────────────────────────────────────────────────────────────

type FrameFormat = "avif" | "webp";

/** Device pixels of frame width needed to cover the viewport (frames are 1920x1088). */
function coverWidthPx(): number {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  return Math.max(window.innerWidth, window.innerHeight * (1920 / SOURCE_FULL_HEIGHT)) * dpr;
}

function frameUrl(index1Based: number, format: FrameFormat): string {
  const base =
    typeof window === "undefined"
      ? SEQUENCE_BASE
      : window.matchMedia(MOBILE_FRAMES_QUERY).matches
        ? SEQUENCE_BASE_MOBILE
        : coverWidthPx() <= SMALL_FRAMES_MAX_PX
          ? SEQUENCE_BASE_1280
          : SEQUENCE_BASE;
  return `${base}/scene${String(index1Based).padStart(5, "0")}.${format}`;
}

// Frames ship as AVIF (about 26% smaller) with WebP copies for browsers
// that cannot decode AVIF. Probe once with a 1x1 image.
const AVIF_PROBE =
  "data:image/avif;base64,AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAANZtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAAA5waXRtAAAAAAABAAAAImlsb2MAAAAAREAAAQABAAAAAAD6AAEAAAAAAAAAFwAAACNpaW5mAAAAAAABAAAAFWluZmUCAAAAAAEAAGF2MDEAAAAAVmlwcnAAAAA4aXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAABZpcG1hAAAAAAAAAAEAAQOBAgMAAAAfbWRhdBIACgc4AAYQENBpMgoYAAAAQAX172To";

let frameFormatPromise: Promise<FrameFormat> | null = null;
function detectFrameFormat(): Promise<FrameFormat> {
  frameFormatPromise ??= new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth > 0 ? "avif" : "webp");
    img.onerror = () => resolve("webp");
    img.src = AVIF_PROBE;
  });
  return frameFormatPromise;
}

// Load order: a coarse pass across the whole sequence first (every 8th
// frame), then progressively finer passes. Scrolling works early because
// painting falls back to the nearest loaded frame.
function staggeredOrder(count: number): number[] {
  // The last frame joins the first pass so the end state is ready early.
  const order: number[] = [];
  const seen = new Set<number>([count - 1]);
  for (const stride of [8, 4, 2, 1]) {
    if (stride === 4) order.push(count - 1);
    for (let i = 0; i < count; i += stride) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  return order;
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number,
): void {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih) return;
  const sh = Math.max(1, ih - Math.round((SOURCE_CROP_BOTTOM_PX * ih) / SOURCE_FULL_HEIGHT));
  const scale = Math.max(cw / iw, ch / sh);
  const dw = iw * scale;
  const dh = sh * scale;
  ctx.drawImage(img, 0, 0, iw, sh, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
}

function loadImage(src: string, highPriority = false): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    if (highPriority) img.fetchPriority = "high";
    img.onload = () => {
      // Decode off main-thread when supported, then resolve
      if (typeof img.decode === "function") {
        img.decode().then(() => resolve(img)).catch(() => resolve(img));
      } else {
        resolve(img);
      }
    };
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

// Run async tasks with a concurrency cap so we don't saturate the network
async function runConcurrent<T>(
  tasks: (() => Promise<T>)[],
  limit: number,
): Promise<void> {
  let cursor = 0;
  const workers = new Array(Math.min(limit, tasks.length))
    .fill(0)
    .map(async () => {
      while (cursor < tasks.length) {
        const idx = cursor++;
        try {
          await tasks[idx]();
        } catch {
          /* swallow per-task errors; caller handles via onSettled */
        }
      }
    });
  await Promise.all(workers);
}


// ─── Decorative SVG (side fibre lines) ───────────────────────────────────────

export function NetworkFlowDecor({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <path
        d="M-20 720 C 80 620, 120 480, 200 400 S 340 220, 360 80"
        stroke={COLOR_TEAL}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M40 760 Q 160 600, 220 420 T 320 120"
        stroke={COLOR_TEAL}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.25"
      />
      <circle cx="320" cy="120" r="3.5" fill={COLOR_TEAL} opacity="0.45" />
      <circle cx="200" cy="400" r="2.5" fill={COLOR_TEAL} opacity="0.35" />
    </svg>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export type NetworkHeroCanvasProps = {
  scrollScrollerRef?: RefObject<HTMLElement | null>;
};

export default function NetworkHeroCanvas({
  scrollScrollerRef,
}: NetworkHeroCanvasProps) {
  const { t } = useTranslation();
  const { localePath } = useLocale();
  // ── Refs ──────────────────────────────────────────────────────────────────
  const trackRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasShellRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroHeadlinesRef = useRef<HTMLDivElement>(null);
  const trustedBannerRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<(HTMLImageElement | undefined)[]>(
    new Array<HTMLImageElement | undefined>(FRAME_COUNT).fill(undefined),
  );
  const loadCountRef = useRef(0);
  const lastFrameRef = useRef(-1);
  const canPaintRef = useRef(false);

  // Cached canvas dimensions — only recomputed on resize, not per paint
  const canvasDimsRef = useRef<{ w: number; h: number; dpr: number } | null>(null);
  // Pending frame for RAF coalescing
  const pendingFrameRef = useRef<number>(-1);
  const rafScheduledRef = useRef<boolean>(false);

  // ── State ─────────────────────────────────────────────────────────────────
  const [loadPhase, setLoadPhase] = useState<"boot" | "interactive" | "error">(
    "boot",
  );

  // ── Helpers ───────────────────────────────────────────────────────────────

  const clearHeroCopyTransforms = useCallback(() => {
    heroHeadlinesRef.current?.style.removeProperty("transform");
    trustedBannerRef.current?.style.removeProperty("transform");
  }, []);

  const measureViewport = useCallback(() => {
    for (const ref of [canvasShellRef, stickyRef]) {
      const r = ref.current?.getBoundingClientRect();
      if (r && r.width >= 8 && r.height >= 8)
        return { w: Math.round(r.width), h: Math.round(r.height) };
    }
    return {
      w: typeof window !== "undefined" ? window.innerWidth : 0,
      h: typeof window !== "undefined" ? window.innerHeight : 0,
    };
  }, []);

  // Recalculate canvas size (only on resize, NOT per paint)
  const syncCanvasSize = useCallback((): { w: number; h: number } | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { w, h } = measureViewport();
    if (w < 2 || h < 2) return null;

    const nw = Math.round(w * dpr);
    const nh = Math.round(h * dpr);

    if (canvas.width !== nw || canvas.height !== nh) {
      canvas.width = nw;
      canvas.height = nh;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      // setTransform must be reapplied after canvas resize
      const ctx = canvas.getContext("2d", { alpha: false });
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    canvasDimsRef.current = { w, h, dpr };
    return { w, h };
  }, [measureViewport]);

  // Get cached dims + ctx for a paint — no layout reads
  const getPaintContext = useCallback((): {
    ctx: CanvasRenderingContext2D;
    w: number;
    h: number;
  } | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return null;
    const dims = canvasDimsRef.current;
    if (!dims) return null;
    return { ctx, w: dims.w, h: dims.h };
  }, []);

  const findDrawableFrame = useCallback((idx: number) => {
    const arr = imagesRef.current;
    const ready = (im?: HTMLImageElement) => im?.complete && im.naturalWidth;
    if (ready(arr[idx])) return arr[idx]!;
    for (let j = idx; j >= 0; j--) if (ready(arr[j])) return arr[j]!;
    for (let j = idx + 1; j < FRAME_COUNT; j++)
      if (ready(arr[j])) return arr[j]!;
    return null;
  }, []);

  const paintFrameNow = useCallback(
    (index0Based: number) => {
      if (!canPaintRef.current) return;
      const prepared = getPaintContext();
      if (!prepared) return;
      const { ctx, w, h } = prepared;
      const img = findDrawableFrame(index0Based);
      ctx.fillStyle = "#000d14";
      ctx.fillRect(0, 0, w, h);
      if (img) drawImageCover(ctx, img, w, h);
    },
    [getPaintContext, findDrawableFrame],
  );

  // RAF-coalesced paint: multiple scroll updates within one frame collapse to a single paint
  const schedulePaint = useCallback(
    (index0Based: number) => {
      pendingFrameRef.current = index0Based;
      if (rafScheduledRef.current) return;
      rafScheduledRef.current = true;
      requestAnimationFrame(() => {
        rafScheduledRef.current = false;
        const idx = pendingFrameRef.current;
        if (idx >= 0) paintFrameNow(idx);
      });
    },
    [paintFrameNow],
  );

  const resizeAndRedraw = useCallback(() => {
    syncCanvasSize();
    paintFrameNow(Math.min(Math.max(lastFrameRef.current, 0), FRAME_COUNT - 1));
  }, [syncCanvasSize, paintFrameNow]);

  const applyHeroCopyScroll = useCallback((scrollProgress: number) => {
    const p = Math.min(1, Math.max(0, scrollProgress));
    const t = Math.min(1, Math.max(0, p / HERO_TITLE_MOTION_END));
    const ease = 1 - (1 - t) * (1 - t);
    const scale = 1 + (HERO_TITLE_SCALE_MAX - 1) * ease;
    const y = -HERO_COPY_Y_MAX * ease;

    const headlines = heroHeadlinesRef.current;
    if (headlines) {
      headlines.style.opacity = "1";
      headlines.style.transformOrigin = "50% 100%";
      headlines.style.transform = `translate3d(0px, ${y}px, 0px) scale(${scale})`;
    }
    const banner = trustedBannerRef.current;
    if (banner) {
      banner.style.opacity = "1";
      banner.style.visibility = "visible";
      banner.style.transform = `translate3d(0px, ${y}px, 0px)`;
    }
  }, []);

  const drawFrame = useCallback(
    (progress: number) => {
      const p = Math.min(1, Math.max(0, progress));
      const index0 = Math.min(
        FRAME_COUNT - 1,
        Math.round(p * (FRAME_COUNT - 1)),
      );
      applyHeroCopyScroll(p);
      if (index0 !== lastFrameRef.current) {
        lastFrameRef.current = index0;
        schedulePaint(index0);
      }
    },
    [schedulePaint, applyHeroCopyScroll],
  );

  // ── Load frames ───────────────────────────────────────────────────────────

  useLayoutEffect(() => {
    let cancelled = false;
    const slots = new Array<HTMLImageElement | undefined>(FRAME_COUNT).fill(
      undefined,
    );
    imagesRef.current = slots;
    loadCountRef.current = 0;
    canPaintRef.current = false;
    setLoadPhase("boot");

    const warmCanvas = document.createElement("canvas");
    warmCanvas.width = 1;
    warmCanvas.height = 1;
    const warmCtx = warmCanvas.getContext("2d", { alpha: false });

    const onOneLoaded = (img: HTMLImageElement) => {
      if (cancelled) return;
      loadCountRef.current += 1;

      if (warmCtx) {
        try { warmCtx.drawImage(img, 0, 0, 1, 1); } catch { /* ignore */ }
      }

      if (!canPaintRef.current) {
        // The first frame is enough to paint; later frames fill in as they
        // arrive (painting falls back to the nearest loaded frame).
        canPaintRef.current = true;
        setLoadPhase((prev) => (prev === "error" ? prev : "interactive"));
      } else if (canPaintRef.current) {
        // A newly loaded frame may be closer to the current scroll position
        // than the stand-in frame painted so far.
        schedulePaint(Math.max(lastFrameRef.current, 0));
      }
    };

    // Small screens show a static first frame (see STATIC_HERO_QUERY), so
    // they load just that one; the rest loads if the screen widens later.
    const staticMq = window.matchMedia(STATIC_HERO_QUERY);
    let scheduled = 0;
    let settled = 0;
    const bumpSettled = () => {
      settled += 1;
      if (cancelled) return;
      if (settled >= scheduled && loadCountRef.current === 0)
        setLoadPhase("error");
    };

    let format: FrameFormat = "webp";
    const loadFrame = async (i: number) => {
      const first = i === 0;
      try {
        return await loadImage(frameUrl(i + 1, format), first);
      } catch (err) {
        if (format === "webp") throw err;
        return loadImage(frameUrl(i + 1, "webp"), first);
      }
    };

    const makeTask = (i: number) => async () => {
      try {
        const img = await loadFrame(i);
        if (!cancelled) {
          slots[i] = img;
          onOneLoaded(img);
        }
      } finally {
        bumpSettled();
      }
    };

    const load = (indices: number[]) => {
      scheduled += indices.length;
      return runConcurrent(indices.map(makeTask), 4);
    };

    let ready = false;
    let restStarted = false;
    const loadRest = (includeFirst: boolean) => {
      if (restStarted || cancelled) return;
      restStarted = true;
      load(staggeredOrder(FRAME_COUNT).filter((i) => includeFirst || i !== 0));
    };
    // If the screen widens past the static-hero breakpoint, load the sequence.
    // Frame 1 is fetched again: on portrait phones it came from the mobile
    // crop set, which no longer applies.
    const onStaticChange = (e: MediaQueryListEvent) => {
      if (!e.matches && ready) loadRest(true);
    };
    staticMq.addEventListener("change", onStaticChange);

    const onPageLoad = () => {
      if (!staticMq.matches) loadRest(false);
    };

    // Frame 1 loads right away (it is the hero background). The other 49
    // wait for the page's own load to finish so they don't compete with it.
    detectFrameFormat().then((f) => {
      format = f;
      ready = true;
      if (cancelled) return;
      load([0]).then(() => {
        if (cancelled) return;
        if (document.readyState === "complete") onPageLoad();
        else window.addEventListener("load", onPageLoad, { once: true });
      });
    });

    return () => {
      staticMq.removeEventListener("change", onStaticChange);
      window.removeEventListener("load", onPageLoad);
      cancelled = true;
      canPaintRef.current = false;
      imagesRef.current = new Array<HTMLImageElement | undefined>(
        FRAME_COUNT,
      ).fill(undefined);
    };
  }, [schedulePaint]);

  // ── Scroll trigger ────────────────────────────────────────────────────────

  useLayoutEffect(() => {
    if (loadPhase !== "interactive") return;
    const track = trackRef.current;
    if (!track) return;
    const scroller = scrollScrollerRef?.current ?? undefined;

    // Sync canvas dimensions once at mount so paints have valid cached dims
    syncCanvasSize();

    // Scroll progress through the track: 0 when its top reaches the top of
    // the viewport, 1 when its bottom reaches the bottom.
    // The snap container only scrolls on wider screens (md:overflow-y-scroll);
    // on phones the window scrolls. Follow whichever one actually scrolls.
    const containerScrolls = () =>
      !!scroller &&
      scroller.scrollHeight > scroller.clientHeight + 1 &&
      /(auto|scroll)/.test(getComputedStyle(scroller).overflowY);

    const getProgress = () => {
      const inContainer = containerScrolls();
      const rect = track.getBoundingClientRect();
      const viewTop = inContainer ? scroller!.getBoundingClientRect().top : 0;
      const viewH = inContainer ? scroller!.clientHeight : window.innerHeight;
      const distance = rect.height - viewH;
      // No scroll range (small screens collapse the section): stay on frame 1.
      if (distance <= 0) return 0;
      return Math.min(1, Math.max(0, (viewTop - rect.top) / distance));
    };

    // While the track is being scrolled through, scroll-snap is turned off
    // so it does not fight the frame sequence.
    let active = false;
    const toggleSnap = (next: boolean) => {
      if (next === active) return;
      active = next;
      scroller?.classList.toggle("network-hero-snap-off", next);
    };

    const update = () => {
      const p = getProgress();
      toggleSnap(p > 0 && p < 1);
      drawFrame(p);
    };

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        update();
      });
    };
    scroller?.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    // Debounced resize: mobile browsers fire many resize events as the
    // address bar shows and hides.
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        clearHeroCopyTransforms();
        resizeAndRedraw();
        update();
      }, 120);
    };
    window.addEventListener("resize", onResize);
    const firstRaf = requestAnimationFrame(update);

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      cancelAnimationFrame(firstRaf);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      scroller?.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      scroller?.classList.remove("network-hero-snap-off");
      clearHeroCopyTransforms();
    };
  }, [
    loadPhase,
    scrollScrollerRef,
    drawFrame,
    resizeAndRedraw,
    clearHeroCopyTransforms,
    syncCanvasSize,
  ]);

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <section
      id="network-hero-scroll"
      ref={trackRef as React.RefObject<HTMLElement>}
      className="network-hero-canvas-section relative h-[400vh] w-full shrink-0"
      style={{ background: "#000d14" }}
      aria-label={t.networkHero.ariaLabel}
    >
      {/* ── Sticky viewport ────────────────────────────────────────────────── */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-[min(100dvh,100svh)] min-h-[100dvh] w-full overflow-hidden"
        style={{ background: "#000d14" }}
      >
        {/* ── Canvas + overlay stack ──────────────────────────────────────── */}
        <div
          ref={canvasShellRef}
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden
        >
          <canvas
            ref={canvasRef}
            className="block h-full w-full transition-opacity duration-700 ease-out"
            style={{ opacity: loadPhase === "boot" ? 0 : 1 }}
            aria-hidden
          />

          {/* Base colour-tint overlay */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "rgba(0,44,61,0.45)" }}
            aria-hidden
          />

          {/* Bottom-up vignette — deeper & taller for more contrast under copy */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(0,13,20,0.90) 0%, rgba(0,13,20,0.55) 28%, transparent 55%)",
            }}
            aria-hidden
          />

          {/* Top-down vignette — keeps nav area dark enough */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,13,20,0.60) 0%, transparent 22%)",
            }}
            aria-hidden
          />

          {/* Radial centre glow — softens the hard frame edges */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 55% at 50% 50%, transparent 40%, rgba(0,13,20,0.35) 100%)",
            }}
            aria-hidden
          />
        </div>

        {/* ── Hero copy layer ─────────────────────────────────────────────── */}
        <div
          className="pointer-events-none relative flex h-full w-full flex-col"
          style={{ zIndex: 10 }}
        >
          <div
            className={`
              pointer-events-none absolute inset-0
              flex flex-col items-center justify-center
              gap-14 px-5
              sm:gap-18 sm:px-8
              md:gap-20
              ${NAV_CLEARANCE}
            `}
          >
            {/* ── Headline stack ────────────────────────────────────────── */}
            <div
              ref={heroHeadlinesRef}
              className="flex w-full max-w-[min(88vw,58rem)] flex-col items-center gap-0 will-change-transform"
            >
              {/* Eyebrow */}
              <div className="mb-6 flex items-center gap-3">
                <span
                  className="h-px w-8"
                  style={{
                    background: `linear-gradient(to right, transparent, ${COLOR_ACCENT})`,
                  }}
                />
                <p
                  className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.28em] sm:text-[0.7rem]"
                  style={{
                    color: COLOR_ACCENT,
                    textShadow: "0 1px 14px rgba(0,18,28,0.6)",
                  }}
                >
                  {t.networkHero.eyebrow}
                </p>
                <span
                  className="h-px w-8"
                  style={{
                    background: `linear-gradient(to left, transparent, ${COLOR_ACCENT})`,
                  }}
                />
              </div>

              {/* Primary headline */}
              <h1
                className="w-full text-center font-sans font-black leading-[1.0] tracking-[-0.025em]"
                style={{
                  fontSize: "clamp(2.4rem,7vw,5.25rem)",
                  color: "#ffffff",
                  textShadow: "0 2px 32px rgba(0,13,20,0.6)",
                }}
              >
                {t.networkHero.headline} <span style={{ color: COLOR_ACCENT }}>{t.networkHero.headlineAccent}</span>{" "}
                {t.networkHero.headlineSuffix}
              </h1>

              {/* Secondary headline */}
              <h2
                className="mt-4 w-full text-center font-sans font-semibold leading-[1.15] tracking-[-0.015em]"
                style={{
                  fontSize: "clamp(1.5rem,4.4vw,3rem)",
                  color: COLOR_TEAL,
                  textShadow: "0 1px 24px rgba(0,20,30,0.65)",
                }}
              >
                {t.networkHero.subheadline}
              </h2>

              {/* Body copy */}
              <p
                className="mt-5 max-w-[36rem] text-center font-sans font-normal leading-relaxed"
                style={{
                  fontSize: "clamp(0.9rem,1.9vw,1.1rem)",
                  color: "rgba(255,255,255,0.72)",
                  textShadow: "0 1px 18px rgba(0,18,28,0.55)",
                }}
              >
                {t.networkHero.body}
              </p>

              {/* CTA row */}
              <div className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-3">
                {/* Primary CTA */}
                <a
                  href={localePath("/contact")}
                  className="
                    inline-flex items-center gap-2.5
                    rounded-full px-7 py-3
                    text-sm font-semibold tracking-wide
                    transition-all duration-200
                    hover:scale-[1.04] active:scale-[0.97]
                    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                  "
                  style={{
                    background: COLOR_ACCENT,
                    color: "#000000",
                    boxShadow: `0 0 24px rgba(166,206,57,0.35), 0 2px 8px rgba(0,0,0,0.4)`,
                    outlineColor: COLOR_ACCENT,
                  }}
                >
                  {t.networkHero.ctaPrimary}
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden
                    className="rtl:scale-x-[-1]"
                  >
                    <path
                      d="M3 7h8M7.5 3.5L11 7l-3.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

                {/* Secondary CTA */}
                <a
                  href={localePath("/what-we-do/telecommunications")}
                  className="
                    inline-flex items-center gap-2.5
                    rounded-full px-7 py-3
                    text-sm font-semibold tracking-wide
                    transition-all duration-200
                    hover:bg-white/10 active:scale-[0.97]
                  "
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    backdropFilter: "blur(6px)",
                    WebkitBackdropFilter: "blur(6px)",
                  }}
                >
                  {t.networkHero.ctaSecondary}
                </a>
              </div>
            </div>

            {/* ── Trusted By strip ──────────────────────────────────────── */}
            <div
              ref={trustedBannerRef}
              className="flex w-full max-w-3xl flex-col items-center gap-5 will-change-transform"
            >
              {/* Label with flanking lines */}
              <div className="flex w-full max-w-xs items-center gap-3">
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, transparent, rgba(255,255,255,0.14))",
                  }}
                />
                <p
                  className="whitespace-nowrap font-mono text-[0.6rem] font-semibold uppercase tracking-[0.24em] sm:text-[0.65rem]"
                  style={{
                    color: "rgba(255,255,255,0.45)",
                    textShadow: "0 1px 10px rgba(0,18,28,0.4)",
                  }}
                >
                  {t.networkHero.trustedBy}
                </p>
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(to left, transparent, rgba(255,255,255,0.14))",
                  }}
                />
              </div>

              {/* Logo row */}
              <ul
                className="m-0 flex w-full list-none flex-wrap items-center justify-center gap-7 p-0 sm:gap-10 md:gap-12"
                aria-label={t.networkHero.trustedLogosLabel}
              >
                {PARTNERS.map((partner) => (
                  <li
                    key={partner.name}
                    className="flex h-9 shrink-0 items-center justify-center sm:h-10"
                  >
                    <img
                      src={partner.src}
                      alt={partner.name}
                      width={partner.width}
                      height={partner.height}
                      decoding="async"
                      className="
                        h-6 w-auto max-w-[5rem] object-contain object-center
                        brightness-0 invert
                        opacity-35 transition-all duration-300
                        hover:opacity-75 hover:scale-105
                        sm:h-7 sm:max-w-[6rem]
                        md:h-8 md:max-w-[7rem]
                      "
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ── Error state ─────────────────────────────────────────────────── */}
        {loadPhase === "error" && (
          <div
            className="absolute inset-0 z-30 flex items-center justify-center px-6 text-center"
            style={{ background: "#000d14" }}
            role="alert"
          >
            <div className="flex flex-col items-center gap-4 max-w-xs">
              {/* Icon */}
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full border"
                style={{
                  borderColor: "rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.04)",
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M16 10v7M16 21v1"
                    stroke={COLOR_TEAL}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Message */}
              <p
                className="font-sans text-sm leading-relaxed"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                Couldn&apos;t load the frame sequence. Please verify{" "}
                <code
                  className="mt-1 block rounded-md px-2.5 py-1.5 text-xs"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    color: COLOR_SKY,
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  /images/hero-sequence/scene#####.webp
                </code>
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
