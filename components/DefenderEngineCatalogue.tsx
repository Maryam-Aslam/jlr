"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Info, RefreshCw, Zap } from "lucide-react";

const WRAP =
  "mx-auto w-full max-w-[1500px] px-3.5 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const SLANT_RIBBON = "polygon(0 0, calc(100% - 14px) 0, 100% 100%, 0 100%)";

/* Glass card used by every box in this section */
const GLASS =
  "border border-white/85 bg-white/90 backdrop-blur-sm shadow-[0_12px_28px_rgba(17,25,21,0.06)]";

type FuelFilter = "All" | "Diesel" | "Petrol" | "V8 & Octa";

interface EngineVariantRow {
  id: string;
  badge: string;
  specSummary: string;
  code: string;
  rebuild: string;
  supplyFit: string;
  fuelCategory: Exclude<FuelFilter, "All">;
}

const L316_VARIANTS: EngineVariantRow[] = [
  {
    id: "l316-22-puma",
    badge: "2.2 TDCi Puma",
    specSummary: "Diesel · 122 PS · 2012–2016",
    code: "22DT",
    rebuild: "£4,794",
    supplyFit: "£5,340",
    fuelCategory: "Diesel",
  },
];

const STD = { rebuild: "£5,994", supplyFit: "£6,660" };
const V8 = { rebuild: "£8,394", supplyFit: "£9,300" };

const L663_VARIANTS: EngineVariantRow[] = [
  { id: "l663-d200-20", badge: "D200 (2.0 diesel)", specSummary: "Diesel · 200 PS · 2020–2022", code: "204DTA", ...STD, fuelCategory: "Diesel" },
  { id: "l663-d240-20", badge: "D240 (2.0 diesel)", specSummary: "Diesel · 240 PS · 2020–2022", code: "204DTA", ...STD, fuelCategory: "Diesel" },
  { id: "l663-d200-30", badge: "D200 (3.0 I6 diesel)", specSummary: "Diesel mild hybrid · 200 PS · 2021–2024", code: "DT306", ...STD, fuelCategory: "Diesel" },
  { id: "l663-d250", badge: "D250", specSummary: "Diesel mild hybrid · 249 PS · 2021–2026", code: "DT306", ...STD, fuelCategory: "Diesel" },
  { id: "l663-d300", badge: "D300", specSummary: "Diesel mild hybrid · 300 PS · 2021–2024", code: "DT306", ...STD, fuelCategory: "Diesel" },
  { id: "l663-d350", badge: "D350", specSummary: "Diesel mild hybrid · 350 PS · 2024–2026", code: "DT306", ...STD, fuelCategory: "Diesel" },
  { id: "l663-p300", badge: "P300", specSummary: "Petrol · 300 PS · 2020–2024", code: "PT204", ...STD, fuelCategory: "Petrol" },
  { id: "l663-p400", badge: "P400", specSummary: "Petrol mild hybrid · 400 PS · 2020–2024", code: "PT306", ...STD, fuelCategory: "Petrol" },
  {
    id: "l663-p400e",
    badge: "P400e",
    specSummary: "Petrol plug-in hybrid · 404 PS (combined system output) · 2021–2025",
    code: "PT204",
    ...STD,
    fuelCategory: "Petrol",
  },
  { id: "l663-p525", badge: "P525 (5.0 V8)", specSummary: "Petrol · 525 PS · 2021–2024", code: "508PS", ...V8, fuelCategory: "V8 & Octa" },
  { id: "l663-p425", badge: "P425 (5.0 V8)", specSummary: "Petrol · 425 PS · 2024–2026", code: "508PS", ...V8, fuelCategory: "V8 & Octa" },
  {
    id: "l663-octa-p635",
    badge: "Octa P635",
    specSummary: "Petrol mild hybrid · 635 PS · 2024–2026",
    code: "BMW V8",
    rebuild: "£9,600",
    supplyFit: "£10,300",
    fuelCategory: "V8 & Octa",
  },
];

const PRICE_NOTE_TEXT =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

type AdvisoryVisualKey = "engine" | "v8" | "refresh" | "zap" | "drivetrain";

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
    visual: "drivetrain",
    title: "L316 and L663 share nothing mechanically",
    text: "Two '110s' can have completely unrelated engines.",
  },
];

