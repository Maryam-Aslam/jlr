"use client";

import Image from "next/image";
import SectionDivider from "./SectionDivider";
import {
  ArrowUpRight,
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

const BACKGROUND = "/images/sectiontwoo.png";
const ENGINE_IMAGE = "/images/engine-new.png";

const HEX_CLIP =
  "polygon(18% 0%, 82% 0%, 100% 50%, 82% 100%, 18% 100%, 0% 50%)";

const SLANT_BADGE =
  "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)";

/* =========================================================
   DATA
========================================================= */

const PRICE_NOTE =
  "All starting prices include VAT. Final quotation confirms the agreed scope, with any extra repairs authorised separately.";

const REGISTRATION_NOTE = [
  "Within the L663 range the price depends on the engine and is confirmed from your registration.",
  "Collection and return are quoted in advance.",
];

const SUMMARY = [
  {
    title: "Engine Rebuild",
    icon: Settings,
    price: "£4,794 – £9,600",
    note: "12 months, unlimited mileage",
  },
  {
    title: "Supply & Fit",
    icon: Layers,
    price: "£5,340 – £10,500",
    note: "12 months, subject to terms",
  },
  {
    title: "Engine Only",
    icon: null,
    price: null,
    note: "Confirmed on your quotation",
  },
] as const;

const ROWS = [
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
] as const;

/* =========================================================
   ICONS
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


/* =========================================================
   HEXAGON ENGINE IMAGE
   Matches reference silk/alabaster & British racing green backing
========================================================= */

function EngineHexagon({
  mobile = false,
}: {
  mobile?: boolean;
}) {
  return (
    <div
      className={
        mobile
          ? "relative mx-auto aspect-[1.12/1] w-full max-w-[340px] sm:max-w-[420px] lg:hidden"
          : "absolute right-[-10px] top-[-8px] z-[1] hidden aspect-[1.12/1] w-[340px] xl:right-[-5px] xl:top-[-8px] xl:w-[440px] lg:block"
      }
    >
      {/* SOFT SILK & BRITISH RACING GREEN BACKING */}
      <div
        aria-hidden="true"
        className="
          absolute inset-[-12px]
          bg-gradient-to-br
          from-[#F8F4F1]
          via-[#E9E4E1]
          to-[#0A3821]
        "
        style={{
          clipPath: HEX_CLIP,
        }}
      />

      {/* CRISP LIGHT SILK / SILVER OUTER FRAME */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-br
          from-white
          via-[#F8F4F1]
          to-[#E0DCD6]
          p-[8px]
          shadow-[0_18px_40px_rgba(10,56,33,0.18)]
        "
        style={{
          clipPath: HEX_CLIP,
        }}
      >
        {/* SOFT ALABASTER & DEEP GREEN INNER FRAME */}
        <div
          className="
            relative h-full w-full
            overflow-hidden
            bg-gradient-to-br
            from-[#F8F4F1]
            via-[#E9E4E1]
            to-[#0A3821]
            p-[7px]
          "
          style={{
            clipPath: HEX_CLIP,
          }}
        >
          {/* ENGINE IMAGE */}
          <div
            className="relative h-full w-full overflow-hidden bg-[#F8F4F1]"
            style={{
              clipPath: HEX_CLIP,
            }}
          >
            <Image
              src={ENGINE_IMAGE}
              alt="Land Rover Defender engine"
              fill
              priority
              sizes={
                mobile
                  ? "(min-width: 640px) 460px, 100vw"
                  : "(min-width: 1280px) 440px, 390px"
              }
              className="
                object-cover
                object-center
                transition-transform
                duration-700
                hover:scale-[1.035]
              "
            />

            {/* SUBTLE SILK / SHADING OVERLAY */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0
                bg-gradient-to-tr
                from-[#0A3821]/10
                via-transparent
                to-[#FFFFFF]/15
              "
            />
          </div>
        </div>
      </div>

      {/* SOFT SHADOW */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-5 left-[18%]
          h-7 w-[64%]
          rounded-full
          bg-[#0A3821]/15
          blur-2xl
        "
      />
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
  backgroundSrc?: string;
};

/* =========================================================
   MAIN SECTION
========================================================= */

export default function PricesSection({
  backgroundSrc = BACKGROUND,
}: PricesSectionProps) {
  return (
    <section
      id="prices"
      className="
        relative isolate
        overflow-hidden
        bg-[#F8F4F1]
        font-sans
        pb-14 pt-8
        sm:pb-16 sm:pt-12
        lg:pb-24 lg:pt-12
      "
    >
      {/* =================================================
          BACKGROUND
      ================================================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <Image
          src={backgroundSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* =================================================
          MAIN CONTENT
      ================================================= */}
      <div className={`${WRAP} relative z-10`}>
        {/* ================================================
            HEADING + ENGINE + SUMMARY
        ================================================ */}
        <div
          className="
            relative
            grid min-w-0
            gap-5
            lg:min-h-[425px]
            lg:block
            xl:min-h-[445px]
          "
        >
          {/* HEXAGON ENGINE — DESKTOP */}
          <EngineHexagon />

          {/* LEFT CONTENT */}
          <div
            className="
              relative z-[2]
              min-w-0
              lg:w-[76%]
              xl:w-[79%]
            "
          >


            {/* MAIN HEADING (H2 section heading: 44px on 1440px, weight 500, line-height 1.15) */}
            <h2
              className="
                mt-5
                max-w-[950px]
                font-serif
                text-[30px]
                font-medium
                leading-[1.15]
                tracking-[-0.025em]
                text-[#1B1C1C]
                min-[375px]:text-[32px]
                sm:text-[38px]
                lg:mt-6
                xl:text-[44px]
              "
            >
              Land Rover Defender Engine
              <span
                className="
                  mt-0.5 block
                  font-serif
                  text-[30px]
                  font-medium
                  italic
                  leading-[1.15]
                  tracking-[-0.025em]
                  text-[#0A3821]
                  min-[375px]:text-[32px]
                  sm:text-[38px]
                  xl:text-[44px]
                "
              >
                Rebuild and Supply &amp; Fit Prices
              </span>
            </h2>

            {/* SUBTITLE (Introductory paragraph: 17px, weight 400, line-height 1.60) */}
            <div className="mt-4 flex items-center gap-4">
              <span className="h-[3px] w-12 shrink-0 bg-[#0A3821] sm:w-16" />

              <p className="font-sans text-[15px] font-normal leading-[1.6] tracking-[-0.01em] text-[#202122] sm:text-[17px]">
                Prices depend on the engine and the service you choose.
              </p>
            </div>

            {/* ==========================================
                SERVICE SUMMARY CARDS
            ========================================== */}
            <ul
              className="
                mt-7
                grid min-w-0
                grid-cols-1
                divide-y divide-[#E5E5E0]
                overflow-hidden
                rounded-[22px]
                border border-white/90
                bg-white/80
                shadow-[0_14px_38px_rgba(10,56,33,0.08),inset_0_1px_0_rgba(255,255,255,0.95)]
                backdrop-blur-xl
                md:grid-cols-3
                md:divide-x md:divide-y-0
                lg:mt-8
              "
            >
              {SUMMARY.map((s) => (
                <li
                  key={s.title}
                  className="
                    flex min-w-0
                    flex-col
                    items-center
                    justify-center
                    px-4 py-4
                    text-center
                    md:px-2.5 md:py-5
                    lg:px-3 lg:py-6
                    xl:px-4
                  "
                >
                  {/* Card heading (H4: 24px, weight 500, line-height 1.25) */}
                  <h4
                    className="
                      flex items-center justify-center gap-2
                      font-serif
                      text-[20px]
                      font-medium
                      leading-[1.25]
                      tracking-[-0.015em]
                      text-[#1B1C1C]
                      md:text-[20px]
                      lg:text-[22px]
                      xl:gap-2.5
                      xl:text-[24px]
                    "
                  >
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
                    /* Pricing figure (Cormorant Garamond: 32px, weight 500, line-height 1.15) */
                    <p
                      className="
                        mx-auto mt-3
                        inline-flex
                        items-center justify-center
                        whitespace-nowrap
                        rounded-full
                        border border-[#0A3821]/15
                        bg-[#F9F5F2]
                        px-4 py-1.5
                        font-serif
                        text-[24px]
                        font-medium
                        leading-[1.15]
                        tabular-nums
                        text-[#0A3821]
                        shadow-[0_4px_14px_rgba(10,56,33,0.06)]
                        md:px-3 md:text-[20px]
                        lg:px-3.5 lg:text-[22px]
                        xl:px-5 xl:text-[30px]
                      "
                    >
                      {s.price}
                    </p>
                  ) : (
                    /* CTA button (Montserrat: 15px, weight 500, line-height 1.40) */
                    <a
                      href="#quote"
                      className="
                        mx-auto mt-3
                        inline-flex min-h-[45px]
                        items-center justify-center gap-1.5
                        whitespace-nowrap
                        rounded-full
                        border-[1.5px] border-[#0A3821]
                        bg-white/90
                        px-4
                        font-sans
                        text-[14px]
                        font-medium
                        leading-[1.4]
                        text-[#0A3821]
                        transition-all duration-300
                        hover:bg-[#0A3821]
                        hover:text-white
                        md:px-3 md:text-[12.5px]
                        lg:px-3.5 lg:text-[13px]
                        xl:px-5 xl:text-[15px]
                      "
                    >
                      Request Current Price
                      <ArrowUpRight size={15} strokeWidth={2} className="shrink-0" />
                    </a>
                  )}

                  {/* Card description (Montserrat: 14px, weight 400, line-height 1.60) */}
                  <p className="mt-2.5 font-sans text-[14px] font-normal leading-[1.6] text-[#202122] md:text-[13px] xl:text-[14px]">
                    {s.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* HEXAGON ENGINE — MOBILE / TABLET */}
          <EngineHexagon mobile />
        </div>

        {/* ================================================
            PRICING TABLE
        ================================================ */}
        <div
          className="
            relative z-10
            mt-6
            min-w-0
            overflow-hidden
            rounded-[22px]
            border border-white/90
            bg-white/90
            shadow-[0_14px_38px_rgba(10,56,33,0.11)]
            backdrop-blur-xl
            lg:mt-5
          "
        >
          <table className="w-full border-collapse text-left max-md:block">
            <caption className="sr-only">
              Land Rover Defender engine rebuild and supply and fit starting
              prices by application
            </caption>

            {/* Table headings (Montserrat: 15px, weight 500, line-height 1.40) */}
            <thead className="max-md:sr-only">
              <tr className="bg-gradient-to-r from-[#174F31] via-[#0A3821] to-[#0E3F26] text-white">
                <th
                  scope="col"
                  className="w-[38%] px-4 py-4 font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.01em] md:px-6 lg:w-[41%] lg:px-8 lg:text-[15px]"
                >
                  <span className="flex items-center gap-3">
                    <Car size={22} strokeWidth={1.8} className="shrink-0 lg:h-6 lg:w-6" />
                    Application
                  </span>
                </th>

                <th
                  scope="col"
                  className="w-[16%] border-l border-white/15 px-2 py-4 text-center font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.01em] lg:w-[14%] lg:text-[15px]"
                >
                  <span className="inline-flex items-center gap-1.5 lg:gap-2">
                    <CalendarDays size={18} strokeWidth={1.8} className="shrink-0 lg:h-5 lg:w-5" />
                    Years
                  </span>
                </th>

                <th
                  scope="col"
                  className="w-[23%] border-l border-white/15 px-3 py-4 text-center font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.01em] lg:w-[22.5%] lg:text-[15px]"
                >
                  <span className="inline-flex items-center justify-center gap-1.5 lg:gap-2">
                    <Wrench size={18} strokeWidth={1.8} className="shrink-0 lg:h-5 lg:w-5" />
                    Rebuild from
                  </span>
                </th>

                <th
                  scope="col"
                  className="w-[23%] border-l border-white/15 px-3 py-4 text-center font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.01em] lg:w-[22.5%] lg:text-[15px]"
                >
                  <span className="inline-flex items-center justify-center gap-1.5 lg:gap-2">
                    <Layers size={18} strokeWidth={1.8} className="shrink-0 lg:h-5 lg:w-5" />
                    Supply &amp; Fit from
                  </span>
                </th>
              </tr>
            </thead>

            {/* Table content (Montserrat: 14px, weight 400, line-height 1.60) */}
            <tbody className="max-md:block">
              {ROWS.map((r) => (
                <tr
                  key={r.app}
                  className="
                    border-t border-[#E5E5E0]
                    first:border-t-0
                    max-md:grid
                    max-md:min-w-0
                    max-md:grid-cols-2
                    max-md:gap-x-3
                    max-md:gap-y-2.5
                    max-md:p-4
                    max-md:[&:not(:first-child)]:border-t
                    lg:h-[68px]
                  "
                >
                  <th
                    scope="row"
                    className="
                      min-w-0
                      px-4 py-3
                      align-middle
                      md:px-6 md:py-3.5
                      lg:px-8
                      max-md:col-span-2
                      max-md:p-0
                    "
                  >
                    <span className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[6px] h-3 w-2.5 shrink-0 bg-[#0A3821]"
                        style={{
                          clipPath: "polygon(0 0,100% 50%,0 100%)",
                        }}
                      />

                      <span
                        className="
                          min-w-0
                          font-sans
                          text-[14px]
                          font-normal
                          leading-[1.6]
                          tracking-[-0.01em]
                          text-[#1B1C1C]
                        "
                      >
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
                    className="
                      min-w-0
                      border-l border-[#E5E5E0]
                      px-2 py-3
                      text-center align-middle
                      font-sans text-[14px]
                      font-normal
                      leading-[1.6]
                      tabular-nums text-[#202122]
                      md:whitespace-nowrap
                      max-md:col-span-2
                      max-md:border-l-0
                      max-md:p-0
                      max-md:text-left
                      max-md:before:mr-2
                      max-md:before:font-medium
                      max-md:before:text-[#0A3821]
                      max-md:before:content-[attr(data-label)_':']
                    "
                  >
                    {r.years}
                  </td>

                  <td
                    data-label="Rebuild from"
                    className={PRICE_CELL}
                  >
                    {r.rebuild}
                  </td>

                  <td
                    data-label="Supply & Fit from"
                    className={PRICE_CELL}
                  >
                    {r.supply}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ================================================
            BOTTOM INFORMATION (Notes and disclaimers: 13px, weight 400, line-height 1.50)
        ================================================ */}
        <div
          className="
            relative z-10
            mt-6
            grid min-w-0
            items-center
            gap-4
            lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]
            lg:gap-0
          "
        >
          {/* REGISTRATION NOTE */}
          <div
            className="
              flex min-w-0
              items-start
              gap-3
              font-sans
              text-[13px]
              font-normal
              leading-[1.5]
              text-[#202122]
              sm:items-center sm:gap-4
              lg:pr-6
            "
          >
            <span
              aria-hidden="true"
              className="
                mt-0.5
                grid h-10 w-10
                shrink-0 place-items-center
                rounded-full
                border-2 border-[#0A3821]
                text-[#0A3821]
                sm:mt-0 sm:h-11 sm:w-11
              "
            >
              <Info size={22} strokeWidth={1.8} />
            </span>

            <p className="min-w-0 border-l border-[#0A3821]/25 pl-3 sm:pl-4">
              {REGISTRATION_NOTE.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* PRICE NOTE */}
          <div className="min-w-0 lg:border-l lg:border-[#0A3821]/20 lg:pl-6">
            <div
              className="
                flex flex-col
                gap-2.5
                rounded-[20px]
                border border-white/90
                bg-white/75
                p-2.5
                font-sans
                text-[13px]
                font-normal
                leading-[1.5]
                text-[#202122]
                shadow-[0_8px_22px_rgba(10,56,33,0.08)]
                backdrop-blur-md
                sm:flex-row
                sm:items-center
                sm:gap-4
                sm:rounded-[28px]
                sm:p-2
                sm:pr-6
                lg:rounded-full
                lg:p-1.5
              "
            >
              <span
                className="
                  inline-flex shrink-0
                  items-center justify-center
                  self-start
                  bg-gradient-to-b
                  from-[#174F31]
                  to-[#0A3821]
                  px-7 py-2.5
                  font-serif
                  text-[19px]
                  font-medium
                  italic
                  leading-[1.25]
                  text-white
                  shadow-[0_6px_14px_rgba(10,56,33,0.2)]
                  sm:self-auto
                "
                style={{
                  clipPath: SLANT_BADGE,
                }}
              >
                Price note:
              </span>

              <p>{PRICE_NOTE}</p>
            </div>
          </div>
        </div>
      </div>
      <SectionDivider position="bottom" />
    </section>
  );
}
