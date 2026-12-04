"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Fuel, Zap } from "lucide-react";
import { ENGINES, gbp, type EngineEntry } from "@/lib/engines";
import { useScrollReveal } from "@/lib/useScrollReveal";
import SectionDivider, { CurvedInlineDivider } from "./SectionDivider";

/** Same wrapper as Header.tsx and Hero.tsx. */
const WRAP =
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

const SLANT = "polygon(32% 0,100% 0,100% 100%,0 100%)";

const DEFAULT_OVERLAY =
  "bg-[linear-gradient(180deg,rgba(248,244,241,0.72)_0%,rgba(248,244,241,0.42)_55%,rgba(248,244,241,0.22)_100%)] lg:bg-[linear-gradient(90deg,rgba(248,244,241,0.58)_0%,rgba(248,244,241,0.24)_55%,rgba(248,244,241,0.06)_100%)]";

const DIRECTORY_OVERLAY =
  "bg-[linear-gradient(180deg,rgba(248,244,241,0.34)_0%,rgba(248,244,241,0.12)_50%,rgba(248,244,241,0.24)_100%)]";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

/** Outline engine icon matching the first two cards. */
function EngineIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M5 19v10M5 24h5" />
      <path d="M10 17h7v-4h14v4h5l3 3v12l-3 3h-5v4H19l-5-5v-5h-4" />
      <path d="M20 13V9h8v4M24 23v8M20 27h8" />
    </svg>
  );
}

/** Crisp outline Defender silhouette matching the engine icon weight. */
function DefenderBodyIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M9 24l3.5-8.5A3 3 0 0 1 15.3 14h17.4a3 3 0 0 1 2.8 1.5L39 24" />
      <path d="M6 24h36v10a2 2 0 0 1-2 2h-2v3h-5v-3H15v3h-5v-3H8a2 2 0 0 1-2-2V24z" />
      <path d="M11 29h6M31 29h6" />
      <circle cx="24" cy="29" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Crisp outline map pin matching the engine icon weight. */
function EuropePinIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M24 41s11-11.2 11-21a11 11 0 1 0-22 0c0 9.8 11 21 11 21z" />
      <circle cx="24" cy="20" r="4.5" />
    </svg>
  );
}

const INFO = [
  {
    icon: EngineIcon,
    title: "Defender L316 (2012–2016)",
    text: "One engine, the 2.2 Puma diesel, across 90, 110 and 130.",
  },
  {
    icon: EngineIcon,
    title: "Defender L663 (2020 onward)",
    text: "2.0 four-cylinder and 3.0 six-cylinder Ingenium engines in petrol, diesel and plug-in hybrid, plus V8s.",
  },
  {
    icon: DefenderBodyIcon,
    title: "90, 110 or 130",
    text: "Doesn't decide the engine. Build year and badge do.",
  },
  {
    icon: EuropePinIcon,
    title: "Vehicles from Europe",
    text: "We regularly work on vehicles brought over or recovered from Europe. Recovery is quoted individually.",
  },
] as const;

