"use client";

import Image from "next/image";
import {
  AlertTriangle,
  Calendar,
  Car,
  Info,
  Layers,
  Settings,
  ShieldCheck,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const WRAP =
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const HEX = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)";
const SLANT_BADGE = "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)";

function EngineGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M3 10v5M6 11h2V8h4V6h8v2h3v2h2V8h3v8h-3v-2h-2v3H10l-2-2v-2H6" />
      <path d="M12 6V4h6v2" />
    </svg>
  );
}

const SUMMARY_CARDS: {
  key: string;
  icon: LucideIcon | typeof EngineGlyph;
  title: string;
  badgeText: string;
  badgeType: "pill" | "outline";
  subtext: string;
}[] = [
  {
    key: "rebuild",
    icon: Settings,
    title: "Engine Rebuild",
    badgeText: "£4,794 – £9,600",
    badgeType: "pill",
    subtext: "12 months, unlimited mileage",
  },
  {
    key: "supply-fit",
    icon: Layers,
    title: "Supply & Fit",
    badgeText: "£5,340 – £10,500",
    badgeType: "pill",
    subtext: "12 months, subject to terms",
  },
  {
    key: "engine-only",
    icon: EngineGlyph,
    title: "Engine Only",
    badgeText: "Request Current Price",
    badgeType: "outline",
    subtext: "Confirmed on your quotation",
  },
];

const SCOPE: { icon: LucideIcon; label: string; text: string }[] = [
  {
    icon: ShieldCheck,
    label: "Covered",
    text: "Rebuild of your original engine, including removal and refitting for the specified application.",
  },
  {
    icon: Layers,
    label: "Priced separately",
    text: "Replacement crankshaft, turbo(s) and any other badly damaged component.",
  },
  {
    icon: Truck,
    label: "Also quoted separately",
    text: "Vehicle collection and return, and recovery from Europe.",
  },
  {
    icon: ShieldCheck,
    label: "Warranty",
    text: "12 months, unlimited mileage, subject to terms.",
  },
  {
    icon: AlertTriangle,
    label: "Honest limits",
    text: "We can’t promise every engine can be recovered, and we don’t promise every rebuild uses identical parts.",
  },
];

const APPLICATION_ROWS: {
  application: string;
  detail?: string;
  years: string;
  rebuildFrom: string;
  supplyFrom: string;
}[] = [
  {
    application: "Defender L316 2.2 Puma",
    years: "2012 – 2016",
    rebuildFrom: "£4,794",
    supplyFrom: "£5,340",
  },
  {
    application: "Defender L663 Ingenium engines",
    detail: "(2.0 four-cylinder, 3.0 six-cylinder)",
    years: "2020 – 2026",
    rebuildFrom: "£5,994 – £7,194",
    supplyFrom: "£6,660 – £7,980",
  },
  {
    application: "Defender L663 5.0 supercharged V8 (P525 / P425)",
    years: "2021 – 2026",
    rebuildFrom: "£8,394",
    supplyFrom: "£9,300",
  },
];

const PRICE_NOTE =
  "All starting prices include VAT. Final quotation confirms the agreed scope, with any extra repairs authorised separately.";

function HexMark({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span aria-hidden className="inline-block shrink-0">
      <span
        className="grid h-8 w-8 place-items-center bg-[#D8E2DC] p-[1px]"
        style={{ clipPath: HEX }}
      >
        <span
          className="grid h-full w-full place-items-center bg-[#0A3821] text-[#FAF7F2]"
          style={{ clipPath: HEX }}
        >
          <Icon size={15} strokeWidth={1.7} aria-hidden />
        </span>
      </span>
    </span>
  );
}

