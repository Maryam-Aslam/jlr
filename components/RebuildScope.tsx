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

/** Brand palette: Forest #063C29, Emerald #08794D, Near Black #121816 */
const FOREST = "#063C29";
const EMERALD = "#08794D";

const WRAP =
  "mx-auto w-full max-w-[1500px] px-3 sm:px-5 lg:px-8 min-[1440px]:px-[48px]";
const HEX = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)";
const SLANT_BADGE =
  "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)";
const GREEN_GRADIENT =
  "bg-[linear-gradient(135deg,#08794D_0%,#063C29_100%)]";

/** Left overlap of each scope row (desktop) so rows tuck over the hexagon's slanted edge. */
const ROW_OVERLAP = [
  "lg:-ml-[68px] xl:-ml-[96px]",
  "lg:-ml-[36px] xl:-ml-[52px]",
  "lg:-ml-[20px] xl:-ml-[28px]",
  "lg:-ml-[28px] xl:-ml-[40px]",
  "lg:-ml-[56px] xl:-ml-[80px]",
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

/** "JLR | ENGINE SPECIALISTS" lockup with a fading rule. */
function BrandLockup() {
  return (
    <div className="mb-3 flex items-center gap-3 sm:mb-4 lg:mb-5">
      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        <span className="font-serif text-[25px] font-medium leading-none tracking-[-0.02em] text-[#121816] sm:text-[29px]">
          JLR
        </span>
        <span aria-hidden className="h-5 w-px bg-[#121816]/30 sm:h-6" />
        <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.18em] text-[#121816]/85">
          Engine
          <br />
          Specialists
        </span>
      </div>
      <span
        aria-hidden
        className="h-px max-w-[220px] flex-1 bg-gradient-to-r from-[#121816]/55 to-transparent"
      />
    </div>
  );
}

/** Green hexagon badge used in the scope rows. */
function HexIconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      aria-hidden
      className={`grid h-10 w-10 shrink-0 place-items-center text-white shadow-[0_6px_14px_rgba(6,60,41,0.25)] sm:h-[48px] sm:w-[48px] ${GREEN_GRADIENT}`}
      style={{ clipPath: HEX }}
    >
      <Icon
        size={19}
        strokeWidth={2}
        className="sm:h-[22px] sm:w-[22px]"
        aria-hidden
      />
    </span>
  );
}

