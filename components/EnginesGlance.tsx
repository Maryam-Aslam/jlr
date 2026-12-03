"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Car, Fuel, MapPin, Zap } from "lucide-react";
import { ENGINES, gbp, type EngineEntry } from "@/lib/engines";
import { useScrollReveal } from "@/lib/useScrollReveal";

/** Same wrapper as Header.tsx and Hero.tsx. */
const WRAP = "container-page";

const SLANT = "polygon(34% 0,100% 0,66% 100%,0 100%)";

/**
 * Light overlay (Architectural White #F8F4F1). Strongest behind the left-hand text, fading out
 * to the right so the background image stays visible instead of looking washed out.
 */
const DEFAULT_OVERLAY =
  "bg-[linear-gradient(90deg,rgba(248,244,241,0.5)_0%,rgba(248,244,241,0.18)_55%,rgba(248,244,241,0.04)_100%)]";

/** Very light overlay for the engine-code directory background (sectionone.png is already pale and calm). */
const DIRECTORY_OVERLAY =
  "bg-[linear-gradient(180deg,rgba(248,244,241,0.2)_0%,rgba(248,244,241,0.05)_50%,rgba(248,244,241,0.15)_100%)]";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

const SHOWCASE_VIEWS = [
  {
    src: "/images/def110-front.webp",
    angle: "0° Front View",
    alt: "Land Rover Defender 110 Hard Top in Keswick Green, front view",
    width: 495,
    height: 487,
  },
  {
    src: "/images/def110-45.webp",
    angle: "45° Front Three-Quarter",
    alt: "Land Rover Defender 110 Hard Top in Keswick Green, 45-degree front view",
    width: 679,
    height: 451,
  },
  {
    src: "/images/def110-side.webp",
    angle: "90° Side Profile",
    alt: "Land Rover Defender 110 Hard Top in Keswick Green, side view",
    width: 949,
    height: 484,
  },
  {
    src: "/images/def110-rear.webp",
    angle: "135° Rear Three-Quarter",
    alt: "Land Rover Defender 110 Hard Top in Keswick Green, rear three-quarter view",
    width: 746,
    height: 515,
  },
] as const;

/** Outline engine icon (lucide has no engine glyph). */
function EngineIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M6 20v10M10 22h4v-6h6v-4h10v4h4v4h4v-3h4v14h-4v-3h-4v6H18l-4-4v-4h-4" />
      <path d="M18 12V9h8v3M24 24v8M20 28h8" />
    </svg>
  );
}

const INFO = [
  {
    icon: EngineIcon,
    title: "Defender L316 (2012–2016)",
    text: "One engine, the 2.2 Puma diesel, across 90, 110 and 130.",
  },
  {
    icon: EngineIcon,
    title: "Defender L663 (2020 onward)",
    text: "2.0 four-cylinder and 3.0 six-cylinder Ingenium engines in petrol, diesel and plug-in hybrid, plus V8s.",
  },
  {
    icon: Car,
    title: "90, 110 or 130",
    text: "Doesn't decide the engine. Build year and badge do.",
  },
  {
    icon: MapPin,
    title: "Vehicles from Europe",
    text: "We regularly work on vehicles brought over or recovered from Europe. Recovery is quoted individually.",
  },
] as const;

/**
 * Defender showcase displayed directly on the section background (no card or container).
 * A slanted British Racing Green strip sits behind the vehicle; the car is layered above it.
 * The vehicle views change on a gentle timer (no arrows, dots or controls); it stays on the
 * front view for visitors who prefer reduced motion.
 */