export default function RebuildScope() {
  return (
    <section
      id="rebuild-scope"
      className="relative isolate overflow-x-clip bg-[#FAF7F2] py-12 text-[#111915] sm:py-14 lg:py-16"
    >
      {/* Background image */}
      <Image
        src="/images/mybg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none -z-20 object-cover object-center opacity-75"
      />

      {/* Trimmed British Racing Green shape stopping at the yellow highlight line */}
      <svg
        aria-hidden
        viewBox="0 0 1440 430"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-[410px] w-full lg:block xl:h-[430px]"
      >
        <polygon points="940,0 1440,0 1440,430 1110,430" fill="#0A3821" />
      </svg>

      <div className={WRAP}>
        {/* =====================================================================
            TOP ROW: BRAND + HEADLINE + 3-COLUMN SUMMARY | UNBOXED SHOWCASE IMAGE
           ===================================================================== */}
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_440px] xl:grid-cols-[minmax(0,1fr)_510px] xl:gap-10">
          {/* Left column */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <span className="font-serif text-[26px] font-medium tracking-[0.04em] text-[#111915]">
                  JLR
                </span>
                <span className="h-6 w-px bg-[#0A3821]/40" aria-hidden />
                <span className="font-sans text-[10.5px] font-semibold uppercase leading-[1.25] tracking-[0.18em] text-[#111915]">
                  ENGINE
                  <span className="block">SPECIALISTS</span>
                </span>
              </div>
              <span
                aria-hidden
                className="hidden h-px max-w-[260px] flex-1 bg-[#0A3821]/30 sm:block"
              />
            </div>

            <h2 className="mt-4 font-serif text-[34px] font-normal leading-[1.06] tracking-[-0.02em] text-[#111915] sm:text-[44px] xl:text-[50px]">
              Land Rover Defender Engine
              <span className="mt-1 block font-serif text-[32px] italic font-medium leading-[1.1] text-[#0A3821] sm:text-[42px] xl:text-[46px]">
                Rebuild and Supply &amp; Fit Prices
              </span>
            </h2>

            <p className="mt-3 flex items-center gap-3 font-sans text-[13.5px] text-[#39453F] sm:text-[14px]">
              <span aria-hidden className="h-[2px] w-7 shrink-0 bg-[#0A3821]" />
              <span>Prices depend on the engine and the service you choose.</span>
            </p>

            {/* 3-Column Pricing Summary Strip */}
            <div className="mt-6 rounded-[18px] border border-[#E3DACB] bg-[#FCFBF8]/95 p-4 shadow-[0_10px_26px_rgba(10,56,33,0.07)] sm:p-5">
              <div className="grid min-w-0 grid-cols-1 divide-y divide-[#EAE3D5] md:grid-cols-3 md:divide-x md:divide-y-0">
                {SUMMARY_CARDS.map((card, index) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.key}
                      className={`flex min-w-0 flex-col items-center py-3 text-center md:px-4 md:py-1 ${
                        index === 0 ? "md:pl-0" : ""
                      } ${index === SUMMARY_CARDS.length - 1 ? "md:pr-0" : ""}`}
                    >
                      <div className="flex items-center gap-2 text-[#0A3821]">
                        <Icon
                          size={19}
                          strokeWidth={1.75}
                          className="h-5 w-5 shrink-0"
                          aria-hidden
                        />
                        <h3 className="font-sans text-[15px] font-bold text-[#111915]">
                          {card.title}
                        </h3>
                      </div>

                      {card.badgeType === "pill" ? (
                        <span className="mt-2.5 inline-flex items-center justify-center rounded-full bg-[#E1ECE6] px-4 py-1.5 font-sans text-[15px] font-bold tracking-[-0.01em] text-[#0A3821] sm:text-[16px]">
                          {card.badgeText}
                        </span>
                      ) : (
                        <span className="mt-2.5 inline-flex items-center justify-center rounded-full border border-[#0A3821]/45 bg-[#FAF7F2] px-4 py-1.5 font-serif text-[14.5px] italic font-semibold text-[#0A3821]">
                          {card.badgeText}
                        </span>
                      )}

                      <p className="mt-2 font-sans text-[11.5px] leading-snug text-[#4E5B54]">
                        {card.subtext}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column: Unboxed showcase image */}
          <div className="mx-auto flex w-full max-w-[440px] items-center justify-center xl:max-w-[510px]">
            <Image
              src="/images/hero-car.png"
              alt="Land Rover Defender featured showcase"
              width={900}
              height={640}
              priority
              sizes="(min-width: 1280px) 510px, 440px"
              className="h-auto w-full object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.22)]"
            />
          </div>
        </div>

        {/* =====================================================================
            SCOPE COVERAGE STRIP
           ===================================================================== */}
        <div className="mt-7 rounded-[18px] border border-[#E3DACB] bg-[#FCFBF8]/95 p-4 shadow-[0_10px_26px_rgba(10,56,33,0.06)] sm:p-5">
          <ul className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SCOPE.map((item) => (
              <li
                key={item.label}
                className="flex min-w-0 items-start gap-3 border-b border-[#EAE3D5] pb-3.5 last:border-b-0 sm:border-b-0 sm:pb-0"
              >
                <HexMark icon={item.icon} />
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-[13px] font-semibold text-[#0A3821]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 font-sans text-[12px] leading-[1.5] text-[#4E5B54]">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* =====================================================================
            APPLICATION PRICING TABLE
           ===================================================================== */}
        <div className="mt-7 overflow-x-auto rounded-[16px] border border-[#E3DACB] bg-[#FCFBF8]/95 shadow-[0_12px_28px_rgba(10,56,33,0.07)]">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="bg-[linear-gradient(90deg,#0A3821_0%,#145232_55%,#0A3821_100%)] text-white">
                <th
                  scope="col"
                  className="px-5 py-3.5 font-sans text-[13.5px] font-semibold tracking-[0.01em]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Car size={17} strokeWidth={1.8} aria-hidden />
                    <span>Application</span>
                  </span>
                </th>
                <th
                  scope="col"
                  className="px-4 py-3.5 text-center font-sans text-[13.5px] font-semibold tracking-[0.01em]"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <Calendar size={16} strokeWidth={1.8} aria-hidden />
                    <span>Years</span>
                  </span>
                </th>
                <th
                  scope="col"
                  className="px-4 py-3.5 text-center font-sans text-[13.5px] font-semibold tracking-[0.01em]"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <Wrench size={16} strokeWidth={1.8} aria-hidden />
                    <span>Rebuild from</span>
                  </span>
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 text-center font-sans text-[13.5px] font-semibold tracking-[0.01em]"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <Layers size={16} strokeWidth={1.8} aria-hidden />
                    <span>Supply &amp; Fit from</span>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE3D5]">
              {APPLICATION_ROWS.map((row) => (
                <tr key={row.application} className="bg-[#FCFBF8]/80">
                  <td className="px-5 py-3.5 font-sans text-[13.5px] leading-snug text-[#151E19] sm:text-[14px]">
                    <div className="flex items-start gap-2.5">
                      <span
                        aria-hidden
                        className="mt-1.5 h-0 w-0 shrink-0 border-y-[4.5px] border-l-[7px] border-y-transparent border-l-[#0A3821]"
                      />
                      <div>
                        <span className="font-semibold text-[#111915]">
                          {row.application}
                        </span>
                        {row.detail && (
                          <span className="block text-[12px] text-[#4E5B54]">
                            {row.detail}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-center font-sans text-[13.5px] font-medium text-[#2A352F]">
                    {row.years}
                  </td>
                  <td className="px-4 py-3.5 text-center font-sans text-[15px] font-bold text-[#0A3821] sm:text-[16px]">
                    {row.rebuildFrom}
                  </td>
                  <td className="px-5 py-3.5 text-center font-sans text-[15px] font-bold text-[#0A3821] sm:text-[16px]">
                    {row.supplyFrom}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* =====================================================================
            BOTTOM ROW: REGISTRATION & COLLECTION NOTE | PRICE NOTE PILL
           ===================================================================== */}
        <div className="mt-5 grid min-w-0 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-6">
          <div className="flex min-w-0 items-center gap-3.5">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-[#0A3821] text-[#0A3821]">
              <Info size={15} strokeWidth={2.2} aria-hidden />
            </span>
            <span aria-hidden className="h-9 w-px shrink-0 bg-[#0A3821]/25" />
            <p className="font-sans text-[12.5px] leading-[1.5] text-[#2F3B35]">
              Within the L663 range the price depends on the engine and is
              confirmed from your registration.
              <span className="block text-[#4E5B54]">
                Collection and return are quoted in advance.
              </span>
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-2.5 rounded-[28px] border border-[#E5DEC9] bg-[#FAF8F3]/95 p-1.5 pr-5 shadow-[0_6px_18px_rgba(10,56,33,0.06)] sm:flex-row sm:items-center sm:gap-4 sm:rounded-full">
            <span
              className="inline-flex shrink-0 items-center justify-center rounded-l-[22px] bg-[linear-gradient(135deg,#155E39_0%,#0A3821_100%)] px-6 py-2.5 font-serif text-[15.5px] italic font-medium text-[#FAF7F2] sm:rounded-l-full"
              style={{ clipPath: SLANT_BADGE }}
            >
              Price note:
            </span>
            <p className="max-w-[460px] px-2 font-sans text-[12px] leading-[1.45] text-[#23312A] sm:px-0">
              {PRICE_NOTE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}