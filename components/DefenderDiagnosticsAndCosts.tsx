"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Layers, Search } from "lucide-react";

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
  ruleWidth = "w-28 sm:w-44",
}: {
  label: string;
  ruleWidth?: string;
}) {
  return (
    <div className="flex items-center gap-3.5">
      <p className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.2em] text-[#4B5851]">
        {label}
      </p>
      <span
        aria-hidden
        className={`h-px shrink-0 bg-[#111915]/25 ${ruleWidth}`}
      />
    </div>
  );
}

/** Pair of delicate thin sage-green outline hexagons (bottom block). */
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
        stroke="#8FA59A"
        strokeOpacity="0.42"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <polygon
        points="66,58 106,81 106,127 66,150 26,127 26,81"
        stroke="#8FA59A"
        strokeOpacity="0.42"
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
        className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center text-[#08794D]"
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
        className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center text-[#08794D]"
      >
        <Search size={24} strokeWidth={1.9} />
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center text-[#08794D]"
    >
      <Layers size={24} strokeWidth={1.9} />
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
      className="relative isolate overflow-x-clip bg-[#F8F8F4] py-12 text-[#111915] sm:py-16 lg:py-20"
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
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(252,252,249,0.72)_0%,rgba(247,249,247,0.62)_50%,rgba(252,252,249,0.76)_100%)]"
      />

      <div className={WRAP}>
        {/* =====================================================================
            PART 1: DIAGNOSTIC & INSPECTION GUIDE
           ===================================================================== */}
        <div data-diag-fade className="relative">
          <SectionEyebrow
            label="DIAGNOSTIC & INSPECTION GUIDE"
            ruleWidth="w-24 sm:w-44"
          />

          <h2 className="mt-2.5 font-serif text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111915] sm:text-[38px] min-[1440px]:text-[44px]">
            Common Defender Engine Problems
            <span className="mt-0.5 block font-serif text-[32px] font-medium italic leading-[1.15] text-[#08794D] sm:text-[38px] min-[1440px]:text-[44px]">
              and What We Check
            </span>
          </h2>
        </div>

        {/* Seven-Row Diagnostic Table */}
        <div
          data-diag-fade
          className="mt-6 overflow-hidden rounded-[18px] border border-[#DCE4DF] bg-[#FBFBF9]/92 shadow-[0_14px_34px_rgba(17,25,21,0.06)] backdrop-blur-md"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#DCE4DF] bg-[#F2F6F3]/90">
                  <th
                    scope="col"
                    className="w-[24%] px-5 py-3.5 font-sans text-[15px] font-medium leading-[1.4] text-[#111915]"
                  >
                    Engine
                  </th>
                  <th
                    scope="col"
                    className="w-[36%] px-5 py-3.5 font-sans text-[15px] font-medium leading-[1.4] text-[#111915]"
                  >
                    What you may notice
                  </th>
                  <th
                    scope="col"
                    className="w-[40%] px-5 py-3.5 font-sans text-[15px] font-medium leading-[1.4] text-[#111915]"
                  >
                    What we check
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4EAE6]">
                {DIAGNOSTIC_ROWS.map((row) => (
                  <tr
                    key={row.engine}
                    className="transition-colors hover:bg-[#F1F6F3]/80"
                  >
                    <td className="px-5 py-3.5 align-middle">
                      <span className="inline-block rounded-full border border-[#CBE0D5] bg-[#E6EFEA] px-3.5 py-1 font-sans text-[12px] font-medium leading-[1.4] text-[#16261E]">
                        {row.engine}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 align-middle font-sans text-[14px] font-normal leading-[1.6] text-[#26352E]">
                      {row.symptoms}
                    </td>
                    <td className="px-5 py-3.5 align-middle font-sans text-[14px] font-normal leading-[1.6] text-[#26352E]">
                      {row.checks.map((segment, idx) => (
                        <span key={idx}>
                          {segment.prefix}
                          {segment.linkedTerm && segment.linkedHref ? (
                            <a
                              href={segment.linkedHref}
                              className="font-medium text-[#08794D] underline decoration-[#08794D]/65 underline-offset-2 transition-colors hover:text-[#063C29]"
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
        </div>

        {/* Reassurance Strip */}
        <div
          data-diag-fade
          className="mt-4 flex items-center justify-center gap-2.5 rounded-[12px] border border-[#DCE4DF] bg-white/90 px-4 py-3 text-center shadow-[0_6px_18px_rgba(17,25,21,0.04)] backdrop-blur-sm"
        >
          <span
            aria-hidden
            className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#08794D] text-white"
          >
            <Check size={12} strokeWidth={2.4} />
          </span>
          <p className="font-sans text-[13px] font-normal leading-[1.5] text-[#26352E]">
            {REASSURANCE_TEXT}
          </p>
        </div>

        {/* =====================================================================
            PART 2: TRANSPARENT COST FACTORS & PRICING LEDGER
           ===================================================================== */}
        <div data-diag-fade className="relative mt-14 sm:mt-16">
          <OutlineHexPair className="absolute -top-6 right-4 xl:right-12" />

          <SectionEyebrow
            label="TRANSPARENT COST FACTORS"
            ruleWidth="w-24 sm:w-44"
          />

          <h2 className="mt-2.5 font-serif text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111915] sm:text-[38px] min-[1440px]:text-[44px]">
            Land Rover Defender Engine Cost Breakdown:
            <span className="mt-0.5 block font-serif text-[32px] font-medium italic leading-[1.15] text-[#08794D] sm:text-[38px] min-[1440px]:text-[44px]">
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
                className="relative flex items-start gap-3.5 overflow-hidden rounded-[16px] border border-[#DCE4DF] bg-[#FBFBF9]/92 p-4 shadow-[0_10px_24px_rgba(17,25,21,0.05)] backdrop-blur-md sm:p-5"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[linear-gradient(180deg,#08794D_0%,#063C29_100%)]"
                />
                <CostDriverIcon kind={card.id} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-[20px] font-medium leading-[1.25] text-[#111915] min-[1440px]:text-[24px]">
                    {card.title}
                  </h3>
                  <p className="mt-1 font-sans text-[14px] font-normal leading-[1.6] text-[#2F3E37]">
                    {card.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Seven-Row Pricing Ledger */}
          <div className="overflow-hidden rounded-[18px] border border-[#DCE4DF] bg-[#FBFBF9]/92 shadow-[0_14px_34px_rgba(17,25,21,0.06)] backdrop-blur-md">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#DCE4DF] bg-[#F2F6F3]/90">
                    <th
                      scope="col"
                      className="w-[46%] px-5 py-3.5 font-sans text-[15px] font-medium leading-[1.4] text-[#111915]"
                    >
                      Item
                    </th>
                    <th
                      scope="col"
                      className="w-[54%] px-5 py-3.5 font-sans text-[15px] font-medium leading-[1.4] text-[#111915]"
                    >
                      How it is priced
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4EAE6]">
                  {PRICING_LEDGER_ROWS.map((row) => (
                    <tr
                      key={row.item}
                      className="transition-colors hover:bg-[#F1F6F3]/80"
                    >
                      <td className="px-5 py-3.5 font-sans text-[14px] font-normal leading-[1.6] text-[#16261E]">
                        {row.item}
                      </td>
                      <td className="px-5 py-3.5 font-sans text-[14px] font-normal leading-[1.6] text-[#2F3E37]">
                        {row.isEngineOnlyLink ? (
                          <Link
                            href="#defender-engines-for-sale"
                            className="font-medium text-[#08794D] underline decoration-[#08794D]/65 underline-offset-2 transition-colors hover:text-[#063C29]"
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
      </div>
    </section>
  );
}