function Stage() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const strip = stage.querySelector<HTMLElement>("[data-dark-band]");
        if (strip) {
          gsap.to(strip, {
            xPercent: -2.5,
            duration: 4.8,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }
      }, stage);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={stageRef}
      data-stage
      className="relative mx-auto w-full max-w-[560px] min-w-0 sm:max-w-[640px] lg:ml-auto lg:mr-0 lg:max-w-[700px] xl:max-w-[760px]"
    >
      <div className="relative aspect-[16/10] w-full sm:aspect-[16/9.5] lg:aspect-[16/9]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[10%] bottom-[3%] z-0 h-6 rounded-[100%] bg-[#0A3821]/15 blur-lg sm:inset-x-[13%] sm:h-7"
        />

        <div
          aria-hidden
          data-dark-band
          className="pointer-events-none absolute -top-5 right-[-16px] z-0 h-[96%] w-[46%] sm:-top-7 sm:right-[-24px] sm:w-[42%] lg:-top-9 lg:right-[-32px] xl:right-[-48px] xl:w-[40%]"
        >
          <div
            className="h-full w-full bg-[linear-gradient(155deg,#174F31_0%,#0A3821_58%,#062616_100%)] shadow-[0_18px_36px_rgba(10,56,33,0.18)]"
            style={{ clipPath: SLANT }}
          >
            <svg
              viewBox="0 0 120 120"
              className="ml-auto mr-[10%] mt-[24%] h-14 w-14 text-white/30 sm:h-16 sm:w-16 lg:h-20 lg:w-20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <polygon points="60,8 106,34 106,86 60,112 14,86 14,34" />
            </svg>
          </div>
        </div>

        <div
          data-showcase-viewport
          className="absolute inset-0 z-10 flex items-end justify-center px-1 pb-[2%] pt-[2%] sm:px-2"
        >
          <Image
            src="/images/twooo.png"
            alt="Land Rover Defender showcase view"
            width={900}
            height={600}
            priority
            sizes="(min-width: 1280px) 760px, (min-width: 1024px) 680px, (min-width: 640px) 88vw, 96vw"
            className="max-h-full w-auto max-w-[100%] object-contain drop-shadow-[0_14px_20px_rgba(10,56,33,0.16)]"
          />
        </div>
      </div>
    </div>
  );
}

function EngineCard({ e }: { e: EngineEntry }) {
  const FuelIcon = e.fuel === "Hybrid" ? Zap : Fuel;
  return (
    <li className="relative min-w-0">
      <div className="glass-frosted group relative flex h-full flex-col justify-between overflow-hidden p-4 pt-11 shadow-[0_6px_20px_rgba(10,56,33,0.05)] transition-all duration-200 hover:border-racing/35 active:scale-[0.995] sm:p-5 sm:pt-11 xl:p-6 xl:pt-11">
        <span
          className="green-fill absolute right-3 top-0 flex h-7 max-w-[calc(100%-1.5rem)] items-center truncate pl-5 pr-5 font-sans text-[11px] font-medium leading-none tracking-[0.01em] text-white shadow-[0_4px_10px_rgba(10,56,33,0.16)] sm:right-5 sm:h-8 sm:pl-8 sm:pr-9 sm:text-[12px]"
          style={{
            clipPath: "polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
            borderRadius: "0 0 6px 6px",
          }}
        >
          <span className="truncate font-medium">{e.generation}</span>
          <span
            aria-hidden
            className="mx-2 h-3 w-px shrink-0 bg-white/45 sm:mx-2.5 sm:h-3.5"
          />
          <span className="shrink-0">{e.years}</span>
        </span>

        <div className="flex flex-1 items-start gap-3 min-[400px]:items-center sm:gap-3.5 xl:gap-4">
          <div className="relative shrink-0">
            <Image
              src={`/images/engine-${e.image}.png`}
              alt=""
              width={387}
              height={343}
              className="h-auto w-[72px] min-[375px]:w-[84px] sm:w-[96px] lg:w-[82px] xl:w-[124px]"
              sizes="(min-width: 1280px) 124px, (min-width: 1024px) 82px, (min-width: 640px) 96px, 84px"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="break-words font-serif text-[19px] font-medium leading-[1.18] text-obsidian min-[375px]:text-[20px] sm:text-[21px] lg:text-[19px] xl:text-[24px]">
              {e.name}
            </h3>
            <p className="mt-1 break-words font-sans text-[13px] font-normal leading-[1.45] text-graphite sm:text-[14px] sm:leading-[1.55]">
              {e.detail}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[12px] font-normal leading-[1.4] text-graphite sm:gap-x-2.5 sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5">
                <FuelIcon
                  size={14}
                  strokeWidth={1.7}
                  aria-hidden
                  className="shrink-0 text-racing sm:h-[15px] sm:w-[15px]"
                />
                <span>{e.fuel}</span>
              </span>
              <span
                aria-hidden
                className="h-3 w-px bg-obsidian/25 sm:h-3.5"
              />
              <span className="break-words text-obsidian/90">
                <span className="text-graphite">Code:</span> {e.code}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-2.5 rounded-xl bg-alabaster px-3.5 py-2.5 sm:mt-4 sm:gap-3 xl:px-4">
          <div className="min-w-0 flex-1">
            <span className="block font-sans text-[10px] font-medium uppercase tracking-wider text-graphite/80 sm:hidden lg:block xl:hidden">
              Rebuild / Supply &amp; Fit From
            </span>
            <p className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5 font-sans text-[12px] font-normal leading-tight text-graphite sm:mt-0 sm:gap-x-2 sm:text-[13px]">
              <span className="hidden sm:inline lg:hidden xl:inline">From:</span>
              <span className="price-fig !whitespace-normal inline-flex flex-wrap items-baseline gap-x-1.5 tabular-nums text-[18px] font-medium leading-[1.15] min-[375px]:text-[20px] sm:text-[21px] lg:text-[19px] xl:text-[26px] 2xl:text-[28px]">
                <span className="whitespace-nowrap">{gbp(e.rebuild)}</span>
                <span className="font-normal text-obsidian/35">/</span>
                <span className="whitespace-nowrap">{gbp(e.supplyFit)}</span>
              </span>
            </p>
          </div>
          <span
            aria-hidden
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-racing text-white shadow-[0_3px_8px_rgba(10,56,33,0.22)] transition-colors group-hover:bg-cta sm:h-9 sm:w-9"
          >
            <ArrowRight size={15} className="sm:h-[17px] sm:w-[17px]" />
          </span>
        </div>

        <Link
          href={`/engines/${e.slug}`}
          className="group absolute inset-0 rounded-[18px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-racing"
          aria-label={`${e.name} ${e.detail}, ${e.generation} ${e.years}, code ${e.code}. Rebuild from ${gbp(e.rebuild)}, supply and fit from ${gbp(e.supplyFit)}`}
        />
      </div>
    </li>
  );
}

