"use client";

import { useEffect, useRef, useState } from "react";
import { Info, RefreshCw, Zap } from "lucide-react";

const FOREST = "#0A3821";
const EMERALD = "#174F31";

const WRAP =
  "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

/** Rounded-edge green badge styling */
const ROUNDED_GREEN_BADGE =
  "rounded-[12px] bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)] shadow-[0_8px_18px_rgba(10,56,33,0.2)]";

/** Neutral cool-stone / sage-tinted transparent glass */
const GLASS_CARD =
  "rounded-[18px] border border-[#0A3821]/20 bg-[#F4F6F5]/38 shadow-[0_14px_34px_rgba(10,56,33,0.09),inset_0_1px_0_rgba(248,250,249,0.65)] ring-1 ring-[#0A3821]/10 backdrop-blur-md backdrop-saturate-125";

const GLASS_ROW =
  "rounded-[12px] border border-[#0A3821]/18 bg-[#F4F6F5]/46 shadow-[0_6px_18px_rgba(10,56,33,0.06),inset_0_1px_0_rgba(248,250,249,0.62)] backdrop-blur-md backdrop-saturate-125 transition-all hover:border-[#0A3821]/40 hover:bg-[#F4F6F5]/60";

const GLASS_PILL =
  "border border-[#0A3821]/20 bg-[#F4F6F5]/52 shadow-[0_4px_12px_rgba(10,56,33,0.06),inset_0_1px_0_rgba(248,250,249,0.6)] backdrop-blur-sm backdrop-saturate-125";

const GLASS_ADVISORY =
  "rounded-[16px] border border-[#0A3821]/20 border-l-[4px] border-l-[#0A3821] bg-[#F4F6F5]/42 shadow-[0_10px_24px_rgba(10,56,33,0.08),inset_0_1px_0_rgba(248,250,249,0.62)] ring-1 ring-[#0A3821]/10 backdrop-blur-md backdrop-saturate-125";

/** Top part rocky/mountain bg + vehicle overlay + bottom part background */
const ROCKY_BG_IMAGE = "/images/rockey.png";
const HERO_CAR_IMAGE = "/newhero.png";
const BOTTOM_BG_IMAGE = "/images/sectionone.png";

export type FuelFilter = "All" | "Diesel" | "Petrol" | "V8 & Octa";

export type EngineVariant = {
  id: string;
  badge: string;
  spec: string;
  code: string;
  pricing: string;
  fuel: Exclude<FuelFilter, "All">;
};

export type CatalogueGroupData = {
  title: string;
  subtitle: string;
  variants: readonly EngineVariant[];
};

export type CatalogueAdvisoryNote = {
  icon?: "engine" | "v8" | "refresh" | "zap";
  title: string;
  text: string;
};

export type DefenderEngineCatalogueDynamicData = {
  modelName?: string;
  carImageSrc?: string;
  carImageAlt?: string;
  introText?: string;
  primaryGroup?: CatalogueGroupData;
  secondaryGroup?: CatalogueGroupData;
  advisoryNotes?: readonly CatalogueAdvisoryNote[];
  priceNote?: string;
};

const L316_VARIANTS: readonly EngineVariant[] = [
  {
    id: "l316-22-tdci",
    badge: "2.2 TDCi Puma",
    spec: "Diesel · 122 PS · 2012–2016",
    code: "22DT",
    pricing: "Rebuild from £4,794 · Supply & fit from £5,340",
    fuel: "Diesel",
  },
];

