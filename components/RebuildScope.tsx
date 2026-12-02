"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertTriangle,
  FileText,
  Layers,
  Scale,
  Settings,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

const WRAP =
  "mx-auto w-full max-w-[1500px] px-3.5 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const HEX = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)";
const SLANT_BADGE = "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)";
const GREEN_GRADIENT = "bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)]";

/**
 * Left overlap of each scope row (desktop only) so every row tucks over the hexagon's slanted
 * right edge: outer rows reach further left, the middle row (hexagon's widest point) the least.
 */
const ROW_OVERLAP = [
  "lg:-ml-[64px] xl:-ml-[92px]",
  "lg:-ml-[34px] xl:-ml-[48px]",
  "lg:-ml-[18px] xl:-ml-[26px]",
  "lg:-ml-[26px] xl:-ml-[38px]",
  "lg:-ml-[54px] xl:-ml-[76px]",
] as const;

const REBUILD_SCOPE: { icon: LucideIcon; label: string; text: string }[] = [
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

const SUPPLY_FIT: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Settings,
    title: "Included",
    text: "The correct engine matched to your registration, supplied and fitted at our workshop.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty",
    text: "12 months unlimited mileage, subject to written terms and the first service.",
  },
  {
    icon: FileText,
    title: "Paperwork",
    text: "The V5C must be updated with the new engine number (a receipt is needed). The VIN does not change.",
  },
  {
    icon: Scale,
    title: "Risk to weigh",
    text: "A donor engine has a history you can’t see, and variants differ in outputs, turbos and ancillaries.",
  },
];

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

/** "JLR | ENGINE SPECIALISTS" lockup with a fading rule, as in the reference. */
function BrandLockup() {
  return (
    <div className="mb-4 flex items-center gap-3.5 sm:mb-6 lg:mb-8">
      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
        <span className="font-serif text-[24px] font-bold leading-none tracking-tight text-[#111915] sm:text-[28px]">
          JLR
        </span>
        <span aria-hidden className="h-6 w-px bg-[#111915]/30 sm:h-7" />
        <span className="font-sans text-[9px] font-semibold uppercase leading-[1.3] tracking-[0.2em] text-[#2F3B35] sm:text-[10px]">
          Engine
          <br />
          Specialists
        </span>
      </div>
      <span
        aria-hidden
        className="h-px max-w-[220px] flex-1 bg-gradient-to-r from-[#111915]/60 to-transparent"
      />
    </div>
  );
}

/** Bold green hexagon badge used in the scope rows. */
function HexIconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      aria-hidden
      className="grid h-10 w-10 shrink-0 place-items-center bg-[linear-gradient(145deg,#196940,#0A3821)] text-[#FAF7F2] shadow-[0_6px_14px_rgba(10,56,33,0.25)] sm:h-[52px] sm:w-[52px]"
      style={{ clipPath: HEX }}
    >
      <Icon
        size={19}
        strokeWidth={2}
        className="sm:h-[24px] sm:w-[24px]"
        aria-hidden
      />
    </span>
  );
}

function RoundedEngineHexShowcase() {
  return (
    <div className="relative mx-auto flex aspect-[1.06/1] w-full max-w-[280px] items-center justify-center overflow-hidden min-[400px]:max-w-[330px] sm:max-w-[430px] sm:overflow-visible xl:max-w-[460px]">
      <svg
        viewBox="0 0 440 410"
        className="h-full w-full overflow-visible drop-shadow-[0_18px_30px_rgba(10,56,33,0.22)] sm:drop-shadow-[0_20px_34px_rgba(10,56,33,0.22)]"
        role="img"
        aria-label="Land Rover Defender engine rebuild showcase"
      >
        <defs>
          <path
            id="rounded-hex-shape"
            d="M132 14 L308 14 Q329 14 340 32 L416 182 Q426 205 416 228 L340 378 Q329 396 308 396 L132 396 Q111 396 100 378 L24 228 Q14 205 24 182 L100 32 Q111 14 132 14 Z"
          />
          <clipPath id="rounded-hex-clip">
            <use href="#rounded-hex-shape" />
          </clipPath>
          <linearGradient id="emerald-ribbon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1D8E54" />
            <stop offset="55%" stopColor="#0C4A2B" />
            <stop offset="100%" stopColor="#052314" />
          </linearGradient>
        </defs>

        {/* Slim layered green accent ribbons along the left-hand facets */}
        <path
          d="M112 8 L130 4 L44 176 Q36 205 46 234 L106 378 L88 372 L24 226 Q14 202 25 174 Z"
          fill="#07331D"
          opacity="0.88"
        />
        <path
          d="M92 22 L114 12 L28 180 Q20 205 30 230 L88 366 L70 360 L12 224 Q2 198 14 172 Z"
          fill="url(#emerald-ribbon)"
        />

        <g clipPath="url(#rounded-hex-clip)">
          <image
            href="/images/sec-four-engine.png"
            x="0"
            y="0"
            width="440"
            height="410"
            preserveAspectRatio="xMidYMid slice"
          />
          <use
            href="#rounded-hex-shape"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="12"
          />
        </g>

        <use
          href="#rounded-hex-shape"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.5"
        />
      </svg>
    </div>
  );
}

