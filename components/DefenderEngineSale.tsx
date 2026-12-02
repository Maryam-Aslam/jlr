"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Box,
  Car,
  Check,
  Coins,
  FileText,
  Layers,
  RefreshCw,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const WRAP =
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const HEX = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)";
const SLANT_BADGE = "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)";

const ENGINE_ONLY_POINTS: {
  icon: "tools" | "coins" | LucideIcon;
  label: string;
  text: string;
}[] = [
  {
    icon: "tools",
    label: "Your garage fits it:",
    text: "we source the engine and deliver it in the UK.",
  },
  {
    icon: "coins",
    label: "Price:",
    text: "Request Current Price & Availability. We don't publish engine-only prices because market availability changes them.",
  },
  {
    icon: FileText,
    label: "Send us:",
    text: "your registration, VIN or engine number if you have it, and whether you want used or reconditioned.",
  },
  {
    icon: Box,
    label: "Availability:",
    text: "engines are sourced to order and confirmed on your quote. We never show a fixed price or an in-stock claim.",
  },
  {
    icon: ShieldCheck,
    label: "Warranty:",
    text: "confirmed on the quotation.",
  },
];

const ENGINE_TYPES: {
  icon: "used" | "reconditioned" | "rebuilt";
  title: string;
  text: string;
}[] = [
  {
    icon: "used",
    title: "Used:",
    text: "an engine from a donor vehicle. Mileage, condition and history vary by source.",
  },
  {
    icon: "reconditioned",
    title: "Reconditioned:",
    text: "an engine stripped, inspected and refreshed with replacement wear parts.",
  },
  {
    icon: "rebuilt",
    title: "Rebuilt (your own engine):",
    text: "your original engine, stripped and rebuilt with damaged parts replaced.",
  },
];

const BOTTOM_CONFIRMATION =
  "We confirm the exact type, history, what is included and the warranty on your quote before you agree.";

function LeftRowIcon({ icon }: { icon: "tools" | "coins" | LucideIcon }) {
  if (icon === "tools") {
    return (
      <span className="relative grid h-7 w-7 place-items-center text-[#0A4D2C]">
        <Wrench size={23} strokeWidth={2.5} className="-rotate-45" aria-hidden />
        <Wrench size={23} strokeWidth={2.5} className="absolute rotate-45" aria-hidden />
      </span>
    );
  }
  if (icon === "coins") {
    return <Coins size={24} strokeWidth={2.45} className="text-[#0A4D2C]" aria-hidden />;
  }
  const Icon = icon;
  return <Icon size={24} strokeWidth={2.45} className="text-[#0A4D2C]" aria-hidden />;
}

