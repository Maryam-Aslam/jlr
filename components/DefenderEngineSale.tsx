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
  Settings,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/** Brand palette: British Racing Green #0A3821, Green Highlight #174F31, Obsidian #1B1C1C */
const WRAP =
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const GREEN_GRADIENT = "bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)]";

/** Liquid-glass surfaces matching the price cards & notes */
const GLASS_CARD =
  "border border-white/80 bg-gradient-to-br from-white/72 via-white/52 to-white/40 shadow-[0_18px_44px_rgba(10,56,33,0.12),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(255,255,255,0.4)] ring-1 ring-white/45 backdrop-blur-2xl backdrop-saturate-150";

const GLASS_SURFACE =
  "border border-white/80 bg-gradient-to-br from-white/68 via-white/48 to-white/38 shadow-[0_12px_30px_rgba(10,56,33,0.09),inset_0_1px_0_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(255,255,255,0.35)] ring-1 ring-white/40 backdrop-blur-xl backdrop-saturate-150";

const BACKGROUND_SRC = "/images/sectionone.png";

/** Defender hero visual asset at images/front.png */
const HERO_LAST_IMAGE = "/images/front.png";

export type EngineSalePoint = {
  icon?: "tools" | "coins" | "file" | "box" | "shield" | LucideIcon;
  label: string;
  text: string;
};

export type EngineSaleTypeItem = {
  icon?: "used" | "reconditioned" | "rebuilt";
  title: string;
  text: string;
};

export type DefenderEngineSaleDynamicData = {
  modelName?: string;
  eyebrow?: string;
  carImageSrc?: string;
  carImageAlt?: string;
  points?: readonly EngineSalePoint[];
  engineTypes?: readonly EngineSaleTypeItem[];
  bottomConfirmation?: string;
};

const ENGINE_ONLY_POINTS: readonly EngineSalePoint[] = [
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
    icon: "file",
    label: "Send us:",
    text: "your registration, VIN or engine number if you have it, and whether you want used or reconditioned.",
  },
  {
    icon: "box",
    label: "Availability:",
    text: "engines are sourced to order and confirmed on your quote. We never show a fixed price or an in-stock claim.",
  },
  {
    icon: "shield",
    label: "Warranty:",
    text: "confirmed on the quotation.",
  },
];

const ENGINE_TYPES: readonly EngineSaleTypeItem[] = [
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

function LeftRowIcon({
  icon,
}: {
  icon?: EngineSalePoint["icon"];
}) {
  const cls = "text-[#0A3821]";
  const resolvedIcon =
    icon === "file"
      ? FileText
      : icon === "box"
        ? Box
        : icon === "shield"
          ? ShieldCheck
          : icon;

  return (
    <span
      aria-hidden
      className="relative grid h-11 w-11 shrink-0 place-items-center"
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full text-white/85 drop-shadow-[0_3px_8px_rgba(10,56,33,0.12)]"
        fill="currentColor"
        stroke="#E5E5E0"
        strokeWidth="3"
      >
        <path d="M25 6h50l25 44-25 44H25L0 50z" />
      </svg>

      {resolvedIcon === "tools" ? (
        <span className="relative z-10 grid place-items-center text-[#0A3821]">
          <Wrench size={22} strokeWidth={2.2} className="-rotate-45" />
          <Wrench size={22} strokeWidth={2.2} className="absolute rotate-45" />
        </span>
      ) : resolvedIcon === "coins" || !resolvedIcon ? (
        <Coins size={24} strokeWidth={2.2} className={`relative z-10 ${cls}`} />
      ) : (
        (() => {
          const Icon = resolvedIcon;
          return <Icon size={24} strokeWidth={2.2} className={`relative z-10 ${cls}`} />;
        })()
      )}
    </span>
  );
}

function EngineSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M6 20v10M10 22h4v-6h6v-4h10v4h4v4h4v-3h4v14h-4v-3h-4v6H18l-4-4v-4h-4" />
      <path d="M18 12V9h8v3M24 24v8M20 28h8" />
    </svg>
  );
}

