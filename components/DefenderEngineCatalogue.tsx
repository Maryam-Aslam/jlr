"use client";

import { useState } from "react";
import { Info, RefreshCw, Zap } from "lucide-react";
import SectionDivider from "./SectionDivider";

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

function MiniEngineIcon({
  className = "h-5 w-5",
  strokeWidth = 1.9,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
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

function VariantRow({ item }: { item: EngineVariant }) {
  return (
    <div className="flex flex-col justify-between gap-2.5 rounded-[10px] border border-[#DCE4DF] bg-white/95 px-3.5 py-2.5 shadow-[0_2px_8px_rgba(10,56,33,0.04)] transition-colors hover:border-[#0A3821]/45 sm:px-4 lg:flex-row lg:items-center lg:gap-4 lg:py-2.5">
      <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
        <MiniEngineIcon
          className="h-5 w-5 shrink-0 text-[#0A3821]"
          strokeWidth={1.9}
        />
        <span className="inline-flex shrink-0 items-center rounded-[5px] border border-[#C5D4CB] bg-[#F3F8F5] px-2.5 py-1 font-sans text-[14px] font-medium leading-[1.4] text-[#1B1C1C]">
          {item.badge}
        </span>
        <span className="min-w-0 font-sans text-[14px] font-normal leading-[1.6] text-[#2F3330]">
          {item.spec}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E6ECE8] pt-2 sm:justify-start sm:gap-3 lg:justify-end lg:border-t-0 lg:pt-0">
        <span className="shrink-0 rounded-[5px] border border-[#C5D4CB] bg-[#FAFBF9] px-2.5 py-0.5 font-mono text-[12px] font-medium leading-[1.4] text-[#1B1C1C]">
          {item.code}
        </span>
        <span className="hidden h-4 w-px bg-[#D5DDD8] lg:block" aria-hidden />
        <span className="font-serif text-[16px] font-bold italic leading-[1.2] text-[#0A3821] sm:text-[18px]">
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
    <div
      id="defender-engine-catalog"
      className="w-full overflow-x-clip text-[#1B1C1C]"
    >
      {/* ================= PART 1: FULL CAR VISIBLE + MERGED TOP/BOTTOM/LEFT (bg: /images/image.png) ================= */}
      <section
        id="catalog-top-part"
        className="relative isolate overflow-hidden bg-[#F8F4F1] pb-2 pt-6 sm:pb-3 sm:pt-8"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-[position:center_76%] bg-no-repeat opacity-45 sm:bg-[position:82%_76%] sm:opacity-75 lg:bg-[position:88%_76%] lg:opacity-100"
          style={{
            backgroundImage: `url('${TOP_BG_IMAGE}')`,
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(90deg, rgba(248,244,241,0.96) 0%, rgba(248,244,241,0.88) 42%, rgba(248,244,241,0.34) 68%, rgba(248,244,241,0.04) 100%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-14 sm:h-16"
          style={{
            background:
              "linear-gradient(180deg, rgba(248,244,241,0.9) 0%, rgba(248,244,241,0) 100%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-16 sm:h-20"
          style={{
            background:
              "linear-gradient(180deg, rgba(248,244,241,0) 0%, rgba(248,244,241,0.96) 100%)",
          }}
        />

        <div className={`${WRAP} relative z-10`}>
          <div className="max-w-[600px]">
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-[2px] w-7 bg-[#0A3821] sm:w-10" />
              <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.22em] text-[#1B1C1C]">
                Model &amp; Engine Catalogue
              </span>
            </div>

            <h2 className="mt-3 font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-[#1B1C1C] sm:text-[38px] lg:text-[44px]">
              Land Rover Defender Engines{" "}
              <span className="block font-bold italic text-[#0A3821]">
                by Badge and Variant
              </span>
            </h2>

            <p className="mt-3 font-sans text-[15px] font-normal leading-[1.6] text-[#2F3330] sm:text-[17px]">
              Pick your badge for its engine code, output, years and price. Use
              the model page to explore each badge; exact compatibility is
              confirmed by registration and engine number.
            </p>
          </div>

          {/* Highlighted L316 Old Defender block inside Part 1 */}
          {filteredL316.length > 0 && (
            <div className="mt-5 rounded-[16px] border border-[#DCE4DF] bg-white/95 p-3 shadow-[0_10px_26px_rgba(10,56,33,0.06)] backdrop-blur-md sm:mt-6 sm:p-4">
              <div className="flex flex-col gap-2 rounded-[10px] border border-[#D4DFD8] bg-[#F4F8F6] px-3 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:py-1.5">
                <div
                  className="inline-flex w-fit items-center bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)] px-4 py-1 text-white"
                  style={{ clipPath: SLANT_BADGE }}
                >
                  <h3 className="font-serif text-[18px] font-bold italic leading-[1.2] sm:text-[20px]">
                    L316 Old Defender (2012–2016):
                  </h3>
                </div>
                <span className="font-sans text-[14px] font-normal leading-[1.6] text-[#2F3330]">
                  90, 110, 130, Station Wagon, Pick-up, Hard Top, Chassis Cab
                </span>
              </div>

              <div className="mt-2.5 space-y-2">
                {filteredL316.map((item) => (
                  <VariantRow key={item.id} item={item} />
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
      >
        <img
          src={BOTTOM_BG_IMAGE}
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(248,244,241,0.84) 0%, rgba(248,244,241,0.72) 50%, rgba(248,244,241,0.86) 100%)",
          }}
        />

        <div className={`${WRAP} relative z-10 space-y-6`}>
          {/* L663 TABLE BLOCK */}
          <div className="rounded-[16px] border border-[#DCE4DF] bg-white/95 p-3.5 shadow-[0_12px_30px_rgba(10,56,33,0.06)] backdrop-blur-md sm:p-5">
            <div className="flex flex-col justify-between gap-2.5 rounded-[10px] border border-[#D4DFD8] bg-[#F4F8F6] px-3 py-2 sm:gap-3 md:flex-row md:items-center">
              <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <div
                  className="inline-flex w-fit items-center bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)] px-4 py-1 text-white sm:py-1.5"
                  style={{ clipPath: SLANT_BADGE }}
                >
                  <h3 className="font-serif text-[18px] font-bold italic leading-[1.2] sm:text-[20px]">
                    L663 (2020–2026):
                  </h3>
                </div>
                <span className="font-sans text-[14px] font-normal leading-[1.6] text-[#2F3330]">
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
                        className={`rounded-full px-3.5 py-1.5 font-sans text-[12px] font-medium leading-[1.4] transition-colors sm:py-1 ${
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
                <p className="rounded-[10px] border border-[#E6ECE8] bg-white/90 px-4 py-4 text-center font-sans text-[14px] font-normal leading-[1.6] text-[#3B3E3C]">
                  No L663 variants match the selected filter.
                </p>
              )}
            </div>

            {/* Price Note Bar */}
            <div className="mt-4 flex items-start gap-3 rounded-[10px] border border-[#DCE4DF] bg-[#FAFBF9] px-4 py-3 sm:items-center">
              <Info
                size={20}
                strokeWidth={2}
                className="mt-0.5 shrink-0 text-[#0A3821] sm:mt-0"
                aria-hidden
              />
              <p className="font-sans text-[13px] font-normal leading-[1.5] text-[#3B3E3C]">
                <span className="font-serif text-[16px] font-bold italic text-[#0A3821]">
                  Price note:{" "}
                </span>
                {PRICE_NOTE}
              </p>
            </div>
          </div>

          {/* Technical Buying Advisory Section */}
          <div className="pt-4 sm:pt-6">
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-[2px] w-7 bg-[#0A3821] sm:w-10" />
              <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.22em] text-[#0A3821]">
                Technical Buying Advisory
              </span>
            </div>

            <h3 className="mt-3 font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-[#1B1C1C] sm:text-[38px] lg:text-[44px]">
              Defender Engine Notes:{" "}
              <span className="block font-bold italic text-[#0A3821]">
                What to Know Before You Order
              </span>
            </h3>

            {/* Top Row: 2 Cards with Larger Bold Icons */}
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex items-start gap-4 rounded-[14px] border border-[#DCE4DF] border-l-[4px] border-l-[#0A3821] bg-white/95 p-4 shadow-[0_6px_18px_rgba(10,56,33,0.05)] sm:items-center sm:p-5">
                <MiniEngineIcon
                  className="mt-0.5 h-11 w-11 shrink-0 text-[#0A3821] sm:mt-0 sm:h-12 sm:w-12"
                  strokeWidth={2.25}
                />
                <span
                  className="h-11 w-px shrink-0 bg-[#DCE4DF] sm:h-12"
                  aria-hidden
                />
                <div className="min-w-0">
                  <h4 className="font-serif text-[20px] font-medium leading-[1.25] text-[#1B1C1C] sm:text-[24px]">
                    Same badge, different engine
                  </h4>
                  <p className="mt-1.5 font-sans text-[14px] font-normal leading-[1.6] text-[#3B3E3C]">
                    A D200 can be a 2.0 four-cylinder (2020–2022) or a 3.0
                    six-cylinder (2021 onward).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-[14px] border border-[#DCE4DF] border-l-[4px] border-l-[#0A3821] bg-white/95 p-4 shadow-[0_6px_18px_rgba(10,56,33,0.05)] sm:items-center sm:p-5">
                <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-[8px] border-[2.25px] border-[#0A3821] bg-[#F4F8F6] font-sans text-[15px] font-medium text-[#0A3821] sm:mt-0 sm:h-12 sm:w-12 sm:text-[16px]">
                  V8
                </span>
                <span
                  className="h-11 w-px shrink-0 bg-[#DCE4DF] sm:h-12"
                  aria-hidden
                />
                <div className="min-w-0">
                  <h4 className="font-serif text-[20px] font-medium leading-[1.25] text-[#1B1C1C] sm:text-[24px]">
                    The V8 arrived in 2021
                  </h4>
                  <p className="mt-1.5 font-sans text-[14px] font-normal leading-[1.6] text-[#3B3E3C]">
                    The 5.0 supercharged V8 was not in the original 2020
                    line-up. The Octa uses a different, BMW-sourced 4.4 V8.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Row: 3 Cards with Larger Bold Icons */}
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="flex items-start gap-4 rounded-[14px] border border-[#DCE4DF] border-l-[4px] border-l-[#0A3821] bg-white/95 p-4 shadow-[0_6px_18px_rgba(10,56,33,0.05)] sm:items-center sm:p-5">
                <RefreshCw
                  size={42}
                  strokeWidth={2.25}
                  className="mt-0.5 h-11 w-11 shrink-0 text-[#0A3821] sm:mt-0"
                  aria-hidden
                />
                <span
                  className="h-11 w-px shrink-0 bg-[#DCE4DF] sm:h-12"
                  aria-hidden
                />
                <div className="min-w-0">
                  <h4 className="font-serif text-[20px] font-medium leading-[1.25] text-[#1B1C1C] sm:text-[24px]">
                    D350 replaced D300
                  </h4>
                  <p className="mt-1.5 font-sans text-[14px] font-normal leading-[1.6] text-[#3B3E3C]">
                    In 2024, and the P300 and P400 petrols were dropped the
                    same year.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-[14px] border border-[#DCE4DF] border-l-[4px] border-l-[#0A3821] bg-white/95 p-4 shadow-[0_6px_18px_rgba(10,56,33,0.05)] sm:items-center sm:p-5">
                <Zap
                  size={42}
                  strokeWidth={2.25}
                  className="mt-0.5 h-11 w-11 shrink-0 text-[#0A3821] sm:mt-0"
                  aria-hidden
                />
                <span
                  className="h-11 w-px shrink-0 bg-[#DCE4DF] sm:h-12"
                  aria-hidden
                />
                <div className="min-w-0">
                  <h4 className="font-serif text-[20px] font-medium leading-[1.25] text-[#1B1C1C] sm:text-[24px]">
                    P400e
                  </h4>
                  <p className="mt-1.5 font-sans text-[14px] font-normal leading-[1.6] text-[#3B3E3C]">
                    A 2.0 petrol engine plus electric motor. We work on the
                    combustion engine; high-voltage faults are separate.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-[14px] border border-[#DCE4DF] border-l-[4px] border-l-[#0A3821] bg-white/95 p-4 shadow-[0_6px_18px_rgba(10,56,33,0.05)] sm:items-center sm:p-5 md:col-span-2 lg:col-span-1">
                <MiniEngineIcon
                  className="mt-0.5 h-11 w-11 shrink-0 text-[#0A3821] sm:mt-0 sm:h-12 sm:w-12"
                  strokeWidth={2.25}
                />
                <span
                  className="h-11 w-px shrink-0 bg-[#DCE4DF] sm:h-12"
                  aria-hidden
                />
                <div className="min-w-0">
                  <h4 className="font-serif text-[20px] font-medium leading-[1.25] text-[#1B1C1C] sm:text-[24px]">
                    L316 and L663 share nothing mechanically
                  </h4>
                  <p className="mt-1.5 font-sans text-[14px] font-normal leading-[1.6] text-[#3B3E3C]">
                    Two &lsquo;110s&rsquo; can have completely unrelated
                    engines.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <SectionDivider position="bottom" />
      </section>
    </div>
  );
}