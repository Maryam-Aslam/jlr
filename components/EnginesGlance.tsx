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
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

const HEX = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)";
const SLANT = "polygon(34% 0,100% 0,66% 100%,0 100%)";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

const SHOWCASE_VIEWS = [
  {
    src: encodeURI("/images/one.png"),
    angle: "0° Front Grille",
    alt: "Land Rover Defender 90 Heritage Edition — front view",
    width: 659,
    height: 556,
  },
  {
    src: encodeURI("/images/twooo.png"),
    angle: "45° Front Three-Quarter",
    alt: "Land Rover Defender 90 Heritage Edition — 45-degree front view",
    width: 800,
    height: 560,
  },
  {
    src: encodeURI("/images/mthree.png"),
    angle: "135° Rear Three-Quarter",
    alt: "Land Rover Defender 90 Heritage Edition — rear three-quarter view",
    width: 831,
    height: 452,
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
 * Clean one-by-one animated Defender showcase on a warm cream stage.
 * Dark British Racing Green slanted band stays behind the vehicle image with smooth motion.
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
        x: direction * -28,
        opacity: 0,
        duration: 0.4,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(currentEl, { pointerEvents: "none" });
        },
      });

      gsap.fromTo(
        nextEl,
        {
          x: direction * 32,
          opacity: 0,
          pointerEvents: "auto",
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power2.out",
        }
      );
    }
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = (prevIdxRef.current + 1) % SHOWCASE_VIEWS.length;
      goToSlide(next);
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
        const darkBand = stage.querySelector<HTMLElement>("[data-dark-band]");
        if (darkBand) {
          gsap.to(darkBand, {
            xPercent: -4,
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
      className="relative mx-auto w-full max-w-[580px] sm:max-w-[680px] lg:ml-auto lg:max-w-[760px]"
    >
      <div className="relative overflow-hidden rounded-[24px] border border-[#E6DDD0] bg-[linear-gradient(145deg,#FFFDF9_0%,#F6F0E6_55%,#EDE4D5_100%)] shadow-[0_20px_50px_rgba(10,56,33,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] sm:rounded-[34px]">
        {/* Background Layer (z-0): Dark British Racing Green Animated Slanted Band */}
        <div
          aria-hidden
          data-dark-band
          className="pointer-events-none inset-y-0 -right-2 z-0 w-[40%] bg-[linear-gradient(165deg,#12482E_0%,#0A3821_48%,#041A10_100%)] sm:w-[44%] absolute will-change-transform"
          style={{ clipPath: SLANT }}
        />

        <div
          aria-hidden
          className="pointer-events-none inset-y-0 right-[30%] z-0 w-[10%] bg-[linear-gradient(160deg,rgba(10,56,33,0.16),rgba(4,26,16,0.04))] sm:right-[34%] absolute"
          style={{ clipPath: SLANT }}
        />

        {/* Top Badges (z-20) */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-7 sm:pt-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5DCCD] bg-[#FFFDF9]/95 px-3 py-1.5 font-sans text-[11.5px] font-medium text-racing shadow-[0_4px_14px_rgba(10,56,33,0.06)] backdrop-blur-md sm:px-3.5 sm:text-[12px]">
            <span aria-hidden className="h-2 w-2 rounded-full bg-[#1E6F4C]" />
            <span>L316 Heritage 90</span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#041A10]/95 px-3 py-1.5 font-sans text-[11px] font-medium tracking-wide text-[#FAF7F2] shadow-[0_6px_16px_rgba(4,26,16,0.28)] backdrop-blur-md sm:px-3.5 sm:text-[12px]">
            <span>{currentView.angle}</span>
          </div>
        </div>

        {/* Vehicle Viewport Above Green Band (z-10) */}
        <div
          data-showcase-viewport
          className="relative z-10 mx-auto flex aspect-[16/10] w-full items-center justify-center px-4 pb-6 pt-2 sm:aspect-[16/9.5] sm:px-8 sm:pb-8"
        >
          {/* Ground Shadow Under Vehicle */}
          <div
            aria-hidden
            className="pointer-events-none bottom-[12%] left-1/2 h-5 w-[68%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(4,26,16,0.24)_0%,rgba(10,56,33,0.06)_55%,transparent_75%)] blur-[3px] absolute"
          />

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
                className="absolute inset-0 flex items-center justify-center px-5 pb-6 pt-2 sm:px-10 sm:pb-8"
              >
                <div className="flex h-full w-full items-center justify-center [mask-image:radial-gradient(ellipse_82%_80%_at_50%_50%,#000_76%,transparent_100%)]">
                  <Image
                    src={view.src}
                    alt={view.alt}
                    width={view.width}
                    height={view.height}
                    priority={isFirst}
                    sizes="(min-width: 1024px) 620px, (min-width: 640px) 85vw, 94vw"
                    className="max-h-full w-auto max-w-[92%] object-contain drop-shadow-[0_14px_18px_rgba(4,26,16,0.22)] sm:max-w-[86%]"
                  />
                </div>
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
    <li className="group relative">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E5DCCD] bg-[linear-gradient(155deg,#FFFDF9_0%,#F6F0E6_100%)] p-4 pt-12 shadow-[0_6px_20px_rgba(10,56,33,0.05),inset_0_1px_0_#FFFFFF] transition-colors duration-200 group-hover:border-racing/30 sm:p-5 sm:pt-6">
        <span
          className="right-4 top-0 flex h-8 items-center bg-gradient-to-b from-highlight to-cta pl-7 pr-8 font-sans text-[12.5px] leading-none tracking-[0.01em] text-[#FAF7F2] shadow-[0_4px_10px_rgba(10,56,33,0.16)] sm:right-5 sm:pl-8 sm:pr-9 sm:text-[13.5px] absolute"
          style={{
            clipPath: "polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)",
            borderRadius: "0 0 6px 6px",
          }}
        >
          <b className="font-medium">{e.generation}</b>
          <span aria-hidden className="mx-2 h-3.5 w-px bg-white/45 sm:mx-2.5" />
          {e.years}
        </span>

        <div className="flex flex-1 items-center gap-3 sm:gap-4 sm:pt-5">
          <div className="relative shrink-0 rounded-xl bg-[#EFE8DC]/75 p-2">
            <Image
              src={`/images/engine-${e.image}.png`}
              alt=""
              width={387}
              height={343}
              className="h-auto w-[92px] sm:w-[112px] xl:w-[128px]"
              sizes="140px"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-serif text-[20px] font-medium leading-[1.15] text-obsidian sm:text-[22px] xl:text-[24px]">
              {e.name}
            </h3>
            <p className="mt-1 font-sans text-[13.5px] leading-[1.4] text-graphite sm:text-[14px]">
              {e.detail}
            </p>
            <p className="mt-2.5 flex flex-wrap items-center gap-2 border-b border-[#E3D9C8] pb-2.5 font-sans text-[13px] text-graphite sm:gap-2.5 sm:text-[13.5px]">
              <FuelIcon size={15} strokeWidth={1.7} aria-hidden className="shrink-0 text-racing" />
              <span>{e.fuel}</span>
              <span aria-hidden className="h-3.5 w-px bg-obsidian/25" />
              <span className="truncate">Code: {e.code}</span>
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="font-sans text-[12.5px] text-graphite sm:text-[13px]">
            From:
            <span className="mt-0.5 block font-serif text-[20px] font-medium leading-[1.15] text-racing sm:whitespace-nowrap sm:text-[24px] xl:text-[26px]">
              {gbp(e.rebuild)} / {gbp(e.supplyFit)}
            </span>
          </p>
          <span
            aria-hidden
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#E2D8C8] bg-[#FFFDF9] text-racing transition-colors group-hover:border-cta group-hover:bg-cta group-hover:text-white"
          >
            <ArrowRight size={17} />
          </span>
        </div>

        <Link
          href={`/engines/${e.slug}`}
          className="inset-0 rounded-[18px] absolute"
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
      className="pointer-events-none relative inset-x-0 z-10 h-[44px] w-full overflow-hidden bg-[#FAF7F2] sm:h-[56px] lg:h-[68px]"
    >
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="block h-full w-full" fill="none">
        <path d="M0 36L460 92L940 78L1440 34V100H0V36Z" fill="#F2ECE1" />
        <path d="M0 54L520 96L1020 86L1440 52V100H0V54Z" fill="#E8DFD0" />
        <path d="M0 72L580 99L1080 93L1440 70V100H0V72Z" fill="#FAF7F2" />
      </svg>
    </div>
  );
}

type Props = {
  fitmentNote?: string;
};

export default function EnginesGlance({ fitmentNote }: Props) {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root);

  return (
    <>
      <section
        id="engines"
        ref={root}
        className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,#FAF7F2_0%,#F6F1E7_52%,#FAF7F2_100%)] pb-10 pt-8 sm:pb-14 sm:pt-12 lg:pb-24 lg:pt-16"
      >
        <div
          aria-hidden
          className="-top-24 right-[10%] -z-10 h-[420px] w-[420px] rounded-full bg-[#E8DEC8]/50 blur-3xl pointer-events-none absolute"
        />

        <svg
          aria-hidden
          className="left-0 top-24 -z-10 h-[420px] w-[65%] text-racing/[0.065] [mask-image:radial-gradient(ellipse_at_left,#000_20%,transparent_72%)] sm:w-[46%] pointer-events-none absolute"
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
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-8 xl:gap-12">
            <div>
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-racing sm:w-11" />
                Two vehicles, one name
              </p>
              <h2 className="mt-3.5 font-serif text-[30px] font-medium leading-[1.12] tracking-[-0.015em] text-obsidian sm:mt-4 sm:text-[40px] xl:text-[44px] xl:leading-[1.15]">
                Land Rover Defender Engines
                <span className="block italic text-racing">at a Glance</span>
              </h2>
              <span aria-hidden className="mt-4 block h-[2px] w-16 bg-racing" />
              <p className="mt-4 max-w-[560px] font-sans text-[15.5px] leading-[1.62] text-graphite sm:text-[16px] xl:text-[17px]">
                The Defender name covers two mechanically unrelated vehicles: the earlier L316 and the modern L663. Body length alone can&rsquo;t identify a replacement engine, so we match yours by build year, badge and engine number.
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a href="#engine-directory" className="btn-cta justify-center sm:justify-start">
                  Find your engine <ArrowRight size={16} aria-hidden />
                </a>
                <a
                  href="#quote"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-racing/30 bg-[#FFFDF9]/85 px-5 font-sans text-[15px] font-medium text-racing shadow-[0_4px_14px_rgba(10,56,33,0.05)] backdrop-blur transition-colors hover:border-racing hover:bg-[#FFFDF9] sm:justify-start"
                >
                  Get a free quote
                </a>
              </div>
            </div>

            <Stage />
          </div>

          {/* FOUR INFORMATION CARDS (NO POP-UP / NO LIFT ANIMATION) */}
          <ul className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-3.5 lg:mt-12 xl:grid-cols-4 xl:gap-4">
            {INFO.map((c, i) => (
              <li
                key={c.title}
                className="relative overflow-hidden rounded-[18px] border border-[#E6DDD0] bg-[linear-gradient(145deg,#FFFDF9_0%,#F4EDE1_100%)] p-4 shadow-[0_8px_22px_rgba(10,56,33,0.05),inset_0_1px_0_#FFFFFF]"
              >
                <span
                  aria-hidden
                  className="inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#3FA877] to-racing absolute"
                />
                <div className="relative flex items-start gap-3 sm:gap-3.5">
                  <span aria-hidden className="shrink-0">
                    <span
                      className="grid h-[46px] w-[46px] place-items-center bg-[linear-gradient(145deg,#7FD1A4,#1E6F4C_45%,#06231A)] p-[2px] sm:h-[50px] sm:w-[50px]"
                      style={{ clipPath: HEX }}
                    >
                      <span
                        className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,#2F8F63,#14573A_55%,#0A3821)] text-[#FAF7F2]"
                        style={{ clipPath: HEX }}
                      >
                        <c.icon {...({ size: 22, strokeWidth: 1.5 } as object)} className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                      </span>
                    </span>
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif text-[19.5px] font-medium leading-[1.2] text-racing sm:text-[21px]">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-[13px] leading-[1.55] text-graphite">{c.text}</p>
                  </div>
                </div>
                <span
                  aria-hidden
                  className="bottom-2 right-4 font-serif text-[32px] italic leading-none text-racing/10 sm:text-[34px] absolute"
                >
                  0{i + 1}
                </span>
              </li>
            ))}
          </ul>

          <hr className="my-8 border-[#E3D9C8] sm:my-9 lg:my-10" />

          {/* ENGINE-CODE DIRECTORY */}
          <div id="engine-directory" className="scroll-mt-24">
            <h2 className="max-w-[1000px] font-serif text-[26px] font-medium leading-[1.15] tracking-[-0.015em] text-obsidian sm:text-[34px] xl:text-[44px]">
              Land Rover Defender Engines by Year, Generation and <em className="text-racing">Engine Code</em>
            </h2>
            <span aria-hidden className="mt-4 block h-[2px] w-16 bg-racing" />
            <p className="mt-4 font-sans text-[15.5px] leading-[1.6] text-graphite sm:text-[16px]">
              Find your generation, year and engine code. The price column shows rebuild / supply &amp; fit starting prices.
            </p>
          </div>

          <ul className="mt-6 grid gap-3.5 sm:mt-7 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-4 xl:gap-5">
            {ENGINES.map((e) => (
              <EngineCard key={e.slug} e={e} />
            ))}
          </ul>

          {/* Fitment + price notes beneath the full grid */}
          <div className="mt-6 space-y-2.5">
            {fitmentNote && (
              <p className="rounded-xl border border-[#E5DCCD] bg-[#FFFDF9]/90 px-4 py-3.5 font-sans text-[14px] text-graphite shadow-[0_4px_14px_rgba(10,56,33,0.04)] sm:px-5 sm:py-4">
                {fitmentNote}
              </p>
            )}
            <p className="rounded-xl border border-[#E5DCCD] border-l-4 border-l-racing bg-[#FFFDF9]/90 px-4 py-3.5 font-sans text-[14px] text-graphite shadow-[0_4px_14px_rgba(10,56,33,0.04)] sm:px-5 sm:py-4">
              <strong className="font-medium text-racing">Price note:</strong> {PRICE_NOTE}
            </p>
          </div>
        </div>
      </section>
      <SectionBottomStrip />
    </>
  );
}