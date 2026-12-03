"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Layers, Search } from "lucide-react";
import SectionDivider, { CurvedInlineDivider } from "./SectionDivider";

const WRAP =
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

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

function SectionEyebrow({
  label,
  ruleWidth = "flex-1 max-w-[96px] sm:max-w-[176px]",
}: {
  label: string;
  ruleWidth?: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
      <p className="font-sans text-[11px] font-medium uppercase leading-[1.4] tracking-[0.16em] text-[#1B1C1C] min-[375px]:text-[12px] min-[375px]:tracking-[0.2em]">
        {label}
      </p>
      <span
        aria-hidden
        className={`h-px shrink bg-[#0A3821]/25 ${ruleWidth}`}
      />
    </div>
  );
}

/** Pair of delicate thin racing-green outline hexagons (bottom block). */
function OutlineHexPair({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 210 150"
      fill="none"
      className={`pointer-events-none hidden h-32 w-44 select-none lg:block ${className}`}
    >
      <polygon
        points="132,12 184,42 184,102 132,132 80,102 80,42"
        stroke="#0A3821"
        strokeOpacity="0.22"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <polygon
        points="66,58 106,81 106,127 66,150 26,127 26,81"
        stroke="#0A3821"
        strokeOpacity="0.22"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CostDriverIcon({
  kind,
}: {
  kind: "engine-type" | "condition" | "replacement-route";
}) {
  if (kind === "engine-type") {
    return (
      <span
        aria-hidden
        className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center text-[#0A3821]"
      >
        <svg
          viewBox="0 0 64 44"
          className="h-7 w-9 overflow-visible"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="16" y="12" width="30" height="21" rx="3" />
          <path d="M22 12V8h18v4" />
          <path d="M27 8V5h8v3" />
          <path d="M16 17h-5v11h5" />
          <path d="M11 22H6" />
          <path d="M46 16h5v13h-5" />
          <path d="M23 33v4M39 33v4" />
        </svg>
      </span>
    );
  }

  if (kind === "condition") {
    return (
      <span
        aria-hidden
        className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center text-[#0A3821]"
      >
        <Search size={24} strokeWidth={1.8} />
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center text-[#0A3821]"
    >
      <Layers size={24} strokeWidth={1.8} />
    </span>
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
      className="relative isolate overflow-x-clip bg-[#F8F4F1] pb-14 pt-12 text-[#202122] sm:pb-16 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      {/* Full section background image /images/sectionone.png */}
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
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(248,244,241,0.72)_0%,rgba(249,245,242,0.62)_50%,rgba(248,244,241,0.76)_100%)]"
      />

      <div className={`${WRAP} relative z-10`}>
        {/* =====================================================================
            PART 1: DIAGNOSTIC & INSPECTION GUIDE
           ===================================================================== */}
        <div data-diag-fade className="relative">
          <SectionEyebrow
            label="DIAGNOSTIC & INSPECTION GUIDE"
          />

          <h2 className="mt-2.5 font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[32px] sm:text-[38px] min-[1440px]:text-[44px]">
            Common Defender Engine Problems
            <span className="mt-0.5 block font-serif text-[30px] font-medium italic leading-[1.15] text-[#0A3821] min-[375px]:text-[32px] sm:text-[38px] min-[1440px]:text-[44px]">
              and What We Check
            </span>
          </h2>
        </div>

        {/* Mobile / Small Tablet: Stacked Diagnostic Cards */}
        <ul className="mt-6 grid gap-3.5 md:hidden">
          {DIAGNOSTIC_ROWS.map((row) => (
            <li
              key={row.engine}
              data-diag-fade
              className="rounded-[18px] border border-[#E5E5E0] bg-white/92 p-4 shadow-[0_10px_24px_rgba(10,56,33,0.05)] backdrop-blur-md"
            >
              <span className="inline-block rounded-full border border-[#E0DCD6] bg-[#F9F5F2] px-3.5 py-1 font-sans text-[12px] font-medium leading-[1.4] text-[#0A3821]">
                {row.engine}
              </span>
              <dl className="mt-3 divide-y divide-[#E5E5E0]">
                <div className="pb-2.5">
                  <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#0A3821]">
                    What you may notice
                  </dt>
                  <dd className="mt-1 font-sans text-[14px] font-normal leading-[1.6] text-[#202122]">
                    {row.symptoms}
                  </dd>
                </div>
                <div className="pt-2.5">
                  <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#0A3821]">
                    What we check
                  </dt>
                  <dd className="mt-1 font-sans text-[14px] font-normal leading-[1.6] text-[#202122]">
                    {row.checks.map((segment, idx) => (
                      <span key={idx}>
                        {segment.prefix}
                        {segment.linkedTerm && segment.linkedHref ? (
                          <a
                            href={segment.linkedHref}
                            className="font-medium text-[#0A3821] underline decoration-[#0A3821]/60 underline-offset-2 transition-colors hover:text-[#174F31]"
                          >
                            {segment.linkedTerm}
                          </a>
                        ) : null}
                        {segment.suffix}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        {/* Desktop / Tablet: Seven-Row Diagnostic Table */}
        <div
          data-diag-fade
          className="mt-6 hidden overflow-hidden rounded-[18px] border border-[#E5E5E0] bg-white/92 shadow-[0_14px_34px_rgba(10,56,33,0.05)] backdrop-blur-md md:block"
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5E5E0] bg-[#F9F5F2]">
                <th
                  scope="col"
                  className="w-[26%] px-4 py-3.5 font-sans text-[14px] font-medium leading-[1.4] text-[#1B1C1C] lg:w-[24%] lg:px-5 lg:text-[15px]"
                >
                  Engine
                </th>
                <th
                  scope="col"
                  className="w-[35%] px-4 py-3.5 font-sans text-[14px] font-medium leading-[1.4] text-[#1B1C1C] lg:w-[36%] lg:px-5 lg:text-[15px]"
                >
                  What you may notice
                </th>
                <th
                  scope="col"
                  className="w-[39%] px-4 py-3.5 font-sans text-[14px] font-medium leading-[1.4] text-[#1B1C1C] lg:w-[40%] lg:px-5 lg:text-[15px]"
                >
                  What we check
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E0]">
              {DIAGNOSTIC_ROWS.map((row) => (
                <tr
                  key={row.engine}
                  className="transition-colors hover:bg-[#F9F5F2]/80"
                >
                  <td className="px-4 py-3.5 align-middle lg:px-5">
                    <span className="inline-block rounded-full border border-[#E0DCD6] bg-[#F9F5F2] px-3 py-1 font-sans text-[12px] font-medium leading-[1.4] text-[#0A3821] lg:px-3.5">
                      {row.engine}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 align-middle font-sans text-[14px] font-normal leading-[1.6] text-[#202122] lg:px-5">
                    {row.symptoms}
                  </td>
                  <td className="px-4 py-3.5 align-middle font-sans text-[14px] font-normal leading-[1.6] text-[#202122] lg:px-5">
                    {row.checks.map((segment, idx) => (
                      <span key={idx}>
                        {segment.prefix}
                        {segment.linkedTerm && segment.linkedHref ? (
                          <a
                            href={segment.linkedHref}
                            className="font-medium text-[#0A3821] underline decoration-[#0A3821]/60 underline-offset-2 transition-colors hover:text-[#174F31]"
                          >
                            {segment.linkedTerm}
                          </a>
                        ) : null}
                        {segment.suffix}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Reassurance Strip */}
        <div
          data-diag-fade
          className="mt-4 flex items-start justify-center gap-2.5 rounded-[12px] border border-[#E5E5E0] bg-white/90 px-4 py-3 text-left shadow-[0_6px_18px_rgba(10,56,33,0.04)] backdrop-blur-sm sm:items-center sm:text-center"
        >
          <span
            aria-hidden
            className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#0A3821] text-white sm:mt-0"
          >
            <Check size={12} strokeWidth={2.2} />
          </span>
          <p className="font-sans text-[13px] font-normal leading-[1.5] text-[#202122]">
            {REASSURANCE_TEXT}
          </p>
        </div>

        <CurvedInlineDivider className="my-10 sm:my-12 lg:my-14" />

        {/* =====================================================================
            PART 2: TRANSPARENT COST FACTORS & PRICING LEDGER
           ===================================================================== */}
        <div data-diag-fade className="relative">
          <OutlineHexPair className="absolute -top-6 right-4 xl:right-12" />

          <SectionEyebrow
            label="TRANSPARENT COST FACTORS"
          />

          <h2 className="mt-2.5 font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[32px] sm:text-[38px] min-[1440px]:text-[44px]">
            Land Rover Defender Engine Cost Breakdown:
            <span className="mt-0.5 block font-serif text-[30px] font-medium italic leading-[1.15] text-[#0A3821] min-[375px]:text-[32px] sm:text-[38px] min-[1440px]:text-[44px]">
              What Changes the Price
            </span>
          </h2>
        </div>

        <div
          data-diag-fade
          className="mt-6 grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.28fr)] lg:gap-6"
        >
          {/* Left: Three Cost-Driver Cards */}
          <div className="flex flex-col gap-3.5">
            {COST_DRIVER_CARDS.map((card) => (
              <div
                key={card.id}
                className="relative flex items-start gap-3.5 overflow-hidden rounded-[16px] border border-[#E5E5E0] bg-white/92 p-4 shadow-[0_10px_24px_rgba(10,56,33,0.05)] backdrop-blur-md sm:p-5"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[linear-gradient(180deg,#174F31_0%,#0A3821_100%)]"
                />
                <CostDriverIcon kind={card.id} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-[20px] font-medium leading-[1.25] text-[#1B1C1C] min-[1440px]:text-[24px]">
                    {card.title}
                  </h3>
                  <p className="mt-1 font-sans text-[14px] font-normal leading-[1.6] text-[#202122]">
                    {card.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Seven-Row Pricing Ledger */}
          <div className="overflow-hidden rounded-[18px] border border-[#E5E5E0] bg-white/92 shadow-[0_14px_34px_rgba(10,56,33,0.05)] backdrop-blur-md">
            <table className="w-full border-collapse text-left max-sm:block">
              <thead className="max-sm:sr-only">
                <tr className="border-b border-[#E5E5E0] bg-[#F9F5F2]">
                  <th
                    scope="col"
                    className="w-[46%] px-5 py-3.5 font-sans text-[15px] font-medium leading-[1.4] text-[#1B1C1C]"
                  >
                    Item
                  </th>
                  <th
                    scope="col"
                    className="w-[54%] px-5 py-3.5 font-sans text-[15px] font-medium leading-[1.4] text-[#1B1C1C]"
                  >
                    How it is priced
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E0] max-sm:block">
                {PRICING_LEDGER_ROWS.map((row) => (
                  <tr
                    key={row.item}
                    className="transition-colors hover:bg-[#F9F5F2]/80 max-sm:flex max-sm:flex-col max-sm:gap-1 max-sm:px-4 max-sm:py-3.5"
                  >
                    <td className="px-5 py-3.5 font-sans text-[14px] font-normal leading-[1.6] text-[#1B1C1C] max-sm:p-0 max-sm:font-medium">
                      {row.item}
                    </td>
                    <td className="px-5 py-3.5 font-sans text-[14px] font-normal leading-[1.6] text-[#202122] max-sm:p-0 max-sm:text-[13.5px]">
                      {row.isEngineOnlyLink ? (
                        <Link
                          href="#defender-engines-for-sale"
                          className="font-medium text-[#0A3821] underline decoration-[#0A3821]/60 underline-offset-2 transition-colors hover:text-[#174F31]"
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