export default function RebuildScope() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const qa = (selector: string) =>
        Array.from(el.querySelectorAll<HTMLElement>(selector));

      qa("[data-fade-up]").forEach((item) => {
        gsap.fromTo(
          item,
          { y: 18, opacity: 0.55 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 94%",
              end: "top 72%",
              scrub: 0.45,
            },
          }
        );
      });

      qa("[data-scope-row]").forEach((row) => {
        gsap.fromTo(
          row,
          { x: 14, opacity: 0.65 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 95%",
              end: "top 76%",
              scrub: 0.4,
            },
          }
        );
      });

      qa("[data-supply-col]").forEach((col, index) => {
        gsap.fromTo(
          col,
          { y: 14 + index * 2, opacity: 0.65 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: col,
              start: "top 95%",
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
      id="rebuild-scope"
      ref={rootRef}
      className="relative isolate overflow-x-clip bg-[#FAF7F2] pb-8 pt-8 text-[#111915] sm:pb-10 sm:pt-11 lg:pb-12 lg:pt-12"
    >
      {/* Background image sectionbg.png */}
      <Image
        src="/images/sectionbg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover object-center"
      />

      {/* Decorative green slanted shapes from the reference (desktop only) */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-[34%] top-0 -z-[5] hidden h-[150px] w-[190px] lg:block xl:left-[35%] xl:h-[170px] xl:w-[220px] ${GREEN_GRADIENT}`}
        style={{ clipPath: "polygon(42% 0,100% 0,58% 100%,0 100%)" }}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute bottom-0 left-0 -z-[5] hidden h-[110px] w-[90px] lg:block ${GREEN_GRADIENT}`}
        style={{ clipPath: "polygon(0 30%,100% 0,45% 100%,0 100%)" }}
      />

      <div className={`${WRAP} relative z-10`}>
        {/* =====================================================================
            TOP BAND: BRAND + HEADER | ROUNDED HEX + RIBBON | SCOPE ROWS
           ===================================================================== */}
        <div className="grid min-w-0 items-center gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-2 xl:gap-3">
          {/* Left: brand lockup + Rebuild Cost title */}
          <div data-fade-up className="min-w-0 lg:pr-4">
            <BrandLockup />

            <h2 className="font-serif text-[27px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#111915] min-[380px]:text-[30px] sm:text-[40px] xl:text-[46px]">
              Land Rover Defender
              <span className="block">Engine Rebuild Cost</span>
              <span className="mt-1.5 block font-serif text-[23px] italic font-extrabold leading-[1.14] text-[#0A5A33] min-[380px]:text-[26px] sm:mt-2 sm:text-[30px] sm:leading-[1.15] xl:text-[34px]">
                What the Starting Price Covers
              </span>
            </h2>

            <span
              aria-hidden
              className="mt-3.5 block h-[2.5px] w-[68px] bg-[#0A3821] sm:mt-5 sm:w-[76px]"
            />
          </div>

          {/* Center: Rounded Hexagonal Frame with Slim Green Ribbons (sits below the rows) */}
          <div
            data-fade-up
            className="relative z-0 flex w-full items-center justify-center"
          >
            <RoundedEngineHexShowcase />
          </div>

          {/* Right: 5 glass scope rows that overlap the hexagon's right edge */}
          <ul className="relative z-10 flex min-w-0 flex-col gap-2 sm:gap-2.5">
            {REBUILD_SCOPE.map((item, i) => (
              <li
                key={item.label}
                data-scope-row
                className={`grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-2.5 rounded-[20px] border border-white/80 bg-white/75 px-3 py-2.5 text-[#111915] shadow-[0_8px_24px_rgba(10,56,33,0.10),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl backdrop-saturate-150 sm:grid-cols-[auto_minmax(0,150px)_1px_minmax(0,1fr)] sm:items-center sm:gap-3.5 sm:rounded-[999px] sm:bg-white/55 sm:py-2 sm:pl-2.5 sm:pr-5 ${ROW_OVERLAP[i]}`}
              >
                <HexIconBadge icon={item.icon} />
                <div className="min-w-0 sm:contents">
                  <span className="block font-sans text-[13.5px] font-bold leading-snug text-[#0A3821] sm:text-[14.5px] sm:leading-tight">
                    {item.label}
                  </span>
                  <span
                    aria-hidden
                    className="hidden h-9 w-px bg-[#0A3821]/25 sm:block"
                  />
                  <p className="mt-0.5 font-sans text-[12px] leading-[1.45] text-[#1B2822] sm:mt-0 sm:text-[13px] sm:leading-[1.4]">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Thin divider line with a small slanted green mark */}
        <div className="my-5 sm:my-6 lg:my-7" aria-hidden>
          <div className="flex items-center">
            <span className="h-px flex-1 bg-[#111915]/25" />
            <span
              className={`h-[3px] w-14 shrink-0 ${GREEN_GRADIENT}`}
              style={{ clipPath: SLANT_BADGE }}
            />
            <span className="h-px flex-1 bg-[#111915]/20" />
          </div>
        </div>

        {/* =====================================================================
            BOTTOM BAND: twobg.png BACKDROP + CAR LEFT | HEADING + PRICE + 4 COLS
           ===================================================================== */}
        <div className="relative overflow-hidden rounded-[26px] border border-white/85 bg-[#F5F6F4]/90 p-4 shadow-[0_12px_30px_rgba(10,56,33,0.08)] sm:p-6 lg:p-7">
          {/* Background image twobg.png across the second band */}
          <Image
            src="/images/twobg.png"
            alt=""
            fill
            sizes="(min-width: 1500px) 1380px, 95vw"
            className="pointer-events-none -z-10 object-cover object-left"
          />
          {/* Subtle light wash so text and 4 columns stay sharp over twobg.png's cream waves */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-[5] bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_0%,rgba(248,250,249,0.72)_38%,rgba(248,250,249,0.88)_100%)]"
          />

          <div className="grid min-w-0 items-center gap-5 sm:gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.48fr)] xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] xl:gap-6">
            {/* Left: Defender car with slanted green edge ribbon */}
            <div
              data-fade-up
              className="relative flex w-full items-center justify-center lg:min-h-[320px]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-5 top-[2%] hidden h-[96%] w-[34px] bg-white/80 lg:block"
                style={{ clipPath: "polygon(36% 0,100% 0,64% 100%,0 100%)" }}
              />
              <span
                aria-hidden
                className={`pointer-events-none absolute -right-1 top-[4%] hidden h-[92%] w-[24px] lg:block ${GREEN_GRADIENT}`}
                style={{ clipPath: "polygon(36% 0,100% 0,64% 100%,0 100%)" }}
              />
              <div className="relative w-full max-w-[360px] sm:max-w-none lg:-ml-8 xl:-ml-[48px]">
                <Image
                  src="/images/newc.png"
                  alt="Land Rover Defender replacement engine application"
                  width={900}
                  height={640}
                  sizes="(min-width: 1280px) 540px, (min-width: 1024px) 460px, 95vw"
                  className="h-auto w-full object-contain drop-shadow-[0_14px_22px_rgba(10,56,33,0.16)]"
                />
              </div>
            </div>

            {/* Right: heading + price on one row, then the 4 columns */}
            <div className="min-w-0">
              <div className="grid min-w-0 items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
                <div data-fade-up>
                  <h3 className="font-serif text-[25px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#111915] min-[380px]:text-[28px] sm:text-[34px] xl:text-[40px]">
                    Land Rover Defender
                    <span className="block">Replacement Engine</span>
                    <span className="mt-1 flex flex-wrap items-center gap-2.5 font-serif text-[22px] italic font-extrabold leading-[1.14] text-[#0A5A33] min-[380px]:text-[25px] sm:gap-3 sm:text-[30px] sm:leading-[1.15] xl:text-[36px]">
                      <span>Supply &amp; Fit Cost</span>
                      <span
                        aria-hidden
                        className="h-[2.5px] w-12 bg-[#0A3821] sm:w-20"
                      />
                    </span>
                  </h3>
                </div>

                {/* Layered slanted price lockup */}
                <div
                  data-fade-up
                  className="flex flex-col items-center text-center sm:items-end sm:pr-1"
                >
                  <div className="relative flex flex-col items-center bg-transparent px-3 pb-2 pt-2 sm:px-4">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 top-2 -z-10 rounded-[26px] bg-white/90 shadow-[0_10px_24px_rgba(10,56,33,0.08)] ring-1 ring-[#111915]/10"
                      style={{
                        clipPath:
                          "polygon(18px 0,100% 0,calc(100% - 14px) 100%,0 100%)",
                      }}
                    />
                    <span
                      className={`inline-flex items-center justify-center self-start px-6 py-1 font-serif text-[15px] italic font-semibold text-[#FAF7F2] shadow-sm sm:-ml-8 sm:px-7 sm:py-1.5 sm:text-[18px] ${GREEN_GRADIENT}`}
                      style={{ clipPath: SLANT_BADGE }}
                    >
                      Price:
                    </span>
                    <div
                      className={`-mt-0.5 inline-flex items-center justify-center px-6 py-2 font-sans text-[21px] font-bold tracking-[-0.01em] text-white shadow-[0_12px_24px_rgba(10,56,33,0.28)] sm:px-9 sm:py-3 sm:text-[26px] xl:text-[30px] ${GREEN_GRADIENT}`}
                      style={{ clipPath: SLANT_BADGE }}
                    >
                      £5,340 – £9,300
                    </div>
                    <p className="mt-1 font-sans text-[11.5px] font-medium text-[#39453F] sm:mt-1.5 sm:text-[12px]">
                      (depending on the engine)
                    </p>
                  </div>
                </div>
              </div>

              {/* 4-column strip matching the reference container */}
              <ul className="mt-4 grid min-w-0 grid-cols-2 gap-2.5 rounded-[22px] border border-white/90 bg-white/75 p-3 shadow-[0_8px_22px_rgba(10,56,33,0.06)] backdrop-blur-md sm:mt-6 sm:gap-0 sm:divide-x sm:divide-[#0A3821]/15 sm:px-4 sm:py-4 xl:grid-cols-4">
                {SUPPLY_FIT.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.title}
                      data-supply-col
                      className={`flex min-w-0 flex-col items-center rounded-[18px] bg-white/80 p-3 text-center sm:rounded-none sm:bg-transparent sm:px-3.5 sm:py-1 ${
                        idx === 0 ? "sm:pl-0" : ""
                      } ${idx === SUPPLY_FIT.length - 1 ? "sm:pr-0" : ""}`}
                    >
                      <span
                        aria-hidden
                        className="grid h-11 w-11 place-items-center bg-white text-[#0A5A33] drop-shadow-[0_6px_12px_rgba(10,56,33,0.16)] sm:h-14 sm:w-14"
                        style={{ clipPath: HEX }}
                      >
                        <Icon
                          size={20}
                          strokeWidth={1.8}
                          className="sm:h-[26px] sm:w-[26px]"
                          aria-hidden
                        />
                      </span>
                      <h4 className="mt-2 font-sans text-[13.5px] font-bold text-[#0A5A33] sm:mt-2.5 sm:text-[16px]">
                        {item.title}
                      </h4>
                      <p className="mt-1 font-sans text-[11.5px] leading-[1.42] text-[#23312A] sm:mt-1.5 sm:text-[13px] sm:leading-[1.45]">
                        {item.text}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* =====================================================================
            BOTTOM ROW: PRICE NOTE PILL
           ===================================================================== */}
        <div
          data-fade-up
          className="mt-5 flex min-w-0 flex-col gap-2.5 rounded-[20px] border border-white/90 bg-white/85 p-2 shadow-[0_8px_22px_rgba(10,56,33,0.08)] backdrop-blur-md sm:mt-6 sm:flex-row sm:items-center sm:gap-5 sm:rounded-full sm:p-1.5 sm:pr-6 lg:ml-[60px]"
        >
          <span
            className={`inline-flex w-full shrink-0 items-center justify-center rounded-[14px] px-7 py-2.5 font-serif text-[16px] italic font-semibold text-[#FAF7F2] sm:w-auto sm:rounded-l-full sm:rounded-r-none sm:px-9 sm:py-3 sm:text-[19px] ${GREEN_GRADIENT}`}
            style={{ clipPath: SLANT_BADGE }}
          >
            Price note:
          </span>
          <p className="px-2 pb-1 text-center font-sans text-[12px] leading-[1.48] text-[#23312A] sm:px-0 sm:pb-0 sm:text-left sm:text-[13px] sm:leading-[1.5]">
            {PRICE_NOTE}
          </p>
        </div>
      </div>
    </section>
  );
}