function EngineTypeGlyph({
  kind = "used",
}: {
  kind?: EngineSaleTypeItem["icon"];
}) {
  if (kind === "reconditioned") {
    return (
      <span
        aria-hidden
        className="relative grid h-16 w-16 shrink-0 place-items-center text-[#0A3821] sm:h-[72px] sm:w-[72px]"
      >
        <RefreshCw
          size={62}
          strokeWidth={2.25}
          className="sm:h-[68px] sm:w-[68px]"
        />
        <Settings
          size={25}
          strokeWidth={2.3}
          className="absolute sm:h-[28px] sm:w-[28px]"
        />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className="relative grid h-16 w-16 shrink-0 place-items-center text-[#0A3821] sm:h-[72px] sm:w-[72px]"
    >
      <EngineSvg className="h-14 w-14 sm:h-[68px] sm:w-[68px]" />
      {kind === "rebuilt" && (
        <Settings
          size={23}
          strokeWidth={2.35}
          className="absolute -bottom-0.5 right-0 rounded-full bg-white/90 sm:h-[26px] sm:w-[26px]"
        />
      )}
    </span>
  );
}

function UkFlag() {
  return (
    <svg viewBox="0 0 30 20" className="h-3.5 w-5 rounded-[2px]" aria-hidden>
      <rect width="30" height="20" fill="#1C3F94" />
      <path d="M0 0L30 20M30 0L0 20" stroke="#fff" strokeWidth="4" />
      <path d="M0 0L30 20M30 0L0 20" stroke="#D0263B" strokeWidth="1.6" />
      <path d="M15 0V20M0 10H30" stroke="#fff" strokeWidth="6" />
      <path d="M15 0V20M0 10H30" stroke="#D0263B" strokeWidth="3.4" />
    </svg>
  );
}

type DefenderEngineSaleProps = {
  data?: DefenderEngineSaleDynamicData;
  backgroundSrc?: string;
};

export default function DefenderEngineSale({
  data,
  backgroundSrc = BACKGROUND_SRC,
}: DefenderEngineSaleProps) {
  const rootRef = useRef<HTMLElement>(null);

  const modelName = data?.modelName ?? "Land Rover Defender";
  const eyebrow = data?.eyebrow ?? modelName;
  const carSrc = data?.carImageSrc ?? HERO_LAST_IMAGE;
  const carAlt = data?.carImageAlt ?? modelName;
  const points = data?.points?.length ? data.points : ENGINE_ONLY_POINTS;
  const engineTypes = data?.engineTypes?.length
    ? data.engineTypes
    : ENGINE_TYPES;
  const bottomConfirmation =
    data?.bottomConfirmation ?? BOTTOM_CONFIRMATION;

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
          { y: 14, opacity: 0.8 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 96%",
              end: "top 80%",
              scrub: 0.5,
            },
          }
        );
      });

      qa("[data-sale-row]").forEach((row) => {
        gsap.fromTo(
          row,
          { x: -12, opacity: 0.7 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 94%",
              end: "top 78%",
              scrub: 0.45,
            },
          }
        );
      });

      qa("[data-type-col]").forEach((col, index) => {
        gsap.fromTo(
          col,
          { y: 12 + index * 2, opacity: 0.75 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: col,
              start: "top 94%",
              end: "top 76%",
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
        : `your selected ${modelName} model & variant`;
    setSubmittedNotice(
      `Quote inquiry noted for ${identifier} (${selectedCondition}).`
    );
  }

  const tabBase =
    "flex min-h-[42px] items-center justify-center gap-2 rounded-[14px] px-3 py-2 font-sans text-[12px] font-medium leading-[1.4] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A3821]";
  const tabOn =
    "bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)] text-white shadow-[0_8px_18px_rgba(10,56,33,0.22)]";
  const tabOff =
    "border border-white/85 bg-white/65 text-[#1B1C1C] backdrop-blur-md hover:bg-white/85";

 return (
    <section
      id="defender-engines-for-sale"
      ref={rootRef}
      className="relative isolate overflow-x-clip bg-[#F8F4F1] pb-4 pt-6 text-[#202122] sm:pb-5 sm:pt-7 lg:pb-6 lg:pt-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="relative h-full w-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0px, rgba(0,0,0,0.35) 110px, rgba(0,0,0,0.8) 180px, #000 240px, #000 calc(100% - 48px), rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0px, rgba(0,0,0,0.35) 110px, rgba(0,0,0,0.8) 180px, #000 240px, #000 calc(100% - 48px), rgba(0,0,0,0) 100%)",
          }}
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
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[linear-gradient(180deg,#F8F4F1_0%,rgba(248,244,241,0.78)_42%,rgba(248,244,241,0.28)_76%,rgba(248,244,241,0)_100%)] sm:h-64" />
        <div className="pointer-events-none absolute inset-0 bg-[#F8F4F1]/25" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#F8F4F1]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, #000 32px, #000 calc(100% - 32px), transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0, #000 32px, #000 calc(100% - 32px), transparent 100%)",
        }}
      >
        <Image
          src={backgroundSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#F8F4F1]/25" />
      </div>

      <div className={`${WRAP} relative z-10`}>
        <div className="grid min-w-0 items-center gap-4 lg:grid-cols-[minmax(0,0.98fr)_minmax(0,1.22fr)] lg:gap-5 xl:gap-6">
          <div className="min-w-0">
            <div data-fade-up>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#0A3821]" aria-hidden />
                <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.2em] text-[#1B1C1C]">
                  {eyebrow}
                </span>
              </div>

              <h2 className="mt-1.5 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
                {modelName} Engines for Sale:
                <span className="mt-1 block font-serif font-medium italic text-[#0A3821]">
                  Engine Only with UK Delivery
                </span>
              </h2>

              <span
                aria-hidden
                className="mt-2.5 block h-[3px] w-14 bg-[#0A3821] sm:w-16"
              />
            </div>

            <ul className="mt-3 flex min-w-0 flex-col divide-y divide-[#E5E5E0]/80 sm:mt-4">
              {points.map((item, idx) => (
                <li
                  key={`${item.label}-${idx}`}
                  data-sale-row
                  className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-3 py-1.5 sm:grid-cols-[44px_142px_1px_minmax(0,1fr)] sm:items-center sm:gap-3.5"
                >
                  <LeftRowIcon icon={item.icon} />

                  <div className="min-w-0 sm:contents">
                    <span className="block font-serif text-[19px] font-semibold italic leading-[1.2] text-[#0A3821] sm:text-[21px]">
                      {item.label}
                    </span>
                    <span
                      aria-hidden
                      className="hidden h-7 w-px bg-[#0A3821]/25 sm:block"
                    />
                    <p className="mt-0.5 font-sans text-[14px] font-normal leading-[1.5] text-[#202122] sm:mt-0">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-fade-up
            className="relative min-w-0 lg:-mr-10 min-[1440px]:-mr-[60px]"
          >
            <div className="relative mx-auto h-[270px] w-full max-w-[860px] min-[400px]:h-[310px] sm:h-[385px] lg:h-[455px] xl:h-[495px]">
              <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                <img
                  src={carSrc}
                  alt={carAlt}
                  className="pointer-events-none h-full w-full scale-105 object-contain object-center"
                />
              </div>
            </div>

            <div
              className={`${GLASS_CARD} relative z-20 mx-auto -mt-5 w-[calc(100%-16px)] max-w-[440px] rounded-[28px] p-4 sm:p-5 lg:-mt-10 lg:max-w-[440px] xl:absolute xl:right-3 xl:top-1/2 xl:mx-0 xl:mt-0 xl:w-[min(430px,54%)] xl:-translate-y-1/2 min-[1440px]:right-4`}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute right-0 top-0 h-14 w-14 rounded-tr-[28px] border-r-2 border-t-2 border-[#0A3821]"
              />

              <div className="flex items-center gap-2">
                <span aria-hidden className="h-[2px] w-5 bg-[#0A3821]" />
                <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.2em] text-[#0A3821]">
                  Instant Quote
                </span>
              </div>

              <h3 className="mt-1.5 font-serif text-[24px] font-medium leading-[1.2] tracking-[-0.015em] text-[#1B1C1C] sm:text-[26px] min-[1440px]:text-[30px]">
                Request Your Free{" "}
                <span className="font-serif font-medium italic text-[#0A3821]">
                  Engine Quote
                </span>
              </h3>

              <div className="mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-[0.82fr_1.18fr]">
                <button
                  type="button"
                  onClick={() => {
                    setLookupTab("reg");
                    setSubmittedNotice(null);
                  }}
                  aria-pressed={lookupTab === "reg"}
                  className={`${tabBase} ${lookupTab === "reg" ? tabOn : tabOff}`}
                >
                  <Car
                    size={15}
                    strokeWidth={1.9}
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
                  aria-pressed={lookupTab === "model"}
                  className={`${tabBase} ${lookupTab === "model" ? tabOn : tabOff}`}
                >
                  <Layers
                    size={15}
                    strokeWidth={1.9}
                    className="shrink-0"
                    aria-hidden
                  />
                  <span className="text-left">
                    Choose your model &amp; variant
                  </span>
                </button>
              </div>

              <form onSubmit={handleQuoteSubmit} className="mt-3 space-y-2.5">
                <div className="flex items-stretch overflow-hidden rounded-[14px] border border-white/85 bg-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md focus-within:border-[#0A3821] focus-within:bg-white/85 focus-within:ring-2 focus-within:ring-[#0A3821]/15">
                  <span className="flex shrink-0 flex-col items-center justify-center gap-0.5 bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)] px-3 font-sans text-[12px] font-medium leading-[1.4] tracking-[0.08em] text-white">
                    <UkFlag />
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
                    className="w-full min-w-0 bg-transparent px-3.5 py-2.5 font-sans text-[14px] font-normal leading-[1.6] text-[#1B1C1C] placeholder:text-[#202122]/45 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-[1fr_0.75fr_1.25fr] sm:gap-2.5">
                  {(["Engine only", "Used", "Reconditioned"] as const).map(
                    (option) => {
                      const active = selectedCondition === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedCondition(option)}
                          aria-pressed={active}
                          className={`flex min-h-[38px] items-center justify-center gap-1.5 rounded-full border px-2 py-1.5 font-sans text-[12px] font-medium leading-[1.4] backdrop-blur-md transition-all ${
                            active
                              ? "border-[#0A3821]/40 bg-white/90 text-[#0A3821] shadow-[0_4px_12px_rgba(10,56,33,0.12)]"
                              : "border-white/80 bg-white/60 text-[#202122] hover:bg-white/80"
                          }`}
                        >
                          {active ? (
                            <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#0A3821] text-white">
                              <Check size={10} strokeWidth={2.5} aria-hidden />
                            </span>
                          ) : (
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-[#202122]/35"
                              aria-hidden
                            />
                          )}
                          <span className="whitespace-nowrap">{option}</span>
                        </button>
                      );
                    }
                  )}
                </div>

                <button
                  type="submit"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(135deg,#174F31_0%,#0F4328_100%)] px-4 py-2.5 font-sans text-[15px] font-medium leading-[1.4] text-white shadow-[0_10px_22px_rgba(10,56,33,0.24)] transition-all hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A3821] active:scale-[0.99]"
                >
                  <span className="text-center">
                    Request Current Price &amp; Availability
                  </span>
                  <ArrowRight
                    size={17}
                    strokeWidth={2}
                    className="shrink-0"
                    aria-hidden
                  />
                </button>

                {submittedNotice && (
                  <p
                    role="status"
                    className="rounded-[14px] border border-[#0A3821]/25 bg-white/75 px-3.5 py-2 font-sans text-[13px] font-normal leading-[1.5] text-[#0A3821] backdrop-blur-md"
                  >
                    {submittedNotice}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        <div className="mt-4 sm:mt-5 lg:mt-5">
          <div data-fade-up className="text-left">
            <h3 className="font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1B1C1C] opacity-100 min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
              Used, Reconditioned and Rebuilt {modelName}{" "}
              <span className="font-serif font-medium italic text-[#0A3821]">
                Engines
              </span>
            </h3>
            <span
              aria-hidden
              className="mt-1.5 block h-[2.5px] w-14 bg-[#0A3821] sm:w-16"
            />
          </div>

          <ul className="mt-3 grid min-w-0 grid-cols-1 gap-3.5 sm:mt-4 lg:grid-cols-3 lg:gap-4 xl:gap-5">
            {engineTypes.map((item, idx) => (
              <li
                key={`${item.title}-${idx}`}
                data-type-col
                className="min-w-0 lg:[filter:drop-shadow(0_12px_22px_rgba(10,56,33,0.09))]"
              >
                <div
                  className={`${GLASS_SURFACE} relative flex h-full min-w-0 items-center gap-3.5 overflow-hidden rounded-[22px] p-3.5 sm:gap-4 sm:px-5 sm:py-3.5 lg:pl-6 lg:pr-6 xl:pl-7 xl:pr-7`}
                >
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute inset-y-0 right-0 hidden w-1.5 lg:block ${GREEN_GRADIENT}`}
                  />
                  <EngineTypeGlyph kind={item.icon} />
                  <span
                    aria-hidden
                    className="h-14 w-[1.5px] shrink-0 self-center bg-[#1B1C1C]/20"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-serif text-[21px] font-semibold leading-[1.25] text-[#0A3821] sm:text-[23px] min-[1440px]:text-[25px]">
                      {item.title}
                    </h4>
                    <p className="mt-1 font-sans text-[13.5px] font-normal leading-[1.5] text-[#202122] sm:text-[14px]">
                      {item.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div
            className={`${GLASS_SURFACE} mt-3 flex min-w-0 flex-col overflow-hidden rounded-[20px] sm:mt-3.5 sm:flex-row sm:items-center`}
          >
            <span
              className={`inline-flex w-full shrink-0 items-center justify-center gap-2 px-7 py-2.5 text-white sm:w-auto sm:px-10 ${GREEN_GRADIENT}`}
            >
              <ShieldCheck size={28} strokeWidth={2.2} aria-hidden />
              <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.14em] sm:sr-only">
                Quote Guarantee
              </span>
            </span>
            <span
              aria-hidden
              className="hidden h-7 w-[1.5px] shrink-0 bg-[#1B1C1C]/20 sm:ml-4 sm:block"
            />
            <p className="px-4 py-2 text-center font-serif text-[16px] font-normal italic leading-[1.4] text-[#202122] sm:px-5 sm:py-2.5 sm:text-left sm:text-[18px]">
              {bottomConfirmation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}