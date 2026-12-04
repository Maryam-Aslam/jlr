"use client";

import { useState } from "react";
import { Info, RefreshCw, Zap } from "lucide-react";

const WRAP =
  "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const SLANT_BADGE = "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)";

/** Top part image: public/images/image.png */
const TOP_BG_IMAGE = "/images/image.png";
/** Second part background: public/images/sectionone.png */
const BOTTOM_BG_IMAGE = "/images/sectionone.png";

type FuelFilter = "All" | "Diesel" | "Petrol" | "V8 & Octa";

type EngineVariant = {
  id: string;
  badge: string;
  spec: string;
  code: string;
  pricing: string;
  fuel: Exclude<FuelFilter, "All">;
};

const L316_VARIANTS: EngineVariant[] = [
  {
    id: "l316-22-tdci",
    badge: "2.2 TDCi Puma",
    spec: "Diesel · 122 PS · 2012–2016",
    code: "22DT",
    pricing: "Rebuild from £4,794 · Supply & fit from £5,340",
    fuel: "Diesel",
  },
];

const L663_VARIANTS: EngineVariant[] = [
  {
    id: "d200-20",
    badge: "D200 (2.0 diesel)",
    spec: "Diesel · 200 PS · 2020–2022",
    code: "204DTA",
    pricing: "Rebuild from £5,994 · Supply & fit from £6,660",
    fuel: "Diesel",
  },
  {
    id: "d240-20",
    badge: "D240 (2.0 diesel)",
    spec: "Diesel · 240 PS · 2020–2022",
    code: "204DTA",
    pricing: "Rebuild from £5,994 · Supply & fit from £6,660",
    fuel: "Diesel",
  },
  {
    id: "d200-30",
    badge: "D200 (3.0 I6 diesel)",
    spec: "Diesel mild hybrid · 200 PS · 2021–2024",
    code: "DT306",
    pricing: "Rebuild from £5,994 · Supply & fit from £6,660",
    fuel: "Diesel",
  },
  {
    id: "d250",
    badge: "D250",
    spec: "Diesel mild hybrid · 249 PS · 2021–2026",
    code: "DT306",
    pricing: "Rebuild from £5,994 · Supply & fit from £6,660",
    fuel: "Diesel",
  },
  {
    id: "d300",
    badge: "D300",
    spec: "Diesel mild hybrid · 300 PS · 2021–2024",
    code: "DT306",
    pricing: "Rebuild from £5,994 · Supply & fit from £6,660",
    fuel: "Diesel",
  },
  {
    id: "d350",
    badge: "D350",
    spec: "Diesel mild hybrid · 350 PS · 2024–2026",
    code: "DT306",
    pricing: "Rebuild from £5,994 · Supply & fit from £6,660",
    fuel: "Diesel",
  },
  {
    id: "p300",
    badge: "P300",
    spec: "Petrol · 300 PS · 2020–2024",
    code: "PT204",
    pricing: "Rebuild from £5,994 · Supply & fit from £6,660",
    fuel: "Petrol",
  },
  {
    id: "p400",
    badge: "P400",
    spec: "Petrol mild hybrid · 400 PS · 2020–2024",
    code: "PT306",
    pricing: "Rebuild from £5,994 · Supply & fit from £6,660",
    fuel: "Petrol",
  },
  {
    id: "p400e",
    badge: "P400e",
    spec: "Petrol plug-in hybrid · 404 PS (combined system output) · 2021–2025",
    code: "PT204",
    pricing: "Rebuild from £5,994 · Supply & fit from £6,660",
    fuel: "Petrol",
  },
  {
    id: "p525",
    badge: "P525 (5.0 V8)",
    spec: "Petrol · 525 PS · 2021–2024",
    code: "508PS",
    pricing: "Rebuild from £8,394 · Supply & fit from £9,300",
    fuel: "V8 & Octa",
  },
  {
    id: "p425",
    badge: "P425 (5.0 V8)",
    spec: "Petrol · 425 PS · 2024–2026",
    code: "508PS",
    pricing: "Rebuild from £8,394 · Supply & fit from £9,300",
    fuel: "V8 & Octa",
  },
  {
    id: "octa-p635",
    badge: "Octa P635",
    spec: "Petrol mild hybrid · 635 PS · 2024–2026",
    code: "BMW V8",
    pricing: "Rebuild from £9,600 · Supply & fit from £10,300",
    fuel: "V8 & Octa",
  },
];

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

function MiniEngineIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M3 10v5M5.5 11H8V8h3V6h6v2h2.5v2H22V8.5h3v7h-3V14h-2.5v3H11l-2.5-2.5V12H5.5" />
      <path d="M10.5 6V4.5H14V6M14 12v4" />
    </svg>
  );
}

function VariantRow({
  item,
  highlightPricing = false,
}: {
  item: EngineVariant;
  highlightPricing?: boolean;
}) {
  return (
    <div className="flex flex-col justify-between gap-2 rounded-[10px] border border-[#E2EAE5] bg-white/95 px-3.5 py-2 shadow-[0_2px_8px_rgba(10,56,33,0.04)] transition-colors hover:border-[#0A3821]/45 lg:flex-row lg:items-center lg:gap-4 lg:px-4">
      <div className="flex min-w-0 flex-wrap items-center gap-2.5 sm:gap-3">
        <MiniEngineIcon className="h-5 w-5 shrink-0 text-[#0A3821]" />
        <span className="inline-flex items-center rounded-[5px] border border-[#C6D4CC] bg-[#F4F8F6] px-2.5 py-1 font-sans text-[12px] font-semibold text-[#1B1C1C]">
          {item.badge}
        </span>
        <span className="font-sans text-[13px] text-[#3B3E3C]">{item.spec}</span>
      </div>

      <div className="flex flex-wrap items-center gap-3 lg:justify-end">
        <span className="rounded-[5px] border border-[#CBD6D0] bg-[#FAFBF9] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1B1C1C]">
          {item.code}
        </span>
        <span className="hidden h-4 w-px bg-[#D5DDD8] lg:block" aria-hidden />
        <span
          className={
            highlightPricing
              ? "font-serif text-[14.5px] font-medium italic text-[#0A3821]"
              : "font-sans text-[13px] font-medium text-[#1B1C1C]"
          }
        >
          {item.pricing}
        </span>
      </div>
    </div>
  );
}

