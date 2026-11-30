"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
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

/** Same wrapper as the other sections. */
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const HEX = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)";
const SLANT = "polygon(14px 0,100% 0,calc(100% - 14px) 100%,0 100%)";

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

const SUPPLY: { icon: LucideIcon; title: string; text: string }[] = [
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

const DEFENDER_VIEWS = [
  {
    id: "angle45",
    label: "45° View",
    src: "/images/carthree.webp",
    alt: "Land Rover Defender One Ten Station Wagon — 45-degree front view",
    width: 820,
    height: 520,
  },
  {
    id: "side",
    label: "Side View",
    src: "/images/carone.webp",
    alt: "Land Rover Defender One Ten Station Wagon — side profile view",
    width: 900,
    height: 460,
  },
  {
    id: "front",
    label: "Front View",
    src: "/images/cartwo.webp",
    alt: "Land Rover Defender One Ten Station Wagon — front view",
    width: 650,
    height: 610,
  },
  {
    id: "back",
    label: "Back View",
    src: "/images/carfour.webp",
    alt: "Land Rover Defender One Ten Station Wagon — rear view",
    width: 820,
    height: 500,
  },
] as const;

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

function GreenHexBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      aria-hidden
      className="inline-block shrink-0 drop-shadow-[0_6px_12px_rgba(10,56,33,0.22)] transition-transform duration-300 group-hover:scale-105"
    >
      <span
        className="grid h-12 w-12 place-items-center bg-[linear-gradient(145deg,#3FA877,#14573A_50%,#072918)] p-[2px] sm:h-[52px] sm:w-[52px]"
        style={{ clipPath: HEX }}
      >
        <span
          className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_22%,#267E57,#124E33_58%,#08301B)] text-[#FAF7F2]"
          style={{ clipPath: HEX }}
        >
          <Icon size={20} strokeWidth={1.65} aria-hidden />
        </span>
      </span>
    </span>
  );
}

function CreamHexBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      aria-hidden
      className="inline-block shrink-0 drop-shadow-[0_6px_14px_rgba(10,56,33,0.10)] transition-transform duration-300 group-hover:scale-105"
    >
      <span
        className="grid h-14 w-14 place-items-center bg-[linear-gradient(145deg,#1E6F4C,#0A3821)] p-[1.5px] sm:h-16 sm:w-16"
        style={{ clipPath: HEX }}
      >
        <span
          className="grid h-full w-full place-items-center bg-[#FCFBF8] text-racing transition-colors duration-300 group-hover:bg-racing group-hover:text-[#FAF7F2]"
          style={{ clipPath: HEX }}
        >
          <Icon size={24} strokeWidth={1.6} aria-hidden />
        </span>
      </span>
    </span>
  );
}

