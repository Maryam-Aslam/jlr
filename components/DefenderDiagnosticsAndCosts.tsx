"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Layers, Search } from "lucide-react";

const WRAP =
  "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

const BACKGROUND_IMAGE = "/images/sectionone.png";

/** Smooth top vertical feather so the background never shows a hard horizontal seam */
const TOP_FADE_MASK: CSSProperties = {
  WebkitMaskImage:
    "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 7%, rgba(0,0,0,1) 16%, rgba(0,0,0,1) 100%)",
  maskImage:
    "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 7%, rgba(0,0,0,1) 16%, rgba(0,0,0,1) 100%)",
};

/** Balanced frosted glass with cool-sage tint so the background texture stays visible */
const GLASS =
  "border border-[#0A3821]/20 bg-[linear-gradient(135deg,rgba(244,246,245,0.48)_0%,rgba(244,246,245,0.24)_100%)] shadow-[0_14px_38px_rgba(10,56,33,0.08),inset_0_1px_0_rgba(248,250,249,0.74),inset_0_-1px_0_rgba(248,250,249,0.28)] backdrop-blur-xl backdrop-saturate-150";

const GLASS_SUBTLE =
  "border border-[#0A3821]/18 bg-[linear-gradient(135deg,rgba(244,246,245,0.42)_0%,rgba(244,246,245,0.2)_100%)] shadow-[0_8px_22px_rgba(10,56,33,0.06),inset_0_1px_0_rgba(248,250,249,0.68)] backdrop-blur-lg backdrop-saturate-150";

export interface DiagnosticCheckSegment {
  prefix?: string;
  linkedTerm?: string;
  linkedHref?: string;
  suffix: string;
}

export interface DiagnosticRow {
  engine: string;
  symptoms: string;
  checks: DiagnosticCheckSegment[];
}

export type CostDriverKind = "engine-type" | "condition" | "replacement-route";

export interface CostDriverCard {
  id: CostDriverKind;
  title: string;
  text: string;
}

export interface PricingRow {
  item: string;
  howPriced: string;
  isEngineOnlyLink?: boolean;
}

export interface DefenderDiagnosticsAndCostsDynamicData {
  modelName?: string;
  diagnosticRows?: readonly DiagnosticRow[];
  reassuranceText?: string;
  costDriverCards?: readonly CostDriverCard[];
  pricingLedgerRows?: readonly PricingRow[];
}

const DEFAULT_DIAGNOSTIC_ROWS: DiagnosticRow[] = [
  {
    engine: "2.2 Puma (L316)",
    symptoms:
      "Loss of power or whooshing noise, oil-pressure warning, knocking under load",
    checks: [
      {
        prefix: "Turbo hoses and intercooler pipework, ",
        linkedTerm: "oil pump",
        linkedHref: "#defender-engines-for-sale",
        suffix: " and pick-up, bearing condition",
      },
    ],
  },
  {
    engine: "Ingenium 2.0 / 3.0 (L663)",
    symptoms:
      "Coolant loss, overheating, oil or coolant contamination, warning lights",
    checks: [
      {
        prefix: "Cooling system, ",
        linkedTerm: "head and liner sealing",
        linkedHref: "#defender-engines-for-sale",
        suffix: ", oil pressure; exact engine confirmed first",
      },
    ],
  },
  {
    engine: "5.0 supercharged V8",
    symptoms:
      "Coolant leaks (including around the supercharger), overheating",
    checks: [
      {
        prefix: "Coolant pipes and crossover, timing system, supercharger",
        suffix: "",
      },
    ],
  },
  {
    engine: "P400e hybrid",
    symptoms: "Engine fault or hybrid-system fault?",
    checks: [
      {
        prefix:
          "We assess the combustion engine; high-voltage work is separate",
        suffix: "",
      },
    ],
  },
  {
    engine: "Limp mode or emissions warnings (L663 diesel)",
    symptoms: "Reduced power, EGR or DPF warnings",
    checks: [
      {
        prefix:
          "Diagnosis first: we separate engine faults from emissions-system faults",
        suffix: "",
      },
    ],
  },
  {
    engine: "Low oil pressure (any engine)",
    symptoms: "Oil-pressure warning, knocking, metal in the oil",
    checks: [
      {
        prefix: "Bearings, crankshaft, ",
        linkedTerm: "oil pump",
        linkedHref: "#defender-engines-for-sale",
        suffix: " and pick-up. A replacement crankshaft is priced separately.",
      },
    ],
  },
  {
    engine: "Overheating or coolant loss (any engine)",
    symptoms: "Temperature rising, coolant loss, white smoke, milky oil",
    checks: [
      {
        prefix:
          "Head and block sealing, coolant pipes, water pump, pressure testing",
        suffix: "",
      },
    ],
  },
];

