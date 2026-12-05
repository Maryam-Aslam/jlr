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
  "lg:-ml-[52px] xl:-ml-[88px]",
  "lg:-ml-[28px] xl:-ml-[48px]",
  "lg:-ml-[16px] xl:-ml-[26px]",
  "lg:-ml-[24px] xl:-ml-[38px]",
  "lg:-ml-[46px] xl:-ml-[74px]",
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
      className="grid h-9 w-9 shrink-0 place-items-center text-[#0A3821] sm:h-10 sm:w-10"
    >
      <Icon
        size={24}
        strokeWidth={1.85}
        className="sm:h-[26px] sm:w-[26px]"
        aria-hidden
      />
    </span>
  );
}

function RoundedEngineHexShowcase() {
  return (
    <div className="relative mx-auto flex aspect-[1.06/1] w-full max-w-[230px] items-center justify-center min-[400px]:max-w-[265px] sm:max-w-[320px] lg:max-w-[330px] xl:max-w-[400px]">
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

/** Left-edge panel with rockey.png bg, maintwo.png car, and green line accent. */
function CodeLeftBackdrop() {
  return (
    <div className="relative h-full w-full select-none">
      <div
        className="relative h-[240px] w-full overflow-hidden rounded-[18px] sm:h-[310px] md:h-[350px] lg:h-[430px] lg:rounded-none lg:[clip-path:polygon(0_0,94%_0,78%_100%,0_100%)] xl:h-[470px]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%)",
        }}
      >
        <Image
          src="/images/rockey.png"
          alt=""
          aria-hidden
          fill
          sizes="(min-width: 1024px) 48vw, 100vw"
          className="object-cover object-center"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-[6%] z-20 hidden w-[3px] -skew-x-[22deg] bg-[#0A3821]/80 lg:block"
        />
        <div className="relative z-10 flex h-full w-full items-end justify-start px-3 pb-3 pt-4 sm:px-5 sm:pb-4 lg:pl-8 lg:pr-14">
          <div className="relative h-[74%] w-[84%] max-w-[440px]">
            <Image
              src="/images/maintwo.png"
              alt="Land Rover Defender replacement engine vehicle"
              fill
              sizes="(min-width: 1024px) 440px, 84vw"
              className="object-contain object-left-bottom drop-shadow-[0_12px_20px_rgba(10,56,33,0.22)]"
            />
          </div>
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
      className="pointer-events-none relative -mb-1 mt-4 h-[28px] w-full overflow-hidden sm:h-[36px] lg:h-[42px]"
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
      <section className="relative isolate overflow-x-clip py-6 sm:py-8 lg:py-10">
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
          <div className="grid min-w-0 items-center gap-6 sm:gap-7 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,0.8fr)_minmax(0,1.5fr)] lg:gap-2 xl:gap-3">
            <div data-fade-up className="min-w-0 lg:pr-3">
              <h2 className="break-words font-serif text-[28px] font-medium leading-[1.14] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[32px] sm:text-[38px] lg:text-[34px] xl:text-[44px]">
                Land Rover Defender
                <span className="block">Engine Rebuild Cost</span>
                <span className="mt-1 block font-serif text-[28px] font-medium italic leading-[1.14] tracking-[-0.02em] text-[#0A3821] min-[375px]:text-[32px] sm:text-[38px] lg:text-[34px] xl:text-[44px]">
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
              className="relative z-0 flex w-full min-w-0 items-center justify-center"
            >
              <RoundedEngineHexShowcase />
            </div>

            <ul className="relative z-10 flex min-w-0 flex-col gap-2 sm:gap-2.5 lg:gap-1.5">
              {REBUILD_SCOPE.map((item, i) => (
                <li
                  key={item.label}
                  data-scope-row
                  className={`grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-2.5 rounded-[14px] px-3 py-2 sm:grid-cols-[auto_minmax(0,145px)_1px_minmax(0,1fr)] sm:items-center sm:gap-3 sm:py-2 sm:px-4 lg:grid-cols-[auto_minmax(0,128px)_1px_minmax(0,1fr)] lg:py-1.5 xl:grid-cols-[auto_minmax(0,145px)_1px_minmax(0,1fr)] ${GLASS} ${ROW_OVERLAP[i]}`}
                >
                  <ScopeRowIcon icon={item.icon} />
                  <div className="min-w-0 sm:contents">
                    <span className="block break-words font-sans text-[13px] font-medium leading-[1.35] tracking-[-0.01em] text-[#0A3821] sm:text-[13.5px]">
                      {item.label}
                    </span>
                    <span
                      aria-hidden
                      className="hidden h-6 w-px bg-[#0A3821]/25 sm:block"
                    />
                    <p className="mt-0.5 break-words font-sans text-[13px] font-normal leading-[1.5] text-[#202122] sm:mt-0 sm:text-[13.5px]">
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
      <section className="relative isolate overflow-x-clip pb-0 pt-6 sm:pt-8 lg:pt-10">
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

        {/* Full-bleed left car image starting at x=0 on desktop */}
        <div
          data-fade-up
          className="relative mb-5 w-full px-4 sm:px-6 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-0 lg:z-10 lg:mb-0 lg:flex lg:w-[48vw] lg:items-center lg:px-0 xl:w-[46vw]"
        >
          <CodeLeftBackdrop />
        </div>

        <div className={`${WRAP} relative z-20`}>
          <div className="grid min-w-0 items-center gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1.45fr)] lg:gap-5">
            <div className="hidden lg:block" aria-hidden />

            <div className="min-w-0">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-start sm:gap-5">
                <div data-fade-up className="min-w-0">
                  <h3 className="break-words font-serif text-[28px] font-medium leading-[1.14] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[32px] sm:text-[36px] lg:text-[34px] xl:text-[42px]">
                    Land Rover Defender
                    <span className="block">Replacement Engine</span>
                    <span className="mt-1 flex flex-wrap items-center gap-2.5 font-serif text-[28px] font-medium italic leading-[1.14] tracking-[-0.02em] text-[#0A3821] min-[375px]:text-[32px] sm:text-[36px] lg:text-[34px] xl:text-[42px]">
                      <span>Supply &amp; Fit Cost</span>
                      <span
                        aria-hidden
                        className="h-[2px] w-12 bg-[#0A3821] sm:w-16 xl:w-20"
                      />
                    </span>
                  </h3>
                </div>

                <div
                  data-fade-up
                  className="flex shrink-0 flex-col items-start sm:items-center"
                >
                  <span
                    className={`inline-flex -skew-x-[14deg] items-center justify-center rounded-[10px] px-5 py-1 shadow-sm sm:-ml-4 sm:px-6 ${GREEN_GRADIENT}`}
                  >
                    <span className="skew-x-[14deg] font-serif text-[16px] font-medium italic leading-[1.25] text-white sm:text-[18px]">
                      Price:
                    </span>
                  </span>
                  <div
                    className={`-mt-0.5 inline-flex -skew-x-[14deg] items-center justify-center whitespace-nowrap rounded-[12px] px-5 py-2 shadow-[0_12px_24px_rgba(10,56,33,0.24)] sm:px-7 sm:py-2.5 lg:px-6 xl:px-8 ${GREEN_GRADIENT}`}
                  >
                    <span className="skew-x-[14deg] font-serif text-[22px] font-medium leading-[1.15] tabular-nums text-white min-[375px]:text-[24px] sm:text-[26px] lg:text-[25px] xl:text-[30px]">
                      £5,340 – £9,300
                    </span>
                  </div>
                  <p className="mt-1 font-sans text-[12.5px] font-normal leading-[1.5] text-[#202122]/80 sm:text-[13px]">
                    (depending on the engine)
                  </p>
                </div>
              </div>

              <ul className="mt-5 grid min-w-0 grid-cols-1 gap-4 min-[520px]:grid-cols-2 sm:mt-6 sm:gap-5 lg:pb-6 xl:grid-cols-4 xl:gap-y-0 xl:divide-x xl:divide-[#0A3821]/15">
                {SUPPLY_FIT.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.title}
                      data-supply-col
                      className={`flex min-w-0 flex-col items-center rounded-[16px] bg-white/35 p-3.5 text-center backdrop-blur-sm min-[520px]:bg-transparent min-[520px]:p-0 min-[520px]:backdrop-blur-none xl:rounded-none xl:px-3 ${
                        idx === 0 ? "xl:pl-0" : ""
                      } ${idx === SUPPLY_FIT.length - 1 ? "xl:pr-0" : ""}`}
                    >
                      <span
                        aria-hidden
                        className="grid h-12 w-12 place-items-center text-[#0A3821] sm:h-14 sm:w-14 xl:h-16 xl:w-16"
                      >
                        <Icon
                          size={38}
                          strokeWidth={1.55}
                          className="sm:h-[44px] sm:w-[44px] xl:h-[50px] xl:w-[50px]"
                          aria-hidden
                        />
                      </span>
                      <h4 className="mt-2 font-serif text-[19px] font-medium leading-[1.25] tracking-[-0.01em] text-[#0A3821] sm:text-[21px] xl:text-[22px]">
                        {item.title}
                      </h4>
                      <p className="mt-1 font-sans text-[13px] font-normal leading-[1.55] text-[#202122] sm:text-[13.5px]">
                        {item.text}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Price note bar */}
          <div
            data-fade-up
            className={`relative z-30 mt-5 flex min-w-0 flex-col gap-2.5 rounded-[14px] p-2.5 sm:mt-6 sm:flex-row sm:items-center sm:gap-5 sm:p-2 sm:pr-6 lg:-ml-[3%] lg:mt-1 lg:mr-[1%] lg:py-1.5 lg:pl-2 xl:-ml-[6%] ${GLASS}`}
          >
            <span
              className={`inline-flex w-full shrink-0 -skew-x-[14deg] items-center justify-center rounded-[10px] px-6 py-2 sm:w-auto sm:px-7 ${GREEN_GRADIENT}`}
            >
              <span className="skew-x-[14deg] font-serif text-[17px] font-medium italic leading-[1.25] text-white sm:text-[19px]">
                Price note:
              </span>
            </span>
            <p className="px-1.5 pb-1 font-sans text-[12.5px] font-normal leading-[1.55] text-[#202122] sm:px-0 sm:pb-0 sm:text-[13px]">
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