type Props = {
  fitmentNote?: string;
  backgroundSrc?: string;
  overlayClassName?: string;
  directoryBackgroundSrc?: string;
  directoryOverlayClassName?: string;
};

export default function EnginesGlance({
  fitmentNote,
  backgroundSrc = "/images/sectionbg.png",
  overlayClassName = DEFAULT_OVERLAY,
  directoryBackgroundSrc = "/images/sectionone.png",
  directoryOverlayClassName = DIRECTORY_OVERLAY,
}: Props) {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root);

  return (
    <section
      id="engines"
      ref={root}
      className="arch-section relative isolate overflow-x-clip pb-14 pt-8 sm:pb-16 sm:pt-12 lg:!pb-24 lg:!pt-16"
    >
      {backgroundSrc && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
          <Image
            src={backgroundSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          {overlayClassName && (
            <div className={`absolute inset-0 ${overlayClassName}`} />
          )}
        </div>
      )}

      <div className={WRAP}>
        {/* OVERVIEW */}
        <div className="grid min-w-0 items-center gap-5 sm:gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-6 xl:gap-10">
          <div className="min-w-0">
            <h2 className="break-words font-serif text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-obsidian min-[375px]:text-[34px] sm:text-[42px] min-[1440px]:text-[48px]">
              Land Rover Defender Engines
              <span className="mt-1 block font-medium italic text-racing">
                at a Glance
              </span>
            </h2>
            <span
              aria-hidden
              className="mt-3.5 block h-[2.5px] w-14 bg-racing sm:mt-4 sm:w-20"
            />
            <p className="mt-3.5 max-w-[540px] break-words font-sans text-[14.5px] font-normal leading-[1.6] text-graphite sm:mt-4 sm:text-[16px] xl:text-[16.5px]">
              The Defender name covers two mechanically unrelated vehicles: the
              earlier L316 and the modern L663. Body length alone
              can&rsquo;t identify a replacement engine, so we match yours by
              build year, badge and engine number.
            </p>
          </div>

          <Stage />
        </div>

        {/* FOUR COMPACT INFORMATION CARDS */}
        <ul className="mt-5 grid min-w-0 grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:-mt-3 lg:gap-5 xl:grid-cols-4">
          {INFO.map((c) => (
            <li
              key={c.title}
              className="glass-frosted flex min-w-0 items-center gap-3 rounded-[16px] border border-white/90 bg-white/88 px-3.5 py-2.5 shadow-[0_8px_24px_rgba(10,56,33,0.06)] backdrop-blur-md sm:gap-3.5 sm:px-4 sm:py-3"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center text-racing sm:h-12 sm:w-12">
                <c.icon
                  className="h-10 w-10 shrink-0 text-racing sm:h-11 sm:w-11"
                  aria-hidden
                />
              </span>

              <span
                aria-hidden
                className="h-9 w-[2px] shrink-0 rounded-full bg-racing/85 sm:h-10"
              />

              <div className="min-w-0 flex-1">
                <h3 className="break-words font-sans text-[14px] font-semibold leading-[1.25] text-obsidian sm:text-[14.5px]">
                  {c.title}
                </h3>
                <p className="mt-0.5 break-words font-sans text-[12.5px] font-normal leading-[1.42] text-graphite sm:text-[13px]">
                  {c.text}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <CurvedInlineDivider className="my-7 sm:my-10 lg:my-12" />

        {/* ENGINE DIRECTORY AREA */}
        <div className="relative">
          {directoryBackgroundSrc && (
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-8 -top-6 left-1/2 -z-10 w-screen -translate-x-1/2 [mask-image:linear-gradient(to_bottom,transparent_0,#000_56px)] sm:-bottom-14 sm:[mask-image:linear-gradient(to_bottom,transparent_0,#000_72px)] lg:-bottom-20"
            >
              <Image
                src={directoryBackgroundSrc}
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
              {directoryOverlayClassName && (
                <div
                  className={`absolute inset-0 ${directoryOverlayClassName}`}
                />
              )}
            </div>
          )}

          <div id="engine-directory" className="scroll-mt-20 sm:scroll-mt-24">
            <h2 className="max-w-[1000px] break-words font-serif text-[26px] font-medium leading-[1.15] tracking-[-0.02em] text-obsidian min-[375px]:text-[29px] sm:text-[38px] min-[1440px]:text-[44px]">
              Land Rover Defender Engines by Year, Generation and{" "}
              <em className="font-medium italic text-racing">Engine Code</em>
            </h2>
            <span
              aria-hidden
              className="mt-3 block h-[2px] w-12 bg-racing sm:mt-4 sm:w-16"
            />
            <p className="mt-3 break-words font-sans text-[14px] font-normal leading-[1.6] text-graphite sm:mt-4 sm:text-[16px]">
              Find your generation, year and engine code. The price column
              shows rebuild / supply &amp; fit starting prices.
            </p>
          </div>

          <ul className="mt-5 grid min-w-0 grid-cols-1 gap-3.5 sm:mt-7 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-4 xl:gap-6">
            {ENGINES.map((e) => (
              <EngineCard key={e.slug} e={e} />
            ))}
          </ul>

          <div className="mt-5 space-y-2.5 sm:mt-6">
            {fitmentNote && (
              <p className="glass-soft break-words px-3.5 py-3.5 font-sans text-[13px] font-normal leading-[1.55] text-graphite sm:px-6 sm:py-5">
                {fitmentNote}
              </p>
            )}
            <p className="glass-soft break-words border-l-4 border-l-racing px-3.5 py-3.5 font-sans text-[13px] font-normal leading-[1.55] text-graphite sm:px-6 sm:py-5">
              <strong className="font-medium text-racing">Price note:</strong>{" "}
              {PRICE_NOTE}
            </p>
          </div>
        </div>
      </div>
      <SectionDivider position="bottom" />
    </section>
  );
}