const FILTER_OPTIONS: FuelFilter[] = ["All", "Diesel", "Petrol", "V8 & Octa"];

/* ------------------------------------------------------------------ */
/* Small drawn pieces                                                   */
/* ------------------------------------------------------------------ */

function EngineBlockOutlineIcon() {
  return (
    <svg
      width="24"
      height="18"
      viewBox="0 0 24 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-6 shrink-0 text-[#0A4D2C] sm:h-5 sm:w-[26px]"
      aria-hidden
    >
      <path d="M7 3h10M12 3v3M4 8h2l2-2h8l2 2h2v5h-2l-2 2H8l-2-2H4V8Z" />
      <path d="M2 9h2v3H2zM20 9h2v3h-2z" />
    </svg>
  );
}

function HexShape({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 88"
      aria-hidden
      className={`pointer-events-none absolute drop-shadow-[0_6px_10px_rgba(17,25,21,0.08)] ${className}`}
    >
      <polygon
        points="25,3 75,3 98,44 75,85 25,85 2,44"
        fill="rgba(255,255,255,0.65)"
        stroke="rgba(255,255,255,0.95)"
        strokeWidth="3"
      />
    </svg>
  );
}

function AdvisoryVisual({ visual }: { visual: AdvisoryVisualKey }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (visual === "v8") {
    return (
      <div className="relative flex h-10 w-12 shrink-0 items-center justify-center text-[#0A4D2C] sm:h-14 sm:w-16">
        <svg
          width="54"
          height="42"
          viewBox="0 0 54 42"
          className="h-9 w-12 sm:h-12 sm:w-16"
          {...common}
        >
          <path d="M18 6h18M27 6v4M12 14h4l3-3h16l3 3h4v15h-4l-3 3H19l-3-3h-4V14Z" />
          <path d="M6 16h6v9H6zM42 16h6v9h-6z" />
        </svg>
        <span className="pointer-events-none absolute font-sans text-[9.5px] font-bold tracking-tight text-[#0A4D2C] sm:text-[11px]">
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
        className="h-9 w-12 shrink-0 text-[#0A4D2C] sm:h-12 sm:w-16"
        {...common}
      >
        <path d="M17 6h18M26 6v4M11 14h4l3-3h16l3 3h4v15h-4l-3 3H18l-3-3h-4V14Z" />
        <path d="M5 16h6v9H5zM41 16h6v9h-6z" />
      </svg>
    );
  }

  if (visual === "drivetrain") {
    return (
      <svg
        width="52"
        height="42"
        viewBox="0 0 52 42"
        className="h-9 w-11 shrink-0 text-[#0A4D2C] sm:h-12 sm:w-14"
        {...common}
      >
        <rect x="6" y="13" width="4" height="16" rx="1.5" />
        <rect x="42" y="13" width="4" height="16" rx="1.5" />
        <line x1="10" y1="21" x2="21" y2="21" />
        <line x1="31" y1="21" x2="42" y2="21" />
        <circle cx="26" cy="21" r="5" />
        <line x1="26" y1="26" x2="26" y2="33" />
        <path d="M23 34l3 3 3-3" />
      </svg>
    );
  }

  const Icon = visual === "refresh" ? RefreshCw : Zap;
  return (
    <span
      aria-hidden
      className="grid h-10 w-11 shrink-0 place-items-center text-[#0A4D2C] sm:h-12 sm:w-14"
    >
      <Icon size={28} strokeWidth={2.1} className="h-7 w-7 sm:h-8 sm:w-8" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Rows and cards                                                       */
/* ------------------------------------------------------------------ */

function Prices({ row }: { row: EngineVariantRow }) {
  return (
    <div className="mt-1 flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl bg-[#F4F8F5] px-3 py-2 font-serif italic font-semibold text-[#0A4D2C] sm:justify-start sm:bg-transparent sm:px-0 sm:py-0 lg:mt-0 lg:border-l lg:border-[#D3DDD7] lg:pl-5">
      <span className="text-[14.5px] leading-snug sm:text-[17px]">
        Rebuild from{" "}
        <span className="not-italic font-sans text-[15px] font-bold sm:font-serif sm:italic sm:text-[19px]">
          {row.rebuild}
        </span>
      </span>
      <span className="hidden not-italic text-[#0A4D2C]/65 sm:inline" aria-hidden>
        ·
      </span>
      <span className="text-[14.5px] leading-snug sm:text-[17px]">
        Supply &amp; fit from{" "}
        <span className="not-italic font-sans text-[15px] font-bold sm:font-serif sm:italic sm:text-[19px]">
          {row.supplyFit}
        </span>
      </span>
    </div>
  );
}

function VariantRowItem({ row }: { row: EngineVariantRow }) {
  return (
    <li
      data-cat-row
      className="grid min-w-0 grid-cols-1 gap-1.5 border-t border-[#E1E8E3] px-3.5 py-3 sm:gap-2 sm:px-5 lg:grid-cols-[28px_minmax(0,215px)_minmax(0,1fr)_92px_minmax(0,410px)] lg:items-center lg:gap-4 lg:py-[9px]"
    >
      <span className="hidden lg:block">
        <EngineBlockOutlineIcon />
      </span>

      {/* badge (+ code on phone) */}
      <div className="flex min-w-0 items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="lg:hidden">
            <EngineBlockOutlineIcon />
          </span>
          <span className="rounded-[8px] bg-[linear-gradient(180deg,#E8F1EB_0%,#D9E7DE_100%)] px-2.5 py-1 font-sans text-[12.5px] font-bold leading-tight text-[#15221B] sm:px-3 sm:text-[13px]">
            {row.badge}
          </span>
        </div>
        <span className="shrink-0 rounded-[6px] border border-[#CFD8D3] bg-white/80 px-2 py-0.5 font-sans text-[11px] font-semibold text-[#23312A] sm:text-[11.5px] lg:hidden">
          {row.code}
        </span>
      </div>

      <p className="min-w-0 font-sans text-[12.5px] leading-[1.45] text-[#46544D] sm:text-[13.5px]">
        {row.specSummary}
      </p>

      <span className="hidden w-fit rounded-[6px] border border-[#CFD8D3] bg-white/80 px-2.5 py-0.5 font-sans text-[12.5px] font-medium text-[#23312A] lg:inline-block">
        {row.code}
      </span>

      <Prices row={row} />
    </li>
  );
}

function AdvisoryCard({ note }: { note: AdvisoryNote }) {
  return (
    <article
      data-advisory-card
      className={`relative flex min-w-0 items-start gap-3 rounded-[18px] py-3.5 pl-5 pr-3.5 sm:items-center sm:gap-4 sm:py-5 sm:pl-7 sm:pr-5 ${GLASS}`}
    >
      {/* vertical green accent bar on left edge */}
      <span
        aria-hidden
        className="absolute bottom-3 left-2.5 top-3 w-[3.5px] rounded-full bg-[#0A4D2C] sm:bottom-3.5 sm:left-3.5 sm:top-3.5"
      />
      <div className="mt-0.5 sm:mt-0">
        <AdvisoryVisual visual={note.visual} />
      </div>
      <span
        aria-hidden
        className="h-10 w-px shrink-0 self-center bg-[#CFD8D3] sm:h-14"
      />
      <div className="min-w-0 flex-1">
        <h4 className="font-serif text-[17.5px] font-bold leading-[1.18] text-[#0A4D2C] sm:text-[21px] sm:leading-[1.15]">
          {note.title}
        </h4>
        <p className="mt-1 font-sans text-[12px] leading-[1.5] text-[#3B4741] sm:text-[12.5px]">
          {note.text}
        </p>
      </div>
    </article>
  );
}

function GroupHeader({
  label,
  children,
  right,
}: {
  label: string;
  children?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col gap-2.5 px-3.5 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-5">
      <span
        aria-hidden
        className="absolute bottom-3 left-0 top-3 w-[4px] rounded-r-full bg-[#0A3821]"
      />
      <div className="flex flex-col items-start gap-1.5 pl-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1.5 sm:pl-2">
        <span
          style={{ clipPath: SLANT_RIBBON }}
          className="inline-block max-w-full bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] py-1.5 pl-3.5 pr-6 font-serif text-[14.5px] font-medium italic leading-tight text-white shadow-[0_6px_14px_rgba(10,56,33,0.25)] sm:pl-5 sm:pr-8 sm:text-[18px]"
        >
          {label}
        </span>
        {children && (
          <span className="font-sans text-[12px] leading-[1.45] text-[#2F3B35] sm:text-[14px]">
            {children}
          </span>
        )}
      </div>
      {right}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                              */
/* ------------------------------------------------------------------ */

export default function DefenderEngineCatalogue() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<FuelFilter>("All");

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const qa = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));

      const scrub = (
        target: HTMLElement,
        from: gsap.TweenVars,
        to: gsap.TweenVars,
        start = "top 96%",
        end = "top 72%"
      ) =>
        gsap.fromTo(target, from, {
          ...to,
          ease: "none",
          scrollTrigger: { trigger: target, start, end, scrub: 0.35 },
        });

      qa("[data-fade-up]").forEach((n) =>
        scrub(n, { y: 18, opacity: 0.7 }, { y: 0, opacity: 1 })
      );
      qa("[data-cat-row]").forEach((n) =>
        scrub(n, { y: 8, opacity: 0.75 }, { y: 0, opacity: 1 }, "top 98%", "top 84%")
      );
      qa("[data-advisory-card]").forEach((n, i) =>
        scrub(
          n,
          { y: 18 + (i % 3) * 4, opacity: 0.7 },
          { y: 0, opacity: 1 },
          "top 98%",
          "top 82%"
        )
      );
    });

    return () => mm.revert();
  }, []);

  const list = (rows: EngineVariantRow[]) =>
    activeFilter === "All" ? rows : rows.filter((r) => r.fuelCategory === activeFilter);

  const filteredL316 = list(L316_VARIANTS);
  const filteredL663 = list(L663_VARIANTS);

  return (
    <section
      id="defender-engines-by-badge-and-variant"
      ref={rootRef}
      className="relative isolate overflow-x-clip bg-[#F8F8F4] py-8 text-[#15221B] sm:py-14 lg:py-16"
    >
      {/* Desktop/tablet studio background image (hidden on phone) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden overflow-hidden sm:block sm:h-[520px] lg:h-[560px]">
        <Image
          src="/images/section.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_82%]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(248,248,244,0)_0%,rgba(248,248,244,0.75)_65%,#F8F8F4_100%)]"
        />
      </div>

      {/* soft wave under the table */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[58%] -z-10 h-[420px] overflow-hidden"
      >
        <div className="h-full w-full rounded-t-[100%] border-t border-white/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.8)_0%,rgba(232,240,235,0.4)_65%,transparent_100%)]" />
      </div>

      <div className={WRAP}>
        {/* ============ HEADER ============ */}
        <div className="relative grid min-w-0 items-center gap-3 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] lg:gap-6">
          <HexShape className="left-[34%] top-0 hidden h-[84px] w-[96px] lg:block" />

          <div data-fade-up className="relative min-w-0">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="h-[2.5px] w-6 bg-[#0A3821] sm:w-7" aria-hidden />
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#23312A] sm:text-[11px] sm:tracking-[0.22em]">
                Model &amp; Engine Catalogue
              </span>
            </div>

            <h2 className="mt-2.5 font-serif text-[30px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#15221B] sm:mt-3 sm:text-[46px] sm:leading-[1.05] xl:text-[54px]">
              Land Rover Defender Engines
              <span className="block font-extrabold italic text-[#0A4D2C]">
                by Badge and Variant
              </span>
            </h2>

            <p className="mt-2.5 max-w-[520px] font-sans text-[13px] leading-[1.6] text-[#2F3B35] sm:mt-4 sm:text-[14px] sm:leading-[1.65]">
              Pick your badge for its engine code, output, years and price. Use the
              model page to explore each badge; exact compatibility is confirmed by
              registration and engine number.
            </p>

            {/* Phone-only car image (no background scene) */}
            <div className="mt-4 flex w-full justify-center sm:hidden">
              <Image
                src="/images/newc.png"
                alt="Land Rover Defender vehicle"
                width={900}
                height={640}
                sizes="95vw"
                className="h-auto w-full max-w-[360px] object-contain drop-shadow-[0_14px_24px_rgba(10,56,33,0.18)]"
              />
            </div>
          </div>

          <div className="hidden lg:block lg:min-h-[320px]" aria-hidden />
        </div>

        {/* ============ L316 ============ */}
        <div data-fade-up className={`relative mt-4 overflow-hidden rounded-[20px] sm:mt-6 sm:rounded-[22px] ${GLASS}`}>
          <GroupHeader label="L316 Old Defender (2012–2016):">
            90, 110, 130, Station Wagon, Pick-up, Hard Top, Chassis Cab
          </GroupHeader>
          <ul className="flex flex-col">
            {filteredL316.length > 0 ? (
              filteredL316.map((row) => <VariantRowItem key={row.id} row={row} />)
            ) : (
              <li className="border-t border-[#E1E8E3] px-4 py-3 font-sans text-[13px] text-[#3B4741] sm:px-5">
                No L316 variants match the &ldquo;{activeFilter}&rdquo; filter.
              </li>
            )}
          </ul>
        </div>

        {/* ============ L663 ============ */}
        <div data-fade-up className={`relative mt-5 overflow-hidden rounded-[20px] sm:rounded-[22px] ${GLASS}`}>
          <GroupHeader
            label="L663 (2020–2026):"
            right={
              <div
                role="tablist"
                aria-label="Filter L663 engines by fuel or type"
                className="flex flex-wrap items-center gap-1.5 pl-1.5 sm:gap-2 sm:pl-0"
              >
                {FILTER_OPTIONS.map((tab) => {
                  const on = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setActiveFilter(tab)}
                      className={`min-h-[34px] rounded-full px-3.5 py-1 font-sans text-[12px] font-medium transition-colors sm:min-h-[32px] sm:px-4 sm:text-[12.5px] ${
                        on
                          ? "bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] text-white shadow-[0_6px_14px_rgba(10,56,33,0.25)]"
                          : "border border-[#D3DCD6] bg-white/90 text-[#23312A]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            }
          >
            90, 110, 130, Hard Top
          </GroupHeader>

          <ul className="flex flex-col">
            {filteredL663.map((row) => (
              <VariantRowItem key={row.id} row={row} />
            ))}
          </ul>

          <div className="flex items-start gap-2.5 border-t border-[#E1E8E3] bg-white/55 px-3.5 py-3 sm:gap-3 sm:px-5 sm:py-3.5">
            <Info size={18} strokeWidth={1.6} className="mt-0.5 shrink-0 text-[#0A3821] sm:h-5 sm:w-5" aria-hidden />
            <p className="font-sans text-[12px] leading-[1.55] text-[#3B4741] sm:text-[12.5px]">
              <strong className="font-serif text-[15.5px] font-medium italic text-[#0A4D2C] sm:text-[17px]">
                Price note:{" "}
              </strong>
              {PRICE_NOTE_TEXT}
            </p>
          </div>
        </div>

        {/* ============ ADVISORY ============ */}
        <div className="relative mt-10 sm:mt-16 lg:mt-20">
          <HexShape className="right-[10%] top-2 hidden h-[84px] w-[96px] lg:block" />
          <HexShape className="right-[2.5%] -top-4 hidden h-[84px] w-[96px] lg:block" />

          <div data-fade-up className="relative">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="h-[2.5px] w-6 bg-[#0A3821] sm:w-7" aria-hidden />
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#23312A] sm:text-[11px] sm:tracking-[0.22em]">
                Technical Buying Advisory
              </span>
            </div>

            <h3 className="mt-2.5 font-serif text-[28px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#15221B] sm:mt-3 sm:text-[42px] xl:text-[46px]">
              Defender Engine Notes:
              <span className="block font-extrabold italic text-[#0A4D2C]">
                What to Know Before You Order
              </span>
            </h3>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-2 md:gap-5">
            {TOP_ADVISORY_ROW.map((n) => (
              <AdvisoryCard key={n.title} note={n} />
            ))}
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:gap-4 md:mt-5 md:grid-cols-3 md:gap-5">
            {BOTTOM_ADVISORY_ROW.map((n) => (
              <AdvisoryCard key={n.title} note={n} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}