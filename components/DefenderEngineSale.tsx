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
const HERO_LAST_IMAGE = "images/front.png";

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
  const cls = "text-[#0A3821]";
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

      {icon === "tools" ? (
        <span className="relative z-10 grid place-items-center text-[#0A3821]">
          <Wrench size={22} strokeWidth={2.1} className="-rotate-45" />
          <Wrench size={22} strokeWidth={2.1} className="absolute rotate-45" />
        </span>
      ) : icon === "coins" ? (
        <Coins size={24} strokeWidth={2.1} className={`relative z-10 ${cls}`} />
      ) : (
        (() => {
          const Icon = icon;
          return <Icon size={24} strokeWidth={2.1} className={`relative z-10 ${cls}`} />;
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
      strokeWidth="2.1"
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

function EngineTypeGlyph({ kind }: { kind: "used" | "reconditioned" | "rebuilt" }) {
  if (kind === "reconditioned") {
    return (
      <span
        aria-hidden
        className="relative grid h-14 w-14 shrink-0 place-items-center text-[#0A3821] sm:h-16 sm:w-16"
      >
        <RefreshCw
          size={52}
          strokeWidth={2}
          className="sm:h-[58px] sm:w-[58px]"
        />
        <Settings
          size={21}
          strokeWidth={2.1}
          className="absolute sm:h-[24px] sm:w-[24px]"
        />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className="relative grid h-14 w-14 shrink-0 place-items-center text-[#0A3821] sm:h-16 sm:w-16"
    >
      <EngineSvg className="h-12 w-12 sm:h-[58px] sm:w-[58px]" />
      {kind === "rebuilt" && (
        <Settings
          size={20}
          strokeWidth={2.2}
          className="absolute -bottom-0.5 right-0 rounded-full bg-white/90 sm:h-[22px] sm:w-[22px]"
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
          { y: 18, opacity: 0.75 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 96%",
              end: "top 78%",
              scrub: 0.5,
            },
          }
        );
      });

      qa("[data-sale-row]").forEach((row) => {
        gsap.fromTo(
          row,
          { x: -16, opacity: 0.65 },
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
          { y: 16 + index * 3, opacity: 0.7 },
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
      className="relative isolate overflow-x-clip bg-[#F8F4F1] py-6 text-[#202122] sm:py-8 lg:py-9"
    >
      {/* Clearer sectionone.png background with soft vertical edge blending */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#F8F4F1]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, #000 48px, #000 calc(100% - 48px), transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0, #000 48px, #000 calc(100% - 48px), transparent 100%)",
        }}
      >
        <Image
          src={BACKGROUND_SRC}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#F8F4F1]/25" />
      </div>

      <div className={`${WRAP} relative z-10`}>
        {/* ===== TOP BAND: engine-only details | hero image + quote card ===== */}
        <div className="grid min-w-0 items-center gap-6 lg:grid-cols-[minmax(0,0.98fr)_minmax(0,1.22fr)] lg:gap-5 xl:gap-7">
          {/* Left: kicker, heading, 5 plain rows */}
          <div className="min-w-0">
            <div data-fade-up>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#0A3821]" aria-hidden />
                <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.2em] text-[#1B1C1C]">
                  Land Rover Defender
                </span>
              </div>

              <h2 className="mt-2 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1B1C1C] min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
                Defender Engines for Sale:
                <span className="mt-1 block font-serif text-[32px] font-medium italic leading-[1.12] tracking-[-0.02em] text-[#0A3821] min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
                  Engine Only with UK Delivery
                </span>
              </h2>

              <span
                aria-hidden
                className="mt-3 block h-[3px] w-14 bg-[#0A3821] sm:w-16"
              />
            </div>

            <ul className="mt-4 flex min-w-0 flex-col divide-y divide-[#E5E5E0]/80 sm:mt-5">
              {ENGINE_ONLY_POINTS.map((item) => (
                <li
                  key={item.label}
                  data-sale-row
                  className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-3 py-2 sm:grid-cols-[44px_136px_1px_minmax(0,1fr)] sm:items-center sm:gap-3.5"
                >
                  <LeftRowIcon icon={item.icon} />

                  <div className="min-w-0 sm:contents">
                    <span className="block font-serif text-[18px] font-medium italic leading-[1.2] text-[#0A3821] sm:text-[19px]">
                      {item.label}
                    </span>
                    <span
                      aria-hidden
                      className="hidden h-8 w-px bg-[#0A3821]/25 sm:block"
                    />
                    <p className="mt-0.5 font-sans text-[14px] font-normal leading-[1.55] text-[#202122] sm:mt-0">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: clean car image + overlapping liquid-glass quote card */}
          <div
            data-fade-up
            className="relative min-w-0 lg:-mr-10 min-[1440px]:-mr-[60px]"
          >
            <div className="relative mx-auto h-[290px] w-full max-w-[860px] min-[400px]:h-[335px] sm:h-[420px] lg:h-[495px] xl:h-[540px]">
              <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                <img
                  src={HERO_LAST_IMAGE}
                  alt="Land Rover Defender"
                  className="pointer-events-none h-full w-full scale-105 object-contain object-center"
                />
              </div>
            </div>

            <div
              className={`${GLASS_CARD} relative z-20 mx-auto -mt-6 w-[calc(100%-16px)] max-w-[440px] rounded-[28px] p-4 sm:p-5 lg:-mt-12 lg:max-w-[440px] xl:absolute xl:right-3 xl:top-1/2 xl:mx-0 xl:mt-0 xl:w-[min(430px,54%)] xl:-translate-y-1/2 min-[1440px]:right-4`}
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
                <span className="font-serif text-[24px] font-medium italic leading-[1.2] text-[#0A3821] sm:text-[26px] min-[1440px]:text-[30px]">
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

        {/* ===== LOWER BAND: Used / Reconditioned / Rebuilt ===== */}
        <div className="mt-7 sm:mt-8 lg:mt-9">
          <div data-fade-up className="text-left">
            <h3 className="font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1B1C1C] opacity-100 min-[375px]:text-[36px] sm:text-[45px] min-[1440px]:text-[52px]">
              Used, Reconditioned and Rebuilt Land Rover Defender{" "}
              <span className="font-serif font-medium italic text-[#0A3821]">
                Engines
              </span>
            </h3>
            <span
              aria-hidden
              className="mt-2 block h-[2.5px] w-14 bg-[#0A3821] sm:w-16"
            />
          </div>

          <ul className="mt-4 grid min-w-0 grid-cols-1 gap-4 sm:mt-5 lg:grid-cols-3 lg:gap-4 xl:gap-5">
            {ENGINE_TYPES.map((item) => (
              <li
                key={item.title}
                data-type-col
                className="min-w-0 lg:[filter:drop-shadow(0_12px_22px_rgba(10,56,33,0.09))]"
              >
                <div
                  className={`${GLASS_SURFACE} relative flex h-full min-w-0 items-center gap-3.5 overflow-hidden rounded-[22px] p-4 sm:gap-4 sm:px-5 sm:py-4 lg:pl-6 lg:pr-6 xl:pl-7 xl:pr-7`}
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
                    <h4 className="font-serif text-[20px] font-medium leading-[1.25] text-[#1B1C1C] sm:text-[22px] min-[1440px]:text-[24px]">
                      {item.title}
                    </h4>
                    <p className="mt-1 font-sans text-[13.5px] font-normal leading-[1.55] text-[#202122] sm:text-[14px]">
                      {item.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Bottom liquid-glass confirmation bar */}
          <div
            className={`${GLASS_SURFACE} mt-4 flex min-w-0 flex-col overflow-hidden rounded-[20px] sm:flex-row sm:items-center`}
          >
            <span
              className={`inline-flex w-full shrink-0 items-center justify-center gap-2 px-7 py-3 text-white sm:w-auto sm:px-10 ${GREEN_GRADIENT}`}
            >
              <ShieldCheck size={26} strokeWidth={2} aria-hidden />
              <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.14em] sm:sr-only">
                Quote Guarantee
              </span>
            </span>
            <span
              aria-hidden
              className="hidden h-7 w-[1.5px] shrink-0 bg-[#1B1C1C]/20 sm:ml-4 sm:block"
            />
            <p className="px-4 py-2.5 text-center font-serif text-[16px] font-normal italic leading-[1.4] text-[#202122] sm:px-5 sm:py-3 sm:text-left sm:text-[18px]">
              {BOTTOM_CONFIRMATION}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}