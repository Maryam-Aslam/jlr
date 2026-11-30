"use client";

import { useEffect, useState } from "react";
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
    <span aria-hidden className="inline-block shrink-0">
      <span
        className="grid h-12 w-12 place-items-center bg-[linear-gradient(145deg,#1E6F4C,#0A3821)] p-[2px] sm:h-[50px] sm:w-[50px]"
        style={{ clipPath: HEX }}
      >
        <span
          className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_22%,#174F31,#0A3821_68%,#041A10)] text-[#FAF7F2]"
          style={{ clipPath: HEX }}
        >
          <Icon size={19} strokeWidth={1.65} aria-hidden />
        </span>
      </span>
    </span>
  );
}

function CreamHexBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span aria-hidden className="inline-block shrink-0">
      <span
        className="grid h-14 w-14 place-items-center bg-[linear-gradient(145deg,#174F31,#0A3821)] p-[1.5px] sm:h-16 sm:w-16"
        style={{ clipPath: HEX }}
      >
        <span
          className="grid h-full w-full place-items-center bg-[#FCFBF8] text-racing"
          style={{ clipPath: HEX }}
        >
          <Icon size={24} strokeWidth={1.6} aria-hidden />
        </span>
      </span>
    </span>
  );
}

export default function RebuildScope() {
  const [viewIdx, setViewIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setViewIdx((prev) => (prev + 1) % DEFENDER_VIEWS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const currentView = DEFENDER_VIEWS[viewIdx];

  return (
    <section
      id="rebuild-scope"
      style={{
        position: "relative",
        overflowX: "clip",
        backgroundImage: "url('/images/mybg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="pb-14 pt-0 sm:pb-18 lg:pb-24"
    >
      {/* =====================================================================
          TOP HALF: HERO CAR IMAGE ON LEFT + HEADING & 5 SCOPE STRIPS ON RIGHT
         ===================================================================== */}
      <div className="grid lg:min-h-[620px] lg:grid-cols-2">
        {/* Left Half: hero-car.png Showcase */}
        <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-[#F4EFE6]/80 p-6 sm:min-h-[420px] sm:p-10 lg:min-h-[620px] lg:p-12">
          <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-[24px] border border-[#E5DEC9] bg-[#FCFBF8] shadow-[0_14px_34px_rgba(10,56,33,0.08)] sm:min-h-[360px] lg:min-h-[510px]">
            <Image
              src="/images/hero-car.png"
              alt="Land Rover Defender in scenic landscape"
              fill
              sizes="(min-width: 1024px) 46vw, 92vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Right Half: Heading + 5 Scope Cards */}
        <div className="flex flex-col justify-center bg-[#FAF7F2]/88 px-4 py-10 sm:px-8 sm:py-12 lg:px-12 xl:px-16">
          <div className="mx-auto w-full max-w-[680px]">
            <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.14em] text-racing">
              Rebuild Scope &amp; Coverage
            </p>

            <h2 className="mt-2 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.015em] text-obsidian sm:text-[38px] xl:text-[42px]">
              Land Rover Defender
              <span className="block">Engine Rebuild Cost</span>
              <span className="mt-1.5 block font-serif text-[23px] italic leading-[1.2] text-racing sm:text-[26px] xl:text-[28px]">
                What the Starting Price Covers
              </span>
            </h2>

            <div className="mt-3.5 flex items-center gap-3">
              <span aria-hidden className="h-[2.5px] w-14 bg-racing" />
              <span aria-hidden className="h-px flex-1 bg-[#DFD8C9]" />
            </div>

            <ul className="mt-6 flex flex-col gap-2.5">
              {SCOPE.map((item, idx) => (
                <li
                  key={item.label}
                  className="flex items-center gap-3.5 rounded-[16px] border border-[#E5DEC9] border-l-[4px] border-l-racing bg-[#FCFBF8] px-4 py-3 shadow-[0_6px_18px_rgba(10,56,33,0.05)] transition-colors duration-200 hover:border-[#C9BFA8] sm:gap-4 sm:px-5"
                >
                  <GreenHexBadge icon={item.icon} />

                  <div className="w-[7.2rem] shrink-0 sm:w-[8.8rem]">
                    <span className="block font-sans text-[10.5px] font-medium tracking-wider text-racing/65">
                      0{idx + 1}
                    </span>
                    <p className="font-sans text-[14px] font-semibold leading-[1.25] text-racing sm:text-[15px]">
                      {item.label}
                    </p>
                  </div>

                  <span aria-hidden className="h-8 w-px shrink-0 bg-[#E2DACB]" />

                  <p className="min-w-0 flex-1 font-sans text-[13px] leading-[1.45] text-graphite sm:text-[13.5px]">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={WRAP}>
        {/* Hairline Section Divider */}
        <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-[#DDD5C6] to-transparent lg:my-12" />

        {/* =====================================================================
            SECOND HALF (REVERSED): SUPPLY & FIT COST ON LEFT + DEFENDER SHOWCASE ON RIGHT
           ===================================================================== */}
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-12">
          {/* Left: Supply & Fit Heading + Slanted Green Price Callout */}
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center lg:flex-col lg:items-start">
            <div>
              <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.14em] text-racing">
                Workshop Replacement
              </p>
              <h2 className="mt-2 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.015em] text-obsidian sm:text-[38px] xl:text-[42px]">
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
                className="inline-flex bg-[linear-gradient(90deg,#174F31,#0A3821)] px-7 py-1.5 font-serif text-[18px] font-medium italic text-[#FAF7F2] shadow-sm sm:text-[20px]"
                style={{ clipPath: SLANT }}
              >
                Price:
              </span>
              <div
                className="-mt-0.5 inline-flex bg-[linear-gradient(90deg,#12482E,#082D1A)] px-7 py-3 font-serif text-[26px] font-medium leading-none text-white shadow-[0_12px_26px_rgba(10,56,33,0.18)] sm:px-8 sm:py-3.5 sm:text-[32px]"
                style={{ clipPath: SLANT }}
              >
                £5,340 – £9,300
              </div>
              <span className="mt-2 font-sans text-[12.5px] text-graphite">
                (depending on the engine)
              </span>
            </div>
          </div>

          {/* Right: Defender Showcase Card with Short Green Border Accents & 4 Angle Switcher */}
          <div className="relative rounded-[24px] border border-[#E7E2D8] bg-[#FCFBF8]/95 p-4 shadow-[0_14px_34px_rgba(10,56,33,0.07)] sm:rounded-[28px] sm:p-6">
            <span
              aria-hidden
              className="pointer-events-none absolute left-6 top-0 h-[3px] w-20 rounded-full bg-racing"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-0 right-6 h-[3px] w-20 rounded-full bg-racing"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute right-0 top-6 h-16 w-[3px] rounded-full bg-racing"
            />

            {/* Top View Selector Pills */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E7E2D8] bg-[#FAF7F2] px-3 py-1 font-sans text-[11.5px] font-medium text-racing">
                <span className="h-2 w-2 rounded-full bg-[#174F31]" aria-hidden />
                One Ten Station Wagon
              </span>

              <div className="flex flex-wrap gap-1.5">
                {DEFENDER_VIEWS.map((v, idx) => {
                  const active = viewIdx === idx;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setViewIdx(idx)}
                      className={`rounded-full px-3 py-1 font-sans text-[11.5px] font-medium transition-colors ${
                        active
                          ? "bg-racing text-[#FAF7F2]"
                          : "border border-[#E7E2D8] bg-[#FCFBF8] text-graphite hover:border-racing/30 hover:text-racing"
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Vehicle Canvas */}
            <div className="relative z-10 my-3 flex aspect-[16/10] w-full items-center justify-center sm:my-4">
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-[6%] left-1/2 h-4 w-[72%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(10,56,33,0.2)_0%,rgba(10,56,33,0.05)_60%,transparent_80%)] blur-[3px]"
              />
              <div className="flex h-full w-full items-center justify-center mix-blend-multiply [mask-image:radial-gradient(ellipse_84%_82%_at_50%_50%,#000_78%,transparent_100%)]">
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
        </div>

        {/* =====================================================================
            BOTTOM DESIGN: 4-COLUMN SUPPLY CARDS + PRICE NOTE BAR
           ===================================================================== */}
        <ul className="mt-10 grid grid-cols-1 gap-5 border-t border-[#E4DDD0] pt-9 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6 lg:pt-10">
          {SUPPLY.map((s, idx) => (
            <li
              key={s.title}
              className="relative flex flex-col items-center rounded-[20px] border border-[#E5DEC9] border-t-[3px] border-t-racing bg-[#FCFBF8] px-5 py-6 text-center shadow-[0_8px_22px_rgba(10,56,33,0.05)] transition-colors duration-200 hover:border-[#C9BFA8]"
            >
              <span
                aria-hidden
                className="mb-2.5 font-sans text-[11px] font-semibold tracking-widest text-racing/65"
              >
                0{idx + 1}
              </span>
              <CreamHexBadge icon={s.icon} />
              <h3 className="mt-3.5 font-serif text-[22px] font-medium leading-[1.2] text-racing sm:text-[24px]">
                {s.title}
              </h3>
              <p className="mt-2 max-w-[280px] font-sans text-[13.5px] leading-[1.6] text-graphite sm:text-[14px]">
                {s.text}
              </p>
            </li>
          ))}
        </ul>

        {/* Bottom Price Note Bar */}
        <div className="mt-8 flex flex-col gap-3 rounded-[18px] border border-[#E5DEC9] border-l-[4px] border-l-racing bg-[#FCFBF8] p-4 shadow-[0_6px_18px_rgba(10,56,33,0.04)] sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-4">
          <span
            className="inline-flex shrink-0 items-center self-start bg-[linear-gradient(90deg,#174F31,#0A3821)] px-7 py-2 font-serif text-[17px] font-medium italic text-[#FAF7F2] sm:text-[19px]"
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