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

const DEFAULT_REBUILD_SCOPE: { icon: LucideIcon; label: string; text: string }[] = [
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
    text: "We can’t promise every engine can be recovered, and we don’t promise every rebuild uses identical parts...",
  },
];

const DEFAULT_SUPPLY_FIT: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Settings,
    title: "Included",
    text: "Matched engine supplied and fitted at our workshop...",
  },
  {
    icon: ShieldCheck,
    title: "Warranty",
    text: "12 months unlimited mileage, subject to service terms...",
  },
  {
    icon: FileText,
    title: "Paperwork",
    text: "Update V5C engine number with receipt; VIN stays unchanged...",
  },
  {
    icon: Scale,
    title: "Risk to weigh",
    text: "Donor history varies; outputs, turbos and ancillaries differ...",
  },
];

const SCOPE_ICONS: LucideIcon[] = [
  ShieldCheck,
  Layers,
  Truck,
  ShieldCheck,
  AlertTriangle,
];

const SUPPLY_ICONS: LucideIcon[] = [
  Settings,
  ShieldCheck,
  FileText,
  Scale,
];

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

export type RebuildScopeDynamicData = {
  modelName?: string;
  carImageSrc?: string;
  carImageAlt?: string;
  scopeItems?: { label: string; text: string }[];
  supplyItems?: { label: string; text: string }[];
  supplyPrice?: string;
};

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

