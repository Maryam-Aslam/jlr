"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionDivider from "./SectionDivider";
import {
  AlertTriangle,
  FileText,
  Layers,
  Scale,
  Settings,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

/** Brand palette: British Racing Green #0A3821, Green Highlight #174F31, Obsidian #1B1C1C */
const FOREST = "#0A3821";
const EMERALD = "#174F31";

const WRAP =
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const GREEN_GRADIENT =
  "bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)]";

/** Glass surface shared with the Prices section: frosted, light, with a soft inner highlight. */
const GLASS =
  "border border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.78)_0%,rgba(255,255,255,0.46)_100%)] shadow-[0_14px_38px_rgba(10,56,33,0.08),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl backdrop-saturate-150";

/** Left overlap of each scope row (desktop) so rows tuck over the hexagon's slanted edge. */
const ROW_OVERLAP = [
  "lg:-ml-[68px] xl:-ml-[96px]",
  "lg:-ml-[36px] xl:-ml-[52px]",
  "lg:-ml-[20px] xl:-ml-[28px]",
  "lg:-ml-[28px] xl:-ml-[40px]",
  "lg:-ml-[56px] xl:-ml-[80px]",
] as const;

const REBUILD_SCOPE: { icon: LucideIcon; label: string; text: string }[] = [
  {
    icon: ShieldCheck,
    label: "Covered",
    text: "Rebuild of your original engine, including removal and refitting for the specified application.",
  },
  {
    icon: Layers,
    label: "Priced separately",
    text: "Replacement crankshaft, turbo(s) and any other badly damaged component.",
  },
  {
    icon: Truck,
    label: "Also quoted separately",
    text: "Vehicle collection and return, and recovery from Europe.",
  },
  {
    icon: ShieldCheck,
    label: "Warranty",
    text: "12 months, unlimited mileage, subject to terms.",
  },
  {
    icon: AlertTriangle,
    label: "Honest limits",
    text: "We can’t promise every engine can be recovered, and we don’t promise every rebuild uses identical parts.",
  },
];

const SUPPLY_FIT: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Settings,
    title: "Included",
    text: "The correct engine matched to your registration, supplied and fitted at our workshop.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty",
    text: "12 months unlimited mileage, subject to written terms and the first service.",
  },
  {
    icon: FileText,
    title: "Paperwork",
    text: "The V5C must be updated with the new engine number (a receipt is needed). The VIN does not change.",
  },
  {
    icon: Scale,
    title: "Risk to weigh",
    text: "A donor engine has a history you can’t see, and variants differ in outputs, turbos and ancillaries.",
  },
];

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

/** Larger icon without hexagon background for top scope rows. */
function ScopeRowIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      aria-hidden
      className="grid h-10 w-10 shrink-0 place-items-center text-[#0A3821] sm:h-11 sm:w-11"
    >
      <Icon
        size={26}
        strokeWidth={1.9}
        className="sm:h-[28px] sm:w-[28px]"
        aria-hidden
      />
    </span>
  );
}

function RoundedEngineHexShowcase() {
  return (
    <div className="relative mx-auto flex aspect-[1.06/1] w-full max-w-[255px] items-center justify-center min-[400px]:max-w-[300px] sm:max-w-[375px] lg:max-w-none xl:max-w-[420px]">
      <svg
        viewBox="0 0 440 410"
        className="h-full w-full overflow-visible drop-shadow-[0_18px_30px_rgba(6,60,41,0.22)]"
        role="img"
        aria-label="Land Rover Defender engine rebuild showcase"
      >
        <defs>
          <path
            id="rounded-hex-shape"
            d="M132 14 L308 14 Q329 14 340 32 L416 182 Q426 205 416 228 L340 378 Q329 396 308 396 L132 396 Q111 396 100 378 L24 228 Q14 205 24 182 L100 32 Q111 14 132 14 Z"
          />
          <clipPath id="rounded-hex-clip">
            <use href="#rounded-hex-shape" />
          </clipPath>
          <linearGradient
            id="emerald-ribbon"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={EMERALD} />
            <stop offset="55%" stopColor={FOREST} />
            <stop offset="100%" stopColor="#0E3F26" />
          </linearGradient>
        </defs>

        <path
          d="M112 8 L130 4 L44 176 Q36 205 46 234 L106 378 L88 372 L24 226 Q14 202 25 174 Z"
          fill="#0E3F26"
          opacity="0.88"
        />
        <path
          d="M92 22 L114 12 L28 180 Q20 205 30 230 L88 366 L70 360 L12 224 Q2 198 14 172 Z"
          fill="url(#emerald-ribbon)"
        />

        <g clipPath="url(#rounded-hex-clip)">
          <image
            href="/images/sec-four-engine.png"
            x="0"
            y="0"
            width="440"
            height="410"
            preserveAspectRatio="xMidYMid slice"
          />
          <use
            href="#rounded-hex-shape"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="12"
          />
        </g>
        <use
          href="#rounded-hex-shape"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.5"
        />
      </svg>
    </div>
  );
}