const DEFAULT_REASSURANCE_TEXT =
  "We agree the work and cost with you before we start. This is a guide to common faults, not a list of what every rebuild includes.";

const DEFAULT_COST_DRIVER_CARDS: CostDriverCard[] = [
  {
    id: "engine-type",
    title: "Engine type",
    text: "The 2.2 Puma sits at the lower end; the six-cylinder Ingenium engines and the V8 cost more.",
  },
  {
    id: "condition",
    title: "Condition found at inspection",
    text: "Extra damaged parts, such as a crankshaft or turbo, are priced separately.",
  },
  {
    id: "replacement-route",
    title: "Replacement route",
    text: "Supply & fit depends on the engine and where the replacement comes from.",
  },
];

const DEFAULT_PRICING_LEDGER_ROWS: PricingRow[] = [
  {
    item: "Engine rebuild",
    howPriced: "Starting price by engine, shown above",
  },
  {
    item: "Supply & fit",
    howPriced: "Starting price by engine, shown above",
  },
  {
    item: "Engine only",
    howPriced: "Request Current Price & Availability",
    isEngineOnlyLink: true,
  },
  {
    item: "Replacement crankshaft",
    howPriced: "Separately, after inspection",
  },
  {
    item: "Turbo(s) and other badly damaged parts",
    howPriced: "Separately, agreed with you first",
  },
  {
    item: "Vehicle collection and return (UK)",
    howPriced: "Quoted in advance",
  },
  {
    item: "Recovery from Europe",
    howPriced: "Quoted individually",
  },
];

const LINK_CLASS =
  "font-semibold text-[#0A3821] underline decoration-[#0A3821]/60 underline-offset-[3px] transition-colors hover:text-[#174F31] hover:decoration-[#174F31]";

const ENGINE_PILL =
  "inline-block rounded-[14px] border border-[#0A3821]/22 bg-[#DCEADF]/72 px-4 py-1.5 font-sans text-[14.5px] font-medium leading-[1.4] text-[#0A3821] shadow-[0_3px_8px_rgba(10,56,33,0.07)] backdrop-blur-sm";

function SectionEyebrow({ label }: { label: string }) {
  return (
    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
      <span aria-hidden className="h-[2px] w-7 shrink-0 bg-[#0A3821]" />
      <p className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.2em] text-[#1B1C1C]">
        {label}
      </p>
      <span
        aria-hidden
        className="h-px max-w-[200px] flex-1 shrink bg-[#0A3821]/22"
      />
    </div>
  );
}

