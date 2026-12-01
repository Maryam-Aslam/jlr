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
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const HEX = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)";
const SLANT_BADGE = "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)";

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

function HexIconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      aria-hidden
      className="grid h-9 w-9 shrink-0 place-items-center bg-[linear-gradient(145deg,#196940,#0A3821)] text-[#FAF7F2] shadow-[0_6px_14px_rgba(10,56,33,0.22)] sm:h-10 sm:w-10"
      style={{ clipPath: HEX }}
    >
      <Icon
        size={16}
        strokeWidth={1.8}
        className="sm:h-[17px] sm:w-[17px]"
        aria-hidden
      />
    </span>
  );
}

function RoundedEngineHexShowcase() {
  return (
    <div className="relative mx-auto flex aspect-[1.06/1] w-full max-w-[310px] items-center justify-center overflow-hidden min-[400px]:max-w-[350px] sm:max-w-[430px] sm:overflow-visible xl:max-w-[460px]">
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

        {/* Clipped Defender showcase image */}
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

        {/* Crisp white outer rim */}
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
          { y: 22, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 92%",
              end: "top 68%",
              scrub: 0.5,
            },
          }
        );
      });

      qa("[data-scope-row]").forEach((row) => {
        gsap.fromTo(
          row,
          { x: 20, opacity: 0.2 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 92%",
              end: "top 72%",
              scrub: 0.45,
            },
          }
        );
      });

      qa("[data-supply-col]").forEach((col, index) => {
        gsap.fromTo(
          col,
          { y: 18 + index * 3, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: col,
              start: "top 92%",
              end: "top 70%",
              scrub: 0.5,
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
      className="relative isolate overflow-x-clip bg-[#FAF7F2] py-10 text-[#111915] sm:py-14 lg:py-16"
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

      <div className={WRAP}>
        {/* =====================================================================
            TOP BAND: EDITORIAL HEADER | ROUNDED HEX + GREEN RIBBON | SCOPE ROWS
           ===================================================================== */}
        <div className="grid min-w-0 items-center gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-2 xl:gap-3">
          {/* Left: JLR Brand + Rebuild Cost Title */}
          <div data-fade-up className="min-w-0 lg:pr-4">
            <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="font-serif text-[23px] font-medium tracking-[0.04em] text-[#111915] sm:text-[26px]">
                  JLR
                </span>
                <span className="h-5 w-px bg-[#111915]/25 sm:h-6" aria-hidden />
                <span className="font-sans text-[10px] font-semibold uppercase leading-[1.25] tracking-[0.18em] text-[#111915]/85">
                  ENGINE
                  <span className="block">SPECIALISTS</span>
                </span>
              </div>
              <span
                aria-hidden
                className="hidden h-px w-20 bg-[#0A3821]/30 sm:block"
              />
            </div>

            <h2 className="mt-3.5 font-serif text-[28px] font-normal leading-[1.1] tracking-[-0.02em] text-[#111915] min-[380px]:text-[31px] sm:mt-4 sm:text-[40px] sm:leading-[1.08] xl:text-[44px]">
              Land Rover Defender
              <span className="block">Engine Rebuild Cost</span>
              <span className="mt-1 block font-serif text-[22px] italic font-medium leading-[1.18] text-[#0A3821] min-[380px]:text-[25px] sm:text-[32px] sm:leading-[1.15] xl:text-[35px]">
                What the Starting Price Covers
              </span>
            </h2>

            <span
              aria-hidden
              className="mt-3 block h-[2.5px] w-12 bg-[#0A3821] sm:mt-3.5 sm:w-14"
            />
          </div>

          {/* Center: Rounded Hexagonal Frame with Slim Green Ribbons */}
          <div data-fade-up className="flex w-full items-center justify-center">
            <RoundedEngineHexShowcase />
          </div>

          {/* Right: 5 Horizontal Scope Rows tightly flush to the hexagon */}
          <ul className="relative z-10 flex min-w-0 flex-col gap-2.5 lg:-ml-4 xl:-ml-5">
            {REBUILD_SCOPE.map((item) => (
              <li
                key={item.label}
                data-scope-row
                className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-2.5 rounded-[16px] border border-white/85 bg-[#FCFBF8]/95 px-3.5 py-3 text-[#111915] shadow-[0_10px_24px_rgba(10,56,33,0.09)] backdrop-blur-md sm:grid-cols-[auto_minmax(0,132px)_1px_minmax(0,1fr)] sm:items-center sm:gap-3.5 sm:px-3.5 sm:py-2.5"
              >
                <HexIconBadge icon={item.icon} />
                <div className="min-w-0 sm:contents">
                  <span className="block font-sans text-[13px] font-bold leading-snug text-[#0A3821] sm:text-[13.5px] sm:leading-tight">
                    {item.label}
                  </span>
                  <span
                    aria-hidden
                    className="hidden h-7 w-px bg-[#D6DFDA] sm:block"
                  />
                  <p className="mt-0.5 font-sans text-[12px] leading-[1.45] text-[#23312A] sm:mt-0 sm:text-[12.5px] sm:leading-[1.42]">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Section divider */}
        <div className="my-6 flex items-center gap-3 sm:my-8">
          <span className="h-px flex-1 bg-[#0A3821]/25" aria-hidden />
          <span
            className="h-2.5 w-6 bg-[#0A3821]"
            style={{ clipPath: SLANT_BADGE }}
            aria-hidden
          />
          <span className="h-px flex-1 bg-[#0A3821]/25" aria-hidden />
        </div>

        {/* =====================================================================
            MIDDLE BAND: HEADING + 4 COLUMNS LEFT | FULL CAR + UNBOXED PRICE RIGHT
           ===================================================================== */}
        <div className="grid min-w-0 items-center gap-6 sm:gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.22fr)_minmax(0,1.02fr)] xl:gap-10">
          {/* Left: Heading + 4-Column Supply & Fit Strip */}
          <div className="min-w-0">
            <div data-fade-up>
              <h3 className="font-serif text-[26px] font-normal leading-[1.1] tracking-[-0.015em] text-[#111915] min-[380px]:text-[28px] sm:text-[34px] sm:leading-[1.08] xl:text-[38px]">
                Land Rover Defender
                <span className="block">Replacement Engine</span>
                <span className="mt-0.5 flex flex-wrap items-center gap-2.5 font-serif text-[22px] italic font-medium leading-[1.18] text-[#0A3821] min-[380px]:text-[25px] sm:inline-flex sm:gap-3 sm:text-[30px] sm:leading-[1.15] xl:text-[34px]">
                  <span>Supply &amp; Fit Cost</span>
                  <span
                    aria-hidden
                    className="h-[2.5px] w-10 bg-[#0A3821] sm:w-14"
                  />
                </span>
              </h3>
            </div>

            <ul className="mt-4 grid min-w-0 grid-cols-1 divide-y divide-[#DCE5DF] rounded-[18px] border border-[#DCE5DF] bg-white/88 px-4 py-2 shadow-[0_10px_26px_rgba(10,56,33,0.07)] backdrop-blur-md sm:mt-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:py-4 xl:grid-cols-4">
              {SUPPLY_FIT.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    data-supply-col
                    className={`flex min-w-0 flex-col items-center py-3.5 text-center sm:px-3.5 sm:py-1 ${
                      idx === 0 ? "sm:pl-0" : ""
                    } ${idx === SUPPLY_FIT.length - 1 ? "sm:pr-0" : ""}`}
                  >
                    <span
                      aria-hidden
                      className="grid h-10 w-10 place-items-center bg-[#E1ECE6] text-[#0A3821]"
                      style={{ clipPath: HEX }}
                    >
                      <Icon size={17} strokeWidth={1.8} aria-hidden />
                    </span>
                    <h4 className="mt-2.5 font-sans text-[13.5px] font-bold text-[#0A3821] sm:text-[14px]">
                      {item.title}
                    </h4>
                    <p className="mt-1 font-sans text-[12px] leading-[1.48] text-[#2F3B35]">
                      {item.text}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Full-Width Defender Image + Unboxed Slanted Price Lockup */}
          <div
            data-fade-up
            className="flex w-full flex-col items-center justify-center"
          >
            <div className="relative flex w-full items-center justify-center">
              <Image
                src="/images/newc.png"
                alt="Land Rover Defender replacement engine application"
                width={900}
                height={640}
                sizes="(min-width: 1280px) 540px, (min-width: 1024px) 460px, 95vw"
                className="h-auto w-full object-contain drop-shadow-[0_18px_30px_rgba(10,56,33,0.2)]"
              />
            </div>

            <div className="-mt-2 flex flex-col items-center text-center sm:-mt-3">
              <span
                className="inline-flex items-center justify-center bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] px-5 py-1 font-serif text-[15px] italic font-medium text-[#FAF7F2] shadow-sm sm:px-6 sm:text-[16px]"
                style={{ clipPath: SLANT_BADGE }}
              >
                Price:
              </span>
              <div
                className="-mt-0.5 inline-flex items-center justify-center bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] px-6 py-2 font-sans text-[20px] font-bold tracking-[-0.01em] text-white shadow-[0_12px_24px_rgba(10,56,33,0.28)] min-[380px]:text-[22px] sm:px-7 sm:py-2.5 sm:text-[25px]"
                style={{ clipPath: SLANT_BADGE }}
              >
                £5,340 – £9,300
              </div>
              <p className="mt-1.5 font-sans text-[11.5px] font-medium text-[#39453F]">
                (depending on the engine)
              </p>
            </div>
          </div>
        </div>

        {/* =====================================================================
            BOTTOM ROW: PRICE NOTE PILL
           ===================================================================== */}
        <div
          data-fade-up
          className="mt-6 flex min-w-0 flex-col gap-2.5 rounded-[20px] border border-[#DCE5DF] bg-white/88 p-2 shadow-[0_8px_22px_rgba(10,56,33,0.08)] backdrop-blur-md sm:mt-7 sm:flex-row sm:items-center sm:gap-4 sm:rounded-full sm:p-1.5 sm:pr-5"
        >
          <span
            className="inline-flex w-full shrink-0 items-center justify-center rounded-[14px] bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] px-6 py-2 font-serif text-[15px] italic font-medium text-[#FAF7F2] sm:w-auto sm:rounded-l-full sm:py-2.5 sm:text-[15.5px]"
            style={{ clipPath: SLANT_BADGE }}
          >
            Price note:
          </span>
          <p className="px-2 pb-1 text-center font-sans text-[12px] leading-[1.48] text-[#23312A] sm:px-0 sm:pb-0 sm:text-left sm:leading-[1.45]">
            {PRICE_NOTE}
          </p>
        </div>
      </div>
    </section>
  );
}