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
  {
    src: encodeURI("/images/four.png"),
    angle: "90° Side Profile",
    alt: "Land Rover Defender 90 Heritage Edition — flat side profile",
    width: 860,
    height: 444,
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
 * No bottom control bar; white studio backgrounds are knocked out cleanly.
 */
function Stage() {
  const [activeIdx, setActiveIdx] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIdxRef = useRef(0);

  const CYCLE_MS = 3400;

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
        x: direction * -44,
        scale: 0.96,
        opacity: 0,
        duration: 0.55,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(currentEl, { pointerEvents: "none" });
        },
      });

      gsap.fromTo(
        nextEl,
        {
          x: direction * 52,
          scale: 0.96,
          opacity: 0,
          pointerEvents: "auto",
        },
        {
          x: 0,
          scale: 1,
          opacity: 1,
          duration: 0.72,
          ease: "power3.out",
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
      const tl = gsap.timeline({
        scrollTrigger: { trigger: stage, start: "top 85%", once: true },
      });

      tl.from(stage.querySelectorAll("[data-band]"), {
        clipPath: "polygon(100% 0,100% 0,100% 100%,100% 100%)",
        duration: 1.05,
        ease: "power3.inOut",
        stagger: 0.12,
      })
        .from(
          stage.querySelector("[data-showcase-viewport]"),
          { y: 20, opacity: 0, scale: 0.97, duration: 0.9, ease: "power3.out" },
          "-=0.65"
        )
        .from(
          stage.querySelectorAll("[data-chip]"),
          { y: 12, scale: 0.92, opacity: 0, duration: 0.6, ease: "back.out(1.6)", stagger: 0.12 },
          "-=0.45"
        );

      stage.querySelectorAll<HTMLElement>("[data-float]").forEach((n, i) => {
        const fast = n.dataset.float === "fast";
        gsap.to(n, {
          y: fast ? -8 : -12,
          rotation: i % 2 ? 3 : -3,
          duration: fast ? 2.8 : 4.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: i * 0.3,
        });
      });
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
      <div className="relative overflow-hidden rounded-[24px] border border-[#E6DDD0] bg-[linear-gradient(145deg,#FFFDF9_0%,#F6F0E6_55%,#EDE4D5_100%)] shadow-[0_24px_60px_rgba(10,56,33,0.11),inset_0_1px_0_rgba(255,255,255,0.95)] sm:rounded-[34px]">
        {/* British Racing Green Slanted Band */}
        <div
          aria-hidden
          data-band
          className="pointer-events-none absolute inset-y-0 right-0 w-[38%] bg-[linear-gradient(165deg,#1E6F4C_0%,#0F4328_52%,#0A3821_100%)] opacity-95 sm:w-[42%]"
          style={{ clipPath: SLANT }}
        >
          <span className="absolute inset-0 bg-[linear-gradient(105deg,transparent_28%,rgba(255,248,235,0.16)_46%,transparent_64%)]" />
        </div>

        {/* Subtle Ghost Band */}
        <div
          aria-hidden
          data-band
          className="pointer-events-none absolute inset-y-0 right-[28%] w-[10%] bg-[linear-gradient(160deg,rgba(30,111,76,0.14),rgba(10,56,33,0.03))]"
          style={{ clipPath: SLANT }}
        />

        {/* Floating Hexagon Outline */}
        <svg
          aria-hidden
          data-float="slow"
          viewBox="0 0 100 100"
          className="pointer-events-none absolute -left-[3%] top-[8%] h-[22%] w-[22%] text-racing/15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M25 4h50l25 46-25 46H25L0 50z" />
          <path d="M33 22h34l17 28-17 28H33L16 50z" strokeOpacity="0.6" />
        </svg>

        {/* Top Badges */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-7 sm:pt-6">
          <div
            data-chip
            className="inline-flex items-center gap-2 rounded-full border border-[#E5DCCD] bg-[#FFFDF9]/90 px-3 py-1.5 font-sans text-[11.5px] font-medium text-racing shadow-[0_6px_18px_rgba(10,56,33,0.07)] backdrop-blur-md sm:px-3.5 sm:text-[12px]"
          >
            <span
              aria-hidden
              className="h-2 w-2 rounded-full bg-[#1E6F4C] shadow-[0_0_0_3px_rgba(30,111,76,0.18)]"
            />
            <span>L316 Heritage 90</span>
          </div>

          <div
            data-chip
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0A3821]/90 px-3 py-1.5 font-sans text-[11px] font-medium tracking-wide text-[#FAF7F2] shadow-[0_8px_20px_rgba(10,56,33,0.22)] backdrop-blur-md sm:px-3.5 sm:text-[12px]"
          >
            <span>{currentView.angle}</span>
          </div>
        </div>

        {/* One-by-One Animated Vehicle Viewport (No white box / no bottom bar) */}
        <div
          data-showcase-viewport
          className="relative mx-auto flex aspect-[16/10] w-full items-center justify-center px-4 pb-6 pt-2 sm:aspect-[16/9.5] sm:px-8 sm:pb-8"
        >
          {/* Ground Shadow Under Vehicle */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-[12%] left-1/2 h-5 w-[68%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(10,56,33,0.22)_0%,rgba(10,56,33,0.06)_55%,transparent_75%)] blur-[3px]"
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
                <div className="flex h-full w-full items-center justify-center mix-blend-multiply [mask-image:radial-gradient(ellipse_78%_76%_at_50%_50%,#000_72%,transparent_100%)]">
                  <Image
                    src={view.src}
                    alt={view.alt}
                    width={view.width}
                    height={view.height}
                    priority={isFirst}
                    sizes="(min-width: 1024px) 620px, (min-width: 640px) 85vw, 94vw"
                    className="max-h-full w-auto max-w-[92%] object-contain drop-shadow-[0_14px_18px_rgba(12,32,22,0.18)] sm:max-w-[86%]"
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
    <li data-reveal className="group relative">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E5DCCD] bg-[linear-gradient(155deg,#FFFDF9_0%,#F6F0E6_100%)] p-5 pt-14 shadow-[0_8px_24px_rgba(10,56,33,0.06),inset_0_1px_0_#FFFFFF] transition-[transform,box-shadow,border-color] duration-300 group-hover:-translate-y-1 group-hover:border-racing/35 group-hover:shadow-[0_14px_32px_rgba(10,56,33,0.12)] sm:p-6 sm:pt-6">
        <span
          className="absolute right-4 top-0 flex h-9 items-center bg-gradient-to-b from-highlight to-cta pl-7 pr-8 font-sans text-[12.5px] leading-none tracking-[0.01em] text-[#FAF7F2] shadow-[0_4px_10px_rgba(10,56,33,0.18)] sm:right-5 sm:pl-8 sm:pr-9 sm:text-[14px]"
          style={{
            clipPath: "polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)",
            borderRadius: "0 0 6px 6px",
          }}
        >
          <b className="font-medium">{e.generation}</b>
          <span aria-hidden className="mx-2 h-3.5 w-px bg-white/45 sm:mx-2.5" />
          {e.years}
        </span>

        <div className="flex flex-1 items-center gap-3.5 sm:gap-5 sm:pt-6">
          <div className="relative shrink-0 rounded-xl bg-[#EFE8DC]/75 p-2">
            <Image
              src={`/images/engine-${e.image}.png`}
              alt=""
              width={387}
              height={343}
              className="h-auto w-[92px] sm:w-[116px] xl:w-[132px]"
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
            <p className="mt-3 flex flex-wrap items-center gap-2 border-b border-[#E3D9C8] pb-3 font-sans text-[13px] text-graphite sm:gap-2.5 sm:text-[13.5px]">
              <FuelIcon size={15} strokeWidth={1.7} aria-hidden className="shrink-0 text-racing" />
              <span>{e.fuel}</span>
              <span aria-hidden className="h-3.5 w-px bg-obsidian/25" />
              <span className="truncate">Code: {e.code}</span>
            </p>
          </div>
        </div>

        <div className="mt-3.5 flex items-end justify-between gap-3">
          <p className="font-sans text-[12.5px] text-graphite sm:text-[13px]">
            From:
            <span className="mt-0.5 block font-serif text-[20px] font-medium leading-[1.15] text-racing sm:whitespace-nowrap sm:text-[24px] xl:text-[26px]">
              {gbp(e.rebuild)} / {gbp(e.supplyFit)}
            </span>
          </p>
          <span
            aria-hidden
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#E2D8C8] bg-[#FFFDF9] text-racing shadow-[0_3px_10px_rgba(10,56,33,0.09)] transition-colors group-hover:border-cta group-hover:bg-cta group-hover:text-white"
          >
            <ArrowRight size={18} />
          </span>
        </div>

        <Link
          href={`/engines/${e.slug}`}
          className="absolute inset-0 rounded-[18px]"
          aria-label={`${e.name} ${e.detail}, ${e.generation} ${e.years}, code ${e.code}. Rebuild from ${gbp(e.rebuild)}, supply and fit from ${gbp(e.supplyFit)}`}
        />
      </div>
    </li>
  );
}

/** Warm Cream + British Racing Green bottom border strip matching the creamy section palette. */
function SectionBottomStrip() {
  return (
    <div
      aria-hidden
      className="pointer-events-none relative inset-x-0 z-10 h-[52px] w-full overflow-hidden bg-[#FAF7F2] sm:h-[68px] lg:h-[84px]"
    >
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="block h-full w-full" fill="none">
        <path d="M0 36L460 92L940 78L1440 34V100H0V36Z" fill="#F2ECE1" />
        <path d="M0 54L520 96L1020 86L1440 52V100H0V54Z" fill="#E8DFD0" />
        <path d="M0 72L580 99L1080 93L1440 70V100H0V72Z" fill="#FAF7F2" />
        <path d="M0 24L220 100H0V24Z" fill="#005627" />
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
        className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,#FAF7F2_0%,#F6F1E7_52%,#FAF7F2_100%)] pb-10 pt-8 sm:pb-16 sm:pt-12 lg:pb-28 lg:pt-16"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-[10%] -z-10 h-[420px] w-[420px] rounded-full bg-[#E8DEC8]/50 blur-3xl"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 -z-10 hidden h-[9vw] max-h-[150px] w-[5.6vw] max-w-[96px] bg-[linear-gradient(180deg,#005627,#0A3821_70%,transparent)] lg:block"
          style={{ clipPath: "polygon(0 0,100% 0,100% 100%)" }}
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
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-8 xl:gap-14">
            <div>
              <p data-reveal className="eyebrow flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-racing sm:w-11" />
                Two vehicles, one name
              </p>
              <h2
                data-reveal
                className="mt-3.5 font-serif text-[30px] font-medium leading-[1.12] tracking-[-0.015em] text-obsidian sm:mt-4 sm:text-[40px] xl:text-[44px] xl:leading-[1.15]"
              >
                Land Rover Defender Engines
                <span className="block italic text-racing">at a Glance</span>
              </h2>
              <span data-reveal aria-hidden className="mt-4 block h-[2px] w-16 bg-racing" />
              <p
                data-reveal
                className="mt-4 max-w-[560px] font-sans text-[15.5px] leading-[1.62] text-graphite sm:text-[16px] xl:text-[17px]"
              >
                The Defender name covers two mechanically unrelated vehicles: the earlier L316 and the modern L663. Body length alone can&rsquo;t identify a replacement engine, so we match yours by build year, badge and engine number.
              </p>
              <div data-reveal className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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

          {/* FOUR INFORMATION CARDS */}
          <ul className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4 xl:gap-5">
            {INFO.map((c, i) => (
              <li
                key={c.title}
                data-reveal
                className="group relative overflow-hidden rounded-[18px] border border-[#E6DDD0] bg-[linear-gradient(145deg,#FFFDF9_0%,#F4EDE1_100%)] p-5 shadow-[0_10px_28px_rgba(10,56,33,0.06),inset_0_1px_0_#FFFFFF] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-racing/30 hover:shadow-[0_18px_38px_rgba(10,56,33,0.12)]"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.28] bg-gradient-to-r from-[#3FA877] to-racing transition-transform duration-500 group-hover:scale-x-100"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#1E6F4C]/10 blur-2xl"
                />
                <div className="relative flex items-start gap-3.5 sm:gap-4">
                  <span
                    aria-hidden
                    className="shrink-0 drop-shadow-[0_6px_10px_rgba(10,56,33,0.22)] transition-transform duration-300 group-hover:scale-105"
                  >
                    <span
                      className="grid h-[48px] w-[48px] place-items-center bg-[linear-gradient(145deg,#7FD1A4,#1E6F4C_45%,#06231A)] p-[2px] sm:h-[52px] sm:w-[52px]"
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
                  className="absolute bottom-2 right-4 font-serif text-[32px] italic leading-none text-racing/10 sm:text-[34px]"
                >
                  0{i + 1}
                </span>
              </li>
            ))}
          </ul>

          <hr className="my-9 border-[#E3D9C8] sm:my-10 lg:my-12" />

          {/* ENGINE-CODE DIRECTORY */}
          <div id="engine-directory" className="scroll-mt-24">
            <h2
              data-reveal
              className="max-w-[1000px] font-serif text-[26px] font-medium leading-[1.15] tracking-[-0.015em] text-obsidian sm:text-[34px] xl:text-[44px]"
            >
              Land Rover Defender Engines by Year, Generation and <em className="text-racing">Engine Code</em>
            </h2>
            <span data-reveal aria-hidden className="mt-4 block h-[2px] w-16 bg-racing" />
            <p data-reveal className="mt-4 font-sans text-[15.5px] leading-[1.6] text-graphite sm:text-[16px]">
              Find your generation, year and engine code. The price column shows rebuild / supply &amp; fit starting prices.
            </p>
          </div>

          <ul className="mt-7 grid gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {ENGINES.map((e) => (
              <EngineCard key={e.slug} e={e} />
            ))}
          </ul>

          {/* Fitment + price notes beneath the full grid */}
          <div data-reveal className="mt-8 space-y-3">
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