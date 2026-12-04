"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Layers, Search } from "lucide-react";
import SectionDivider from "./SectionDivider";

const WRAP =
  "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

const BACKGROUND_IMAGE = "/images/sectionone.png";

interface DiagnosticRow {
  engine: string;
  symptoms: string;
  checks: {
    prefix?: string;
    linkedTerm?: string;
    linkedHref?: string;
    suffix: string;
  }[];
}

const DIAGNOSTIC_ROWS: DiagnosticRow[] = [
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

const REASSURANCE_TEXT =
  "We agree the work and cost with you before we start. This is a guide to common faults, not a list of what every rebuild includes.";

const COST_DRIVER_CARDS: {
  id: "engine-type" | "condition" | "replacement-route";
  title: string;
  text: string;
}[] = [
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

interface PricingRow {
  item: string;
  howPriced: string;
  isEngineOnlyLink?: boolean;
}

const PRICING_LEDGER_ROWS: PricingRow[] = [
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

/** Shared link style for in-table links. */
const LINK_CLASS =
  "font-semibold text-[#0A3821] underline decoration-[#0A3821]/60 underline-offset-[3px] transition-colors hover:text-[#174F31] hover:decoration-[#174F31]";

/** Engine pill: soft green-tinted capsule (same tint as the price pills elsewhere). */
const ENGINE_PILL =
  "inline-block rounded-[14px] bg-[#DCEADF] px-4 py-1.5 font-sans text-[15px] font-medium leading-[1.4] text-[#0A3821] shadow-[0_3px_8px_rgba(10,56,33,0.07)]";

function SectionEyebrow({
  label,
  ruleWidth = "flex-1 max-w-[96px] sm:max-w-[240px]",
}: {
  label: string;
  ruleWidth?: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
      <p className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.18em] text-[#1B1C1C] sm:tracking-[0.2em]">
        {label}
      </p>
      <span
        aria-hidden
        className={`h-px shrink bg-[#1B1C1C]/35 ${ruleWidth}`}
      />
    </div>
  );
}

/**
 * Embossed glass hexagons beside the headings (desktop only): flat-top hexagons with a soft
 * white fill, a thick rounded white rim, a faint etched inner line and a gentle shadow.
 * `pair` draws a large and a small hexagon, otherwise just the large one.
 */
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
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F4F0EB" stopOpacity="0.7" />
        </linearGradient>
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#1B1C1C" floodOpacity="0.1" />
        </filter>
      </defs>

      {shapes.map(({ cx, cy, r }) => (
        <g key={`${cx}-${cy}`}>
          {/* white body + soft shadow */}
          <polygon
            points={hex(cx, cy, r)}
            fill={`url(#${fillId})`}
            stroke="#FFFFFF"
            strokeWidth="7"
            strokeLinejoin="round"
            filter={`url(#${shadowId})`}
          />
          {/* faint etched edge just inside the rim */}
          <polygon
            points={hex(cx, cy, r - 5)}
            stroke="#1B1C1C"
            strokeOpacity="0.07"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Soft silk-fold divider between the two parts: full-width, neutral greys and whites only
 * (no green), with a white highlight edge and a faint shadow line so it reads as a raised fold.
 */
function SilkDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none relative left-1/2 h-[34px] w-screen -translate-x-1/2 sm:h-[42px] lg:h-[52px] ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        className="h-full w-full [mask-image:linear-gradient(to_bottom,#000_55%,transparent_100%)]"
      >
        {/* back fold (soft warm grey) */}
        <path
          d="M0 62C240 24 520 96 860 58S1280 16 1440 40V120H0Z"
          fill="#E9E4E1"
          fillOpacity="0.55"
        />
        {/* middle fold */}
        <path
          d="M0 80C300 50 600 104 940 74S1300 40 1440 58V120H0Z"
          fill="#F4F0EB"
          fillOpacity="0.9"
        />
        {/* front fold (white) with highlight + shadow edge */}
        <path
          d="M0 96C360 72 700 110 1020 88S1320 68 1440 78V120H0Z"
          fill="#FFFFFF"
          fillOpacity="0.75"
        />
        <path
          d="M0 96C360 72 700 110 1020 88S1320 68 1440 78"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M0 99C360 75 700 113 1020 91S1320 71 1440 81"
          stroke="#1B1C1C"
          strokeOpacity="0.07"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/** Outline engine glyph (lucide has none). */
function EngineGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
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

function CostDriverIcon({
  kind,
}: {
  kind: "engine-type" | "condition" | "replacement-route";
}) {
  return (
    <span
      aria-hidden
      className="grid h-12 w-12 shrink-0 place-items-center text-[#0A3821]"
    >
      {kind === "engine-type" ? (
        <EngineGlyph className="h-11 w-11" />
      ) : kind === "condition" ? (
        <Search size={38} strokeWidth={1.6} />
      ) : (
        <Layers size={38} strokeWidth={1.6} />
      )}
    </span>
  );
}

/** One "what we check" cell, with the optional green linked term. */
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

export default function DefenderDiagnosticsAndCosts() {
  const rootRef = useRef<HTMLElement>(null);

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
      className="relative isolate overflow-x-clip bg-[#F8F4F1] pb-14 pt-8 text-[#202122] sm:pb-16 sm:pt-10 lg:pb-24 lg:pt-12"
    >
      {/* Full section background image + light overlay (Architectural White) */}
      <Image
        src={BACKGROUND_IMAGE}
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover object-center"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(248,244,241,0.5)_0%,rgba(249,245,242,0.32)_50%,rgba(248,244,241,0.5)_100%)]"
      />

      <div className={`${WRAP} relative z-10`}>
        {/* =====================================================================
            PART 1: DIAGNOSTIC & INSPECTION GUIDE
           ===================================================================== */}
        <div data-diag-fade className="relative">
          <HexDecor className="absolute -top-4 right-2 h-[110px] w-[162px] xl:right-16" />

          <SectionEyebrow label="Diagnostic & Inspection Guide" />

          <h2 className="mt-3 font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.015em] text-[#1B1C1C] min-[375px]:text-[32px] sm:text-[38px] min-[1440px]:text-[44px]">
            Common Defender Engine Problems
            <span className="block font-serif font-medium italic text-[#0A3821]">
              and What We Check
            </span>
          </h2>
        </div>

        {/* Phones / small tablets: stacked diagnostic cards */}
        <ul className="mt-7 grid gap-4 md:hidden">
          {DIAGNOSTIC_ROWS.map((row) => (
            <li
              key={row.engine}
              data-diag-fade
              className="rounded-[18px] border border-white/70 bg-white/85 p-5 shadow-[0_10px_24px_rgba(10,56,33,0.06)] backdrop-blur-md"
            >
              <span className={ENGINE_PILL}>{row.engine}</span>
              <dl className="mt-3 divide-y divide-[#E5E5E0]">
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
          className="mt-7 hidden overflow-hidden rounded-[18px] border border-white/70 bg-white/85 shadow-[0_14px_34px_rgba(10,56,33,0.08)] backdrop-blur-md md:block"
        >
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">
              Common Land Rover Defender engine problems and what we check
            </caption>
            <thead>
              <tr className="border-b border-[#E5E5E0] bg-white/60">
                <th
                  scope="col"
                  className="w-[27%] px-5 py-3.5 font-serif text-[22px] font-semibold leading-[1.25] text-[#1B1C1C] lg:w-[25%] lg:px-6"
                >
                  Engine
                </th>
                <th
                  scope="col"
                  className="w-[34%] border-l border-[#E5E5E0] px-5 py-3.5 font-serif text-[22px] font-semibold leading-[1.25] text-[#1B1C1C] lg:w-[36%] lg:px-6"
                >
                  What you may notice
                </th>
                <th
                  scope="col"
                  className="w-[39%] border-l border-[#E5E5E0] px-5 py-3.5 font-serif text-[22px] font-semibold leading-[1.25] text-[#1B1C1C] lg:px-6"
                >
                  What we check
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E0]">
              {DIAGNOSTIC_ROWS.map((row) => (
                <tr
                  key={row.engine}
                  className="transition-colors hover:bg-white/70"
                >
                  <td className="px-5 py-2.5 align-middle lg:px-6">
                    <span className={ENGINE_PILL}>{row.engine}</span>
                  </td>
                  <td className="border-l border-[#E5E5E0] px-5 py-2.5 align-middle font-sans text-[14px] font-normal leading-[1.6] text-[#1B1C1C] lg:px-6">
                    {row.symptoms}
                  </td>
                  <td className="border-l border-[#E5E5E0] px-5 py-2.5 align-middle font-sans text-[14px] font-normal leading-[1.6] text-[#1B1C1C] lg:px-6">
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
          className="mt-4 flex items-start gap-3.5 rounded-[14px] border border-white/70 bg-white/80 px-5 py-3.5 shadow-[0_6px_18px_rgba(10,56,33,0.05)] backdrop-blur-sm sm:items-center"
        >
          <span
            aria-hidden
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0A3821] text-white"
          >
            <Check size={18} strokeWidth={2.4} />
          </span>
          <p className="font-sans text-[14px] font-normal leading-[1.6] text-[#202122]">
            {REASSURANCE_TEXT}
          </p>
        </div>

        <SilkDivider className="my-3 sm:my-4 lg:my-5" />

        {/* =====================================================================
            PART 2: TRANSPARENT COST FACTORS & PRICING LEDGER
           ===================================================================== */}
        <div data-diag-fade className="relative">
          <HexDecor
            pair
            className="absolute -top-8 right-0 h-[140px] w-[206px] xl:right-12"
          />

          <SectionEyebrow label="Transparent Cost Factors" />

          <h2 className="mt-3 font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.015em] text-[#1B1C1C] min-[375px]:text-[32px] sm:text-[38px] min-[1440px]:text-[44px]">
            Land Rover Defender Engine Cost Breakdown:
            <span className="block font-serif font-medium italic text-[#0A3821]">
              What Changes the Price
            </span>
          </h2>
        </div>

        <div
          data-diag-fade
          className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.28fr)] lg:items-stretch"
        >
          {/* Left: three cost-driver cards */}
          <div className="flex flex-col gap-2.5 lg:gap-3">
            {COST_DRIVER_CARDS.map((card) => (
              <div
                key={card.id}
                className="relative flex items-center gap-4 overflow-hidden rounded-[16px] border border-white/70 bg-white/85 p-5 pl-7 shadow-[0_10px_24px_rgba(10,56,33,0.07)] backdrop-blur-md lg:flex-1"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[linear-gradient(180deg,#174F31_0%,#0A3821_100%)]"
                />
                <CostDriverIcon kind={card.id} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-[22px] font-semibold leading-[1.25] text-[#1B1C1C] min-[1440px]:text-[24px]">
                    {card.title}
                  </h3>
                  <p className="mt-1 font-sans text-[14px] font-normal leading-[1.6] text-[#202122]">
                    {card.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: seven-row pricing ledger */}
          <div className="overflow-hidden rounded-[18px] border border-white/70 bg-white/85 shadow-[0_14px_34px_rgba(10,56,33,0.08)] backdrop-blur-md">
            <table className="w-full border-collapse text-left max-sm:block">
              <caption className="sr-only">
                How each Land Rover Defender engine item is priced
              </caption>
              <thead className="max-sm:sr-only">
                <tr className="border-b border-[#E5E5E0] bg-white/60">
                  <th
                    scope="col"
                    className="w-[48%] px-5 py-3.5 font-serif text-[22px] font-semibold leading-[1.25] text-[#1B1C1C] lg:px-6"
                  >
                    Item
                  </th>
                  <th
                    scope="col"
                    className="w-[52%] border-l border-[#E5E5E0] px-5 py-3.5 font-serif text-[22px] font-semibold leading-[1.25] text-[#1B1C1C] lg:px-6"
                  >
                    How it is priced
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E0] max-sm:block">
                {PRICING_LEDGER_ROWS.map((row) => (
                  <tr
                    key={row.item}
                    className="transition-colors hover:bg-white/70 max-sm:flex max-sm:flex-col max-sm:gap-1 max-sm:px-5 max-sm:py-4"
                  >
                    <td className="px-5 py-2.5 font-sans text-[14px] font-normal leading-[1.6] text-[#1B1C1C] max-sm:p-0 max-sm:font-medium lg:px-6">
                      {row.item}
                    </td>
                    <td className="border-l border-[#E5E5E0] px-5 py-2.5 font-sans text-[14px] font-normal leading-[1.6] text-[#202122] max-sm:border-l-0 max-sm:p-0 lg:px-6">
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

      <SectionDivider position="bottom" />
    </section>
  );
}