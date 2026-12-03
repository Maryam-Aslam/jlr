"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Car, Fuel, MapPin, Zap } from "lucide-react";
import { ENGINES, gbp, type EngineEntry } from "@/lib/engines";
import { useScrollReveal } from "@/lib/useScrollReveal";
import SectionDivider, { CurvedInlineDivider } from "./SectionDivider";

/** Same wrapper as Header.tsx and Hero.tsx. */
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

const SLANT = "polygon(28% 0,100% 0,72% 100%,0 100%)";

const DEFAULT_OVERLAY =
  "bg-[linear-gradient(180deg,rgba(248,244,241,0.8)_0%,rgba(248,244,241,0.45)_55%,rgba(248,244,241,0.16)_100%)] lg:bg-[linear-gradient(90deg,rgba(248,244,241,0.52)_0%,rgba(248,244,241,0.2)_55%,rgba(248,244,241,0.04)_100%)]";

const DIRECTORY_OVERLAY =
  "bg-[linear-gradient(180deg,rgba(248,244,241,0.34)_0%,rgba(248,244,241,0.12)_50%,rgba(248,244,241,0.24)_100%)]";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

const SHOWCASE_VIEWS = [
  {
    src: "/images/def110-front.webp",
    angle: "0° Front View",
    alt: "Land Rover Defender 110 Hard Top in Keswick Green, front view",
    width: 495,
    height: 487,
  },
  {
    src: "/images/def110-45.webp",
    angle: "45° Front Three-Quarter",
    alt: "Land Rover Defender 110 Hard Top in Keswick Green, 45-degree front view",
    width: 679,
    height: 451,
  },
  {
    src: "/images/def110-side.webp",
    angle: "90° Side Profile",
    alt: "Land Rover Defender 110 Hard Top in Keswick Green, side view",
    width: 949,
    height: 484,
  },
  {
    src: "/images/def110-rear.webp",
    angle: "135° Rear Three-Quarter",
    alt: "Land Rover Defender 110 Hard Top in Keswick Green, rear three-quarter view",
    width: 746,
    height: 515,
  },
] as const;

/** Outline engine icon (lucide has no engine glyph). */
function EngineIcon({ className = "" }: { className?: string }) {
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
    icon: Car,
    title: "90, 110 or 130",
    text: "Doesn't decide the engine. Build year and badge do.",
  },
  {
    icon: MapPin,
    title: "Vehicles from Europe",
    text: "We regularly work on vehicles brought over or recovered from Europe. Recovery is quoted individually.",
  },
] as const;