function Stage() {
  const [activeIdx, setActiveIdx] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIdxRef = useRef(0);

  const CYCLE_MS = 3600;

  const goToSlide = useCallback((nextIdx: number) => {
    const prevIdx = prevIdxRef.current;
    if (nextIdx === prevIdx) return;

    const currentEl = slideRefs.current[prevIdx];
    const nextEl = slideRefs.current[nextIdx];
    const direction =
      nextIdx > prevIdx || (prevIdx === SHOWCASE_VIEWS.length - 1 && nextIdx === 0) ? 1 : -1;

    prevIdxRef.current = nextIdx;
    setActiveIdx(nextIdx);

    if (currentEl && nextEl) {
      gsap.killTweensOf([currentEl, nextEl]);

      gsap.to(currentEl, {
        x: direction * -24,
        opacity: 0,
        duration: 0.35,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(currentEl, { pointerEvents: "none" });
        },
      });

      gsap.fromTo(
        nextEl,
        {
          x: direction * 24,
          opacity: 0,
          pointerEvents: "auto",
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
        }
      );
    }
  }, []);

  // Automatic view change (skipped for reduced motion, paused while the tab is hidden)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      goToSlide((prevIdxRef.current + 1) % SHOWCASE_VIEWS.length);
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [goToSlide]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const strip = stage.querySelector<HTMLElement>("[data-dark-band]");
        if (strip) {
          gsap.to(strip, {
            xPercent: -3,
            duration: 4.8,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }
      }, stage);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const currentView = SHOWCASE_VIEWS[activeIdx];

  return (
    <div
      ref={stageRef}
      data-stage
      className="relative mx-auto w-full min-w-0 max-w-[500px] sm:max-w-[580px] lg:ml-auto lg:max-w-[650px]"
    >
      <div className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:aspect-[16/9]">
        {/* Green strip sitting behind the vehicle (slanted, top-right) */}
        <div
          aria-hidden
          data-dark-band
          className="pointer-events-none absolute right-[6%] top-0 z-0 h-[86%] w-[40%]"
        >
          {/* soft pale offset strip */}
          <div
            className="absolute inset-0 -translate-x-[14%] translate-y-[6%] bg-layer/80"
            style={{ clipPath: SLANT }}
          />
          {/* main British Racing Green strip */}
          <div
            className="absolute inset-0 bg-[linear-gradient(165deg,#174F31_0%,#0A3821_55%,#0E3F26_100%)] opacity-95"
            style={{ clipPath: SLANT }}
          />
        </div>

        {/* Badges (z-20) */}
        <div className="absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
          <div className="inline-flex max-w-[48%] items-center gap-1.5 rounded-full border border-hairline bg-white px-2.5 py-1 font-sans text-[10.5px] font-medium text-racing shadow-[0_2px_8px_rgba(10,56,33,0.06)] sm:max-w-full sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[12px]">
            <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-[#1E6F4C]" />
            <span className="truncate">L316 110 Hard Top</span>
          </div>

          <div
            className="inline-flex max-w-[48%] items-center gap-1.5 rounded-full border border-white/20 bg-racing px-2.5 py-1 font-sans text-[10.5px] font-medium tracking-wide text-white shadow-[0_4px_12px_rgba(10,56,33,0.22)] sm:max-w-full sm:px-3 sm:py-1.5 sm:text-[12px]"
            aria-live="off"
          >
            <span className="truncate">{currentView.angle}</span>
          </div>
        </div>

        {/* Vehicle slides (directly on the background, above the strip) */}
        <div data-showcase-viewport className="absolute inset-0 z-10">
          {SHOWCASE_VIEWS.map((view, idx) => {
            const isFirst = idx === 0;
            return (
              <div
                key={view.src}
                ref={(node) => {
                  slideRefs.current[idx] = node;
                }}
                aria-hidden={activeIdx !== idx}
                style={{
                  opacity: isFirst ? 1 : 0,
                  pointerEvents: isFirst ? "auto" : "none",
                }}
                className="absolute inset-0 flex items-end justify-center px-1 pb-[3%] pt-[10%] sm:px-2 sm:pt-[8%]"
              >
                <Image
                  src={view.src}
                  alt={view.alt}
                  width={view.width}
                  height={view.height}
                  priority={isFirst}
                  sizes="(min-width: 1024px) 620px, (min-width: 640px) 80vw, 94vw"
                  className="max-h-full w-auto max-w-[94%] object-contain"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function EngineCard({ e }: { e: EngineEntry }) {
  const FuelIcon = e.fuel === "Hybrid" ? Zap : Fuel;
  return (
    <li className="relative min-w-0">
      <div className="glass-frosted relative flex h-full flex-col overflow-hidden p-4 pt-10 shadow-[0_6px_20px_rgba(10,56,33,0.05)] transition-colors duration-200 hover:border-racing/35 sm:p-6 sm:pt-11">
        <span
          className="green-fill absolute right-3 top-0 flex h-7 items-center pl-5 pr-6 font-sans text-[11.5px] font-medium leading-none tracking-[0.01em] text-white shadow-[0_4px_10px_rgba(10,56,33,0.16)] sm:right-5 sm:h-8 sm:pl-8 sm:pr-9 sm:text-[13.5px]"
          style={{
            clipPath: "polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)",
            borderRadius: "0 0 6px 6px",
          }}
        >
          <b className="font-medium">{e.generation}</b>
          <span aria-hidden className="mx-1.5 h-3.5 w-px bg-white/45 sm:mx-2.5" />
          {e.years}
        </span>

        <div className="flex flex-1 items-center gap-2.5 sm:gap-4">
          <div className="relative shrink-0">
            <Image
              src={`/images/engine-${e.image}.png`}
              alt=""
              width={387}
              height={343}
              className="h-auto w-[84px] sm:w-[116px] xl:w-[132px]"
              sizes="140px"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-serif text-[18px] font-medium leading-[1.15] text-obsidian sm:text-[22px] xl:text-[24px]">
              {e.name}
            </h3>
            <p className="mt-1 font-sans text-[12.5px] leading-[1.4] text-graphite sm:text-[14px]">
              {e.detail}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-1.5 font-sans text-[12px] text-graphite sm:gap-2.5 sm:text-[13.5px]">
              <FuelIcon size={14} strokeWidth={1.7} aria-hidden className="shrink-0 text-racing sm:h-[15px] sm:w-[15px]" />
              <span>{e.fuel}</span>
              <span aria-hidden className="h-3.5 w-px bg-obsidian/25" />
              <span className="truncate">Code: {e.code}</span>
            </p>
          </div>
        </div>

        {/* Price band: sits inside the card, "From:" inline with the price, filled arrow button */}
        <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-alabaster px-3 py-2 sm:gap-3 sm:px-4">
          <p className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 font-sans text-[12px] text-graphite sm:gap-x-2.5 sm:text-[13px]">
            <span>From:</span>
            <span className="price-fig text-[20px] sm:text-[24px] xl:text-[28px]">
              {gbp(e.rebuild)} / {gbp(e.supplyFit)}
            </span>
          </p>
          <span
            aria-hidden
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-racing text-white shadow-[0_3px_8px_rgba(10,56,33,0.22)] transition-colors hover:bg-cta sm:h-9 sm:w-9"
          >
            <ArrowRight size={15} className="sm:h-[17px] sm:w-[17px]" />
          </span>
        </div>

        {/* Whole card links to its engine page */}
        <Link
          href={`/engines/${e.slug}`}
          className="absolute inset-0 rounded-[18px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-racing"
          aria-label={`${e.name} ${e.detail}, ${e.generation} ${e.years}, code ${e.code}. Rebuild from ${gbp(e.rebuild)}, supply and fit from ${gbp(e.supplyFit)}`}
        />
      </div>
    </li>
  );
}

/** Soft warm-cream bottom divider strip without any dark green corner wedge. */
function SectionBottomStrip() {
  return (
    <div
      aria-hidden
      className="pointer-events-none relative inset-x-0 z-10 h-[28px] w-full overflow-hidden bg-white-arch sm:h-[32px] lg:h-[38px]"
    >
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="block h-full w-full" fill="none">
        <path d="M0 54C280 18 540 84 880 48S1260 14 1440 28V110H0Z" fill="#E9E4E1" />
        <path d="M0 72C320 42 640 94 960 64S1310 34 1440 44V110H0Z" fill="#F4F0EB" />
        <path d="M0 86C360 62 720 102 1040 76S1320 52 1440 58V110H0Z" fill="#F8F4F1" />
        <path d="M0 86C360 62 720 102 1040 76S1320 52 1440 58" stroke="#0A3821" strokeWidth="1.75" />
      </svg>
    </div>
  );
}

type Props = {
  /** Fitment copy shown beneath the engine grid (above the price note). */
  fitmentNote?: string;
  /** Background image slot (default /images/sectionbg.png). Pass "" to disable the image. */
  backgroundSrc?: string;
  /** Tailwind classes for the readability overlay on the background image. Pass "" to remove it. */
  overlayClassName?: string;
  /** Separate full-width background for the engine-code directory (cards) part. Pass "" to disable. */
  directoryBackgroundSrc?: string;
  /** Overlay classes for the directory background. Pass "" to remove it. */
  directoryOverlayClassName?: string;
};

export default function EnginesGlance({
  fitmentNote,
  backgroundSrc = "/images/sectionbg.png",
  overlayClassName = DEFAULT_OVERLAY,
  directoryBackgroundSrc = "/images/sectionone.png",
  directoryOverlayClassName = DIRECTORY_OVERLAY,
}: Props) {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root);

  return (
    <>
      <section
        id="engines"
        ref={root}
        className="arch-section relative isolate overflow-x-clip lg:!py-20"
      >
        {/* Background image slot + readability overlay (behind everything else in the section) */}
        {backgroundSrc && (
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
            <Image
              src={backgroundSrc}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            {overlayClassName && <div className={`absolute inset-0 ${overlayClassName}`} />}
          </div>
        )}

        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-[10%] -z-10 h-[420px] w-[420px] rounded-full bg-layer/80 blur-3xl"
        />

        <svg
          aria-hidden
          className="pointer-events-none absolute left-0 top-24 -z-10 h-[420px] w-[65%] text-racing/[0.065] [mask-image:radial-gradient(ellipse_at_left,#000_20%,transparent_72%)] sm:w-[46%]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <defs>
            <pattern id="eg-hex" width="56" height="97" patternUnits="userSpaceOnUse">
              <path d="M28 2L54 17v30L28 62 2 47V17z M28 64v33 M0 80l28-16 28 16" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#eg-hex)" />
        </svg>

        <div className={WRAP}>
          {/* OVERVIEW */}
          <div className="grid min-w-0 items-center gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-8 xl:gap-12">
            <div className="min-w-0">
              <p className="eyebrow flex items-center gap-2.5 sm:gap-3">
                <span aria-hidden className="h-px w-7 bg-racing sm:w-11" />
                Two vehicles, one name
              </p>
              <h2 className="mt-2.5 font-serif text-[28px] font-medium leading-[1.08] tracking-[-0.02em] text-obsidian min-[380px]:text-[30px] sm:mt-3 sm:text-[38px] xl:text-[42px] xl:leading-[1.12]">
                Land Rover Defender Engines
                <span className="block font-medium italic text-racing">at a Glance</span>
              </h2>
              <span aria-hidden className="mt-3 block h-[2px] w-14 bg-racing sm:w-16" />
              <p className="mt-3 max-w-[560px] font-sans text-[14.5px] leading-[1.6] text-graphite sm:mt-4 sm:text-[16px] sm:leading-[1.62] xl:text-[17px]">
                The Defender name covers two mechanically unrelated vehicles: the earlier L316 and the modern L663. Body length alone can&rsquo;t identify a replacement engine, so we match yours by build year, badge and engine number.
              </p>
            </div>

            <Stage />
          </div>

          {/* FOUR COMPACT INFORMATION CARDS */}
          <ul className="mt-3 grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-4 lg:-mt-2 lg:gap-6 xl:grid-cols-4">
            {INFO.map((c) => (
              <li
                key={c.title}
                className="glass-frosted flex min-w-0 items-center gap-4 px-5 py-4 sm:gap-5 sm:px-6 sm:py-6"
              >
                <c.icon
                  {...({ size: 40, strokeWidth: 1.6 } as object)}
                  className="h-10 w-10 shrink-0 text-racing sm:h-11 sm:w-11"
                  aria-hidden
                />
                <span aria-hidden className="h-14 w-[2px] shrink-0 self-center rounded-full bg-racing" />
                <div className="min-w-0">
                  <h3 className="font-sans text-[14.5px] font-semibold leading-[1.25] text-obsidian sm:text-[15px]">
                    {c.title}
                  </h3>
                  <p className="mt-1 font-sans text-[12px] leading-[1.5] text-graphite sm:text-[12.5px]">
                    {c.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <hr className="my-7 border-hairline sm:my-10 lg:my-12" />

          {/* ENGINE DIRECTORY AREA with its own full-width background (sectionone.png).
              The image runs from just above the heading to the bottom of the section (lg: 80px padding),
              fading in at the top so there is no hard edge. */}
          <div className="relative">
            {directoryBackgroundSrc && (
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-10 -top-6 left-1/2 -z-10 w-screen -translate-x-1/2 [mask-image:linear-gradient(to_bottom,transparent_0,#000_72px)] lg:-bottom-20"
              >
                <Image
                  src={directoryBackgroundSrc}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
                {directoryOverlayClassName && (
                  <div className={`absolute inset-0 ${directoryOverlayClassName}`} />
                )}
              </div>
            )}

            {/* ENGINE-CODE DIRECTORY: heading + description above the cards */}
            <div id="engine-directory" className="scroll-mt-24">
              <h2 className="max-w-[1000px] font-serif text-[25px] font-medium leading-[1.1] tracking-[-0.02em] text-obsidian min-[380px]:text-[27px] sm:text-[34px] xl:text-[44px]">
                Land Rover Defender Engines by Year, Generation and{" "}
                <em className="font-medium italic text-racing">Engine Code</em>
              </h2>
              <span aria-hidden className="mt-3.5 block h-[2px] w-14 bg-racing sm:mt-4 sm:w-16" />
              <p className="mt-3.5 font-sans text-[14.5px] leading-[1.6] text-graphite sm:mt-4 sm:text-[16px]">
                Find your generation, year and engine code. The price column shows rebuild / supply &amp; fit starting prices.
              </p>
            </div>

            {/* STATIC GRID: no slider, arrows or dots. Every engine entry is shown (3 columns on desktop, wrapping into rows). */}
            <ul className="mt-7 grid min-w-0 grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ENGINES.map((e) => (
                <EngineCard key={e.slug} e={e} />
              ))}
            </ul>

            {/* Fitment + price notes beneath the full grid */}
            <div className="mt-5 space-y-2.5 sm:mt-6">
              {fitmentNote && (
                <p className="glass-soft px-5 py-4 font-sans text-[13px] leading-[1.5] text-graphite sm:px-6 sm:py-5">
                  {fitmentNote}
                </p>
              )}
              <p className="glass-soft border-l-4 border-l-racing px-5 py-4 font-sans text-[13px] leading-[1.5] text-graphite sm:px-6 sm:py-5">
                <strong className="font-medium text-racing">Price note:</strong> {PRICE_NOTE}
              </p>
            </div>
          </div>
        </div>
      </section>
      <SectionBottomStrip />
    </>
  );
}