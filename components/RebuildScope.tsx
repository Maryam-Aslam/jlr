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

function HexMark({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span aria-hidden className="inline-block shrink-0">
      <span
        className="grid h-11 w-11 place-items-center bg-[linear-gradient(145deg,#1E6F4C,#0A3821)] p-[1.5px]"
        style={{ clipPath: HEX }}
      >
        <span
          className="grid h-full w-full place-items-center bg-[#FCFBF8] text-[#0A3821]"
          style={{ clipPath: HEX }}
        >
          <Icon size={18} strokeWidth={1.65} aria-hidden />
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
      className="text-[#0F1F17]"
    >
      {/* =====================================================================
          1. UPPER SPLIT: COMPLETE BRITISH RACING GREEN BACKGROUND
         ===================================================================== */}
      <div className="grid bg-[#0A3821] text-[#FAF7F2] lg:min-h-[620px] lg:grid-cols-2">
        {/* Left: Framed hero-car.png (full fit on phone) */}
        <div className="flex min-w-0 items-center justify-center p-4 sm:p-10 lg:p-12">
          <div className="relative h-[260px] w-full overflow-hidden rounded-[20px] border border-[#FAF7F2]/20 bg-[#FCFBF8] p-2 sm:h-[400px] sm:p-0 lg:h-[520px]">
            <Image
              src="/images/hero-car.png"
              alt="Land Rover Defender in scenic landscape"
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 92vw"
              className="object-contain object-center sm:object-cover"
            />
          </div>
        </div>

        {/* Right: Heading + Numbered Scope Ledger on Solid Green Background */}
        <div className="flex min-w-0 flex-col justify-center px-4 py-10 sm:px-8 sm:py-12 lg:px-12 xl:px-16">
          <div className="mx-auto w-full max-w-[680px]">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FAF7F2]/65" aria-hidden />
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF7F2]/85">
                Rebuild Scope &amp; Coverage
              </p>
            </div>

            <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#FAF7F2] sm:text-[40px] xl:text-[44px]">
              Land Rover Defender Engine Rebuild Cost
              <span className="mt-1.5 block font-serif text-[23px] italic leading-[1.2] text-[#E7DFC8] sm:text-[27px]">
                What the Starting Price Covers
              </span>
            </h2>

            <ol className="mt-7 divide-y divide-[#E2DACB] rounded-[18px] border border-[#FAF7F2]/20 bg-[#FCFBF8] text-[#0F1F17] shadow-[0_14px_32px_rgba(0,0,0,0.22)]">
              {SCOPE.map((item, idx) => (
                <li
                  key={item.label}
                  className="flex min-w-0 flex-col gap-2.5 px-4 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-6"
                >
                  <div className="flex items-center gap-3 sm:w-[11.5rem] sm:shrink-0">
                    <span className="font-serif text-[14px] italic text-[#0A3821]/65">
                      0{idx + 1}
                    </span>
                    <HexMark icon={item.icon} />
                    <span className="font-sans text-[14px] font-semibold text-[#0A3821]">
                      {item.label}
                    </span>
                  </div>

                  <p className="min-w-0 flex-1 font-sans text-[13.5px] leading-[1.55] text-[#4A5850]">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* =====================================================================
          2. LOWER BAND: SUPPLY & FIT LEDGER ON LEFT + DEFENDER SHOWCASE ON RIGHT
         ===================================================================== */}
      <div className={`${WRAP} py-14 sm:py-18 lg:py-24`}>
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
          {/* Left: Supply & Fit Heading + British Racing Green Price Ledger */}
          <div className="min-w-0">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0A3821]">
              Workshop Replacement
            </p>

            <h2 className="mt-2 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#0F1F17] sm:text-[40px] xl:text-[44px]">
              Land Rover Defender Replacement Engine
              <span className="mt-1.5 block font-serif text-[25px] italic leading-[1.2] text-[#0A3821] sm:text-[29px]">
                Supply &amp; Fit Cost
              </span>
            </h2>

            <div className="mt-7 rounded-[20px] bg-[linear-gradient(150deg,#062415_0%,#0A3821_60%,#12482E_100%)] p-6 text-[#FAF7F2] shadow-[0_14px_32px_rgba(10,56,33,0.16)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FAF7F2]/15 pb-4">
                <span
                  className="inline-flex bg-[#FAF7F2] px-5 py-1 font-serif text-[16px] font-medium italic text-[#0A3821]"
                  style={{ clipPath: SLANT }}
                >
                  Starting Price
                </span>
                <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/70">
                  Includes VAT
                </span>
              </div>

              <p className="mt-5 font-serif text-[32px] font-medium leading-none tracking-[-0.02em] text-white sm:text-[40px]">
                £5,340 – £9,300
              </p>

              <p className="mt-3 font-sans text-[13.5px] leading-[1.6] text-[#FAF7F2]/80">
                Final figure depends on the engine application and is confirmed in
                your written quotation before work begins.
              </p>
            </div>
          </div>

          {/* Right: Defender 4-Angle Showcase Card with Short Green Border Accents */}
          <div className="relative min-w-0 overflow-hidden rounded-[24px] border border-[#E5DEC9] bg-[#FCFBF8]/95 p-4 shadow-[0_12px_30px_rgba(10,56,33,0.06)] sm:p-6">
            <span
              aria-hidden
              className="pointer-events-none absolute left-6 top-0 h-[3px] w-20 bg-[#0A3821]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-0 right-6 h-[3px] w-20 bg-[#0A3821]"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5DEC9] bg-[#FAF7F2] px-3.5 py-1 font-sans text-[11.5px] font-medium text-[#0A3821]">
                <span className="h-2 w-2 rounded-full bg-[#0A3821]" aria-hidden />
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
                      className={`rounded-full px-3 py-1 font-sans text-[11.5px] font-medium transition-colors duration-200 ${
                        active
                          ? "bg-[#0A3821] text-[#FAF7F2]"
                          : "border border-[#E5DEC9] bg-[#FCFBF8] text-[#4A5850] hover:border-[#0A3821]/40 hover:text-[#0A3821]"
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative my-4 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#FAF7F2]/70">
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-[7%] left-1/2 h-4 w-[70%] -translate-x-1/2 rounded-full bg-[#0A3821]/15 blur-[3px]"
              />
              <Image
                key={currentView.id}
                src={currentView.src}
                alt={currentView.alt}
                width={currentView.width}
                height={currentView.height}
                priority
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="relative z-10 max-h-full w-auto max-w-[90%] object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-[#E5DEC9] pt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#4A5850]">
              <span>{currentView.label}</span>
              <span className="font-serif text-[14px] italic text-[#0A3821]">
                0{viewIdx + 1} / 04
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================================
            3. FOUR-COLUMN SUPPLY SPECIFICATIONS + PRICE NOTE
           ===================================================================== */}
        <ul className="mt-12 grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SUPPLY.map((s, idx) => (
            <li
              key={s.title}
              className="flex min-w-0 flex-col rounded-[18px] border border-[#E5DEC9] border-t-[3px] border-t-[#0A3821] bg-[#FCFBF8] p-6 shadow-[0_6px_18px_rgba(10,56,33,0.04)] transition-colors duration-200 hover:border-[#0A3821]/35"
            >
              <div className="flex items-center justify-between">
                <HexMark icon={s.icon} />
                <span className="font-serif text-[14px] italic text-[#0A3821]/60">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-[22px] font-medium leading-[1.2] text-[#0A3821]">
                {s.title}
              </h3>

              <p className="mt-2.5 font-sans text-[13.5px] leading-[1.6] text-[#4A5850]">
                {s.text}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex min-w-0 flex-col gap-3 rounded-[18px] border border-[#E5DEC9] border-l-[4px] border-l-[#0A3821] bg-[#FCFBF8] p-4 shadow-[0_6px_18px_rgba(10,56,33,0.04)] sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-4">
          <span
            className="inline-flex shrink-0 items-center self-start bg-[linear-gradient(90deg,#174F31,#0A3821)] px-7 py-2 font-serif text-[17px] font-medium italic text-[#FAF7F2] sm:text-[19px]"
            style={{ clipPath: SLANT }}
          >
            Price note:
          </span>
          <p className="min-w-0 font-sans text-[13.5px] leading-[1.55] text-[#4A5850] sm:text-[14px]">
            {PRICE_NOTE}
          </p>
        </div>
      </div>
    </section>
  );
}