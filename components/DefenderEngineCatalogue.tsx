"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Info, RefreshCw, Zap } from "lucide-react";

const WRAP =
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const HEX = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)";
const SLANT_RIBBON =
  "polygon(0 0, calc(100% - 14px) 0, 100% 100%, 0 100%)";

type FuelFilter = "All" | "Diesel" | "Petrol" | "V8 & Octa";

interface EngineVariantRow {
  id: string;
  badge: string;
  specSummary: string;
  code: string;
  rebuildPrice: string;
  supplyFitPrice: string;
  fuelCategory: Exclude<FuelFilter, "All">;
}

const L316_VARIANTS: EngineVariantRow[] = [
  {
    id: "l316-22-puma",
    badge: "2.2 TDCi Puma",
    specSummary: "Diesel · 122 PS · 2012–2016",
    code: "22DT",
    rebuildPrice: "Rebuild from £4,794",
    supplyFitPrice: "Supply & fit from £5,340",
    fuelCategory: "Diesel",
  },
];

const L663_VARIANTS: EngineVariantRow[] = [
  {
    id: "l663-d200-20",
    badge: "D200 (2.0 diesel)",
    specSummary: "Diesel · 200 PS · 2020–2022",
    code: "204DTA",
    rebuildPrice: "Rebuild from £5,994",
    supplyFitPrice: "Supply & fit from £6,660",
    fuelCategory: "Diesel",
  },
  {
    id: "l663-d240-20",
    badge: "D240 (2.0 diesel)",
    specSummary: "Diesel · 240 PS · 2020–2022",
    code: "204DTA",
    rebuildPrice: "Rebuild from £5,994",
    supplyFitPrice: "Supply & fit from £6,660",
    fuelCategory: "Diesel",
  },
  {
    id: "l663-d200-30",
    badge: "D200 (3.0 I6 diesel)",
    specSummary: "Diesel mild hybrid · 200 PS · 2021–2024",
    code: "DT306",
    rebuildPrice: "Rebuild from £5,994",
    supplyFitPrice: "Supply & fit from £6,660",
    fuelCategory: "Diesel",
  },
  {
    id: "l663-d250",
    badge: "D250",
    specSummary: "Diesel mild hybrid · 249 PS · 2021–2026",
    code: "DT306",
    rebuildPrice: "Rebuild from £5,994",
    supplyFitPrice: "Supply & fit from £6,660",
    fuelCategory: "Diesel",
  },
  {
    id: "l663-d300",
    badge: "D300",
    specSummary: "Diesel mild hybrid · 300 PS · 2021–2024",
    code: "DT306",
    rebuildPrice: "Rebuild from £5,994",
    supplyFitPrice: "Supply & fit from £6,660",
    fuelCategory: "Diesel",
  },
  {
    id: "l663-d350",
    badge: "D350",
    specSummary: "Diesel mild hybrid · 350 PS · 2024–2026",
    code: "DT306",
    rebuildPrice: "Rebuild from £5,994",
    supplyFitPrice: "Supply & fit from £6,660",
    fuelCategory: "Diesel",
  },
  {
    id: "l663-p300",
    badge: "P300",
    specSummary: "Petrol · 300 PS · 2020–2024",
    code: "PT204",
    rebuildPrice: "Rebuild from £5,994",
    supplyFitPrice: "Supply & fit from £6,660",
    fuelCategory: "Petrol",
  },
  {
    id: "l663-p400",
    badge: "P400",
    specSummary: "Petrol mild hybrid · 400 PS · 2020–2024",
    code: "PT306",
    rebuildPrice: "Rebuild from £5,994",
    supplyFitPrice: "Supply & fit from £6,660",
    fuelCategory: "Petrol",
  },
  {
    id: "l663-p400e",
    badge: "P400e",
    specSummary:
      "Petrol plug-in hybrid · 404 PS (combined system output) · 2021–2025",
    code: "PT204",
    rebuildPrice: "Rebuild from £5,994",
    supplyFitPrice: "Supply & fit from £6,660",
    fuelCategory: "Petrol",
  },
  {
    id: "l663-p525",
    badge: "P525 (5.0 V8)",
    specSummary: "Petrol · 525 PS · 2021–2024",
    code: "508PS",
    rebuildPrice: "Rebuild from £8,394",
    supplyFitPrice: "Supply & fit from £9,300",
    fuelCategory: "V8 & Octa",
  },
  {
    id: "l663-p425",
    badge: "P425 (5.0 V8)",
    specSummary: "Petrol · 425 PS · 2024–2026",
    code: "508PS",
    rebuildPrice: "Rebuild from £8,394",
    supplyFitPrice: "Supply & fit from £9,300",
    fuelCategory: "V8 & Octa",
  },
  {
    id: "l663-octa-p635",
    badge: "Octa P635",
    specSummary: "Petrol mild hybrid · 635 PS · 2024–2026",
    code: "BMW V8",
    rebuildPrice: "Rebuild from £9,600",
    supplyFitPrice: "Supply & fit from £10,300",
    fuelCategory: "V8 & Octa",
  },
];