export default function RebuildScope() {
  const root = useRef<HTMLElement>(null);
  const topBandRef = useRef<HTMLDivElement>(null);
  const bottomBandRef = useRef<HTMLDivElement>(null);
  const vehicleSwapRef = useRef<HTMLDivElement>(null);
  const supplyRef = useRef<HTMLUListElement>(null);

  const [viewIdx, setViewIdx] = useState(0);

  const selectView = useCallback(
    (nextIdx: number) => {
      if (nextIdx === viewIdx) return;
      const target = vehicleSwapRef.current;
      const dir = nextIdx > viewIdx ? 1 : -1;

      if (!target) {
        setViewIdx(nextIdx);
        return;
      }

      gsap.killTweensOf(target);
      gsap.to(target, {
        x: dir * -24,
        opacity: 0,
        scale: 0.975,
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => {
          setViewIdx(nextIdx);
          gsap.fromTo(
            target,
            { x: dir * 28, opacity: 0, scale: 0.975 },
            { x: 0, opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }
          );
        },
      });
    },
    [viewIdx]
  );

  // Subtle auto-cycle across the 4 Defender views every 4.5s
  useEffect(() => {
    const timer = window.setInterval(() => {
      selectView((viewIdx + 1) % DEFENDER_VIEWS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [viewIdx, selectView]);

  // Smooth GSAP choreography (never locks elements at opacity: 0)
  useEffect(() => {
    const el = root.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (topBandRef.current) {
        gsap.fromTo(
          topBandRef.current.querySelectorAll("[data-top-anim]"),
          { y: 18, opacity: 0.4 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: topBandRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      if (bottomBandRef.current) {
        gsap.fromTo(
          bottomBandRef.current.querySelectorAll("[data-bot-anim]"),
          { y: 20, opacity: 0.4 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bottomBandRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      if (supplyRef.current) {
        gsap.fromTo(
          supplyRef.current.querySelectorAll("[data-supply-col]"),
          { y: 16, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: supplyRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const currentView = DEFENDER_VIEWS[viewIdx];

  return (
    <section
      id="rebuild-scope"
      ref={root}
      className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,#FAF7F2_0%,#F6F2EA_50%,#FAF7F2_100%)] py-14 sm:py-18 lg:py-24"
    >
      {/* Subtle CSS ambient accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-28 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-racing/[0.04] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-24 -z-10 h-[380px] w-[380px] rounded-full bg-[#EFE9DD]/80 blur-3xl"
      />

      <div className={WRAP}>
        {/* =====================================================================
            UPPER BAND: REBUILD COST HEADING + HEX ENGINE FRAME + 5 SCOPE STRIPS
           ===================================================================== */}
        <div
          ref={topBandRef}
          className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,0.68fr)_minmax(0,1.24fr)] lg:gap-6 xl:gap-8"
        >
          {/* Left Heading */}
          <div data-top-anim className="min-w-0">
            <h2 className="font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.015em] text-obsidian sm:text-[38px] xl:text-[42px]">
              Land Rover Defender
              <span className="block">Engine Rebuild Cost</span>
              <span className="mt-1.5 block font-serif text-[23px] italic leading-[1.2] text-racing sm:text-[26px] xl:text-[28px]">
                What the Starting Price Covers
              </span>
            </h2>
            <span aria-hidden className="mt-4 block h-[2.5px] w-14 bg-racing" />
          </div>

          {/* Center Hexagonal Engine Frame with British Racing Green Angled Accents */}
          <div data-top-anim className="relative mx-auto flex w-full max-w-[300px] items-center justify-center lg:max-w-none">
            {/* Green slanted accent bar behind hexagon */}
            <div
              aria-hidden
              className="absolute -right-2 top-3 h-[84%] w-[42%] rotate-[18deg] rounded-2xl bg-[linear-gradient(165deg,#247A53,#0A3821)] opacity-90 shadow-md"
            />
            <div
              aria-hidden
              className="relative z-10 grid aspect-square w-full max-w-[260px] place-items-center bg-[linear-gradient(145deg,#FCFBF8,#E5DFD2)] p-[3px] shadow-[0_18px_40px_rgba(10,56,33,0.14)] xl:max-w-[285px]"
              style={{ clipPath: HEX }}
            >
              <div
                className="relative h-full w-full overflow-hidden bg-[#ECE7DD]"
                style={{ clipPath: HEX }}
              >
                <Image
                  src="/images/sec-four-engine.png"
                  alt="Land Rover Defender engine assembly"
                  fill
                  sizes="(min-width: 1024px) 24vw, 280px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Right 5 Horizontal Scope Strips */}
          <ul data-top-anim className="flex min-w-0 flex-col gap-2.5">
            {SCOPE.map((item) => (
              <li
                key={item.label}
                className="group flex items-center gap-3.5 rounded-[18px] border border-[#E7E2D8] bg-[linear-gradient(110deg,#FCFBF8_0%,#F6F2EA_100%)] px-4 py-2.5 shadow-[0_8px_22px_rgba(10,56,33,0.05),inset_0_1px_0_#FFFFFF] transition-all duration-300 hover:-translate-y-0.5 hover:border-racing/30 hover:shadow-[0_12px_28px_rgba(10,56,33,0.09)] sm:gap-4 sm:px-5"
              >
                <GreenHexBadge icon={item.icon} />

                <p className="w-[7.2rem] shrink-0 font-sans text-[14px] font-semibold leading-[1.25] text-racing sm:w-[8.6rem] sm:text-[15px]">
                  {item.label}
                </p>

                <span
                  aria-hidden
                  className="h-8 w-px shrink-0 bg-[#DFD8C9]"
                />

                <p className="min-w-0 flex-1 font-sans text-[13px] leading-[1.45] text-graphite sm:text-[13.5px]">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Hairline Section Divider */}
        <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-[#DDD5C6] to-transparent lg:my-12" />

        {/* =====================================================================
            LOWER BAND: DEFENDER SHOWCASE (4 VIEWS) + SUPPLY & FIT COST + PRICE RIBBON
           ===================================================================== */}
        <div
          ref={bottomBandRef}
          className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-10 xl:gap-12"
        >
          {/* Left Defender Showcase Card with Green Slant & 4 Angle Switcher */}
          <div
            data-bot-anim
            className="relative overflow-hidden rounded-[24px] border border-[#E7E2D8] bg-[linear-gradient(155deg,#FCFBF8_0%,#F6F2EA_60%,#EFE9DD_100%)] p-4 shadow-[0_18px_46px_rgba(10,56,33,0.08),inset_0_1px_0_#FFFFFF] sm:rounded-[28px] sm:p-6"
          >
            {/* British Racing Green angled accent bar */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-12 -top-12 h-[145%] w-24 rotate-[26deg] bg-[linear-gradient(180deg,#247A53,#0A3821)] opacity-90"
            />

            {/* Top View Selector Pills */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E7E2D8] bg-[#FAF7F2] px-3 py-1 font-sans text-[11.5px] font-medium text-racing">
                <span className="h-2 w-2 rounded-full bg-[#1E6F4C]" aria-hidden />
                One Ten Station Wagon
              </span>

              <div className="flex flex-wrap gap-1.5">
                {DEFENDER_VIEWS.map((v, idx) => {
                  const active = viewIdx === idx;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => selectView(idx)}
                      className={`rounded-full px-3 py-1 font-sans text-[11.5px] font-medium transition-all ${
                        active
                          ? "bg-racing text-[#FAF7F2] shadow-sm"
                          : "border border-[#E7E2D8] bg-[#FCFBF8] text-graphite hover:border-racing/30 hover:text-racing"
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Vehicle Canvas (white background knocked out onto soft cream) */}
            <div className="relative z-10 my-3 flex aspect-[16/10] w-full items-center justify-center sm:my-4">
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-[6%] left-1/2 h-4 w-[72%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(10,56,33,0.22)_0%,rgba(10,56,33,0.05)_60%,transparent_80%)] blur-[3px]"
              />
              <div
                ref={vehicleSwapRef}
                className="flex h-full w-full items-center justify-center mix-blend-multiply [mask-image:radial-gradient(ellipse_84%_82%_at_50%_50%,#000_78%,transparent_100%)]"
              >
                <Image
                  src={currentView.src}
                  alt={currentView.alt}
                  width={currentView.width}
                  height={currentView.height}
                  priority
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  className="max-h-full w-auto max-w-[92%] object-contain contrast-[1.03] sm:max-w-[88%]"
                />
              </div>
            </div>
          </div>

          {/* Right Supply & Fit Heading + Slanted Green Price Callout */}
          <div data-bot-anim className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center lg:flex-col lg:items-start">
            <div>
              <h2 className="font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.015em] text-obsidian sm:text-[38px] xl:text-[42px]">
                Land Rover Defender
                <span className="block">Replacement Engine</span>
                <span className="mt-1.5 block font-serif text-[26px] italic leading-[1.18] text-racing sm:text-[30px]">
                  Supply &amp; Fit Cost
                </span>
              </h2>
              <span aria-hidden className="mt-4 block h-[2.5px] w-16 bg-racing" />
            </div>

            {/* Slanted British Racing Green Price Callout */}
            <div className="flex flex-col items-center sm:items-end lg:items-start">
              <span
                className="inline-flex bg-[linear-gradient(90deg,#1E6F4C,#0A3821)] px-7 py-1.5 font-serif text-[18px] font-medium italic text-[#FAF7F2] shadow-sm sm:text-[20px]"
                style={{ clipPath: SLANT }}
              >
                Price:
              </span>
              <div
                className="-mt-0.5 inline-flex bg-[linear-gradient(90deg,#165837,#082D1A)] px-7 py-3 font-serif text-[26px] font-medium leading-none text-white shadow-[0_14px_30px_rgba(10,56,33,0.22)] sm:px-8 sm:py-3.5 sm:text-[32px]"
                style={{ clipPath: SLANT }}
              >
                £5,340 – £9,300
              </div>
              <span className="mt-2 font-sans text-[12.5px] text-graphite">
                (depending on the engine)
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================================
            4-COLUMN SUPPLY & FIT SPECIFICATIONS (DIVIDED BY VERTICAL RULES)
           ===================================================================== */}
        <ul
          ref={supplyRef}
          className="mt-10 grid grid-cols-1 gap-y-8 border-t border-[#E4DDD0] pt-9 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-y-0 lg:pt-10"
        >
          {SUPPLY.map((s, idx) => (
            <li
              key={s.title}
              data-supply-col
              className={`group flex flex-col items-center px-4 text-center xl:px-6 ${
                idx > 0 ? "lg:border-l lg:border-[#DDD5C6]" : ""
              }`}
            >
              <CreamHexBadge icon={s.icon} />
              <h3 className="mt-3.5 font-serif text-[22px] font-medium leading-[1.2] text-racing sm:text-[24px]">
                {s.title}
              </h3>
              <p className="mt-2 max-w-[290px] font-sans text-[13.5px] leading-[1.6] text-graphite sm:text-[14px]">
                {s.text}
              </p>
            </li>
          ))}
        </ul>

        {/* =====================================================================
            BOTTOM SLANTED PRICE NOTE BAR
           ===================================================================== */}
        <div className="mt-10 flex flex-col gap-3 rounded-[18px] border border-[#E7E2D8] bg-[#FCFBF8] p-4 shadow-[0_6px_18px_rgba(10,56,33,0.04)] sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-4">
          <span
            className="inline-flex shrink-0 items-center self-start bg-[linear-gradient(90deg,#1E6F4C,#0A3821)] px-7 py-2 font-serif text-[17px] font-medium italic text-[#FAF7F2] sm:text-[19px]"
            style={{ clipPath: SLANT }}
          >
            Price note:
          </span>
          <p className="font-sans text-[13.5px] leading-[1.55] text-graphite sm:text-[14px]">
            {PRICE_NOTE}
          </p>
        </div>
      </div>
    </section>
  );
}