function RoundedEngineHexShowcase({ modelName }: { modelName: string }) {
  return (
    <div className="relative mx-auto flex aspect-[1.06/1] w-full max-w-[230px] items-center justify-center min-[400px]:max-w-[265px] sm:max-w-[320px] lg:max-w-[330px] xl:max-w-[400px]">
      <svg
        viewBox="0 0 440 410"
        className="h-full w-full overflow-visible drop-shadow-[0_18px_30px_rgba(6,60,41,0.22)]"
        role="img"
        aria-label={`${modelName} engine rebuild showcase`}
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

/** Left-edge panel with rockey.png bg, scaled vehicle image, and feathered top/right edges. */
function CodeLeftBackdrop({
  carImageSrc,
  carImageAlt,
}: {
  carImageSrc: string;
  carImageAlt: string;
}) {
  return (
    <div className="relative h-full w-full select-none">
      <div
        className="relative h-[250px] w-full overflow-hidden rounded-[18px] sm:h-[310px] md:h-[350px] lg:h-[395px] lg:rounded-none lg:[clip-path:polygon(0_0,94%_0,78%_100%,0_100%)] xl:h-[425px]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000 10%, #000 92%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000 10%, #000 92%, transparent 100%)",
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

        {/* Soft top, bottom, and angled-edge wash so the backdrop melts smoothly into the section */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[5] bg-[linear-gradient(to_bottom,rgba(248,244,241,0.55)_0%,rgba(248,244,241,0)_18%,rgba(248,244,241,0)_84%,rgba(248,244,241,0.5)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[5] bg-[linear-gradient(95deg,rgba(10,56,33,0)_62%,rgba(23,79,49,0.22)_82%,rgba(248,244,241,0.68)_100%)]"
        />

        <div className="relative z-10 flex h-full w-full items-end justify-start px-2 pb-2 pt-3 sm:px-3 sm:pb-2.5 lg:pl-5 lg:pr-10">
          <div className="relative h-[94%] w-[98%] max-w-[590px]">
            <Image
              src={carImageSrc}
              alt={carImageAlt}
              fill
              sizes="(min-width: 1024px) 590px, 98vw"
              className="scale-105 object-contain object-left-bottom drop-shadow-[0_12px_20px_rgba(10,56,33,0.22)] sm:scale-110"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RebuildScope({
  data,
}: {
  data?: RebuildScopeDynamicData;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  const modelName = data?.modelName || "Land Rover Defender";
  const carImageSrc = data?.carImageSrc || "/images/maintwo.png";
  const carImageAlt =
    data?.carImageAlt || `${modelName} replacement engine vehicle`;
  const supplyPrice = data?.supplyPrice || "£5,340 – £9,300";

  const rebuildScope = data?.scopeItems?.length
    ? data.scopeItems.slice(0, 5).map((item, idx) => ({
        icon: SCOPE_ICONS[idx] ?? ShieldCheck,
        label: item.label,
        text: item.text,
      }))
    : DEFAULT_REBUILD_SCOPE;

  const supplyFit = data?.supplyItems?.length
    ? data.supplyItems.slice(0, 4).map((item, idx) => ({
        icon: SUPPLY_ICONS[idx] ?? Settings,
        title: item.label,
        text: item.text,
      }))
    : DEFAULT_SUPPLY_FIT;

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
    <div
      id="rebuild-scope"
      ref={rootRef}
      className="relative isolate overflow-x-clip bg-[#F8F4F1] font-sans text-[#202122]"
    >
      {/* Unified background across both sub-sections with gentle top/bottom feathering */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000 56px, #000 calc(100% - 80px), transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000 56px, #000 calc(100% - 80px), transparent 100%)",
        }}
      >
        <Image
          src="/images/sectionone.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(248,244,241,0.45)_0%,rgba(248,244,241,0.16)_12%,rgba(248,244,241,0.32)_55%,rgba(248,244,241,0.22)_88%,rgba(248,244,241,0.55)_100%)]" />
      </div>

      {/* =================================================
          TOP PART: ENGINE REBUILD COST & SCOPE
      ================================================= */}
      <section className="relative z-10 pb-3 pt-3 sm:pb-4 sm:pt-4 lg:pb-5 lg:pt-5">
        <div className={WRAP}>
          <div className="grid min-w-0 items-center gap-6 sm:gap-7 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,0.8fr)_minmax(0,1.5fr)] lg:gap-2 xl:gap-3">
            <div data-fade-up className="min-w-0 lg:pr-3">
              <h2 className="break-words font-serif text-[28px] font-medium leading-[1.14] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[32px] sm:text-[38px] lg:text-[34px] xl:text-[44px]">
                {modelName}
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
              <RoundedEngineHexShowcase modelName={modelName} />
            </div>

            <ul className="relative z-10 flex min-w-0 flex-col gap-1.5 sm:gap-2 lg:gap-1">
              {rebuildScope.map((item, i) => (
                <li
                  key={item.label}
                  data-scope-row
                  className={`grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-2 rounded-[14px] px-3 py-1.5 sm:grid-cols-[auto_minmax(0,148px)_1px_minmax(0,1fr)] sm:items-center sm:gap-2.5 sm:px-3.5 sm:py-1.5 lg:grid-cols-[auto_minmax(0,132px)_1px_minmax(0,1fr)] lg:py-1.5 xl:grid-cols-[auto_minmax(0,148px)_1px_minmax(0,1fr)] ${GLASS} ${ROW_OVERLAP[i] ?? ""}`}
                >
                  <ScopeRowIcon icon={item.icon} />
                  <div className="min-w-0 sm:contents">
                    <span className="block break-words font-sans text-[13.5px] font-bold leading-[1.3] tracking-[-0.01em] text-[#0A3821] sm:text-[14px]">
                      {item.label}
                    </span>
                    <span
                      aria-hidden
                      className="hidden h-5 w-px bg-[#0A3821]/25 sm:block"
                    />
                    <p className="mt-0.5 break-words font-sans text-[13px] font-normal leading-[1.45] text-[#202122] sm:mt-0 sm:text-[13.5px]">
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
      <section className="relative z-10 pb-5 pt-1 sm:pb-6 sm:pt-1.5 lg:pb-8 lg:pt-2">
        {/* Full-bleed left car image starting at x=0 on desktop */}
        <div
          data-fade-up
          className="relative mb-2.5 w-full px-4 sm:px-6 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-0 lg:z-10 lg:mb-0 lg:flex lg:w-[49vw] lg:items-center lg:px-0 xl:w-[47vw]"
        >
          <CodeLeftBackdrop
            carImageSrc={carImageSrc}
            carImageAlt={carImageAlt}
          />
        </div>

        <div className={`${WRAP} relative z-20`}>
          <div className="grid min-w-0 items-center gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1.45fr)] lg:gap-5">
            <div className="hidden lg:block" aria-hidden />

            <div className="min-w-0">
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-5">
                <div data-fade-up className="min-w-0">
                  <h3 className="break-words font-serif text-[28px] font-medium leading-[1.14] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[32px] sm:text-[36px] lg:text-[34px] xl:text-[42px]">
                    {modelName}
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
                    className={`inline-flex -skew-x-[12deg] items-center justify-center rounded-[10px] px-4 py-1 shadow-sm sm:px-5 ${GREEN_GRADIENT}`}
                  >
                    <span className="skew-x-[12deg] font-serif text-[15px] font-semibold italic leading-[1.25] text-white sm:text-[17px]">
                      Price:
                    </span>
                  </span>
                  <div
                    className={`-mt-0.5 inline-flex -skew-x-[12deg] items-center justify-center whitespace-nowrap rounded-[12px] px-5 py-2 shadow-[0_12px_24px_rgba(10,56,33,0.24)] sm:px-6 sm:py-2.5 xl:px-7 ${GREEN_GRADIENT}`}
                  >
                    <span className="skew-x-[12deg] font-serif text-[22px] font-semibold leading-[1.15] tabular-nums text-white min-[375px]:text-[24px] sm:text-[26px] lg:text-[25px] xl:text-[30px]">
                      {supplyPrice}
                    </span>
                  </div>
                  <p className="mt-1 font-sans text-[12.5px] font-normal leading-[1.5] text-[#202122]/80 sm:text-[13px]">
                    (depending on the engine)
                  </p>
                </div>
              </div>

              <ul className="mt-4 grid min-w-0 grid-cols-1 gap-3 min-[520px]:grid-cols-2 sm:mt-5 sm:gap-4 lg:pb-2 xl:grid-cols-4 xl:gap-y-0 xl:divide-x xl:divide-[#0A3821]/15">
                {supplyFit.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.title}
                      data-supply-col
                      className={`flex min-w-0 flex-col items-center rounded-[16px] bg-white/35 p-3 text-center backdrop-blur-sm min-[520px]:bg-transparent min-[520px]:p-0 min-[520px]:backdrop-blur-none xl:rounded-none xl:px-2.5 ${
                        idx === 0 ? "xl:pl-0" : ""
                      } ${idx === supplyFit.length - 1 ? "xl:pr-0" : ""}`}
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
                      <h4 className="mt-1.5 font-serif text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A3821] sm:text-[22px] xl:text-[24px]">
                        {item.title}
                      </h4>
                      <p className="mt-1 line-clamp-3 font-sans text-[13px] font-normal leading-[1.45] text-[#202122] sm:text-[13.5px]">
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
            className={`relative z-30 mt-3.5 flex min-w-0 flex-col gap-2 rounded-[14px] p-2.5 sm:mt-4 sm:flex-row sm:items-center sm:gap-4 sm:px-4 sm:py-2 ${GLASS}`}
          >
            <span
              className={`inline-flex w-full shrink-0 -skew-x-[12deg] items-center justify-center rounded-[10px] px-5 py-1.5 sm:w-auto sm:px-6 ${GREEN_GRADIENT}`}
            >
              <span className="skew-x-[12deg] font-serif text-[16px] font-semibold italic leading-[1.25] text-white sm:text-[18px]">
                Price note:
              </span>
            </span>
            <p className="font-sans text-[12.5px] font-normal leading-[1.5] text-[#202122] sm:text-[13px]">
              {PRICE_NOTE}
            </p>
          </div>
        </div>
      </section>

      <SectionDivider position="bottom" />
    </div>
  );
}