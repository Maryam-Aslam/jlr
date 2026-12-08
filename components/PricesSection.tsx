"use client";

import Image from "next/image";
import {
  CalendarDays,
  Car,
  Info,
  Layers,
  Settings,
  Wrench,
} from "lucide-react";

/* =========================================================
   CONFIGURATION
========================================================= */

const WRAP =
  "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

const BACKGROUND = "/images/sectionone.png";
const ENGINE_IMAGE = "/images/engine-new.png";

const HEX_CLIP =
  "polygon(18% 0%, 82% 0%, 100% 50%, 82% 100%, 18% 100%, 0% 50%)";

/* =========================================================
   TYPES & DATA
========================================================= */

export type PricesSectionRowItem = {
  app: string;
  sub?: string | null;
  years: string;
  rebuild: string;
  supply: string;
};

export type PricesSectionDynamicData = {
  modelName?: string;
  rebuildPrice?: string;
  rebuildWarranty?: string;
  supplyFitPrice?: string;
  supplyFitWarranty?: string;
  engineOnlyNote?: string;
  rows?: readonly PricesSectionRowItem[];
  registrationNote?: readonly string[];
  priceNote?: string;
  engineImageSrc?: string;
  engineImageAlt?: string;
};

const PRICE_NOTE =
  "All starting prices include VAT. Final quotation confirms the agreed scope, with any extra repairs authorised separately.";

const REGISTRATION_NOTE = [
  "Within the L663 range the price depends on the engine and is confirmed from your registration.",
  "Collection and return are quoted in advance.",
];

const SUMMARY = [
  {
    id: "rebuild" as const,
    title: "Engine Rebuild",
    icon: Settings,
    price: "£4,794 – £9,600",
    note: "12 months, unlimited mileage",
  },
  {
    id: "supply" as const,
    title: "Supply & Fit",
    icon: Layers,
    price: "£5,340 – £10,500",
    note: "12 months, subject to terms",
  },
  {
    id: "engine-only" as const,
    title: "Engine Only",
    icon: null,
    price: null,
    note: "Confirmed on your quotation",
  },
] as const;

const ROWS: readonly PricesSectionRowItem[] = [
  {
    app: "Defender L316 2.2 Puma",
    sub: null,
    years: "2012 – 2016",
    rebuild: "£4,794",
    supply: "£5,340",
  },
  {
    app: "Defender L663 Ingenium engines",
    sub: "(2.0 four-cylinder, 3.0 six-cylinder)",
    years: "2020 – 2026",
    rebuild: "£5,994 – £7,194",
    supply: "£6,660 – £7,980",
  },
  {
    app: "Defender L663 5.0 supercharged V8 (P525 / P425)",
    sub: null,
    years: "2021 – 2026",
    rebuild: "£8,394",
    supply: "£9,300",
  },
];

/* =========================================================
   ICONS & SECTION DIVIDERS
========================================================= */

function EngineIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 10.5v5M2 13h3" />
      <path d="M5 9h3.5V7.5H15V9h2.5l1.5 1.5h2V17h-2l-1.5 1.5H9L5 14.5V9z" />
      <path d="M9.5 7.5V5.5h4v2" />
    </svg>
  );
}

/**
 * Top blended silk divider: feathered on all vertical edges so it melts
 * into the previous section above and into the pricing backdrop below with no gap.
 */
function TopSilkDivider() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-10 w-full leading-none"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, #000 38%, #000 76%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, transparent 0%, #000 38%, #000 76%, transparent 100%)",
      }}
    >
      <svg
        viewBox="0 0 1440 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-[42px] w-full overflow-visible sm:h-[58px] lg:h-[74px]"
      >
        <defs>
          <linearGradient id="pricesTopSilkBlend" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0A3821" stopOpacity="0.24" />
            <stop offset="38%" stopColor="#174F31" stopOpacity="0.14" />
            <stop offset="85%" stopColor="#174F31" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft silk veil blending into the section background */}
        <path
          d="M0 36C260 12 560 60 860 40S1290 16 1440 24V100H0V36Z"
          fill="#F8F4F1"
          fillOpacity="0.72"
        />

        {/* Large soft silk crescent */}
        <path
          d="M0 46C260 16 560 66 860 44S1290 18 1440 26C1290 42 1100 80 800 84C480 88 200 74 0 46Z"
          fill="#FFFFFF"
          fillOpacity="0.46"
        />

        {/* Smaller overlapping crescent */}
        <path
          d="M0 62C320 90 640 74 960 54S1300 36 1440 40C1280 60 1040 92 700 94C380 96 140 84 0 62Z"
          fill="#FFFFFF"
          fillOpacity="0.32"
        />

        {/* Soft blended green ribbon */}
        <path
          d="M0 48C260 22 560 68 860 46S1100 32 1240 26V30S1050 38 860 54C560 76 260 28 0 54Z"
          fill="url(#pricesTopSilkBlend)"
        />
      </svg>
    </div>
  );
}