function RoundedEngineHexShowcase() {
  return (
    <div className="relative mx-auto flex aspect-[1.06/1] w-full max-w-[255px] items-center justify-center min-[400px]:max-w-[300px] sm:max-w-[375px] lg:max-w-none xl:max-w-[420px]">
      <svg
        viewBox="0 0 440 410"
        className="h-full w-full overflow-visible drop-shadow-[0_18px_30px_rgba(6,60,41,0.22)]"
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
          <linearGradient
            id="emerald-ribbon"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={EMERALD} />
            <stop offset="55%" stopColor={FOREST} />
            <stop offset="100%" stopColor="#041A10" />
          </linearGradient>
        </defs>

        {/* Layered green ribbons along the left-hand facets */}
        <path
          d="M112 8 L130 4 L44 176 Q36 205 46 234 L106 378 L88 372 L24 226 Q14 202 25 174 Z"
          fill="#04261A"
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

/** Coded left-side green-to-silk backdrop with /images/mywhitecar.png. */
function CodeLeftBackdrop() {
  return (
    <div className="relative h-full w-full select-none">
      <div
        className="relative h-[220px] w-full overflow-hidden sm:h-[255px] lg:h-[285px] xl:h-[310px] lg:[clip-path:polygon(0_0,89%_0,71%_100%,0_100%)]"
        style={{
          background:
            "linear-gradient(128deg, #063C29 0%, #08794D 38%, #2E6850 56%, #DCE3DC 72%, #F6F5F2 88%, #F8F4F1 100%)",
        }}
      >
        {/* Deep forest & emerald left-edge anchor */}
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 w-[68%]"
          style={{
            background:
              "linear-gradient(150deg, #074730 0%, #063C29 58%, #042519 100%)",
            clipPath: "polygon(0 0, 88% 0, 62% 100%, 0 100%)",
          }}
        />

        {/* Secondary angled green sweep */}
        <div
          aria-hidden
          className="absolute inset-y-0 left-[24%] w-[44%] opacity-75"
          style={{
            background:
              "linear-gradient(135deg, #08794D 0%, rgba(8,121,77,0.45) 55%, rgba(248,244,241,0) 100%)",
            clipPath: "polygon(36% 0, 100% 0, 74% 100%, 0 100%)",
          }}
        />

        {/* Angled bright silk / off-white facet on the right side of the panel */}
        <div
          aria-hidden
          className="absolute inset-y-0 left-[54%] w-[46%]"
          style={{
            background:
              "linear-gradient(110deg, rgba(248,244,241,0.12) 0%, rgba(255,255,255,0.72) 48%, rgba(248,244,241,0.95) 100%)",
            clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0 100%)",
          }}
        />

        {/* White Defender vehicle */}
        <div className="relative z-10 flex h-full w-full items-end justify-center pr-8 sm:pr-12 lg:justify-start lg:pl-8 lg:pr-14 xl:pl-[48px]">
          <img
            src="/images/mywhitecar.png"
            alt="Land Rover Defender replacement engine vehicle"
            className="max-h-[92%] w-auto max-w-[78%] object-contain object-bottom drop-shadow-[0_14px_20px_rgba(0,0,0,0.45)] sm:max-w-[74%] lg:max-h-[94%] lg:max-w-[76%]"
          />
        </div>

        {/* Soft blend on the right edge into the warm background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 hidden bg-[linear-gradient(90deg,transparent_64%,rgba(248,244,241,0.92)_100%)] lg:block"
        />
      </div>

      {/* Tapered green strip along the slanted right edge */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 z-20 hidden lg:block ${GREEN_GRADIENT}`}
        style={{
          clipPath: "polygon(90.5% 0,100% 0,82% 100%,72.5% 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom,#000 35%,transparent 85%)",
          maskImage:
            "linear-gradient(to bottom,#000 35%,transparent 85%)",
        }}
      />
    </div>
  );
}

export default function RebuildScope() {
  const rootRef = useRef<HTMLDivElement>(null);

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
    <div id="rebuild-scope" ref={rootRef} className="font-sans text-[#121816]">
      {/* =================================================
          TOP PART: ENGINE REBUILD COST & SCOPE (/images/sectionone.png)
      ================================================= */}
      <section className="relative isolate overflow-x-clip bg-[#F8F4F1] py-6 sm:py-8 lg:py-9">
        {/* Soft silk background: /images/sectionone.png */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <Image
            src="/images/sectionone.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-[#F8F4F1]/45" />
        </div>

        {/* Green slanted band behind the hexagon, top (desktop only) */}
        <span
          aria-hidden
          className={`pointer-events-none absolute left-[33%] top-0 -z-[5] hidden h-[160px] w-[270px] lg:block xl:left-[34%] xl:h-[185px] xl:w-[310px] ${GREEN_GRADIENT}`}
          style={{ clipPath: "polygon(40% 0,100% 0,62% 100%,0 100%)" }}
        />

        {/* Faint hexagon outlines on the section edges (desktop only) */}
        {["left-[-52px] top-[120px]", "right-[-52px] top-[46%]"].map((pos) => (
          <svg
            key={pos}
            aria-hidden
            viewBox="0 0 100 100"
            className={`pointer-events-none absolute -z-[5] hidden h-[120px] w-[120px] text-[#08794D]/15 lg:block ${pos}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M25 6h50l25 44-25 44H25L0 50z" />
          </svg>
        ))}

        <div className={`${WRAP} relative z-10`}>
          {/* ===== TOP BAND: brand + heading | hexagon | scope rows ===== */}
          <div className="grid min-w-0 items-center gap-3.5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,0.78fr)_minmax(0,1.52fr)] lg:gap-1.5 xl:gap-2">
            <div data-fade-up className="min-w-0 lg:pr-3">
              <BrandLockup />

              {/* H2 section heading: Cormorant Garamond 44px on 1440px, weight 500, line-height 1.15 */}
              <h2 className="font-serif text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#121816] sm:text-[38px] xl:text-[44px]">
                Land Rover Defender
                <span className="block">Engine Rebuild Cost</span>
                {/* Green italic heading: Cormorant Garamond Italic, same size & weight 500 as heading */}
                <span className="mt-2 block font-serif text-[26px] font-medium italic leading-[1.15] tracking-[-0.015em] text-[#08794D] sm:text-[32px] xl:text-[36px]">
                  What the Starting Price Covers
                </span>
              </h2>

              <span
                aria-hidden
                className="mt-3.5 block h-[3px] w-[68px] bg-[#08794D] sm:mt-4 sm:w-20"
              />
            </div>

            <div
              data-fade-up
              className="relative z-0 flex w-full items-center justify-center"
            >
              <RoundedEngineHexShowcase />
            </div>

            <ul className="relative z-10 flex min-w-0 flex-col gap-1.5">
              {REBUILD_SCOPE.map((item, i) => (
                <li
                  key={item.label}
                  data-scope-row
                  className={`grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-2.5 rounded-[18px] border border-white/80 bg-white/85 px-2.5 py-2 shadow-[0_8px_24px_rgba(6,60,41,0.1),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl sm:grid-cols-[auto_minmax(0,150px)_1px_minmax(0,1fr)] sm:items-center sm:gap-3.5 sm:rounded-full sm:py-1.5 sm:pl-2.5 sm:pr-5 ${ROW_OVERLAP[i]}`}
                >
                  <HexIconBadge icon={item.icon} />
                  <div className="min-w-0 sm:contents">
                    {/* Eyebrows & labels: Montserrat 12px-14px, weight 500, line-height 1.40 */}
                    <span className="block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.01em] text-[#063C29]">
                      {item.label}
                    </span>
                    <span
                      aria-hidden
                      className="hidden h-7 w-px bg-[#063C29]/25 sm:block"
                    />
                    {/* Card descriptions: Montserrat 14px, weight 400, line-height 1.60 */}
                    <p className="mt-0.5 font-sans text-[14px] font-normal leading-[1.6] text-[#121816]/85 sm:mt-0">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Divider with small slanted green mark */}
          <div className="mt-4 sm:mt-5 lg:mt-6" aria-hidden>
            <div className="flex items-center">
              <span className="h-px flex-[0.9] bg-[#121816]/20" />
              <span
                className={`h-[3px] w-16 shrink-0 ${GREEN_GRADIENT}`}
                style={{ clipPath: SLANT_BADGE }}
              />
              <span className="h-px flex-1 bg-[#121816]/15" />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          SECOND PART: REPLACEMENT ENGINE SUPPLY & FIT
      ================================================= */}
      <section className="relative isolate overflow-x-clip bg-[#F8F4F1] py-6 sm:py-8 lg:py-9">
        {/* Warm architectural white silk backdrop across the right side */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <Image
            src="/images/sectionone.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,244,241,0.06)_0%,rgba(248,244,241,0.72)_34%,rgba(248,244,241,0.92)_100%)]" />
        </div>

        <div className={`${WRAP} relative z-10`}>
          <div className="grid min-w-0 items-center gap-4 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1.42fr)] lg:gap-5">
            {/* Left slanted backdrop touching the left edge of the viewport on desktop */}
            <div
              data-fade-up
              className="relative -mx-3 sm:-mx-5 lg:mx-0 lg:w-[calc(100%+2rem)] lg:-ml-8 min-[1440px]:w-[calc(100%+3rem)] min-[1440px]:-ml-[48px]"
            >
              <CodeLeftBackdrop />
            </div>

            <div className="min-w-0">
              <div className="grid min-w-0 items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4">
                <div data-fade-up>
                  {/* H3 subsection heading: Cormorant Garamond 30px, weight 500, line-height 1.20 */}
                  <h3 className="font-serif text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-[#121816] sm:text-[30px]">
                    Land Rover Defender
                    <span className="block">Replacement Engine</span>
                    {/* Green italic heading: Cormorant Garamond Italic, weight 500, line-height 1.20 */}
                    <span className="mt-1 flex flex-wrap items-center gap-2.5 font-serif text-[28px] font-medium italic leading-[1.2] tracking-[-0.015em] text-[#08794D] sm:text-[30px]">
                      <span>Supply &amp; Fit Cost</span>
                      <span
                        aria-hidden
                        className="h-[2px] w-12 bg-[#063C29] sm:w-20"
                      />
                    </span>
                  </h3>
                </div>

                {/* Price lockup (Pricing figures: Cormorant Garamond 32px, weight 500, line-height 1.15) */}
                <div
                  data-fade-up
                  className="flex flex-col items-start sm:items-center"
                >
                  <span
                    className={`inline-flex items-center justify-center self-start px-6 py-1 font-serif text-[18px] font-medium italic leading-[1.25] text-white shadow-sm sm:-ml-5 sm:px-7 ${GREEN_GRADIENT}`}
                    style={{ clipPath: SLANT_BADGE }}
                  >
                    Price:
                  </span>
                  <div
                    className={`-mt-0.5 inline-flex items-center justify-center whitespace-nowrap px-7 py-2 font-serif text-[28px] font-medium leading-[1.15] tabular-nums text-white shadow-[0_12px_24px_rgba(6,60,41,0.28)] sm:px-8 sm:py-2.5 xl:text-[32px] ${GREEN_GRADIENT}`}
                    style={{ clipPath: SLANT_BADGE }}
                  >
                    £5,340 – £9,300
                  </div>
                  {/* Notes and disclaimers: Montserrat 13px, weight 400, line-height 1.50 */}
                  <p className="mt-1 font-sans text-[13px] font-normal leading-[1.5] text-[#121816]/80">
                    (depending on the engine)
                  </p>
                </div>
              </div>

              {/* 4 columns: no outer card, fine dividers only */}
              <ul className="mt-3.5 grid min-w-0 grid-cols-2 gap-x-3 gap-y-4 lg:mt-4 xl:grid-cols-4 xl:gap-y-0 xl:divide-x xl:divide-[#063C29]/15">
                {SUPPLY_FIT.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.title}
                      data-supply-col
                      className={`flex min-w-0 flex-col items-center text-center xl:px-3 ${
                        idx === 0 ? "xl:pl-0" : ""
                      } ${idx === SUPPLY_FIT.length - 1 ? "xl:pr-0" : ""}`}
                    >
                      <span
                        aria-hidden
                        className="grid h-11 w-11 place-items-center bg-white text-[#08794D] drop-shadow-[0_6px_12px_rgba(6,60,41,0.18)] sm:h-12 sm:w-12"
                        style={{ clipPath: HEX }}
                      >
                        <Icon
                          size={21}
                          strokeWidth={1.8}
                          className="sm:h-[23px] sm:w-[23px]"
                          aria-hidden
                        />
                      </span>
                      {/* H4 card heading: Cormorant Garamond 24px, weight 500, line-height 1.25 */}
                      <h4 className="mt-2 font-serif text-[22px] font-medium leading-[1.25] tracking-[-0.01em] text-[#08794D] xl:text-[24px]">
                        {item.title}
                      </h4>
                      {/* Card descriptions: Montserrat 14px, weight 400, line-height 1.60 */}
                      <p className="mt-1 font-sans text-[14px] font-normal leading-[1.6] text-[#121816]/85">
                        {item.text}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* ===== PRICE NOTE PILL (Notes and disclaimers: Montserrat 13px, weight 400, line-height 1.50) ===== */}
          <div
            data-fade-up
            className="mt-4 flex min-w-0 flex-col gap-2.5 rounded-[18px] border border-white/90 bg-white/85 p-2 shadow-[0_8px_22px_rgba(6,60,41,0.08)] backdrop-blur-md sm:mt-5 sm:flex-row sm:items-center sm:gap-5 sm:rounded-full sm:py-1.5 sm:pl-2 sm:pr-6 lg:ml-[4%] lg:mr-[2%]"
          >
            <span
              className={`inline-flex w-full shrink-0 items-center justify-center px-7 py-2 font-serif text-[19px] font-medium italic leading-[1.25] text-white sm:w-auto sm:px-8 ${GREEN_GRADIENT}`}
              style={{ clipPath: SLANT_BADGE }}
            >
              Price note:
            </span>
            <p className="px-2 pb-1 font-sans text-[13px] font-normal leading-[1.5] text-[#121816]/85 sm:px-0 sm:pb-0">
              {PRICE_NOTE}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}