/** Left-edge panel with taller rockey.png bg, maintwo.png car, and green line accent. */
function CodeLeftBackdrop() {
  return (
    <div className="relative h-full w-full select-none">
      <div
        className="relative h-[270px] w-full overflow-hidden sm:h-[340px] lg:h-[420px] xl:h-[465px] lg:[clip-path:polygon(0_0,94%_0,78%_100%,0_100%)]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, #000 24px, #000 calc(100% - 20px), transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0, #000 24px, #000 calc(100% - 20px), transparent 100%)",
        }}
      >
        <img
          src="/images/rockey.png"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-[6%] z-20 hidden w-[3px] -skew-x-[22deg] bg-[#0A3821]/80 lg:block"
        />
        <div className="relative z-10 flex h-full w-full items-end justify-start px-3 pb-4 pt-4 sm:px-5 lg:pl-8 lg:pr-14">
          <img
            src="/images/maintwo.png"
            alt="Land Rover Defender replacement engine vehicle"
            className="max-h-[72%] w-auto max-w-[82%] object-contain object-left-bottom drop-shadow-[0_12px_20px_rgba(10,56,33,0.22)]"
          />
        </div>
      </div>
    </div>
  );
}

/** Unique angled & feathered green border divider that blends into the section below. */
function BlendedBottomBorderDivider() {
  return (
    <div
      aria-hidden
      className="pointer-events-none relative -mb-1 mt-4 h-[34px] w-full overflow-hidden sm:h-[42px]"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
        maskImage:
          "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
      }}
    >
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        fill="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="scope-divider-green" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={FOREST} stopOpacity="0.12" />
            <stop offset="35%" stopColor={FOREST} stopOpacity="0.72" />
            <stop offset="65%" stopColor={EMERALD} stopOpacity="0.82" />
            <stop offset="100%" stopColor={FOREST} stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path
          d="M0 24L490 38L950 18L1440 34"
          stroke="url(#scope-divider-green)"
          strokeWidth="2.5"
        />
        <path
          d="M0 30L490 44L950 24L1440 40V64H0Z"
          fill="#F8F4F1"
          fillOpacity="0.65"
        />
      </svg>
    </div>
  );
}

