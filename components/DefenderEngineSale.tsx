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

/** Brand palette: Forest #063C29, Emerald #08794D, Near Black #121816 */
const WRAP =
  "mx-auto w-full max-w-[1600px] px-4 sm:px-7 lg:px-10 min-[1440px]:px-[60px]";
const SLANT_BADGE = "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)";
const GREEN_GRADIENT = "bg-[linear-gradient(135deg,#08794D_0%,#063C29_100%)]";

/**
- Hero image: a Defender in a bright showroom, about 1900x1000 (landscape), car on the left/centre.
- Use "object-contain object-center" instead if the file is a cut-out of the vehicle on white.
 */
const HERO_LAST_IMAGE = "/images/hero-car.webp";
const HERO_FIT = "object-contain object-center";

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

/** Plain outline icons for the left rows (no hexagon, as in the design). */
function LeftRowIcon({ icon }: { icon: "tools" | "coins" | LucideIcon }) {
  const cls = "text-[#08794D]";
  if (icon === "tools") {
    return (
      <span className="relative grid h-8 w-8 place-items-center text-[#08794D]">
        <Wrench size={23} strokeWidth={1.8} className="-rotate-45" aria-hidden />
        <Wrench
          size={23}
          strokeWidth={1.8}
          className="absolute rotate-45"
          aria-hidden
        />
      </span>
    );
  }
  if (icon === "coins") {
    return <Coins size={26} strokeWidth={1.7} className={cls} aria-hidden />;
  }
  const Icon = icon;
  return <Icon size={26} strokeWidth={1.7} className={cls} aria-hidden />;
}

/** Outline engine glyph (same drawing as the Engines section). */
function EngineSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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
        className="relative grid h-12 w-12 shrink-0 place-items-center text-[#08794D] sm:h-14 sm:w-14"
      >
        <RefreshCw
          size={44}
          strokeWidth={1.6}
          className="sm:h-[50px] sm:w-[50px]"
        />
        <Settings
          size={19}
          strokeWidth={1.8}
          className="absolute sm:h-[21px] sm:w-[21px]"
        />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className="relative grid h-12 w-12 shrink-0 place-items-center text-[#08794D] sm:h-14 sm:w-14"
    >
      <EngineSvg className="h-11 w-11 sm:h-[50px] sm:w-[50px]" />
      {kind === "rebuilt" && (
        <Settings
          size={18}
          strokeWidth={2}
          className="absolute -bottom-0.5 right-0 rounded-full bg-white sm:h-5 sm:w-5"
        />
      )}
    </span>
  );
}