const PRICE_NOTE_TEXT =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

type AdvisoryVisualKey = "engine" | "v8" | "refresh" | "zap" | "pistons";

interface AdvisoryNote {
  visual: AdvisoryVisualKey;
  title: string;
  text: string;
}

const TOP_ADVISORY_ROW: AdvisoryNote[] = [
  {
    visual: "engine",
    title: "Same badge, different engine",
    text: "A D200 can be a 2.0 four-cylinder (2020–2022) or a 3.0 six-cylinder (2021 onward).",
  },
  {
    visual: "v8",
    title: "The V8 arrived in 2021",
    text: "The 5.0 supercharged V8 was not in the original 2020 line-up. The Octa uses a different, BMW-sourced 4.4 V8.",
  },
];

const BOTTOM_ADVISORY_ROW: AdvisoryNote[] = [
  {
    visual: "refresh",
    title: "D350 replaced D300",
    text: "In 2024, and the P300 and P400 petrols were dropped the same year.",
  },
  {
    visual: "zap",
    title: "P400e",
    text: "A 2.0 petrol engine plus electric motor. We work on the combustion engine; high-voltage faults are separate.",
  },
  {
    visual: "pistons",
    title: "L316 and L663 share nothing mechanically",
    text: "Two '110s' can have completely unrelated engines.",
  },
];

const FILTER_OPTIONS: FuelFilter[] = ["All", "Diesel", "Petrol", "V8 & Octa"];

function EngineBlockOutlineIcon() {
  return (
    <svg
      width="24"
      height="18"
      viewBox="0 0 24 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-5 shrink-0 text-[#196940] sm:h-[18px] sm:w-6"
      aria-hidden
    >
      <path d="M7 3h10M12 3v3M4 8h2l2-2h8l2 2h2v5h-2l-2 2H8l-2-2H4V8Z" />
      <path d="M2 9h2v3H2zM20 9h2v3h-2z" />
    </svg>
  );
}