/**
 * Curved silk wave divider starting rich in British Racing Green on the right side
 * and tapering smoothly toward the left.
 */
function BottomSilkDivider() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-10 mt-8 w-full overflow-hidden leading-none sm:mt-10 lg:mt-12"
    >
      <svg
        viewBox="0 0 1440 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-[48px] w-full sm:h-[68px] lg:h-[86px]"
      >
        <defs>
          <linearGradient
            id="silkRightGreenMain"
            x1="100%"
            y1="0%"
            x2="0%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#072817" stopOpacity="1" />
            <stop offset="22%" stopColor="#0A3821" stopOpacity="0.96" />
            <stop offset="52%" stopColor="#174F31" stopOpacity="0.55" />
            <stop offset="82%" stopColor="#0A3821" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0A3821" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id="silkRightGreenSub"
            x1="100%"
            y1="0%"
            x2="0%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#0A3821" stopOpacity="0.42" />
            <stop offset="45%" stopColor="#174F31" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft translucent silk wave */}
        <path
          d="M1440 28C1160 64 840 16 500 48C260 70 110 48 0 38V110H1440V28Z"
          fill="#FFFFFF"
          fillOpacity="0.58"
        />

        {/* Secondary subtle silk layer */}
        <path
          d="M1440 42C1150 24 850 76 520 56C280 42 120 62 0 70V110H1440V42Z"
          fill="url(#silkRightGreenSub)"
        />

        {/* Main British Racing Green curved ribbon starting on the right */}
        <path
          d="M1440 18C1150 24 860 64 520 44C290 30 120 26 0 22V29C170 42 350 62 610 55C920 47 1185 31 1440 35V18Z"
          fill="url(#silkRightGreenMain)"
        />

        {/* Clean base surface */}
        <path
          d="M1440 66C1120 46 810 84 470 64C250 51 105 58 0 66V110H1440V66Z"
          fill="#F8F4F1"
        />
      </svg>
    </div>
  );
}

/* =========================================================
   HEXAGON ENGINE IMAGE
========================================================= */