export default function DefenderEngineCatalog() {
  const [fuelFilter, setFuelFilter] = useState<FuelFilter>("All");

  const filteredL316 =
    fuelFilter === "All"
      ? L316_VARIANTS
      : L316_VARIANTS.filter((v) => v.fuel === fuelFilter);

  const filteredL663 =
    fuelFilter === "All"
      ? L663_VARIANTS
      : L663_VARIANTS.filter((v) => v.fuel === fuelFilter);

  return (
    <div id="defender-engine-catalog" className="w-full text-[#1B1C1C]">
      {/* ================= PART 1: FULL CAR VISIBLE + MERGED TOP/BOTTOM/LEFT (bg: /images/image.png) ================= */}
      <section
        id="catalog-top-part"
        className="relative isolate overflow-hidden bg-[#F8F4F1] pb-2 pt-6 sm:pb-3 sm:pt-8"
      >
        {/* Background image shifted down slightly so the car shows in full while top mountains merge */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `url('${TOP_BG_IMAGE}')`,
            backgroundSize: "cover",
            backgroundPosition: "86% 78%",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* Left & top merged fade into #F8F4F1 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(90deg, #F8F4F1 0%, rgba(248,244,241,0.88) 34%, rgba(248,244,241,0.22) 60%, rgba(248,244,241,0) 78%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-16"
          style={{
            background:
              "linear-gradient(180deg, rgba(248,244,241,0.88) 0%, rgba(248,244,241,0) 100%)",
          }}
        />
        {/* Bottom merged fade into Part 2 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-20"
          style={{
            background:
              "linear-gradient(180deg, rgba(248,244,241,0) 0%, rgba(248,244,241,0.96) 100%)",
          }}
        />

        <div className={`${WRAP} relative z-10`}>
          <div className="max-w-[560px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="h-[2px] w-6 bg-[#0A3821]" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1B1C1C]">
                Model &amp; Engine Catalogue
              </span>
            </div>

            <h2 className="mt-2 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1B1C1C] sm:text-[42px]">
              Land Rover Defender Engines{" "}
              <span className="block italic text-[#0A3821]">
                by Badge and Variant
              </span>
            </h2>

            <p className="mt-2.5 font-sans text-[13.5px] leading-[1.55] text-[#2F3330] sm:text-[14px]">
              Pick your badge for its engine code, output, years and price. Use
              the model page to explore each badge; exact compatibility is
              confirmed by registration and engine number.
            </p>
          </div>

          {/* Highlighted L316 Old Defender block inside Part 1 */}
          {filteredL316.length > 0 && (
            <div className="mt-5 rounded-[16px] border border-[#DCE4DF] bg-white/95 p-3 shadow-[0_10px_26px_rgba(10,56,33,0.06)] backdrop-blur-md sm:mt-6 sm:p-4">
              <div className="flex flex-wrap items-center gap-3 rounded-[10px] border border-[#D4DFD8] bg-[#F4F8F6] px-3 py-1.5">
                <div
                  className="inline-flex items-center bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)] px-4 py-1 text-white"
                  style={{ clipPath: SLANT_BADGE }}
                >
                  <h3 className="font-serif text-[16px] font-medium italic sm:text-[17px]">
                    L316 Old Defender (2012–2016):
                  </h3>
                </div>
                <span className="font-sans text-[12.5px] font-medium text-[#2F3330]">
                  90, 110, 130, Station Wagon, Pick-up, Hard Top, Chassis Cab
                </span>
              </div>

              <div className="mt-2 space-y-2">
                {filteredL316.map((item) => (
                  <VariantRow key={item.id} item={item} highlightPricing />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================= PART 2: L663 CATALOGUE + NOTES (bg: /images/sectionone.png) ================= */}
      <section
        id="catalog-bottom-part"
        className="relative isolate overflow-x-clip bg-[#F8F4F1] pb-14 pt-2 text-[#1B1C1C] sm:pb-16 sm:pt-3"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(248,244,241,0.94) 0%, rgba(248,244,241,0.88) 50%, rgba(248,244,241,0.95) 100%), url('${BOTTOM_BG_IMAGE}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className={`${WRAP} relative z-10 space-y-6`}>
          {/* L663 TABLE BLOCK */}
          <div className="rounded-[16px] border border-[#DCE4DF] bg-white/95 p-3.5 shadow-[0_12px_30px_rgba(10,56,33,0.06)] backdrop-blur-md sm:p-5">
            <div className="flex flex-col justify-between gap-3 rounded-[10px] border border-[#D4DFD8] bg-[#F4F8F6] px-3 py-2 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-3">
                <div
                  className="inline-flex items-center bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)] px-4 py-1.5 text-white"
                  style={{ clipPath: SLANT_BADGE }}
                >
                  <h3 className="font-serif text-[16px] font-medium italic sm:text-[18px]">
                    L663 (2020–2026):
                  </h3>
                </div>
                <span className="font-sans text-[12.5px] font-medium text-[#2F3330]">
                  90, 110, 130, Hard Top
                </span>
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter engines by fuel type"
              >
                {(["All", "Diesel", "Petrol", "V8 & Octa"] as const).map(
                  (tab) => {
                    const active = fuelFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setFuelFilter(tab)}
                        aria-pressed={active}
                        className={`rounded-full px-3 py-1 font-sans text-[11.5px] font-medium transition-colors ${
                          active
                            ? "bg-[#0A3821] text-white shadow-xs"
                            : "border border-[#C9D6CE] bg-white text-[#1B1C1C] hover:border-[#0A3821]"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div className="mt-2.5 space-y-2">
              {filteredL663.length > 0 ? (
                filteredL663.map((item) => (
                  <VariantRow key={item.id} item={item} />
                ))
              ) : (
                <p className="rounded-[10px] border border-[#E6ECE8] bg-white/90 px-4 py-4 text-center font-sans text-[13px] text-[#3B3E3C]">
                  No L663 variants match the selected filter.
                </p>
              )}
            </div>

            {/* Price Note Bar */}
            <div className="mt-4 flex items-start gap-3 rounded-[10px] border border-[#DCE4DF] bg-[#FAFBF9] px-4 py-3 sm:items-center">
              <Info
                size={18}
                className="mt-0.5 shrink-0 text-[#0A3821] sm:mt-0"
                aria-hidden
              />
              <p className="font-sans text-[12px] leading-[1.5] text-[#3B3E3C]">
                <strong className="font-semibold italic text-[#0A3821]">
                  Price note:{" "}
                </strong>
                {PRICE_NOTE}
              </p>
            </div>
          </div>

          {/* Technical Buying Advisory Section */}
          <div className="pt-4 sm:pt-6">
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="h-[2px] w-6 bg-[#0A3821]" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A3821]">
                Technical Buying Advisory
              </span>
            </div>

            <h3 className="mt-2 font-serif text-[30px] font-medium leading-[1.15] text-[#1B1C1C] sm:text-[38px]">
              Defender Engine Notes:{" "}
              <span className="block italic text-[#0A3821]">
                What to Know Before You Order
              </span>
            </h3>

            {/* Top Row: 2 Cards */}
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="flex items-center gap-4 rounded-[14px] border border-[#DCE4DF] border-l-[4px] border-l-[#0A3821] bg-white/95 p-4 shadow-[0_6px_18px_rgba(10,56,33,0.05)] sm:p-5">
                <MiniEngineIcon className="h-9 w-9 shrink-0 text-[#0A3821]" />
                <span className="h-11 w-px shrink-0 bg-[#DCE4DF]" aria-hidden />
                <div>
                  <h4 className="font-serif text-[19px] font-semibold text-[#1B1C1C]">
                    Same badge, different engine
                  </h4>
                  <p className="mt-1 font-sans text-[13px] leading-[1.55] text-[#3B3E3C]">
                    A D200 can be a 2.0 four-cylinder (2020–2022) or a 3.0
                    six-cylinder (2021 onward).
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-[14px] border border-[#DCE4DF] border-l-[4px] border-l-[#0A3821] bg-white/95 p-4 shadow-[0_6px_18px_rgba(10,56,33,0.05)] sm:p-5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[7px] border-[1.75px] border-[#0A3821] font-sans text-[13px] font-bold text-[#0A3821]">
                  V8
                </span>
                <span className="h-11 w-px shrink-0 bg-[#DCE4DF]" aria-hidden />
                <div>
                  <h4 className="font-serif text-[19px] font-semibold text-[#1B1C1C]">
                    The V8 arrived in 2021
                  </h4>
                  <p className="mt-1 font-sans text-[13px] leading-[1.55] text-[#3B3E3C]">
                    The 5.0 supercharged V8 was not in the original 2020
                    line-up. The Octa uses a different, BMW-sourced 4.4 V8.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Row: 3 Cards */}
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="flex items-center gap-3.5 rounded-[14px] border border-[#DCE4DF] border-l-[4px] border-l-[#0A3821] bg-white/95 p-4 shadow-[0_6px_18px_rgba(10,56,33,0.05)]">
                <RefreshCw
                  size={28}
                  strokeWidth={1.75}
                  className="shrink-0 text-[#0A3821]"
                  aria-hidden
                />
                <span className="h-11 w-px shrink-0 bg-[#DCE4DF]" aria-hidden />
                <div>
                  <h4 className="font-serif text-[18px] font-semibold text-[#1B1C1C]">
                    D350 replaced D300
                  </h4>
                  <p className="mt-1 font-sans text-[12.5px] leading-[1.55] text-[#3B3E3C]">
                    In 2024, and the P300 and P400 petrols were dropped the
                    same year.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-[14px] border border-[#DCE4DF] border-l-[4px] border-l-[#0A3821] bg-white/95 p-4 shadow-[0_6px_18px_rgba(10,56,33,0.05)]">
                <Zap
                  size={28}
                  strokeWidth={1.75}
                  className="shrink-0 text-[#0A3821]"
                  aria-hidden
                />
                <span className="h-11 w-px shrink-0 bg-[#DCE4DF]" aria-hidden />
                <div>
                  <h4 className="font-serif text-[18px] font-semibold text-[#1B1C1C]">
                    P400e
                  </h4>
                  <p className="mt-1 font-sans text-[12.5px] leading-[1.55] text-[#3B3E3C]">
                    A 2.0 petrol engine plus electric motor. We work on the
                    combustion engine; high-voltage faults are separate.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-[14px] border border-[#DCE4DF] border-l-[4px] border-l-[#0A3821] bg-white/95 p-4 shadow-[0_6px_18px_rgba(10,56,33,0.05)]">
                <MiniEngineIcon className="h-8 w-8 shrink-0 text-[#0A3821]" />
                <span className="h-11 w-px shrink-0 bg-[#DCE4DF]" aria-hidden />
                <div>
                  <h4 className="font-serif text-[18px] font-semibold text-[#1B1C1C]">
                    L316 and L663 share nothing mechanically
                  </h4>
                  <p className="mt-1 font-sans text-[12.5px] leading-[1.55] text-[#3B3E3C]">
                    Two &lsquo;110s&rsquo; can have completely unrelated
                    engines.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}