function AdvisoryVisual({ visual }: { visual: AdvisoryVisualKey }) {
  if (visual === "v8") {
    return (
      <div
        aria-hidden
        className="relative flex h-11 w-12 shrink-0 items-center justify-center text-[#2B3A32] sm:h-12 sm:w-14"
      >
        <svg
          width="54"
          height="42"
          viewBox="0 0 54 42"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-10 w-12 text-[#2B3A32] sm:h-11 sm:w-14"
        >
          <path d="M18 6h18M27 6v4M12 14h4l3-3h16l3 3h4v15h-4l-3 3H19l-3-3h-4V14Z" />
          <path d="M6 16h6v9H6zM42 16h6v9h-6z" />
        </svg>
        <span className="pointer-events-none font-sans text-[10px] font-extrabold not-italic tracking-tight text-[#2B3A32] sm:text-[11px]">
          V8
        </span>
      </div>
    );
  }

  if (visual === "engine") {
    return (
      <svg
        width="52"
        height="40"
        viewBox="0 0 52 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-10 w-12 shrink-0 text-[#2B3A32] sm:h-11 sm:w-13"
        aria-hidden
      >
        <path d="M17 6h18M26 6v4M11 14h4l3-3h16l3 3h4v15h-4l-3 3H18l-3-3h-4V14Z" />
        <path d="M5 16h6v9H5zM41 16h6v9h-6z" />
      </svg>
    );
  }

  if (visual === "pistons") {
    return (
      <svg
        width="48"
        height="38"
        viewBox="0 0 48 38"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-10 w-11 shrink-0 text-[#2B3A32] sm:h-11 sm:w-12"
        aria-hidden
      >
        <rect x="8" y="7" width="13" height="7" rx="1.5" />
        <line x1="12" y1="14" x2="12" y2="23" />
        <line x1="17" y1="14" x2="17" y2="23" />
        <circle cx="14.5" cy="26.5" r="4" />
        <rect x="27" y="7" width="13" height="7" rx="1.5" />
        <line x1="31" y1="14" x2="31" y2="23" />
        <line x1="36" y1="14" x2="36" y2="23" />
        <circle cx="33.5" cy="26.5" r="4" />
      </svg>
    );
  }

  if (visual === "refresh") {
    return (
      <span
        aria-hidden
        className="grid h-10 w-11 shrink-0 place-items-center text-[#2B3A32] sm:h-11 sm:w-12"
      >
        <RefreshCw size={30} strokeWidth={2.4} className="sm:h-[33px] sm:w-[33px]" aria-hidden />
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className="grid h-10 w-11 shrink-0 place-items-center text-[#2B3A32] sm:h-11 sm:w-12"
    >
      <Zap size={30} strokeWidth={2.4} className="sm:h-[34px] sm:w-[34px]" aria-hidden />
    </span>
  );
}

function VariantRowItem({ row }: { row: EngineVariantRow }) {
  return (
    <li
      data-cat-row
      className="grid min-w-0 grid-cols-1 gap-2 border-t border-[#E4EAE6] px-3.5 py-3 text-[13.5px] sm:px-4 sm:py-2.5 lg:grid-cols-[minmax(0,250px)_minmax(0,1fr)_auto_minmax(0,365px)] lg:items-center lg:gap-4"
    >
      {/* Badge + Engine Code (paired cleanly on mobile) */}
      <div className="flex min-w-0 items-center justify-between gap-2.5 lg:justify-start lg:gap-3">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <EngineBlockOutlineIcon />
          <span className="truncate rounded-[6px] border border-[#C5D7CC] bg-[#E6F0EA] px-2.5 py-1 font-sans text-[13px] font-bold not-italic text-[#15221B] sm:text-[13.5px]">
            {row.badge}
          </span>
        </div>

        <span className="shrink-0 rounded-[5px] border border-[#CFD8D3] bg-[#F3F6F4] px-2 py-0.5 font-sans text-[11.5px] font-semibold not-italic text-[#23312A] sm:px-2.5 sm:text-[12.5px] lg:hidden">
          {row.code}
        </span>
      </div>

      {/* Spec summary */}
      <p className="min-w-0 font-sans text-[12.5px] font-normal not-italic leading-[1.45] text-[#46544D] sm:text-[14px]">
        {row.specSummary}
      </p>

      {/* Desktop Engine Code */}
      <span className="hidden w-fit rounded-[5px] border border-[#CFD8D3] bg-[#F3F6F4] px-2.5 py-0.5 font-sans text-[12.5px] font-semibold not-italic text-[#23312A] lg:inline-block">
        {row.code}
      </span>

      {/* Pricing */}
      <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 pt-0.5 lg:justify-start lg:border-l lg:border-[#D6DFDA] lg:py-0 lg:pl-4">
        <span className="font-sans text-[12.5px] font-semibold not-italic text-[#1F5A3B] sm:text-[14px] sm:font-medium">
          {row.rebuildPrice}
        </span>
        <span className="font-normal text-[#889B90]" aria-hidden>
          ·
        </span>
        <span className="font-sans text-[12.5px] font-semibold not-italic text-[#1F5A3B] sm:text-[14px] sm:font-medium">
          {row.supplyFitPrice}
        </span>
      </div>
    </li>
  );
}

function AdvisoryCard({ note }: { note: AdvisoryNote }) {
  return (
    <article
      data-advisory-card
      className="flex min-w-0 items-center gap-3 rounded-[16px] border border-[#E3E9E5] bg-white px-3.5 py-3 shadow-[0_8px_22px_rgba(17,25,21,0.06)] sm:gap-3.5 sm:rounded-[18px] sm:px-4.5 sm:py-3.5"
    >
      <AdvisoryVisual visual={note.visual} />
      <span
        aria-hidden
        className="h-10 w-[3px] shrink-0 rounded-full bg-[#196940] sm:h-12"
      />
      <div className="min-w-0">
        <h4 className="font-sans text-[13.5px] font-bold not-italic leading-snug text-[#15221B] sm:text-[14.5px]">
          {note.title}
        </h4>
        <p className="mt-0.5 font-sans text-[12px] not-italic leading-[1.45] text-[#3B4741] sm:text-[12.5px]">
          {note.text}
        </p>
      </div>
    </article>
  );
}

export default function DefenderEngineCatalogue() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<FuelFilter>("All");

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
          { y: 14 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 95%",
              end: "top 75%",
              scrub: 0.4,
            },
          }
        );
      });

      qa("[data-advisory-card]").forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 12 + (idx % 3) * 2 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 96%",
              end: "top 78%",
              scrub: 0.4,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const filteredL316 =
    activeFilter === "All"
      ? L316_VARIANTS
      : L316_VARIANTS.filter((item) => item.fuelCategory === activeFilter);

  const filteredL663 =
    activeFilter === "All"
      ? L663_VARIANTS
      : L663_VARIANTS.filter((item) => item.fuelCategory === activeFilter);

  return (
    <section
      id="defender-engines-by-badge-and-variant"
      ref={rootRef}
      className="relative isolate overflow-x-clip bg-[#F8F8F4] py-9 text-[#15221B] sm:py-12 lg:py-14"
    >
      {/* Background image mybg.png */}
      <Image
        src="/images/mybg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover object-center opacity-70"
      />

      {/* Subtle curved band & hex accent matching lower section flow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[56%] -z-10 h-[360px] overflow-hidden"
      >
        <div className="h-full w-full rounded-t-[100%] border-t border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.65)_0%,rgba(232,240,235,0.4)_65%,transparent_100%)]" />
        <span
          className="absolute right-[8%] top-8 hidden h-16 w-16 border border-white/80 bg-white/45 sm:block"
          style={{ clipPath: HEX }}
        />
        <span
          className="absolute right-[4.5%] top-16 hidden h-14 w-14 border border-white/75 bg-white/35 sm:block"
          style={{ clipPath: HEX }}
        />
      </div>

      <div className={WRAP}>
        {/* =====================================================================
            TOP HEADER BANNER: KICKER + TITLE + INTRO + RIGHT DEFENDER SHOWCASE
           ===================================================================== */}
        <div
          data-fade-up
          className="grid min-w-0 items-center gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span
                className="h-[2.5px] w-6 bg-[#0A3821] sm:w-7"
                aria-hidden
              />
              <span className="font-sans text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#23312A] sm:text-[11px] sm:tracking-[0.22em]">
                MODEL &amp; ENGINE CATALOGUE
              </span>
            </div>

            <h2 className="mt-2 font-serif text-[28px] font-normal leading-[1.08] tracking-[-0.02em] text-[#15221B] min-[380px]:text-[32px] sm:mt-2.5 sm:text-[44px] sm:leading-[1.06] xl:text-[50px]">
              Land Rover Defender Engines
              <span className="mt-0.5 block font-serif italic font-medium text-[#0A3821] sm:mt-0">
                by Badge and Variant
              </span>
            </h2>

            <p className="mt-3 max-w-[540px] font-sans text-[13px] leading-[1.55] text-[#2F3B35] sm:mt-3.5 sm:text-[14px]">
              Pick your badge for its engine code, output, years and price. Use
              the model page to explore each badge; exact compatibility is
              confirmed by registration and engine number.
            </p>
          </div>

          {/* Right Defender Showcase Image */}
          <div className="relative flex min-h-[160px] items-center justify-center overflow-hidden rounded-[16px] border border-white/70 bg-white/40 px-3 py-2.5 backdrop-blur-xs sm:min-h-[190px] lg:border-0 lg:bg-transparent lg:backdrop-blur-none">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-8 top-0 h-full w-16 skew-x-[18deg] bg-[linear-gradient(180deg,#196940_0%,#0A3821_100%)] opacity-90"
            />
            <Image
              src="/images/defender-lxv.png"
              alt="Land Rover Defender L663 showcase"
              width={560}
              height={360}
              sizes="(min-width: 1024px) 440px, 92vw"
              className="relative z-10 h-auto max-h-[165px] w-auto object-contain drop-shadow-[0_14px_22px_rgba(10,56,33,0.22)] sm:max-h-[210px]"
            />
          </div>
        </div>

        {/* =====================================================================
            L316 OLD DEFENDER GROUP
           ===================================================================== */}
        <div
          data-fade-up
          className="mt-5 overflow-hidden rounded-[14px] border border-[#DCE4DF] bg-white shadow-[0_8px_22px_rgba(17,25,21,0.05)]"
        >
          <div className="flex flex-col gap-1.5 bg-[#F6F8F7] px-3 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5 sm:py-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="h-5 w-[3px] shrink-0 rounded-full bg-[#0A3821]"
                aria-hidden
              />
              <span
                style={{ clipPath: SLANT_RIBBON }}
                className="bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] py-1 pl-3 pr-5 font-serif italic text-[13px] font-semibold text-white sm:text-[13.5px]"
              >
                L316 Old Defender (2012–2016):
              </span>
            </div>
            <span className="pl-2.5 font-sans text-[12px] font-medium not-italic leading-snug text-[#2F3B35] sm:pl-0 sm:text-[13.5px]">
              90, 110, 130, Station Wagon, Pick-up, Hard Top, Chassis Cab
            </span>
          </div>

          <ul className="flex flex-col">
            {filteredL316.length > 0 ? (
              filteredL316.map((row) => (
                <VariantRowItem key={row.id} row={row} />
              ))
            ) : (
              <li className="border-t border-[#E4EAE6] px-4 py-3 font-sans text-[13px] text-[#3B4741] sm:text-[13.5px]">
                No L316 variants match the &ldquo;{activeFilter}&rdquo; filter.
              </li>
            )}
          </ul>
        </div>

        {/* =====================================================================
            L663 GROUP + FILTER TABS + ALL 12 VARIANTS + PRICE NOTE
           ===================================================================== */}
        <div
          data-fade-up
          className="mt-4 overflow-hidden rounded-[14px] border border-[#DCE4DF] bg-white shadow-[0_8px_22px_rgba(17,25,21,0.05)]"
        >
          <div className="flex flex-col gap-2.5 bg-[#F6F8F7] px-3 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:py-1.5">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <span
                className="h-5 w-[3px] shrink-0 rounded-full bg-[#0A3821]"
                aria-hidden
              />
              <span
                style={{ clipPath: SLANT_RIBBON }}
                className="bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] py-1 pl-3 pr-5 font-serif italic text-[13px] font-semibold text-white sm:text-[13.5px]"
              >
                L663 (2020–2026):
              </span>
              <span className="font-sans text-[12px] font-medium not-italic text-[#2F3B35] sm:text-[13.5px]">
                90, 110, 130, Hard Top
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filter L663 engines by fuel or type"
              className="flex flex-wrap items-center gap-1.5 pl-2.5 sm:pl-0 sm:pr-1"
            >
              {FILTER_OPTIONS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`min-h-[32px] rounded-full px-3 py-1 font-sans text-[12px] font-semibold transition-colors sm:min-h-0 sm:px-3.5 sm:py-0.5 sm:text-[12.5px] ${
                      isActive
                        ? "bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] text-white shadow-2xs"
                        : "border border-[#CFD8D2] bg-white text-[#23312A]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="flex flex-col">
            {filteredL663.map((row) => (
              <VariantRowItem key={row.id} row={row} />
            ))}
          </ul>

          {/* Price Note Footer inside L663 card */}
          <div className="flex items-start gap-2.5 border-t border-[#E2E8E4] bg-[#F7F9F8] px-3.5 py-3 sm:px-4">
            <Info
              size={17}
              strokeWidth={1.85}
              className="mt-0.5 shrink-0 text-[#3B4741]"
              aria-hidden
            />
            <p className="font-sans text-[12.5px] not-italic leading-[1.52] text-[#3B4741] sm:text-[13.5px]">
              <strong className="font-serif italic text-[13.5px] font-semibold text-[#15221B] sm:text-[14px]">
                Price note:{" "}
              </strong>
              {PRICE_NOTE_TEXT}
            </p>
          </div>
        </div>

        {/* =====================================================================
            TECHNICAL BUYING ADVISORY: DEFENDER ENGINE NOTES (2 + 3 ARRANGEMENT)
           ===================================================================== */}
        <div data-fade-up className="mt-8 sm:mt-11">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span
              className="h-[2.5px] w-6 bg-[#0A3821] sm:w-7"
              aria-hidden
            />
            <span className="font-sans text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#23312A] sm:text-[11px] sm:tracking-[0.22em]">
              TECHNICAL BUYING ADVISORY
            </span>
          </div>

          <h3 className="mt-2 font-serif text-[26px] font-normal leading-[1.12] tracking-[-0.015em] text-[#15221B] min-[380px]:text-[29px] sm:text-[36px] sm:leading-[1.1] xl:text-[40px]">
            Defender Engine Notes:
            <span className="mt-0.5 block font-serif italic font-medium text-[#0A3821] sm:mt-0">
              What to Know Before You Order
            </span>
          </h3>

          {/* Top Row: 2 Advisory Cards */}
          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2">
            {TOP_ADVISORY_ROW.map((note) => (
              <AdvisoryCard key={note.title} note={note} />
            ))}
          </div>

          {/* Bottom Row: 3 Advisory Cards */}
          <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-3">
            {BOTTOM_ADVISORY_ROW.map((note) => (
              <AdvisoryCard key={note.title} note={note} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}