function Stage() {
  const [activeIdx, setActiveIdx] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIdxRef = useRef(0);

  const CYCLE_MS = 3600;

  const goToSlide = useCallback((nextIdx: number) => {
    const prevIdx = prevIdxRef.current;
    if (nextIdx === prevIdx) return;

    const currentEl = slideRefs.current[prevIdx];
    const nextEl = slideRefs.current[nextIdx];
    const direction =
      nextIdx > prevIdx ||
      (prevIdx === SHOWCASE_VIEWS.length - 1 && nextIdx === 0)
        ? 1
        : -1;

    prevIdxRef.current = nextIdx;
    setActiveIdx(nextIdx);

    if (currentEl && nextEl) {
      gsap.killTweensOf([currentEl, nextEl]);

      gsap.to(currentEl, {
        x: direction * -20,
        opacity: 0,
        duration: 0.35,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(currentEl, { pointerEvents: "none" });
        },
      });

      gsap.fromTo(
        nextEl,
        {
          x: direction * 20,
          opacity: 0,
          pointerEvents: "auto",
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
        }
      );
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      goToSlide((prevIdxRef.current + 1) % SHOWCASE_VIEWS.length);
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [goToSlide]);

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
            xPercent: -3,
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

  const currentView = SHOWCASE_VIEWS[activeIdx];

  return (
    <div
      ref={stageRef}
      data-stage
      className="relative mx-auto w-full max-w-[540px] min-w-0 sm:max-w-[600px] lg:ml-auto lg:mr-0 lg:max-w-[650px]"
    >
      <div className="mb-2.5 flex items-center justify-between gap-1.5 px-0.5 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:top-0 sm:z-20 sm:mb-0 sm:px-0">
        <div className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-hairline bg-white/95 px-2.5 py-1 font-sans text-[10.5px] font-medium leading-tight text-racing shadow-[0_2px_8px_rgba(10,56,33,0.06)] min-[375px]:text-[11px] sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[12px]">
          <span
            aria-hidden
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing sm:h-2 sm:w-2"
          />
          <span className="truncate">L316 110 Hard Top</span>
        </div>

        <div
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-racing px-2.5 py-1 font-sans text-[10.5px] font-medium leading-tight tracking-wide text-white shadow-[0_4px_12px_rgba(10,56,33,0.22)] min-[375px]:text-[11px] sm:px-3 sm:py-1.5 sm:text-[12px]"
          aria-live="off"
        >
          <span>{currentView.angle}</span>
        </div>
      </div>

      <div className="relative aspect-[4/3] w-full min-[420px]:aspect-[16/11] sm:aspect-[16/10] lg:aspect-[16/9]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[12%] bottom-[4%] z-0 h-5 rounded-[100%] bg-obsidian/15 blur-md sm:inset-x-[14%] sm:h-6"
        />

        <div
          aria-hidden
          data-dark-band
          className="pointer-events-none absolute right-[7%] top-[4%] z-0 h-[86%] w-[45%] sm:right-[6%] sm:top-0 sm:w-[40%]"
        >
          <div
            className="absolute inset-0 -translate-x-[14%] translate-y-[5%] rounded-b-lg bg-layer/85"
            style={{ clipPath: SLANT }}
          />
          <div
            className="absolute inset-0 rounded-b-lg bg-[linear-gradient(165deg,#174F31_0%,#0A3821_55%,#0E3F26_100%)] opacity-95"
            style={{ clipPath: SLANT }}
          />
        </div>

        <div data-showcase-viewport className="absolute inset-0 z-10">
          {SHOWCASE_VIEWS.map((view, idx) => {
            const isFirst = idx === 0;
            return (
              <div
                key={view.src}
                ref={(node) => {
                  slideRefs.current[idx] = node;
                }}
                aria-hidden={activeIdx !== idx}
                style={{
                  opacity: isFirst ? 1 : 0,
                  pointerEvents: isFirst ? "auto" : "none",
                }}
                className="absolute inset-0 flex items-end justify-center px-1 pb-[3%] pt-[2%] sm:px-2 sm:pb-[3%] sm:pt-[8%]"
              >
                <Image
                  src={view.src}
                  alt={view.alt}
                  width={view.width}
                  height={view.height}
                  priority={isFirst}
                  sizes="(min-width: 1024px) 620px, (min-width: 640px) 85vw, 95vw"
                  className="max-h-full w-auto max-w-[97%] object-contain drop-shadow-[0_10px_14px_rgba(10,56,33,0.12)] sm:max-w-[94%]"
                />
              </div>
            );
          })}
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

function SectionBottomStrip() {
  return (
    <div
      aria-hidden
      className="pointer-events-none relative inset-x-0 z-10 h-[24px] w-full overflow-hidden bg-white-arch sm:h-[32px] lg:h-[38px]"
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="block h-full w-full"
        fill="none"
      >
        <path
          d="M0 54C280 18 540 84 880 48S1260 14 1440 28V110H0Z"
          fill="#E9E4E1"
        />
        <path
          d="M0 72C320 42 640 94 960 64S1310 34 1440 44V110H0Z"
          fill="#F4F0EB"
        />
        <path
          d="M0 86C360 62 720 102 1040 76S1320 52 1440 58V110H0Z"
          fill="#F8F4F1"
        />
        <path
          d="M0 86C360 62 720 102 1040 76S1320 52 1440 58"
          stroke="#0A3821"
          strokeWidth="1.75"
        />
      </svg>
    </div>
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
      className="arch-section relative isolate overflow-x-clip pb-14 pt-8 sm:pb-16 sm:pt-14 lg:!pb-24 lg:!pt-20"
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

        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-[10%] -z-10 h-[320px] w-[320px] rounded-full bg-layer/80 blur-3xl sm:h-[420px] sm:w-[420px]"
        />

        <svg
          aria-hidden
          className="pointer-events-none absolute left-0 top-12 -z-10 h-[340px] w-[85%] text-racing/[0.065] [mask-image:radial-gradient(ellipse_at_left,#000_20%,transparent_72%)] sm:top-24 sm:h-[420px] sm:w-[46%]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <defs>
            <pattern
              id="eg-hex"
              width="56"
              height="97"
              patternUnits="userSpaceOnUse"
            >
              <path d="M28 2L54 17v30L28 62 2 47V17z M28 64v33 M0 80l28-16 28 16" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#eg-hex)" />
        </svg>

        <div className={WRAP}>
          {/* OVERVIEW */}
          <div className="grid min-w-0 items-center gap-6 sm:gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-8 xl:gap-12">
            <div className="min-w-0">
              <p className="eyebrow flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.12em] leading-[1.4] sm:gap-3 sm:text-[12px] sm:normal-case sm:tracking-normal">
                <span aria-hidden className="h-px w-6 bg-racing sm:w-11" />
                Two vehicles, one name
              </p>
              <h2 className="mt-2 break-words font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-obsidian min-[375px]:text-[31px] sm:mt-3 sm:text-[38px] min-[1440px]:text-[44px]">
                Land Rover Defender Engines
                <span className="block font-medium italic text-racing">
                  at a Glance
                </span>
              </h2>
              <span
                aria-hidden
                className="mt-3 block h-[2px] w-12 bg-racing sm:w-16"
              />
              <p className="mt-3 max-w-[560px] break-words font-sans text-[14px] font-normal leading-[1.6] text-graphite sm:mt-4 sm:text-[16px] xl:text-[17px]">
                The Defender name covers two mechanically unrelated vehicles: the
                earlier L316 and the modern L663. Body length alone
                can&rsquo;t identify a replacement engine, so we match yours by
                build year, badge and engine number.
              </p>
            </div>

            <Stage />
          </div>

          {/* FOUR COMPACT INFORMATION CARDS */}
          <ul className="mt-5 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:-mt-2 lg:gap-6 xl:grid-cols-4">
            {INFO.map((c) => (
              <li
                key={c.title}
                className="glass-frosted flex min-w-0 flex-col justify-center border-l-[3px] border-l-racing/75 px-4 py-3.5 sm:flex-row sm:items-center sm:gap-5 sm:border-l sm:px-6 sm:py-6"
              >
                <div className="flex items-center gap-3 sm:contents">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-racing/[0.08] sm:h-auto sm:w-auto sm:bg-transparent">
                    <c.icon
                      {...({ size: 36, strokeWidth: 1.6 } as object)}
                      className="h-5 w-5 shrink-0 text-racing sm:h-11 sm:w-11"
                      aria-hidden
                    />
                  </span>
                  <span
                    aria-hidden
                    className="hidden w-[2px] shrink-0 self-stretch rounded-full bg-racing sm:block"
                  />
                  <h3 className="font-sans text-[14px] font-medium leading-[1.3] text-obsidian sm:hidden">
                    {c.title}
                  </h3>
                </div>

                <div className="mt-2 min-w-0 flex-1 sm:mt-0">
                  <h3 className="hidden font-sans text-[15px] font-medium leading-[1.3] text-obsidian sm:block">
                    {c.title}
                  </h3>
                  <p className="font-sans text-[13.5px] font-normal leading-[1.55] text-graphite sm:mt-1 sm:text-[14px] sm:leading-[1.6]">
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