/** Tiny UK flag for the registration field. */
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
          { y: 20, opacity: 0.3 },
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
          { x: -16, opacity: 0.3 },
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
          { y: 16 + index * 3, opacity: 0.3 },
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
    "flex min-h-[42px] items-center justify-center gap-2 rounded-[12px] px-3 py-2 font-sans text-[12px] font-medium leading-[1.4] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08794D]";
  const tabOn =
    "bg-[linear-gradient(135deg,#08794D_0%,#063C29_100%)] text-white shadow-[0_8px_18px_rgba(6,60,41,0.24)]";
  const tabOff =
    "border border-[#E4EAE6] bg-white/80 text-[#121816] hover:bg-white";

  return (
    <section
      id="defender-engines-for-sale"
      ref={rootRef}
      className="relative isolate overflow-hidden bg-[#F7FAF8] py-8 text-[#121816] sm:py-10 lg:py-12"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.42), rgba(255,255,255,0.42)), url('/images/sectionone.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Green wedge, bottom-right (desktop only) */}
      <span
        aria-hidden
        className={`pointer-events-none absolute bottom-0 right-0 -z-[5] hidden h-[110px] w-[230px] lg:block ${GREEN_GRADIENT}`}
        style={{ clipPath: "polygon(100% 0,100% 100%,0 100%,38% 42%)" }}
      />
      {/* Faint hexagon outline, top-left (desktop only) */}
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        className="pointer-events-none absolute -left-12 top-24 -z-[5] hidden h-[130px] w-[130px] text-[#08794D]/15 lg:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M25 6h50l25 44-25 44H25L0 50z" />
      </svg>

      <div className={`${WRAP} relative z-10`}>
        {/* ===== TOP BAND: engine-only details | hero image + quote card ===== */}
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.18fr)] lg:gap-5 xl:gap-7">
          {/* Left: kicker, heading, 5 plain rows */}
          <div className="min-w-0">
            <div data-fade-up>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#063C29]" aria-hidden />
                <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.2em] text-[#121816]">
                  Land Rover Defender
                </span>
              </div>

              {/* H2: 44px at 1440px, weight 500, line-height 1.15; Green italic matches heading */}
              <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#121816] sm:text-[38px] min-[1440px]:text-[44px]">
                Defender Engines for Sale:
                <span className="mt-1 block font-serif text-[32px] font-medium italic leading-[1.15] text-[#08794D] sm:text-[38px] min-[1440px]:text-[44px]">
                  Engine Only with UK Delivery
                </span>
              </h2>

              <span
                aria-hidden
                className="mt-4 block h-[3px] w-14 bg-[#08794D] sm:w-16"
              />
            </div>

            <ul className="mt-7 flex min-w-0 flex-col divide-y divide-[#121816]/10 sm:mt-8">
              {ENGINE_ONLY_POINTS.map((item) => (
                <li
                  key={item.label}
                  data-sale-row
                  className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-3 py-3.5 sm:grid-cols-[40px_136px_1px_minmax(0,1fr)] sm:items-center sm:gap-3 sm:py-3.5"
                >
                  <span
                    aria-hidden
                    className="grid h-9 w-9 shrink-0 place-items-center sm:h-8 sm:w-8"
                  >
                    <LeftRowIcon icon={item.icon} />
                  </span>

                  <div className="min-w-0 sm:contents">
                    <span className="block font-serif text-[18px] font-medium italic leading-[1.2] text-[#063C29] sm:text-[19px]">
                      {item.label}
                    </span>
                    <span
                      aria-hidden
                      className="hidden h-8 w-px bg-[#063C29]/25 sm:block"
                    />
                    <p className="mt-0.5 font-sans text-[14px] font-normal leading-[1.6] text-[#121816]/90 sm:mt-0">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: slanted hero panel (bleeds to the right edge) + overlapping quote card */}
          <div
            data-fade-up
            className="relative min-w-0 lg:-mr-10 min-[1440px]:-mr-[60px]"
          >
            <div className="relative mx-auto h-[250px] w-full max-w-[680px] min-[400px]:h-[280px] sm:h-[340px] lg:h-[410px] xl:h-[450px]">
              <div className="absolute inset-0 overflow-hidden rounded-[22px] bg-[radial-gradient(circle_at_45%_58%,rgba(255,255,255,0.96)_0%,rgba(247,250,248,0.9)_58%,rgba(232,239,235,0.86)_100%)] lg:rounded-none lg:[clip-path:polygon(24%_0,100%_0,100%_100%,0_100%)]">
                <Image
                  src={HERO_LAST_IMAGE}
                  alt="Land Rover Defender in a bright showroom"
                  fill
                  priority
                  sizes="(min-width: 1280px) 680px, (min-width: 1024px) 600px, 92vw"
                  className={`pointer-events-none ${HERO_FIT}`}
                />
              </div>

              {/* Green + white slanted strips along the diagonal edge (desktop only) */}
              <span
                aria-hidden
                className={`pointer-events-none absolute inset-0 hidden lg:block ${GREEN_GRADIENT}`}
                style={{ clipPath: "polygon(24% 0,27% 0,3% 100%,0 100%)" }}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 hidden bg-white/80 lg:block"
                style={{ clipPath: "polygon(28% 0,30% 0,6% 100%,4% 100%)" }}
              />
            </div>

            {/* Frosted quote card */}
            <div className="relative z-20 mx-auto -mt-7 w-[calc(100%-16px)] max-w-[440px] rounded-[24px] border border-white/95 bg-white/80 p-4 shadow-[0_22px_46px_rgba(6,60,41,0.15),inset_0_1px_0_rgba(255,255,255,0.98)] backdrop-blur-xl sm:p-5 lg:absolute lg:right-[-2%] lg:top-1/2 lg:mx-0 lg:mt-0 lg:w-[min(420px,47%)] lg:-translate-y-1/2 min-[1440px]:right-[-3%]">
              {/* Green corner accent, top-right */}
              <span
                aria-hidden
                className="pointer-events-none absolute right-0 top-0 h-14 w-14 rounded-tr-[24px] border-r-2 border-t-2 border-[#08794D]"
              />

              <div className="flex items-center gap-2">
                <span aria-hidden className="h-[2px] w-5 bg-[#08794D]" />
                <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.2em] text-[#08794D]">
                  Instant Quote
                </span>
              </div>

              {/* H3: 30px at 1440px, weight 500, line-height 1.20 */}
              <h3 className="mt-2 font-serif text-[24px] font-medium leading-[1.2] tracking-[-0.015em] text-[#121816] sm:text-[26px] min-[1440px]:text-[30px]">
                Request Your Free{" "}
                <span className="font-serif text-[24px] font-medium italic leading-[1.2] text-[#063C29] sm:text-[26px] min-[1440px]:text-[30px]">
                  Engine Quote
                </span>
              </h3>

              <div className="mt-4 grid grid-cols-[0.88fr_1.12fr] gap-2">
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

              <form onSubmit={handleQuoteSubmit} className="mt-3.5 space-y-3">
                <div className="flex items-stretch overflow-hidden rounded-[12px] border border-[#E4EAE6] bg-white/85 focus-within:border-[#08794D] focus-within:ring-2 focus-within:ring-[#08794D]/15">
                  <span className="flex shrink-0 flex-col items-center justify-center gap-0.5 bg-[linear-gradient(135deg,#08794D_0%,#063C29_100%)] px-3 font-sans text-[12px] font-medium leading-[1.4] tracking-[0.08em] text-white">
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
                    className="w-full min-w-0 bg-transparent px-3.5 py-3 font-sans text-[14px] font-normal leading-[1.6] text-[#121816] placeholder:text-[#7E8A84] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                  {(["Engine only", "Used", "Reconditioned"] as const).map(
                    (option) => {
                      const active = selectedCondition === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedCondition(option)}
                          aria-pressed={active}
                          className={`flex min-h-[38px] items-center justify-center gap-1.5 rounded-full border px-1.5 py-1.5 font-sans text-[12px] font-medium leading-[1.4] transition-all ${
                            active
                              ? "border-[#08794D] bg-white text-[#063C29] shadow-[0_4px_10px_rgba(6,60,41,0.12)]"
                              : "border-[#E4EAE6] bg-white/80 text-[#121816] hover:bg-white"
                          }`}
                        >
                          {active ? (
                            <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#08794D] text-white">
                              <Check size={10} strokeWidth={2.5} aria-hidden />
                            </span>
                          ) : (
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-[#8F9D96]"
                              aria-hidden
                            />
                          )}
                          <span className="truncate">{option}</span>
                        </button>
                      );
                    }
                  )}
                </div>

                {/* CTA button: 15px, weight 500, line-height 1.40 */}
                <button
                  type="submit"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[12px] bg-[linear-gradient(135deg,#08794D_0%,#063C29_100%)] px-4 py-3 font-sans text-[15px] font-medium leading-[1.4] text-white shadow-[0_10px_22px_rgba(6,60,41,0.24)] transition-all hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08794D] active:scale-[0.99]"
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

                {/* Note / status: 13px, weight 400, line-height 1.50 */}
                {submittedNotice && (
                  <p
                    role="status"
                    className="rounded-[11px] border border-[#08794D]/25 bg-[#EEF6F1]/90 px-3.5 py-2 font-sans text-[13px] font-normal leading-[1.5] text-[#063C29]"
                  >
                    {submittedNotice}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Section divider with slanted green mark */}
        <div className="my-8 flex items-center sm:my-10 lg:my-12" aria-hidden>
          <span className="h-px flex-[0.95] bg-[#121816]/15" />
          <span
            className={`h-[3px] w-16 shrink-0 ${GREEN_GRADIENT}`}
            style={{ clipPath: SLANT_BADGE }}
          />
          <span className="h-px flex-1 bg-[#121816]/15" />
        </div>

        {/* ===== LOWER BAND: Used / Reconditioned / Rebuilt ===== */}
        {/* H3: 30px at 1440px, weight 500, line-height 1.20; Green italic matches heading */}
        <div data-fade-up className="text-left">
          <h3 className="font-serif text-[26px] font-medium leading-[1.2] tracking-[-0.015em] text-[#121816] sm:text-[28px] min-[1440px]:text-[30px]">
            Used, Reconditioned and Rebuilt Land Rover Defender{" "}
            <span className="font-serif text-[26px] font-medium italic leading-[1.2] text-[#08794D] sm:text-[28px] min-[1440px]:text-[30px]">
              Engines
            </span>
          </h3>
          <span
            aria-hidden
            className="mt-4 block h-[3px] w-14 bg-[#08794D] sm:w-16"
          />
        </div>

        <ul className="mt-7 grid min-w-0 grid-cols-1 gap-4 sm:mt-8 md:grid-cols-3 md:gap-6">
          {ENGINE_TYPES.map((item) => (
            <li
              key={item.title}
              data-type-col
              className="min-w-0 md:[filter:drop-shadow(0_12px_18px_rgba(6,60,41,0.12))]"
            >
              <div className="relative flex h-full min-w-0 items-center gap-3.5 overflow-hidden rounded-[18px] border border-[#E4EAE6] bg-white p-4 sm:gap-4 sm:px-6 sm:py-5 md:rounded-none md:border-0 md:pl-8 md:pr-9 md:[clip-path:polygon(26px_0,100%_0,calc(100%-26px)_100%,0_100%)]">
                {/* Green slanted right-edge accent (md+) */}
                <span
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 hidden md:block ${GREEN_GRADIENT}`}
                  style={{
                    clipPath:
                      "polygon(calc(100% - 4px) 0,100% 0,calc(100% - 26px) 100%,calc(100% - 30px) 100%)",
                  }}
                />
                <EngineTypeGlyph kind={item.icon} />
                <span
                  aria-hidden
                  className="h-14 w-px shrink-0 self-center bg-[#063C29]/20"
                />
                <div className="min-w-0 flex-1">
                  {/* H4: 24px at 1440px, weight 500, line-height 1.25 */}
                  <h4 className="font-serif text-[20px] font-medium leading-[1.25] text-[#121816] sm:text-[22px] min-[1440px]:text-[24px]">
                    {item.title}
                  </h4>
                  {/* Card description: 14px, weight 400, line-height 1.60 */}
                  <p className="mt-1 font-sans text-[14px] font-normal leading-[1.6] text-[#121816]/85">
                    {item.text}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Bottom confirmation pill with slanted badge hanging off the left */}
        <div className="mt-7 flex min-w-0 flex-col gap-2.5 rounded-[18px] border border-white/95 bg-white/90 p-2 shadow-[0_10px_24px_rgba(6,60,41,0.08)] backdrop-blur-md sm:mt-9 sm:flex-row sm:items-center sm:gap-5 sm:rounded-full sm:p-2 sm:pr-8 lg:ml-[3%]">
          <span
            className={`inline-flex w-full shrink-0 items-center justify-center gap-2 px-8 py-3.5 text-white sm:w-auto sm:px-12 ${GREEN_GRADIENT}`}
            style={{ clipPath: SLANT_BADGE }}
          >
            <ShieldCheck size={24} strokeWidth={1.9} aria-hidden />
            <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.14em] sm:sr-only">
              Quote Guarantee
            </span>
          </span>
          <span
            aria-hidden
            className="hidden h-8 w-px bg-[#063C29]/25 sm:block"
          />
          <p className="px-2 pb-1 text-center font-serif text-[16px] font-normal italic leading-[1.4] text-[#121816]/90 sm:px-0 sm:pb-0 sm:text-left sm:text-[18px]">
            {BOTTOM_CONFIRMATION}
          </p>
        </div>
      </div>
    </section>
  );
}