function EngineTypeGlyph({ kind }: { kind: "used" | "reconditioned" | "rebuilt" }) {
  if (kind === "reconditioned") {
    return (
      <span
        aria-hidden
        className="relative grid h-11 w-11 shrink-0 place-items-center text-[#0A5A33] sm:h-14 sm:w-14"
      >
        <RefreshCw size={40} strokeWidth={2.2} className="sm:h-[50px] sm:w-[50px]" />
        <span className="absolute grid h-5 w-5 place-items-center rounded-full border-2 border-[#0A5A33] bg-[#FBFBF8] text-[10px] font-bold sm:h-6 sm:w-6 sm:text-[11px]">
          ⚙
        </span>
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className="relative grid h-11 w-11 shrink-0 place-items-center text-[#0A5A33] sm:h-14 sm:w-14"
    >
      <svg
        viewBox="0 0 64 44"
        className="h-9 w-11 overflow-visible sm:h-11 sm:w-14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="16" y="12" width="30" height="21" rx="3" />
        <path d="M22 12V8h18v4" />
        <path d="M27 8V5h8v3" />
        <path d="M16 17h-5v11h5" />
        <path d="M11 22H6" />
        <path d="M46 16h5v13h-5" />
        <path d="M23 33v4M39 33v4" />
      </svg>
      {kind === "rebuilt" && (
        <span
          aria-hidden
          className="absolute -bottom-0.5 right-0 grid h-5 w-5 place-items-center rounded-full border-2 border-[#0A5A33] bg-[#FBFBF8] text-[10px] font-bold leading-none text-[#0A5A33]"
        >
          ⚙
        </span>
      )}
    </span>
  );
}

export default function DefenderEngineSale() {
  const rootRef = useRef<HTMLElement>(null);

  const [lookupTab, setLookupTab] = useState<"reg" | "model">("reg");
  const [regPlate, setRegPlate] = useState("");
  const [selectedCondition, setSelectedCondition] = useState<
    "Engine only" | "Used" | "Reconditioned"
  >("Engine only");
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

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
          { y: 20, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 95%",
              end: "top 78%",
              scrub: 0.5,
            },
          }
        );
      });

      qa("[data-sale-row]").forEach((row) => {
        gsap.fromTo(
          row,
          { x: -16, opacity: 0.2 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 92%",
              end: "top 74%",
              scrub: 0.45,
            },
          }
        );
      });

      qa("[data-type-col]").forEach((col, index) => {
        gsap.fromTo(
          col,
          { y: 16 + index * 3, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: col,
              start: "top 92%",
              end: "top 72%",
              scrub: 0.5,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  function handleQuoteSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const identifier =
      lookupTab === "reg"
        ? regPlate.trim() || "your UK registration"
        : "your selected Defender model & variant";
    setSubmittedNotice(
      `Quote inquiry noted for ${identifier} (${selectedCondition}).`
    );
  }

  return (
    <section
      id="defender-engines-for-sale"
      ref={rootRef}
      className="relative isolate overflow-x-clip bg-[#F8F8F4] py-8 text-[#111915] sm:py-14 lg:py-16"
    >
      {/* Section background image mybg.png */}
      <Image
        src="/images/mybg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover object-center"
      />

      <div className={WRAP}>
        {/* =====================================================================
            TOP BAND: LEFT ENGINE-ONLY DETAILS | RIGHT DEFENDER BOX + QUOTE CARD
           ===================================================================== */}
        <div className="grid min-w-0 items-center gap-6 sm:gap-8 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.45fr)] xl:gap-10">
          {/* Left Column: Kicker + Title + 5 Details */}
          <div className="min-w-0">
            <div data-fade-up>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span
                  className="h-[2.5px] w-6 bg-[#0A3821] sm:w-7"
                  aria-hidden
                />
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#111915] sm:text-[11px] sm:tracking-[0.22em]">
                  LAND ROVER DEFENDER
                </span>
              </div>

              <h2 className="mt-2 font-serif text-[26px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#111915] min-[380px]:text-[29px] sm:mt-2.5 sm:text-[40px] sm:leading-[1.08] xl:text-[44px]">
                Defender Engines for Sale:
                <span className="mt-0.5 block font-serif italic font-extrabold text-[#0A5A33] sm:mt-0">
                  Engine Only with UK Delivery
                </span>
              </h2>

              <span
                aria-hidden
                className="mt-2.5 block h-[2.5px] w-12 bg-[#0A3821] sm:mt-3 sm:w-14"
              />
            </div>

            <ul className="mt-4 flex min-w-0 flex-col gap-2 sm:mt-5 sm:gap-2.5">
              {ENGINE_ONLY_POINTS.map((item) => (
                <li
                  key={item.label}
                  data-sale-row
                  className="relative grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-2.5 rounded-[16px] border border-white/95 bg-white/95 py-2.5 pl-3 pr-3.5 shadow-[0_8px_20px_rgba(17,25,21,0.06)] backdrop-blur-md sm:grid-cols-[auto_auto_1px_minmax(0,1fr)] sm:items-center sm:gap-2.5 sm:py-2 sm:pl-2.5 sm:pr-3.5"
                >
                  <span
                    aria-hidden
                    className="grid h-11 w-11 shrink-0 place-items-center bg-[#F4F6F4] drop-shadow-[0_3px_6px_rgba(10,56,33,0.12)] sm:h-[52px] sm:w-[52px]"
                    style={{ clipPath: HEX }}
                  >
                    <LeftRowIcon icon={item.icon} />
                  </span>

                  <div className="min-w-0 sm:contents">
                    <span className="block font-serif text-[15.5px] font-bold italic leading-snug text-[#0A4D2C] sm:text-[17px] sm:leading-tight">
                      {item.label}
                    </span>
                    <span
                      aria-hidden
                      className="hidden h-7 w-px bg-[#D7E0DB] sm:block"
                    />
                    <p className="mt-0.5 font-sans text-[12px] leading-[1.45] text-[#23312A] sm:mt-0 sm:text-[12.5px]">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Wider Defender Box + Overlapping Quote Card Shifted Right */}
          <div data-fade-up className="relative min-w-0">
            <div className="relative flex flex-col items-center justify-center md:min-h-[500px] md:flex-row md:items-center md:justify-start xl:min-h-[540px]">
              {/* Wider Defender LXV Panel */}
              <div className="relative flex h-[220px] w-full items-center justify-center overflow-hidden rounded-[20px] border border-white/85 bg-[linear-gradient(145deg,#ECF2EE_0%,#E2EAE5_60%,#D9E3DD_100%)] px-3 py-3 shadow-[0_18px_38px_rgba(17,25,21,0.1)] min-[400px]:h-[260px] sm:h-[370px] sm:rounded-[24px] sm:px-4 sm:py-6 md:h-[500px] md:w-[68%] xl:h-[540px]">
                {/* Slanted dark & emerald green accent ribbons */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-10 top-0 h-full w-14 -skew-x-[18deg] bg-[linear-gradient(180deg,#196940_0%,#0A3821_100%)] shadow-md sm:-left-8 sm:w-20"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-3 top-0 h-full w-2.5 -skew-x-[18deg] bg-[#062616]/85 sm:left-8 sm:w-3"
                />

                <Image
                  src="/images/mthree.png"
                  alt="Black Land Rover Defender LXV"
                  width={760}
                  height={500}
                  priority
                  sizes="(min-width: 1280px) 620px, (min-width: 1024px) 540px, 95vw"
                  className="relative z-10 h-full w-auto max-w-[94%] object-contain drop-shadow-[0_16px_22px_rgba(10,56,33,0.24)] sm:h-auto sm:w-full sm:max-w-none sm:scale-110 sm:drop-shadow-[0_20px_28px_rgba(10,56,33,0.24)] md:-translate-x-4"
                />
              </div>

              {/* Translucent Frosted Quote Card Overlapping on the Right */}
              <div className="relative z-20 -mt-8 w-full max-w-[450px] rounded-[20px] border border-white/90 bg-[#F7F6F0]/95 p-4 text-[#111915] shadow-[0_18px_36px_rgba(17,25,21,0.13)] backdrop-blur-md min-[400px]:-mt-10 min-[400px]:w-[calc(100%-12px)] min-[400px]:p-5 sm:rounded-[24px] sm:bg-[#F7F6F0]/85 md:mt-0 md:-ml-[16%] md:w-[48%] md:max-w-none md:bg-[#F7F6F0]/80">
                <h3 className="font-serif text-[22px] font-bold leading-[1.14] text-[#111915] min-[380px]:text-[25px] sm:text-[30px] sm:leading-[1.12]">
                  Request Your Free{" "}
                  <span className="inline md:block">Engine</span>{" "}
                  <span className="inline md:block">Quote</span>
                </h3>

                {/* Mode Switcher */}
                <div className="mt-3 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:mt-4 sm:gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setLookupTab("reg");
                      setSubmittedNotice(null);
                    }}
                    className={`flex min-h-[42px] items-center justify-center gap-2 rounded-[10px] px-3 py-2 font-sans text-[12px] font-semibold transition-colors sm:min-h-[44px] ${
                      lookupTab === "reg"
                        ? "bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] text-white shadow-sm"
                        : "border border-[#CFD8D2]/90 bg-white/80 text-[#1A2620]"
                    }`}
                  >
                    <Car
                      size={15}
                      strokeWidth={1.8}
                      className="shrink-0"
                      aria-hidden
                    />
                    <span>Registration</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setLookupTab("model");
                      setSubmittedNotice(null);
                    }}
                    className={`flex min-h-[42px] items-center justify-center gap-2 rounded-[10px] px-2.5 py-2 font-sans text-[11.5px] font-semibold leading-tight transition-colors sm:min-h-[44px] ${
                      lookupTab === "model"
                        ? "bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] text-white shadow-sm"
                        : "border border-[#CFD8D2]/90 bg-white/80 text-[#1A2620]"
                    }`}
                  >
                    <Layers
                      size={15}
                      strokeWidth={1.8}
                      className="shrink-0"
                      aria-hidden
                    />
                    <span className="text-left">
                      Choose your model &amp; variant
                    </span>
                  </button>
                </div>

                {/* Form */}
                <form
                  onSubmit={handleQuoteSubmit}
                  className="mt-3 space-y-2.5 sm:mt-3.5 sm:space-y-3"
                >
                  <div className="flex items-stretch overflow-hidden rounded-[10px] border border-[#CFD8D2]/90 bg-white/90 focus-within:border-[#0A3821] focus-within:ring-2 focus-within:ring-[#0A3821]/15">
                    <span className="flex shrink-0 items-center justify-center bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] px-3 font-sans text-[11px] font-bold tracking-[0.08em] text-white">
                      UK
                    </span>
                    <input
                      type="text"
                      value={regPlate}
                      onChange={(e) => {
                        setRegPlate(e.target.value);
                        setSubmittedNotice(null);
                      }}
                      placeholder={
                        lookupTab === "reg"
                          ? "e.g. AB12 CDE"
                          : "Model / VIN / Engine code"
                      }
                      aria-label="Vehicle registration or model details"
                      className="min-w-0 w-full bg-transparent px-3 py-2.5 font-sans text-[16px] text-[#111915] placeholder:text-[#7E8A84] focus:outline-none sm:px-3.5 sm:text-[13px]"
                    />
                  </div>

                  {/* Condition Selection Pills */}
                  <div className="flex flex-wrap gap-1.5 sm:grid sm:grid-cols-3 sm:gap-2">
                    {(["Engine only", "Used", "Reconditioned"] as const).map(
                      (option) => {
                        const active = selectedCondition === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setSelectedCondition(option)}
                            className={`flex min-h-[34px] items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 font-sans text-[11px] font-medium transition-colors sm:px-2 ${
                              active
                                ? "border-[#0A3821] bg-[#E5F1EA]/95 font-semibold text-[#0A3821]"
                                : "border-[#CFD8D2]/90 bg-white/85 text-[#23312A]"
                            }`}
                          >
                            {active ? (
                              <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-[#0A3821] text-white">
                                <Check size={9} strokeWidth={2.8} aria-hidden />
                              </span>
                            ) : (
                              <span
                                className="h-3 w-3 shrink-0 rounded-full border border-[#9AA8A1]"
                                aria-hidden
                              />
                            )}
                            <span className="whitespace-nowrap">{option}</span>
                          </button>
                        );
                      }
                    )}
                  </div>

                  {/* Primary CTA */}
                  <button
                    type="submit"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[12px] bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] px-4 py-3 font-sans text-[12.5px] font-semibold leading-snug text-white shadow-[0_10px_22px_rgba(10,56,33,0.24)] active:scale-[0.99] sm:gap-2.5"
                  >
                    <span className="text-center">
                      Request Current Price &amp; Availability
                    </span>
                    <ArrowRight
                      size={16}
                      strokeWidth={2}
                      className="shrink-0"
                      aria-hidden
                    />
                  </button>

                  {submittedNotice && (
                    <p
                      role="status"
                      className="rounded-[10px] border border-[#0A3821]/20 bg-[#EEF6F1]/95 px-3 py-2 font-sans text-[11.5px] leading-snug text-[#0A3821]"
                    >
                      {submittedNotice}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Section divider with slanted green mark */}
        <div className="my-6 flex items-center gap-3 sm:my-8">
          <span className="h-px flex-1 bg-[#111915]/15" aria-hidden />
          <span
            className="h-2.5 w-6 bg-[#0A3821]"
            style={{ clipPath: SLANT_BADGE }}
            aria-hidden
          />
          <span className="h-px flex-1 bg-[#111915]/15" aria-hidden />
        </div>

        {/* =====================================================================
            LOWER BAND: USED / RECONDITIONED / REBUILT + BOTTOM CONFIRMATION BAR
           ===================================================================== */}
        <div data-fade-up className="text-left">
          <h3 className="font-serif text-[24px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#111915] min-[380px]:text-[27px] sm:text-[34px] xl:text-[38px]">
            Used, Reconditioned and Rebuilt Land Rover Defender{" "}
            <span className="font-serif italic font-extrabold text-[#0A5A33]">
              Engines
            </span>
          </h3>
          <span
            aria-hidden
            className="mt-2.5 block h-[2.5px] w-12 bg-[#0A3821] sm:w-14"
          />
        </div>

        <ul className="mt-4 grid min-w-0 grid-cols-1 gap-3 sm:mt-5 sm:gap-4 md:grid-cols-3 md:gap-6">
          {ENGINE_TYPES.map((item) => (
            <li
              key={item.title}
              data-type-col
              className="relative flex min-w-0 items-start gap-3 overflow-hidden rounded-[18px] border border-[#E7EBE6] bg-[#FBFBF8] p-3.5 shadow-[0_10px_24px_rgba(17,25,21,0.06)] backdrop-blur-md sm:items-center sm:gap-4 sm:rounded-[20px] sm:px-5 sm:py-4 sm:pr-7 md:overflow-visible md:[clip-path:polygon(22px_0%,100%_0%,calc(100%-22px)_100%,0%_100%)]"
            >
              {/* Soft green edge accent along the bottom */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-3 bottom-0 h-[3px] rounded-full bg-[linear-gradient(90deg,transparent_0%,rgba(25,105,64,0.45)_35%,#0A3821_100%)]"
              />
              {/* Slanted right-edge accent only on md+ trapezoid cards */}
              <span
                aria-hidden
                className="pointer-events-none hidden md:block md:absolute md:bottom-0 md:right-1 md:top-1 md:w-[3px] md:origin-bottom md:rotate-[16deg] md:rounded-full md:bg-[linear-gradient(180deg,#196940_0%,#0A3821_100%)]"
              />
              <div className="mt-0.5 sm:mt-0">
                <EngineTypeGlyph kind={item.icon} />
              </div>
              <span
                aria-hidden
                className="h-11 w-px shrink-0 self-center bg-[#D7E0DB] sm:h-14"
              />
              <div className="min-w-0 flex-1">
                <h4 className="font-serif text-[16px] font-bold leading-snug text-[#111915] sm:text-[17px]">
                  {item.title}
                </h4>
                <p className="mt-0.5 font-sans text-[12px] leading-[1.48] text-[#23312A]">
                  {item.text}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Bottom Confirmation Strip */}
        <div className="mt-4 flex min-w-0 flex-col gap-2.5 rounded-[14px] border border-white/95 bg-white/98 p-2 shadow-[0_8px_20px_rgba(17,25,21,0.07)] backdrop-blur-md sm:mt-5 sm:flex-row sm:items-center sm:gap-4 sm:p-1.5 sm:pr-5">
          <span
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] px-6 py-2.5 text-white shadow-sm sm:w-auto sm:rounded-none sm:px-8"
            style={{ clipPath: SLANT_BADGE }}
          >
            <ShieldCheck size={19} strokeWidth={2.2} aria-hidden />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] sm:hidden">
              Quote Guarantee
            </span>
          </span>
          <span
            aria-hidden
            className="hidden h-6 w-px bg-[#D7E0DB] sm:block"
          />
          <p className="px-2 pb-1 text-center font-sans text-[12.5px] italic leading-[1.48] text-[#23312A] sm:px-0 sm:pb-0 sm:text-left sm:text-[13px]">
            {BOTTOM_CONFIRMATION}
          </p>
        </div>
      </div>
    </section>
  );
}