const L663_VARIANTS: readonly EngineVariant[] = [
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

const DEFAULT_ADVISORY: readonly CatalogueAdvisoryNote[] = [
  {
    icon: "engine",
    title: "Same badge, different engine",
    text: "A D200 can be a 2.0 four-cylinder (2020–2022) or a 3.0 six-cylinder (2021 onward).",
  },
  {
    icon: "v8",
    title: "The V8 arrived in 2021",
    text: "The 5.0 supercharged V8 was not in the original 2020 line-up. The Octa uses a different, BMW-sourced 4.4 V8.",
  },
  {
    icon: "refresh",
    title: "D350 replaced D300",
    text: "In 2024, and the P300 and P400 petrols were dropped the same year.",
  },
  {
    icon: "zap",
    title: "P400e",
    text: "A 2.0 petrol engine plus electric motor. We work on the combustion engine; high-voltage faults are separate.",
  },
  {
    icon: "engine",
    title: "L316 and L663 share nothing mechanically",
    text: "Two \u2018110s\u2019 can have completely unrelated engines.",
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

function AdvisoryGlyph({ kind = "engine" }: { kind?: CatalogueAdvisoryNote["icon"] }) {
  if (kind === "v8") {
    return (
      <span
        className={`${GLASS_PILL} mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-[12px] border-[2px] border-[#0A3821]/70 font-sans text-[16px] font-semibold text-[#0A3821] sm:mt-0 sm:h-12 sm:w-12 sm:text-[17px]`}
      >
        V8
      </span>
    );
  }
  if (kind === "refresh") {
    return (
      <RefreshCw
        size={42}
        strokeWidth={2.25}
        className="mt-0.5 h-11 w-11 shrink-0 text-[#0A3821] sm:mt-0"
        aria-hidden
      />
    );
  }
  if (kind === "zap") {
    return (
      <Zap
        size={42}
        strokeWidth={2.25}
        className="mt-0.5 h-11 w-11 shrink-0 text-[#0A3821] sm:mt-0"
        aria-hidden
      />
    );
  }
  return (
    <MiniEngineIcon
      className="mt-0.5 h-11 w-11 shrink-0 text-[#0A3821] sm:mt-0 sm:h-12 sm:w-12"
      strokeWidth={2.25}
    />
  );
}

function VariantRow({ item }: { item: EngineVariant }) {
  return (
    <div
      className={`${GLASS_ROW} flex flex-col justify-between gap-2.5 px-3.5 py-2.5 sm:px-4 lg:flex-row lg:items-center lg:gap-4 lg:py-2.5`}
    >
      <div className="flex min-w-0 flex-wrap items-center gap-2.5 sm:gap-3">
        <MiniEngineIcon
          className="h-5 w-5 shrink-0 text-[#0A3821]"
          strokeWidth={2}
        />
        <span
          className={`${GLASS_PILL} inline-flex shrink-0 items-center rounded-[8px] px-2.5 py-1 font-sans text-[15px] font-medium leading-[1.35] text-[#1B1C1C]`}
        >
          {item.badge}
        </span>
        <span className="min-w-0 font-sans text-[15px] font-normal leading-[1.55] text-[#262927] sm:text-[15.5px]">
          {item.spec}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#0A3821]/15 pt-2 sm:justify-start sm:gap-3 lg:justify-end lg:border-t-0 lg:pt-0">
        <span
          className={`${GLASS_PILL} shrink-0 rounded-[8px] px-2.5 py-1 font-mono text-[13px] font-medium leading-[1.35] text-[#1B1C1C]`}
        >
          {item.code}
        </span>
        <span
          className="hidden h-4 w-px bg-[#0A3821]/25 lg:block"
          aria-hidden
        />
        <span className="font-serif text-[17px] font-medium italic leading-[1.25] text-[#0A3821] sm:text-[19px]">
          {item.pricing}
        </span>
      </div>
    </div>
  );
}

function RockyRightFrame() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const update = () => {
      setSize({ width: el.clientWidth, height: el.clientHeight });
    };
    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const verticalFadeMask = {
    WebkitMaskImage:
      "linear-gradient(to bottom, transparent 0%, #000 10%, #000 88%, transparent 100%)",
    maskImage:
      "linear-gradient(to bottom, transparent 0%, #000 10%, #000 88%, transparent 100%)",
  };

  return (
    <div
      ref={frameRef}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[220px] select-none overflow-hidden sm:h-[250px] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[47%]"
      style={verticalFadeMask}
    >
      <div className="relative h-full w-full overflow-hidden rounded-bl-[32px] lg:rounded-none lg:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
        <img
          src={ROCKY_BG_IMAGE}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(244,246,244,0.38)_0%,rgba(244,246,244,0.08)_22%,rgba(244,246,244,0)_45%,rgba(244,246,244,0.1)_100%)]" />
      </div>

      {size.width > 0 && size.height > 0 && (
        <svg
          aria-hidden
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${size.width} ${size.height}`}
          className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
        >
          <defs>
            <linearGradient
              id="rocky-right-edge-stroke"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={EMERALD} stopOpacity="0.92" />
              <stop offset="55%" stopColor={FOREST} stopOpacity="0.96" />
              <stop offset="100%" stopColor={FOREST} stopOpacity="0.72" />
            </linearGradient>
            <filter
              id="rocky-right-edge-glow"
              x="-25%"
              y="-15%"
              width="150%"
              height="130%"
            >
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <line
            x1={size.width * 0.18}
            y1={0}
            x2={0}
            y2={size.height}
            stroke="url(#rocky-right-edge-stroke)"
            strokeWidth={5}
            strokeLinecap="round"
            filter="url(#rocky-right-edge-glow)"
          />
        </svg>
      )}
    </div>
  );
}

type DefenderEngineCatalogueProps = {
  data?: DefenderEngineCatalogueDynamicData;
};

export default function DefenderEngineCatalogue({
  data,
}: DefenderEngineCatalogueProps) {
  const [fuelFilter, setFuelFilter] = useState<FuelFilter>("All");

  const modelName = data?.modelName ?? "Land Rover Defender";
  const carSrc = data?.carImageSrc ?? HERO_CAR_IMAGE;
  const carAlt = data?.carImageAlt ?? `${modelName} SUV on rocky terrain`;
  const introText =
    data?.introText ??
    "Pick your badge for its engine code, output, years and price. Use the model page to explore each badge; exact compatibility is confirmed by registration and engine number.";
  const priceNote = data?.priceNote ?? PRICE_NOTE;
  const advisoryNotes = data?.advisoryNotes?.length
    ? data.advisoryNotes
    : DEFAULT_ADVISORY;

  const primaryGroup: CatalogueGroupData = data?.primaryGroup ?? {
    title: "L316 Old Defender (2012\u20132016):",
    subtitle: "90, 110, 130, Station Wagon, Pick-up, Hard Top, Chassis Cab",
    variants: L316_VARIANTS,
  };

  const secondaryGroup: CatalogueGroupData = data?.secondaryGroup ?? {
    title: "L663 (2020\u20132026):",
    subtitle: "90, 110, 130, Hard Top",
    variants: L663_VARIANTS,
  };

  const filteredPrimary =
    fuelFilter === "All"
      ? primaryGroup.variants
      : primaryGroup.variants.filter((v) => v.fuel === fuelFilter);

  const filteredSecondary =
    fuelFilter === "All"
      ? secondaryGroup.variants
      : secondaryGroup.variants.filter((v) => v.fuel === fuelFilter);

  return (
    <div
      id="defender-engine-catalog"
      className="relative isolate mt-0 w-full overflow-x-clip bg-[#F4F6F4] text-[#1B1C1C]"
    >
      <section
        id="catalog-top-part"
        className="relative isolate overflow-hidden pb-6 pt-0 sm:pb-8 sm:pt-1"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 14%, #000 84%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 14%, #000 84%, transparent 100%)",
          }}
        >
          <img
            src={BOTTOM_BG_IMAGE}
            alt=""
            className="h-full w-full object-cover object-center opacity-75"
          />
        </div>

        <RockyRightFrame />

        <div className={`${WRAP} relative z-10`}>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
            <div className="relative order-first flex h-[220px] w-full shrink-0 items-end justify-center pb-2 sm:h-[250px] lg:order-last lg:h-[270px] lg:w-[36%] lg:max-w-[465px] lg:justify-end lg:self-end lg:pb-2 lg:pt-2">
              <span
                aria-hidden
                className="absolute bottom-1 left-1/2 h-[18px] w-[78%] -translate-x-1/2 rounded-full bg-black/35 blur-lg lg:left-auto lg:right-[4%] lg:w-[82%] lg:translate-x-0"
              />
              <img
                src={carSrc}
                alt={carAlt}
                className="relative block max-h-full w-auto max-w-full object-contain object-bottom"
              />
            </div>

            <div className="max-w-[700px] pt-1">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden
                  className="h-[3px] w-7 rounded-full bg-[#0A3821]"
                />
                <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.2em] text-[#1B1C1C] sm:text-[13px]">
                  Model &amp; Engine Catalogue
                </span>
              </div>

              <h2 className="mt-2 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
                {modelName} Engines{" "}
                <span className="mt-1 block font-serif text-[32px] font-medium italic leading-[1.12] tracking-[-0.02em] text-[#0A3821] min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
                  by Badge and Variant
                </span>
              </h2>

              <span
                aria-hidden
                className="mt-2.5 block h-[3px] w-14 rounded-full bg-[#0A3821] sm:w-16"
              />

              <p className="mt-2.5 font-sans text-[15.5px] font-normal leading-[1.6] text-[#262927] sm:text-[16.5px]">
                {introText}
              </p>
            </div>
          </div>

          {filteredPrimary.length > 0 && (
            <div className={`${GLASS_CARD} mt-4 p-3 sm:mt-5 sm:p-4`}>
              <div
                className={`${GLASS_PILL} flex flex-col gap-2 rounded-[14px] px-3.5 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3`}
              >
                <div
                  className={`${ROUNDED_GREEN_BADGE} inline-flex w-fit -skew-x-[10deg] items-center px-4 py-1 text-[#F4F6F5]`}
                >
                  <h3 className="skew-x-[10deg] font-serif text-[19px] font-semibold italic leading-[1.2] sm:text-[21px]">
                    {primaryGroup.title}
                  </h3>
                </div>
                <span className="font-sans text-[15px] font-normal leading-[1.55] text-[#262927]">
                  {primaryGroup.subtitle}
                </span>
              </div>

              <div className="mt-2.5 space-y-2">
                {filteredPrimary.map((item) => (
                  <VariantRow key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section
        id="catalog-bottom-part"
        className="relative isolate overflow-x-clip pb-8 pt-2 text-[#1B1C1C] sm:pb-10 sm:pt-3"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 10%, #000 72%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 10%, #000 72%, transparent 100%)",
          }}
        >
          <img
            src={BOTTOM_BG_IMAGE}
            alt=""
            className="h-full w-full object-cover object-center opacity-75"
          />
        </div>

        <div className={`${WRAP} relative z-10 space-y-5 sm:space-y-6`}>
          <div className={`${GLASS_CARD} p-3.5 sm:p-4 lg:p-5`}>
            <div
              className={`${GLASS_PILL} flex flex-col justify-between gap-2.5 rounded-[14px] px-3.5 py-2 sm:gap-3 md:flex-row md:items-center`}
            >
              <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <div
                  className={`${ROUNDED_GREEN_BADGE} inline-flex w-fit -skew-x-[10deg] items-center px-4 py-1 text-[#F4F6F5] sm:py-1.5`}
                >
                  <h3 className="skew-x-[10deg] font-serif text-[19px] font-semibold italic leading-[1.2] sm:text-[21px]">
                    {secondaryGroup.title}
                  </h3>
                </div>
                <span className="font-sans text-[15px] font-normal leading-[1.55] text-[#262927]">
                  {secondaryGroup.subtitle}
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
                        className={`rounded-full px-3.5 py-1.5 font-sans text-[13px] font-medium leading-[1.35] transition-all sm:py-1 ${
                          active
                            ? "bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)] text-[#F4F6F5] shadow-[0_6px_14px_rgba(10,56,33,0.22)]"
                            : `${GLASS_PILL} text-[#1B1C1C] hover:bg-[#F4F6F5]/70`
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
              {filteredSecondary.length > 0 ? (
                filteredSecondary.map((item) => (
                  <VariantRow key={item.id} item={item} />
                ))
              ) : (
                <p
                  className={`${GLASS_ROW} px-4 py-4 text-center font-sans text-[15px] font-normal leading-[1.6] text-[#2F3330]`}
                >
                  No {modelName} variants match the selected filter.
                </p>
              )}
            </div>

            <div
              className={`${GLASS_ROW} mt-3 flex items-start gap-3 px-4 py-3 sm:items-center`}
            >
              <Info
                size={21}
                strokeWidth={2}
                className="mt-0.5 shrink-0 text-[#0A3821] sm:mt-0"
                aria-hidden
              />
              <p className="font-sans text-[14px] font-normal leading-[1.55] text-[#2B2F2D] sm:text-[14.5px]">
                <span className="font-serif text-[17px] font-semibold italic text-[#0A3821]">
                  Price note:{" "}
                </span>
                {priceNote}
              </p>
            </div>
          </div>

          <div className="pt-1 sm:pt-2">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden
                className="h-[3px] w-7 rounded-full bg-[#0A3821]"
              />
              <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.2em] text-[#0A3821] sm:text-[13px]">
                Technical Buying Advisory
              </span>
            </div>
            
<h3 className="mt-2.5 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
              {modelName} Engine Notes:{" "}
              <span className="mt-1 block font-serif text-[32px] font-medium italic leading-[1.12] tracking-[-0.02em] text-[#0A3821] min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
                What to Know Before You Order
              </span>
            </h3>
            <span
              aria-hidden
              className="mt-3 block h-[3px] w-14 rounded-full bg-[#0A3821] sm:w-16"
            />

            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:mt-5 sm:gap-4 md:grid-cols-2">
              {advisoryNotes.slice(0, 2).map((note, idx) => (
                <div
                  key={`${note.title}-${idx}`}
                  className={`${GLASS_ADVISORY} flex items-start gap-3.5 p-4 sm:items-center sm:gap-4 sm:p-5`}
                >
                  <AdvisoryGlyph kind={note.icon} />
                  <span
                    className="h-11 w-px shrink-0 bg-[#0A3821]/20 sm:h-12"
                    aria-hidden
                  />
                  <div className="min-w-0">
                    <h4 className="font-serif text-[21px] font-semibold leading-[1.25] text-[#1B1C1C] sm:text-[24px]">
                      {note.title}
                    </h4>
                    <p className="mt-1 font-sans text-[15px] font-normal leading-[1.55] text-[#2B2F2D] sm:text-[15.5px]">
                      {note.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:mt-4 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
              {advisoryNotes.slice(2, 5).map((note, idx) => (
                <div
                  key={`${note.title}-${idx}`}
                  className={`${GLASS_ADVISORY} flex items-start gap-3.5 p-4 sm:items-center sm:gap-4 sm:p-5 ${
                    idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <AdvisoryGlyph kind={note.icon} />
                  <span
                    className="h-11 w-px shrink-0 bg-[#0A3821]/20 sm:h-12"
                    aria-hidden
                  />
                  <div className="min-w-0">
                    <h4 className="font-serif text-[21px] font-semibold leading-[1.25] text-[#1B1C1C] sm:text-[24px]">
                      {note.title}
                    </h4>
                    <p className="mt-1 font-sans text-[15px] font-normal leading-[1.55] text-[#2B2F2D] sm:text-[15.5px]">
                      {note.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}