function EngineHexagon({
  mobile = false,
  src = ENGINE_IMAGE,
  alt = "Land Rover Defender engine",
}: {
  mobile?: boolean;
  src?: string;
  alt?: string;
}) {
  return (
    <div
      className={
        mobile
          ? "relative mx-auto aspect-[1.12/1] w-full max-w-[320px] sm:max-w-[400px] lg:hidden"
          : "pointer-events-none absolute -right-3 -top-3 z-[1] hidden aspect-[1.12/1] w-[335px] lg:block xl:-right-1 xl:-top-4 xl:w-[425px]"
      }
    >
      {/* Offset British Racing Green architectural backing */}
      <div
        aria-hidden="true"
        className="absolute -bottom-3 -right-3 h-[88%] w-[88%] bg-gradient-to-br from-[#174F31] via-[#0A3821] to-[#072817] opacity-90"
        style={{ clipPath: HEX_CLIP }}
      />

      {/* Crisp white & alabaster outer architectural bezel */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-white via-[#F9F6F2] to-[#E6E0D8] p-[7px] shadow-[0_20px_42px_rgba(10,56,33,0.18)]"
        style={{ clipPath: HEX_CLIP }}
      >
        {/* Subtle green/silk inner border */}
        <div
          className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#174F31]/30 via-[#F8F4F1] to-[#0A3821]/35 p-[4px]"
          style={{ clipPath: HEX_CLIP }}
        >
          <div
            className="relative h-full w-full overflow-hidden bg-[#1B1C1C]/5"
            style={{ clipPath: HEX_CLIP }}
          >
            <Image
              key={src}
              src={src}
              alt={alt}
              fill
              priority
              sizes={
                mobile
                  ? "(min-width: 640px) 400px, 320px"
                  : "(min-width: 1280px) 425px, 335px"
              }
              className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />

            {/* Soft editorial vignette & highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0A3821]/12 via-transparent to-white/15"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   PRICE CELL
========================================================= */

const PRICE_CELL =
  "min-w-0 border-l border-[#E5E5E0] px-2.5 py-3 text-center align-middle font-serif font-medium tabular-nums text-[#0A3821] md:whitespace-nowrap md:text-[20px] lg:text-[24px] leading-[1.25] xl:px-3 xl:text-[32px] xl:leading-[1.15] " +
  "max-md:rounded-xl max-md:border max-md:border-[#E5E5E0] max-md:bg-white/85 max-md:px-2.5 max-md:py-3 max-md:text-left max-md:text-[16px] min-[375px]:max-md:text-[18px] max-md:leading-[1.2] " +
  "max-md:before:mb-1 max-md:before:block max-md:before:font-sans max-md:before:text-[12px] max-md:before:font-medium max-md:before:leading-[1.4] max-md:before:text-[#202122]/80 max-md:before:content-[attr(data-label)]";

/* =========================================================
   COMPONENT PROPS
========================================================= */

type PricesSectionProps = {
  data?: PricesSectionDynamicData;
  backgroundSrc?: string;
};

/* =========================================================
   MAIN SECTION
========================================================= */

export default function PricesSection({
  data,
  backgroundSrc = BACKGROUND,
}: PricesSectionProps) {
  const modelName = data?.modelName ?? "Land Rover Defender";
  const activeRows = data?.rows?.length ? data.rows : ROWS;
  const activeRegNote = data?.registrationNote?.length
    ? data.registrationNote
    : REGISTRATION_NOTE;
  const activePriceNote = data?.priceNote ?? PRICE_NOTE;
  const engineSrc = data?.engineImageSrc ?? ENGINE_IMAGE;
  const engineAlt = data?.engineImageAlt ?? `${modelName} engine`;

  const summaryItems = SUMMARY.map((item) => {
    if (item.id === "rebuild") {
      return {
        ...item,
        price: data?.rebuildPrice ?? item.price,
        note: data?.rebuildWarranty ?? item.note,
      };
    }
    if (item.id === "supply") {
      return {
        ...item,
        price: data?.supplyFitPrice ?? item.price,
        note: data?.supplyFitWarranty ?? item.note,
      };
    }
    return {
      ...item,
      note: data?.engineOnlyNote ?? item.note,
    };
  });

  return (
    <section
      id="prices"
      className="relative isolate -mt-[68px] overflow-hidden pb-0 pt-0 font-sans sm:-mt-[86px] lg:-mt-[106px]"
    >
      <TopSilkDivider />

      {/* =================================================
          BACKGROUND (/images/sectionone.png)
      ================================================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#F8F4F1]"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 90px)",
          maskImage: "linear-gradient(to bottom, transparent 0, #000 90px)",
        }}
      >
        <Image
          src={backgroundSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#F8F4F1]/75 via-[#F8F4F1]/20 to-transparent"
        />
      </div>

      {/* =================================================
          MAIN CONTENT
      ================================================= */}
      <div className={`${WRAP} relative z-10 -mt-3 pt-1 sm:-mt-5 sm:pt-2 lg:-mt-7 lg:pt-2`}>
        {/* ================================================
            HEADING + ENGINE + SUMMARY
        ================================================ */}
        <div className="relative grid min-w-0 gap-5 lg:block lg:min-h-[385px] xl:min-h-[405px]">
          {/* HEXAGON ENGINE — DESKTOP */}
          <EngineHexagon src={engineSrc} alt={engineAlt} />

          {/* LEFT CONTENT */}
          <div className="relative z-[2] min-w-0 lg:w-[76%] xl:w-[79%]">
            <h2 className="max-w-[950px] font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
              {modelName} Engine
              <span className="mt-1 block font-serif text-[32px] font-medium italic leading-[1.12] tracking-[-0.02em] text-[#0A3821] min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
                Rebuild and Supply &amp; Fit Prices
              </span>
            </h2>

            {/* ==========================================
                SERVICE SUMMARY CARDS
            ========================================== */}
            <ul className="mt-6 grid min-w-0 grid-cols-1 divide-y divide-[#E5E5E0] overflow-hidden rounded-[22px] border border-white/90 bg-white/80 shadow-[0_14px_38px_rgba(10,56,33,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl md:grid-cols-3 md:divide-x md:divide-y-0 lg:mt-7">
              {summaryItems.map((s) => (
                <li
                  key={s.title}
                  className="flex min-w-0 flex-col items-center justify-center px-4 py-4 text-center md:px-2.5 md:py-5 lg:px-3 lg:py-5 xl:px-4"
                >
                  <h4 className="flex items-center justify-center gap-2 font-serif text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#1B1C1C] md:text-[20px] lg:text-[22px] xl:gap-2.5 xl:text-[24px]">
                    <span className="grid h-8 w-8 shrink-0 place-items-center text-[#0A3821] xl:h-9 xl:w-9">
                      {s.icon ? (
                        <s.icon
                          size={24}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className="xl:h-[28px] xl:w-[28px]"
                        />
                      ) : (
                        <EngineIcon className="h-[26px] w-[26px] xl:h-[30px] xl:w-[30px]" />
                      )}
                    </span>

                    {s.title}
                  </h4>

                  {s.price ? (
                    <p className="mx-auto mt-3 inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#0A3821]/15 bg-[#F9F5F2] px-4 py-1.5 font-serif text-[24px] font-medium leading-[1.15] tabular-nums text-[#0A3821] shadow-[0_4px_14px_rgba(10,56,33,0.06)] md:px-3 md:text-[20px] lg:px-3.5 lg:text-[22px] xl:px-5 xl:text-[30px]">
                      {s.price}
                    </p>
                  ) : (
                    <a
                      href="#quote"
                      className="mx-auto mt-3 inline-flex min-h-[45px] items-center justify-center whitespace-nowrap rounded-full border-[1.5px] border-[#0A3821] bg-white/90 px-4 font-sans text-[14px] font-medium leading-[1.4] text-[#0A3821] transition-all duration-300 hover:bg-[#0A3821] hover:text-white md:px-3 md:text-[12.5px] lg:px-3.5 lg:text-[13px] xl:px-5 xl:text-[15px]"
                    >
                      Request Current Price
                    </a>
                  )}

                  <p className="mt-2.5 font-sans text-[14px] font-normal leading-[1.6] text-[#202122] md:text-[13px] xl:text-[14px]">
                    {s.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* HEXAGON ENGINE — MOBILE / TABLET */}
          <EngineHexagon mobile src={engineSrc} alt={engineAlt} />
        </div>

        {/* ================================================
            PRICING TABLE
        ================================================ */}
        <div className="relative z-10 mt-3 min-w-0 overflow-hidden rounded-[22px] border border-white/90 bg-white/90 shadow-[0_14px_38px_rgba(10,56,33,0.11)] backdrop-blur-xl sm:mt-4 lg:-mt-2">
          <table className="w-full border-collapse text-left max-md:block">
            <caption className="sr-only">
              {modelName} engine rebuild and supply and fit starting prices by
              application
            </caption>

            <thead className="max-md:sr-only">
              <tr className="bg-gradient-to-r from-[#174F31] via-[#0A3821] to-[#0E3F26] text-white">
                <th
                  scope="col"
                  className="w-[38%] px-4 py-4 font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.01em] md:px-6 lg:w-[41%] lg:px-8 lg:text-[15px]"
                >
                  <span className="flex items-center gap-3">
                    <Car
                      size={22}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="shrink-0 lg:h-6 lg:w-6"
                    />
                    Application
                  </span>
                </th>

                <th
                  scope="col"
                  className="w-[16%] border-l border-white/15 px-2 py-4 text-center font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.01em] lg:w-[14%] lg:text-[15px]"
                >
                  <span className="inline-flex items-center gap-1.5 lg:gap-2">
                    <CalendarDays
                      size={18}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="shrink-0 lg:h-5 lg:w-5"
                    />
                    Years
                  </span>
                </th>

                <th
                  scope="col"
                  className="w-[23%] border-l border-white/15 px-3 py-4 text-center font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.01em] lg:w-[22.5%] lg:text-[15px]"
                >
                  <span className="inline-flex items-center justify-center gap-1.5 lg:gap-2">
                    <Wrench
                      size={18}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="shrink-0 lg:h-5 lg:w-5"
                    />
                    Rebuild from
                  </span>
                </th>

                <th
                  scope="col"
                  className="w-[23%] border-l border-white/15 px-3 py-4 text-center font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.01em] lg:w-[22.5%] lg:text-[15px]"
                >
                  <span className="inline-flex items-center justify-center gap-1.5 lg:gap-2">
                    <Layers
                      size={18}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="shrink-0 lg:h-5 lg:w-5"
                    />
                    Supply &amp; Fit from
                  </span>
                </th>
              </tr>
            </thead>

            <tbody className="max-md:block">
              {activeRows.map((r, idx) => (
                <tr
                  key={`${r.app}-${r.years}-${idx}`}
                  className="border-t border-[#E5E5E0] first:border-t-0 max-md:grid max-md:min-w-0 max-md:grid-cols-2 max-md:gap-x-3 max-md:gap-y-2.5 max-md:p-4 max-md:[&:not(:first-child)]:border-t lg:h-[68px]"
                >
                  <th
                    scope="row"
                    className="min-w-0 px-4 py-3 align-middle md:px-6 md:py-3.5 lg:px-8 max-md:col-span-2 max-md:p-0"
                  >
                    <span className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[6px] h-3 w-2.5 shrink-0 bg-[#0A3821]"
                        style={{
                          clipPath: "polygon(0 0,100% 50%,0 100%)",
                        }}
                      />

                      <span className="min-w-0 font-sans text-[14px] font-normal leading-[1.6] tracking-[-0.01em] text-[#1B1C1C]">
                        {r.app}

                        {r.sub && (
                          <span className="mt-0.5 block font-sans text-[14px] font-normal leading-[1.6] tracking-normal text-[#202122]/80">
                            {r.sub}
                          </span>
                        )}
                      </span>
                    </span>
                  </th>

                  <td
                    data-label="Years"
                    className="min-w-0 border-l border-[#E5E5E0] px-2 py-3 text-center align-middle font-sans text-[14px] font-normal leading-[1.6] tabular-nums text-[#202122] md:whitespace-nowrap max-md:col-span-2 max-md:border-l-0 max-md:p-0 max-md:text-left max-md:before:mr-2 max-md:before:font-medium max-md:before:text-[#0A3821] max-md:before:content-[attr(data-label)_':']"
                  >
                    {r.years}
                  </td>

                  <td data-label="Rebuild from" className={PRICE_CELL}>
                    {r.rebuild}
                  </td>

                  <td data-label="Supply & Fit from" className={PRICE_CELL}>
                    {r.supply}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ================================================
            BOTTOM INFORMATION
        ================================================ */}
        <div className="relative z-10 mt-6 grid min-w-0 items-center gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-0">
          <div className="flex min-w-0 items-start gap-3 font-sans text-[13px] font-normal leading-[1.5] text-[#202122] sm:items-center sm:gap-4 lg:pr-6">
            <span
              aria-hidden="true"
              className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-[#0A3821] text-[#0A3821] sm:mt-0 sm:h-11 sm:w-11"
            >
              <Info size={22} strokeWidth={1.8} />
            </span>

            <p className="min-w-0 border-l border-[#0A3821]/25 pl-3 sm:pl-4">
              {activeRegNote.map((line, idx) => (
                <span key={`${line}-${idx}`} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>

          <div className="min-w-0 lg:border-l lg:border-[#0A3821]/20 lg:pl-6">
            <div className="flex flex-col gap-2.5 rounded-[18px] border border-white/90 bg-white/75 p-2.5 font-sans text-[13px] font-normal leading-[1.5] text-[#202122] shadow-[0_8px_22px_rgba(10,56,33,0.08)] backdrop-blur-md sm:flex-row sm:items-center sm:gap-4 sm:p-2 sm:pr-6 lg:p-1.5">
              <span className="inline-flex shrink-0 items-center justify-center self-start rounded-[14px] bg-gradient-to-b from-[#174F31] to-[#0A3821] px-6 py-2.5 font-serif text-[19px] font-medium italic leading-[1.25] text-white shadow-[0_8px_18px_rgba(10,56,33,0.22)] sm:self-auto">
                Price note:
              </span>

              <p>{activePriceNote}</p>
            </div>
          </div>
        </div>
      </div>

      <BottomSilkDivider />
    </section>
  );
}