function HexDecor({
  className = "",
  pair = false,
}: {
  className?: string;
  pair?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const fillId = `hx-fill-${uid}`;
  const shadowId = `hx-shadow-${uid}`;

  const hex = (cx: number, cy: number, r: number) => {
    const h = r * 0.866;
    return [
      [cx - r / 2, cy - h],
      [cx + r / 2, cy - h],
      [cx + r, cy],
      [cx + r / 2, cy + h],
      [cx - r / 2, cy + h],
      [cx - r, cy],
    ]
      .map((pt) => pt.join(","))
      .join(" ");
  };

  const shapes = [
    { cx: 82, cy: 62, r: 52 },
    ...(pair ? [{ cx: 166, cy: 102, r: 30 }] : []),
  ];

  return (
    <svg
      aria-hidden
      viewBox="0 0 220 150"
      fill="none"
      className={`pointer-events-none hidden select-none lg:block ${className}`}
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F6F5" stopOpacity="0.86" />
          <stop offset="1" stopColor="#DCE6E0" stopOpacity="0.52" />
        </linearGradient>
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="4"
            floodColor="#0A3821"
            floodOpacity="0.1"
          />
        </filter>
      </defs>

      {shapes.map(({ cx, cy, r }) => (
        <g key={`${cx}-${cy}`}>
          <polygon
            points={hex(cx, cy, r)}
            fill={`url(#${fillId})`}
            stroke="#F4F6F5"
            strokeWidth="6"
            strokeLinejoin="round"
            filter={`url(#${shadowId})`}
          />
          <polygon
            points={hex(cx, cy, r - 5)}
            stroke="#0A3821"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Full-bleed layered British Racing Green & sage wave border (zero pure white).
 */
function BottomSectionDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative left-1/2 z-20 w-screen -translate-x-1/2 select-none leading-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-[44px] w-full sm:h-[56px] lg:h-[68px]"
      >
        <defs>
          <linearGradient id="diagGreenBottom" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#051E12" stopOpacity="0.96" />
            <stop offset="34%" stopColor="#0A3821" stopOpacity="0.9" />
            <stop offset="72%" stopColor="#174F31" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#2F5943" stopOpacity="0.24" />
          </linearGradient>

          <linearGradient
            id="diagEmeraldBottom"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#174F31" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#2F5E46" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#567C68" stopOpacity="0.18" />
          </linearGradient>

          <linearGradient id="diagSageBottom" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4A6B5A" stopOpacity="0.62" />
            <stop offset="52%" stopColor="#7A9486" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#9DB2A6" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        <path
          d="M0 58C360 18 760 74 1440 34V16C760 56 360 2 0 42Z"
          fill="url(#diagSageBottom)"
        />
        <path
          d="M0 52C380 16 780 68 1440 32V22C780 58 380 8 0 44Z"
          fill="url(#diagEmeraldBottom)"
        />
        <path
          d="M0 64C370 28 770 76 1440 40V32C770 68 370 20 0 56Z"
          fill="url(#diagGreenBottom)"
        />
        <path
          d="M0 54C375 20 775 68 1440 34"
          stroke="#174F31"
          strokeWidth="1.5"
          strokeOpacity="0.72"
        />
      </svg>
    </div>
  );
}

function EngineGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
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

function CostDriverIcon({ kind }: { kind: CostDriverKind }) {
  return (
    <span
      aria-hidden
      className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] border border-[#0A3821]/15 bg-[#DCEADF]/60 text-[#0A3821]"
    >
      {kind === "engine-type" ? (
        <EngineGlyph className="h-9 w-9" />
      ) : kind === "condition" ? (
        <Search size={30} strokeWidth={1.75} />
      ) : (
        <Layers size={30} strokeWidth={1.75} />
      )}
    </span>
  );
}

function CheckText({ segments }: { segments: DiagnosticRow["checks"] }) {
  return (
    <>
      {segments.map((segment, idx) => (
        <span key={idx}>
          {segment.prefix}
          {segment.linkedTerm && segment.linkedHref ? (
            <a href={segment.linkedHref} className={LINK_CLASS}>
              {segment.linkedTerm}
            </a>
          ) : null}
          {segment.suffix}
        </span>
      ))}
    </>
  );
}

function localizeModelText(text: string, modelName: string): string {
  if (modelName === "Land Rover Defender") return text;
  return text
    .replaceAll("Land Rover Defender", modelName)
    .replaceAll("Defender", modelName);
}

type DefenderDiagnosticsAndCostsProps = {
  data?: DefenderDiagnosticsAndCostsDynamicData;
};

export default function DefenderDiagnosticsAndCosts({
  data,
}: DefenderDiagnosticsAndCostsProps) {
  const rootRef = useRef<HTMLElement>(null);

  const modelName = data?.modelName ?? "Land Rover Defender";
  const shortModel = modelName.replace(/^Land Rover\s+/i, "");

  const diagnosticRows = data?.diagnosticRows?.length
    ? data.diagnosticRows
    : DEFAULT_DIAGNOSTIC_ROWS;
  const reassuranceText =
    data?.reassuranceText ?? DEFAULT_REASSURANCE_TEXT;
  const costDriverCards = data?.costDriverCards?.length
    ? data.costDriverCards
    : DEFAULT_COST_DRIVER_CARDS;
  const pricingLedgerRows = data?.pricingLedgerRows?.length
    ? data.pricingLedgerRows
    : DEFAULT_PRICING_LEDGER_ROWS;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const qa = (selector: string) =>
        Array.from(el.querySelectorAll<HTMLElement>(selector));

      qa("[data-diag-fade]").forEach((block) => {
        gsap.fromTo(
          block,
          { y: 18, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: block,
              start: "top 94%",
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
    <section
      id="defender-problems-and-costs"
      ref={rootRef}
      className="relative isolate overflow-x-clip bg-[#F3F5F4] pb-6 pt-0 text-[#202122] sm:pb-8 sm:pt-1 lg:pb-10"
    >
      <div
        aria-hidden
        style={TOP_FADE_MASK}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <Image
          src={BACKGROUND_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(243,245,244,0.85)_0%,rgba(243,245,244,0.35)_16%,rgba(235,240,237,0.22)_50%,rgba(243,245,244,0.34)_100%)]" />
      </div>

      <div className={`${WRAP} relative z-10 pt-0`}>
        {/* =====================================================================
            PART 1: DIAGNOSTIC & INSPECTION GUIDE
           ===================================================================== */}
        <div data-diag-fade className="relative scroll-mt-24 pt-0">
          <HexDecor className="absolute -top-2 right-2 h-[110px] w-[162px] xl:right-16" />

          <SectionEyebrow label="Diagnostic & Inspection Guide" />

          <h2 className="mt-1.5 font-serif text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
            Common {shortModel} Engine Problems
            <span className="mt-1 block font-serif font-medium italic text-[#0A3821]">
              and What We Check
            </span>
          </h2>

          <span
            aria-hidden
            className="mt-3 block h-[3px] w-14 bg-[#0A3821] sm:w-16"
          />
        </div>

        {/* Phones / small tablets: stacked diagnostic cards */}
        <ul className="mt-5 grid gap-4 md:hidden">
          {diagnosticRows.map((row) => (
            <li
              key={row.engine}
              data-diag-fade
              className={`rounded-[18px] p-5 ${GLASS}`}
            >
              <span className={ENGINE_PILL}>{row.engine}</span>
              <dl className="mt-3 divide-y divide-[#0A3821]/15">
                <div className="pb-3">
                  <dt className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-[#0A3821]">
                    What you may notice
                  </dt>
                  <dd className="mt-1 font-sans text-[14px] font-normal leading-[1.6] text-[#202122]">
                    {row.symptoms}
                  </dd>
                </div>
                <div className="pt-3">
                  <dt className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-[#0A3821]">
                    What we check
                  </dt>
                  <dd className="mt-1 font-sans text-[14px] font-normal leading-[1.6] text-[#202122]">
                    <CheckText segments={row.checks} />
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        {/* Tablet / desktop: seven-row diagnostic table */}
        <div
          data-diag-fade
          className={`mt-5 hidden overflow-hidden rounded-[18px] md:block ${GLASS}`}
        >
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">
              Common {modelName} engine problems and what we check
            </caption>
            <thead>
              <tr className="border-b border-[#0A3821]/18 bg-[#0A3821]/[0.05]">
                <th
                  scope="col"
                  className="w-[27%] px-5 py-3.5 font-serif text-[21px] font-semibold leading-[1.25] text-[#0A3821] lg:w-[25%] lg:px-6"
                >
                  Engine
                </th>
                <th
                  scope="col"
                  className="w-[34%] border-l border-[#0A3821]/15 px-5 py-3.5 font-serif text-[21px] font-semibold leading-[1.25] text-[#1B1C1C] lg:w-[36%] lg:px-6"
                >
                  What you may notice
                </th>
                <th
                  scope="col"
                  className="w-[39%] border-l border-[#0A3821]/15 px-5 py-3.5 font-serif text-[21px] font-semibold leading-[1.25] text-[#1B1C1C] lg:px-6"
                >
                  What we check
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0A3821]/12">
              {diagnosticRows.map((row) => (
                <tr
                  key={row.engine}
                  className="transition-colors hover:bg-[#F4F6F5]/25"
                >
                  <td className="px-5 py-3 align-middle lg:px-6">
                    <span className={ENGINE_PILL}>{row.engine}</span>
                  </td>
                  <td className="border-l border-[#0A3821]/12 px-5 py-3 align-middle font-sans text-[14px] font-normal leading-[1.6] text-[#1B1C1C] lg:px-6">
                    {row.symptoms}
                  </td>
                  <td className="border-l border-[#0A3821]/12 px-5 py-3 align-middle font-sans text-[14px] font-normal leading-[1.6] text-[#1B1C1C] lg:px-6">
                    <CheckText segments={row.checks} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Reassurance strip */}
        <div
          data-diag-fade
          className={`mt-4 flex items-start gap-3.5 rounded-[14px] px-5 py-3.5 sm:items-center ${GLASS_SUBTLE}`}
        >
          <span
            aria-hidden
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)] text-[#F4F6F5] shadow-sm"
          >
            <Check size={18} strokeWidth={2.4} />
          </span>
          <p className="font-sans text-[14px] font-normal leading-[1.6] text-[#202122]">
            {reassuranceText}
          </p>
        </div>

        {/* =====================================================================
            PART 2: TRANSPARENT COST FACTORS & PRICING LEDGER
           ===================================================================== */}
        <div data-diag-fade className="relative mt-11 sm:mt-14 lg:mt-16">
          <HexDecor
            pair
            className="absolute -top-6 right-0 h-[140px] w-[206px] xl:right-12"
          />

          <SectionEyebrow label="Transparent Cost Factors" />

          <h2 className="mt-3 font-serif text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
            {modelName} Engine Cost Breakdown:
            <span className="mt-1 block font-serif font-medium italic text-[#0A3821]">
              What Changes the Price
            </span>
          </h2>

          <span
            aria-hidden
            className="mt-3.5 block h-[3px] w-14 bg-[#0A3821] sm:w-16"
          />
        </div>

        <div
          data-diag-fade
          className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.28fr)] lg:items-stretch"
        >
          {/* Left: three cost-driver cards */}
          <div className="flex flex-col gap-3">
            {costDriverCards.map((card) => (
              <div
                key={card.id}
                className={`relative flex items-center gap-4 overflow-hidden rounded-[16px] p-5 pl-7 transition-all hover:border-[#0A3821]/35 lg:flex-1 ${GLASS}`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[linear-gradient(180deg,#174F31_0%,#0A3821_100%)]"
                />
                <CostDriverIcon kind={card.id} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-[21px] font-semibold leading-[1.25] text-[#1B1C1C] min-[1440px]:text-[23px]">
                    {localizeModelText(card.title, modelName)}
                  </h3>
                  <p className="mt-1 font-sans text-[14px] font-normal leading-[1.6] text-[#202122]">
                    {localizeModelText(card.text, modelName)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: seven-row pricing ledger */}
          <div className={`overflow-hidden rounded-[18px] ${GLASS}`}>
            <table className="w-full border-collapse text-left max-sm:block">
              <caption className="sr-only">
                How each {modelName} engine item is priced
              </caption>
              <thead className="max-sm:sr-only">
                <tr className="border-b border-[#0A3821]/18 bg-[#0A3821]/[0.05]">
                  <th
                    scope="col"
                    className="w-[48%] px-5 py-3.5 font-serif text-[21px] font-semibold leading-[1.25] text-[#0A3821] lg:px-6"
                  >
                    Item
                  </th>
                  <th
                    scope="col"
                    className="w-[52%] border-l border-[#0A3821]/15 px-5 py-3.5 font-serif text-[21px] font-semibold leading-[1.25] text-[#1B1C1C] lg:px-6"
                  >
                    How it is priced
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0A3821]/12 max-sm:block">
                {pricingLedgerRows.map((row) => (
                  <tr
                    key={row.item}
                    className="transition-colors hover:bg-[#F4F6F5]/25 max-sm:flex max-sm:flex-col max-sm:gap-1 max-sm:px-5 max-sm:py-4"
                  >
                    <td className="px-5 py-3 font-sans text-[14px] font-normal leading-[1.6] text-[#1B1C1C] max-sm:p-0 max-sm:font-medium lg:px-6">
                      {localizeModelText(row.item, modelName)}
                    </td>
                    <td className="border-l border-[#0A3821]/12 px-5 py-3 font-sans text-[14px] font-normal leading-[1.6] text-[#202122] max-sm:border-l-0 max-sm:p-0 lg:px-6">
                      {row.isEngineOnlyLink ? (
                        <Link
                          href="#defender-engines-for-sale"
                          className={LINK_CLASS}
                        >
                          {row.howPriced}
                        </Link>
                      ) : (
                        row.howPriced
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <BottomSectionDivider className="mt-8 sm:mt-10" />
    </section>
  );
}