export default function RebuildScope() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const qa = (selector: string) =>
        Array.from(el.querySelectorAll<HTMLElement>(selector));

      qa("[data-fade-up]").forEach((item) => {
        gsap.fromTo(
          item,
          { y: 18, opacity: 0.55 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 94%",
              end: "top 72%",
              scrub: 0.45,
            },
          }
        );
      });

      qa("[data-scope-row]").forEach((row) => {
        gsap.fromTo(
          row,
          { x: 14, opacity: 0.65 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 95%",
              end: "top 76%",
              scrub: 0.4,
            },
          }
        );
      });

      qa("[data-supply-col]").forEach((col, index) => {
        gsap.fromTo(
          col,
          { y: 14 + index * 2, opacity: 0.65 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: col,
              start: "top 95%",
              end: "top 76%",
              scrub: 0.45,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div id="rebuild-scope" ref={rootRef} className="font-sans text-[#202122]">
      {/* =================================================
          TOP PART: ENGINE REBUILD COST & SCOPE (/images/sectionone.png)
      ================================================= */}
      <section className="relative isolate overflow-x-clip pb-3 pt-3 sm:pb-4 sm:pt-4 lg:pb-4 lg:pt-4">
        {/* Feathered background: fades in/out at both edges and overlaps its neighbours, so no straight seams */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-[20px] -top-[20px] -z-10 bg-[#F8F4F1]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0, #000 56px, #000 calc(100% - 56px), transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0, #000 56px, #000 calc(100% - 56px), transparent 100%)",
          }}
        >
          <Image
            src="/images/sectionone.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#F8F4F1]/12" />
        </div>

        <div className={`${WRAP} relative z-10`}>
          <div className="grid min-w-0 items-center gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,0.78fr)_minmax(0,1.52fr)] lg:gap-1.5 xl:gap-2">
            <div data-fade-up className="min-w-0 lg:pr-3">
              <h2 className="font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[32px] sm:text-[38px] lg:text-[34px] xl:text-[44px]">
                Land Rover Defender
                <span className="block">Engine Rebuild Cost</span>
                <span className="mt-1 block font-serif text-[28px] font-medium italic leading-[1.15] tracking-[-0.02em] text-[#0A3821] min-[375px]:text-[32px] sm:text-[38px] lg:text-[34px] xl:text-[44px]">
                  What the Starting Price Covers
                </span>
              </h2>

              <span
                aria-hidden
                className="mt-3.5 block h-[3px] w-[68px] bg-[#0A3821] sm:mt-4 sm:w-20"
              />
            </div>

            <div
              data-fade-up
              className="relative z-0 flex w-full items-center justify-center"
            >
              <RoundedEngineHexShowcase />
            </div>

            <ul className="relative z-10 flex min-w-0 flex-col gap-1.5 lg:gap-1">
              {REBUILD_SCOPE.map((item, i) => (
                <li
                  key={item.label}
                  data-scope-row
                  className={`grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-2 rounded-[12px] px-2.5 py-1.5 sm:grid-cols-[auto_minmax(0,135px)_1px_minmax(0,1fr)] sm:items-center sm:gap-3 sm:py-1.5 sm:pl-2.5 sm:pr-4 lg:grid-cols-[auto_minmax(0,125px)_1px_minmax(0,1fr)] lg:py-1 xl:grid-cols-[auto_minmax(0,140px)_1px_minmax(0,1fr)] ${GLASS} ${ROW_OVERLAP[i]}`}
                >
                  <ScopeRowIcon icon={item.icon} />
                  <div className="min-w-0 sm:contents">
                    <span className="block font-sans text-[13px] font-medium leading-[1.35] tracking-[-0.01em] text-[#0A3821] sm:text-[13.5px]">
                      {item.label}
                    </span>
                    <span
                      aria-hidden
                      className="hidden h-6 w-px bg-[#0A3821]/25 sm:block"
                    />
                    <p className="mt-0.5 font-sans text-[13px] font-normal leading-[1.5] text-[#202122] sm:mt-0 sm:text-[13.5px]">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =================================================
          SECOND PART: REPLACEMENT ENGINE SUPPLY & FIT
      ================================================= */}
      <section className="relative isolate overflow-x-clip pb-0 pt-3 sm:pt-4 lg:pt-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-[20px] -top-[20px] -z-10 bg-[#F8F4F1]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0, #000 56px, #000 calc(100% - 56px), transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0, #000 56px, #000 calc(100% - 56px), transparent 100%)",
          }}
        >
          <Image
            src="/images/sectionone.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#F8F4F1]/38" />
        </div>

        {/* Full-bleed left car image starting at x=0 */}
        <div
          data-fade-up
          className="relative mb-3 w-full lg:absolute lg:inset-y-0 lg:left-0 lg:z-10 lg:mb-0 lg:flex lg:w-[48vw] lg:items-center xl:w-[46vw]"
        >
          <CodeLeftBackdrop />
        </div>

        <div className={`${WRAP} relative z-20`}>
          <div className="grid min-w-0 items-center gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1.45fr)] lg:gap-5">
            <div className="hidden lg:block" aria-hidden />

            <div className="min-w-0">
              <div className="grid min-w-0 items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4">
                <div data-fade-up>
                  <h3 className="font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[32px] sm:text-[38px] lg:text-[34px] xl:text-[44px]">
                    Land Rover Defender
                    <span className="block">Replacement Engine</span>
                    <span className="mt-1 flex flex-wrap items-center gap-2.5 font-serif text-[30px] font-medium italic leading-[1.15] tracking-[-0.02em] text-[#0A3821] min-[375px]:text-[32px] sm:text-[38px] lg:text-[34px] xl:text-[44px]">
                      <span>Supply &amp; Fit Cost</span>
                      <span
                        aria-hidden
                        className="h-[2px] w-12 bg-[#0A3821] sm:w-20"
                      />
                    </span>
                  </h3>
                </div>

                <div
                  data-fade-up
                  className="flex flex-col items-start sm:items-center"
                >
                  {/* Slanted look kept, with softly rounded corners */}
                  <span
                    className={`inline-flex -skew-x-[14deg] items-center justify-center self-start rounded-[10px] px-6 py-1 shadow-sm sm:-ml-5 sm:px-7 ${GREEN_GRADIENT}`}
                  >
                    <span className="skew-x-[14deg] font-serif text-[18px] font-medium italic leading-[1.25] text-white">
                      Price:
                    </span>
                  </span>
                  <div
                    className={`-mt-0.5 inline-flex -skew-x-[14deg] items-center justify-center whitespace-nowrap rounded-[12px] px-6 py-2 shadow-[0_12px_24px_rgba(10,56,33,0.24)] sm:px-8 sm:py-2.5 lg:px-6 xl:px-8 ${GREEN_GRADIENT}`}
                  >
                    <span className="skew-x-[14deg] font-serif text-[24px] font-medium leading-[1.15] tabular-nums text-white sm:text-[26px] lg:text-[25px] xl:text-[32px]">
                      £5,340 – £9,300
                    </span>
                  </div>
                  <p className="mt-1 font-sans text-[13px] font-normal leading-[1.5] text-[#202122]/80">
                    (depending on the engine)
                  </p>
                </div>
              </div>

              <ul className="mt-3 grid min-w-0 grid-cols-1 gap-x-3 gap-y-3 min-[480px]:grid-cols-2 lg:mt-4 lg:pb-6 xl:grid-cols-4 xl:gap-y-0 xl:divide-x xl:divide-[#0A3821]/15">
                {SUPPLY_FIT.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.title}
                      data-supply-col
                      className={`flex min-w-0 flex-col items-center text-center xl:px-3 ${
                        idx === 0 ? "xl:pl-0" : ""
                      } ${idx === SUPPLY_FIT.length - 1 ? "xl:pr-0" : ""}`}
                    >
                      {/* Plain, larger icon (no hexagon) */}
                      <span
                        aria-hidden
                        className="grid h-16 w-16 place-items-center text-[#0A3821] sm:h-20 sm:w-20"
                      >
                        <Icon
                          size={48}
                          strokeWidth={1.5}
                          className="sm:h-[56px] sm:w-[56px]"
                          aria-hidden
                        />
                      </span>
                      <h4 className="mt-2 font-serif text-[21px] font-medium leading-[1.25] tracking-[-0.01em] text-[#0A3821] sm:text-[22px] xl:text-[24px]">
                        {item.title}
                      </h4>
                      <p className="mt-1 font-sans text-[13.5px] font-normal leading-[1.6] text-[#202122] sm:text-[14px]">
                        {item.text}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Price note overlapping onto the lower edge of the image on desktop */}
          <div
            data-fade-up
            className={`relative z-30 mt-3 flex min-w-0 flex-col gap-2.5 rounded-[14px] p-2 sm:mt-4 sm:flex-row sm:items-center sm:gap-5 sm:p-2 sm:pr-6 lg:-ml-[4%] lg:-mt-2 lg:mr-[2%] lg:py-1.5 lg:pl-2 xl:-ml-[8%] ${GLASS}`}
          >
            <span
              className={`inline-flex w-full shrink-0 -skew-x-[14deg] items-center justify-center rounded-[10px] px-7 py-2 sm:w-auto sm:px-8 ${GREEN_GRADIENT}`}
            >
              <span className="skew-x-[14deg] font-serif text-[19px] font-medium italic leading-[1.25] text-white">
                Price note:
              </span>
            </span>
            <p className="px-2 pb-1 font-sans text-[13px] font-normal leading-[1.5] text-[#202122] sm:px-0 sm:pb-0">
              {PRICE_NOTE}
            </p>
          </div>
        </div>

        <BlendedBottomBorderDivider />
        <SectionDivider position="bottom" />
      </section>
    </div>
  );
}