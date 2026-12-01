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
  Cog,
  FileText,
  Layers,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const WRAP =
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const HEX = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)";
const SLANT_BADGE = "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)";

const ENGINE_ONLY_POINTS: {
  icon: LucideIcon;
  label: string;
  text: string;
}[] = [
  {
    icon: Wrench,
    label: "Your garage fits it:",
    text: "we source the engine and deliver it in the UK.",
  },
  {
    icon: Layers,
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
  icon: LucideIcon;
  title: string;
  text: string;
}[] = [
  {
    icon: Cog,
    title: "Used:",
    text: "an engine from a donor vehicle. Mileage, condition and history vary by source.",
  },
  {
    icon: ShieldCheck,
    title: "Reconditioned:",
    text: "an engine stripped, inspected and refreshed with replacement wear parts.",
  },
  {
    icon: Wrench,
    title: "Rebuilt (your own engine):",
    text: "your original engine, stripped and rebuilt with damaged parts replaced.",
  },
];

const BOTTOM_CONFIRMATION =
  "We confirm the exact type, history, what is included and the warranty on your quote before you agree.";

function HexIconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      aria-hidden
      className="grid h-10 w-10 shrink-0 place-items-center bg-[linear-gradient(145deg,#196940,#0A3821)] text-[#FAF7F2] shadow-[0_6px_14px_rgba(10,56,33,0.18)]"
      style={{ clipPath: HEX }}
    >
      <Icon size={17} strokeWidth={1.8} aria-hidden />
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
              start: "top 92%",
              end: "top 70%",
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
      className="relative isolate overflow-x-clip bg-[#F8F8F4] py-12 text-[#111915] sm:py-14 lg:py-16"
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
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.34fr)] xl:gap-10">
          {/* Left Column: Kicker + Title + 5 Details */}
          <div className="min-w-0">
            <div data-fade-up>
              <div className="flex items-center gap-3">
                <span className="h-[2.5px] w-7 bg-[#0A3821]" aria-hidden />
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#111915]">
                  LAND ROVER DEFENDER
                </span>
              </div>

              <h2 className="mt-2.5 font-serif text-[32px] font-normal leading-[1.08] tracking-[-0.02em] text-[#111915] sm:text-[40px] xl:text-[44px]">
                Defender Engines for Sale:
                <span className="block font-serif italic font-medium text-[#0A3821]">
                  Engine Only with UK Delivery
                </span>
              </h2>

              <span
                aria-hidden
                className="mt-3 block h-[2.5px] w-14 bg-[#0A3821]"
              />
            </div>

            <ul className="mt-5 flex min-w-0 flex-col gap-2.5">
              {ENGINE_ONLY_POINTS.map((item) => (
                <li
                  key={item.label}
                  data-sale-row
                  className="grid min-w-0 grid-cols-[auto_minmax(0,126px)_1px_minmax(0,1fr)] items-center gap-3 rounded-[16px] border border-white/90 bg-white/94 px-3.5 py-2.5 shadow-[0_8px_22px_rgba(17,25,21,0.06)] backdrop-blur-md sm:grid-cols-[auto_minmax(0,152px)_1px_minmax(0,1fr)] sm:gap-3.5"
                >
                  <HexIconBadge icon={item.icon} />
                  <span className="font-serif text-[14.5px] font-semibold italic leading-tight text-[#0A3821] sm:text-[15px]">
                    {item.label}
                  </span>
                  <span aria-hidden className="h-7 w-px bg-[#DCE4DF]" />
                  <p className="font-sans text-[12px] leading-[1.45] text-[#23312A] sm:text-[12.5px]">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Wider Defender Box + Slimmer Overlapping Quote Card */}
          <div data-fade-up className="relative min-w-0">
            <div className="relative flex min-h-[500px] flex-col items-center justify-center md:flex-row md:items-center md:justify-start xl:min-h-[540px]">
              {/* Wider Defender LXV Panel */}
              <div className="relative flex h-[360px] w-full max-w-[440px] items-center justify-center overflow-hidden rounded-[24px] border border-white/85 bg-[linear-gradient(145deg,#ECF2EE_0%,#E2EAE5_60%,#D9E3DD_100%)] px-4 py-6 shadow-[0_18px_38px_rgba(17,25,21,0.1)] sm:h-[420px] md:h-[500px] md:w-[60%] md:max-w-none xl:h-[540px]">
                {/* Slanted dark & emerald green accent ribbons */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-8 top-0 h-full w-20 -skew-x-[18deg] bg-[linear-gradient(180deg,#196940_0%,#0A3821_100%)] shadow-md"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-8 top-0 h-full w-3 -skew-x-[18deg] bg-[#062616]/85"
                />

                <Image
                  src="/images/defender-lxv.png"
                  alt="Black Land Rover Defender LXV"
                  width={680}
                  height={460}
                  priority
                  sizes="(min-width: 1280px) 480px, (min-width: 1024px) 420px, 90vw"
                  className="relative z-10 h-auto w-full scale-105 object-contain drop-shadow-[0_20px_28px_rgba(10,56,33,0.24)] sm:scale-115 md:-translate-x-2"
                />
              </div>

              {/* Slimmer Translucent Frosted Quote Card */}
              <div className="relative z-20 -mt-8 w-full max-w-[390px] rounded-[24px] border border-white/85 bg-[#F7F6F0]/80 p-4.5 text-[#111915] shadow-[0_18px_36px_rgba(17,25,21,0.12)] backdrop-blur-md sm:p-5 md:mt-0 md:-ml-[16%] md:w-[54%] md:max-w-none">
                <h3 className="font-serif text-[26px] font-normal leading-[1.12] text-[#111915] sm:text-[30px]">
                  Request Your Free
                  <span className="block">Engine</span>
                  <span className="block">Quote</span>
                </h3>

                {/* Mode Switcher */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setLookupTab("reg");
                      setSubmittedNotice(null);
                    }}
                    className={`flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] px-3 py-2 font-sans text-[12px] font-semibold ${
                      lookupTab === "reg"
                        ? "bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] text-white shadow-sm"
                        : "border border-[#CFD8D2]/90 bg-white/75 text-[#1A2620]"
                    }`}
                  >
                    <Car size={15} strokeWidth={1.8} aria-hidden />
                    <span>Registration</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setLookupTab("model");
                      setSubmittedNotice(null);
                    }}
                    className={`flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] px-2.5 py-2 font-sans text-[11px] font-semibold leading-tight ${
                      lookupTab === "model"
                        ? "bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] text-white shadow-sm"
                        : "border border-[#CFD8D2]/90 bg-white/75 text-[#1A2620]"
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
                <form onSubmit={handleQuoteSubmit} className="mt-3.5 space-y-3">
                  <div className="flex items-stretch overflow-hidden rounded-[10px] border border-[#CFD8D2]/90 bg-white/85">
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
                      className="w-full bg-transparent px-3.5 py-2.5 font-sans text-[13px] text-[#111915] placeholder:text-[#7E8A84] focus:outline-none"
                    />
                  </div>

                  {/* Condition Selection Pills */}
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {(["Engine only", "Used", "Reconditioned"] as const).map(
                      (option) => {
                        const active = selectedCondition === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setSelectedCondition(option)}
                            className={`flex items-center justify-center gap-1 rounded-full border px-2 py-1.5 font-sans text-[10.5px] font-medium sm:text-[11px] ${
                              active
                                ? "border-[#0A3821] bg-[#E5F1EA]/90 font-semibold text-[#0A3821]"
                                : "border-[#CFD8D2]/90 bg-white/80 text-[#23312A]"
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
                            <span className="truncate">{option}</span>
                          </button>
                        );
                      }
                    )}
                  </div>

                  {/* Primary CTA */}
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2.5 rounded-[12px] bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] px-4 py-3 font-sans text-[12.5px] font-semibold leading-snug text-white shadow-[0_10px_22px_rgba(10,56,33,0.24)]"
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
                      className="rounded-[10px] border border-[#0A3821]/20 bg-[#EEF6F1]/90 px-3 py-2 font-sans text-[11.5px] text-[#0A3821]"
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
        <div className="my-7 flex items-center gap-3 sm:my-8">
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
          <h3 className="font-serif text-[28px] font-normal leading-[1.12] tracking-[-0.015em] text-[#111915] sm:text-[34px] xl:text-[38px]">
            Used, Reconditioned and Rebuilt Land Rover Defender{" "}
            <span className="font-serif italic font-medium text-[#0A3821]">
              Engines
            </span>
          </h3>
          <span
            aria-hidden
            className="mt-2.5 block h-[2.5px] w-14 bg-[#0A3821]"
          />
        </div>

        <ul className="mt-5 grid min-w-0 grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {ENGINE_TYPES.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                data-type-col
                className="relative flex min-w-0 items-center gap-3.5 rounded-tl-[26px] rounded-tr-[14px] rounded-bl-[14px] rounded-br-[28px] border-r-[3px] border-b-[3px] border-r-[#0A3821] border-b-[#196940] bg-white/95 px-5 py-4 shadow-[0_10px_24px_rgba(17,25,21,0.07)] backdrop-blur-md"
              >
                <span
                  aria-hidden
                  className="grid h-11 w-11 shrink-0 place-items-center text-[#0A3821]"
                >
                  <Icon size={28} strokeWidth={1.7} aria-hidden />
                </span>
                <span aria-hidden className="h-12 w-px bg-[#D7E0DB]" />
                <div className="min-w-0">
                  <h4 className="font-sans text-[14px] font-bold text-[#111915]">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 font-sans text-[12px] leading-[1.48] text-[#2F3B35]">
                    {item.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Bottom Confirmation Strip */}
        <div
          data-fade-up
          className="mt-5 flex min-w-0 flex-col gap-2.5 rounded-[24px] border border-white/90 bg-white/95 p-1.5 pr-5 shadow-[0_8px_22px_rgba(17,25,21,0.07)] backdrop-blur-md sm:flex-row sm:items-center sm:gap-4 sm:rounded-full"
        >
          <span
            className="inline-flex shrink-0 items-center justify-center rounded-l-[20px] bg-[linear-gradient(135deg,#196940_0%,#0A3821_100%)] px-6 py-2.5 text-[#FAF7F2] shadow-sm sm:rounded-l-full"
            style={{ clipPath: SLANT_BADGE }}
          >
            <ShieldCheck size={18} strokeWidth={2} aria-hidden />
          </span>
          <span aria-hidden className="hidden h-5 w-px bg-[#D7E0DB] sm:block" />
          <p className="px-2 font-sans text-[12.5px] italic leading-[1.45] text-[#23312A] sm:px-0">
            {BOTTOM_CONFIRMATION}
          </p>
        </div>
      </div>
    </section>
  );
}