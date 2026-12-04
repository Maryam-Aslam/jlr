"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Car,
  Coins,
  Crosshair,
  FileText,
  Globe,
  Info,
  Settings,
  ShieldCheck,
  CircleCheck,
  type LucideIcon,
} from "lucide-react";
import SectionDivider, { CurvedInlineDivider } from "./SectionDivider";

/** Same wrapper as the other sections. */
const WRAP = "container-page";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Car,
    title: "Enter your registration",
    text: "We match the generation, year and badge.",
  },
  {
    icon: FileText,
    title: "Send what you have",
    text: "VIN, engine number, output, fuel type and a photo of the engine plate if you are unsure.",
  },
  {
    icon: Globe,
    title: "Imported or European-market vehicle?",
    text: "These can carry engine specifications not sold in the UK. The VIN and engine number settle it.",
  },
  {
    icon: ShieldCheck,
    title: "We confirm the code before we quote",
    text: "Matching covers the block, heads, sump, mountings, turbo hardware, injectors, emissions equipment and electronics, not just the badge.",
  },
];

type RouteKey = "rebuild" | "supply" | "engine";

const ROUTES: { key: RouteKey; label: string; recommended?: boolean }[] = [
  { key: "rebuild", label: "Rebuild your engine", recommended: true },
  { key: "supply", label: "Supply & fit" },
  { key: "engine", label: "Engine only" },
];

const FEATURES: {
  icon: LucideIcon;
  label: string;
  cells: Record<RouteKey, string>;
}[] = [
  {
    icon: Settings,
    label: "What you get",
    cells: {
      rebuild: "Your original engine, rebuilt",
      supply: "A replacement engine, supplied and fitted",
      engine: "A replacement engine delivered to you",
    },
  },
  {
    icon: Crosshair,
    label: "Best when",
    cells: {
      rebuild: "The engine can be recovered",
      supply: "The original can’t be recovered, or you prefer a swap",
      engine: "Your own garage is fitting it",
    },
  },
  {
    icon: Coins,
    label: "Price",
    cells: {
      rebuild: "From £4,794",
      supply: "From £5,340",
      engine: "Request Current Price & Availability",
    },
  },
  {
    icon: ShieldCheck,
    label: "Warranty",
    cells: {
      rebuild: "12 months, unlimited mileage",
      supply: "12 months unlimited mileage, subject to supply-and-fit terms",
      engine: "Confirmed on your quotation",
    },
  },
];

const REBUILD_REASONS = [
  "You keep your original engine and its engine number.",
  "There is no unknown donor history: mileage, repairs and how it was treated.",
  "Compatibility is built in. Outputs, turbos and electronics vary even on the same code.",
  "You know what was replaced.",
];

const CAVEAT =
  "We can’t promise a rebuild is possible until we inspect the engine, and a replacement is the right answer when the original can’t be recovered or you prefer a swap.";

/** One cell of the comparison: price row gets the serif price, the engine-only price a link. */
function CellValue({ feature, route }: { feature: (typeof FEATURES)[number]; route: RouteKey }) {
  const text = feature.cells[route];
  if (feature.label === "Price") {
    if (route === "engine") {
      return (
        <a
          href="#quote"
          className="inline-flex items-center gap-1 font-serif text-[16px] font-medium italic leading-[1.3] text-racing underline decoration-racing/50 underline-offset-4 transition-colors hover:decoration-racing sm:text-[17px]"
        >
          {text}
          <ArrowUpRight size={15} strokeWidth={2} aria-hidden className="shrink-0" />
        </a>
      );
    }
    return <span className="price-fig !text-[24px] xl:!text-[28px]">{text}</span>;
  }
  return <>{text}</>;
}

/** Two decorative hexagon outlines, as in the reference. */
function HexPair({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 190 120"
      className={`pointer-events-none absolute hidden lg:block ${className}`}
      fill="rgba(255,255,255,0.55)"
      stroke="rgba(255,255,255,0.95)"
      strokeWidth="3"
    >
      <polygon
        points="30,30 70,30 90,64 70,98 30,98 10,64"
        className="drop-shadow-[0_6px_10px_rgba(17,25,21,0.08)]"
      />
      <polygon
        points="110,6 150,6 170,40 150,74 110,74 90,40"
        className="drop-shadow-[0_6px_10px_rgba(17,25,21,0.08)]"
      />
    </svg>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-3 sm:gap-4">
      <span aria-hidden className="h-px w-7 bg-racing sm:w-11" />
      {children}
    </p>
  );
}

export default function IdentifyEngine() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const qa = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
      const scrub = (
        target: HTMLElement,
        from: gsap.TweenVars,
        to: gsap.TweenVars,
        start = "top 94%",
        end = "top 72%"
      ) =>
        gsap.fromTo(target, from, {
          ...to,
          ease: "none",
          scrollTrigger: { trigger: target, start, end, scrub: 0.45 },
        });

      qa("[data-fade-up]").forEach((n) => scrub(n, { y: 20, opacity: 0.5 }, { y: 0, opacity: 1 }));
      qa("[data-step]").forEach((n, i) =>
        scrub(n, { y: 24 + i * 4, opacity: 0.5 }, { y: 0, opacity: 1 }, "top 96%", "top 76%")
      );
      qa("[data-step-line]").forEach((n) =>
        scrub(n, { scaleX: 0 }, { scaleX: 1 }, "top 92%", "top 60%")
      );
      qa("[data-row]").forEach((n) =>
        scrub(n, { y: 12, opacity: 0.55 }, { y: 0, opacity: 1 }, "top 98%", "top 82%")
      );
      qa("[data-route-card]").forEach((n, i) =>
        scrub(n, { y: 20 + i * 4, opacity: 0.5 }, { y: 0, opacity: 1 }, "top 96%", "top 78%")
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="identify-engine"
      ref={rootRef}
      className="relative isolate overflow-x-clip bg-alabaster pb-14 pt-10 text-obsidian sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16"
    >
      {/* soft cream wash + large swoosh, same family as the other sections */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_0%,rgba(255,255,255,0.95),transparent_55%),linear-gradient(180deg,#FBF9F6_0%,#F6F2EE_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[44%] -z-10 hidden h-[420px] overflow-hidden lg:block"
      >
        <div className="h-full w-full rounded-t-[100%] border-t border-white/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.8)_0%,rgba(240,235,229,0.4)_65%,transparent_100%)]" />
      </div>

      <div className={WRAP}>
        {/* ======================= PART 1: FOUR-STEP IDENTIFICATION ======================= */}
        <div className="relative" data-fade-up>
          <HexPair className="-top-2 right-[6%] h-[120px] w-[190px]" />
          <Eyebrow>Exact fitment verification</Eyebrow>
          <h2 className="mt-3 max-w-[760px] font-serif text-[30px] font-medium leading-[1.08] tracking-[-0.015em] sm:text-[40px] xl:text-[48px]">
            How to Identify the Right
            <span className="block italic text-racing">Land Rover Defender Engine</span>
          </h2>
        </div>

        <ol className="relative mt-8 grid min-w-0 gap-4 sm:mt-10 md:grid-cols-2 md:gap-x-5 md:gap-y-9 xl:grid-cols-4 xl:gap-5">
          {/* connecting line (desktop only, runs through the four numbers) */}
          <span
            aria-hidden
            data-step-line
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[22px] z-0 hidden h-px origin-left bg-racing/45 xl:block"
          />
          {/* vertical line (phones) */}
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-6 left-[21px] top-6 z-0 w-px bg-racing/35 md:hidden"
          />

          {STEPS.map((s, i) => (
            <li
              key={s.title}
              data-step
              className="relative z-10 flex min-w-0 gap-3.5 md:flex-col md:gap-0"
            >
              <span
                aria-hidden
                className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#2F8F63,#14573A_55%,#0A3821)] font-serif text-[18px] font-medium text-white shadow-[0_6px_14px_rgba(10,56,33,0.28)] ring-4 ring-alabaster md:mx-auto xl:mx-auto"
              >
                0{i + 1}
              </span>

              <div className="glass-frosted relative min-w-0 flex-1 border-t-[3px] border-t-racing p-4 sm:p-5 md:mt-3 md:flex-1">
                <s.icon size={34} strokeWidth={1.5} aria-hidden className="text-racing" />
                <h3 className="mt-2.5 font-serif text-[22px] font-medium leading-[1.12] text-obsidian sm:text-[24px]">
                  {s.title}
                </h3>
                <p className="mt-2 font-sans text-[13.5px] leading-[1.55] text-graphite sm:text-[14px]">
                  {s.text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* ======================= PART 2: SERVICE ROUTE COMPARISON ======================= */}
        {/* approved layered divider between the two parts */}
        <CurvedInlineDivider className="mt-12 sm:mt-14 lg:mt-16" />

        <div className="relative mt-6 sm:mt-8">
          <HexPair className="-top-2 right-[8%] h-[120px] w-[190px]" />

          <div data-fade-up className="relative">
            <Eyebrow>Choose your service route</Eyebrow>
            <h2 className="mt-3 max-w-[820px] font-serif text-[30px] font-medium leading-[1.08] tracking-[-0.015em] sm:text-[40px] xl:text-[48px]">
              Rebuild, Supply &amp; Fit or Engine Only:
              <span className="block italic text-racing">Which Is Right for Your Defender?</span>
            </h2>
          </div>

          {/* Four-column comparison table (tablet and desktop) */}
          <div data-fade-up className="glass-frosted relative mt-8 hidden !overflow-visible md:block lg:mt-10">
            <table className="w-full table-fixed border-collapse text-left">
              <caption className="sr-only">
                Comparison of rebuild, supply and fit, and engine only for Land Rover Defender engines
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[21%] px-4 py-5 align-bottom font-serif text-[20px] font-medium text-obsidian lg:px-6 lg:text-[22px]">
                    Feature
                  </th>
                  {ROUTES.map((r) => (
                    <th
                      key={r.key}
                      scope="col"
                      className={`px-4 align-bottom font-serif text-[20px] font-medium text-obsidian lg:px-6 lg:text-[22px] ${
                        r.recommended
                          ? "relative rounded-t-[18px] border-t-[3px] border-t-racing bg-racing/[0.07] pb-5 pt-9"
                          : "py-5"
                      }`}
                    >
                      {r.recommended && (
                        <span
                          className="absolute left-1/2 top-2.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-racing px-3.5 py-1 font-sans text-[10.5px] font-medium uppercase tracking-[0.1em] text-white shadow-[0_4px_10px_rgba(10,56,33,0.22)]"
                        >
                          Recommended route
                        </span>
                      )}
                      {r.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEATURES.map((f, rowIdx) => (
                  <tr key={f.label} data-row className="border-t border-hairline">
                    <th scope="row" className="px-4 py-4 align-middle lg:px-6">
                      <span className="flex items-center gap-3">
                        <f.icon size={30} strokeWidth={1.5} aria-hidden className="shrink-0 text-racing" />
                        <span className="font-serif text-[18px] font-medium text-obsidian lg:text-[20px]">
                          {f.label}
                        </span>
                      </span>
                    </th>
                    {ROUTES.map((r) => (
                      <td
                        key={r.key}
                        className={`px-4 py-4 align-middle font-sans text-[14px] leading-[1.5] text-graphite lg:px-6 lg:text-[15px] ${
                          r.recommended ? "bg-racing/[0.07]" : "border-l border-hairline"
                        } ${r.recommended && rowIdx === FEATURES.length - 1 ? "rounded-b-[18px]" : ""}`}
                      >
                        <CellValue feature={f} route={r.key} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Phones: the same table as three stacked route cards */}
          <div className="mt-7 grid gap-4 md:hidden">
            {ROUTES.map((r) => (
              <section
                key={r.key}
                data-route-card
                aria-label={r.label}
                className={`glass-frosted relative !overflow-visible p-4 ${
                  r.recommended ? "border-t-[3px] border-t-racing bg-racing/[0.05] pt-7" : ""
                }`}
              >
                {r.recommended && (
                  <span className="absolute left-4 top-0 -translate-y-1/2 whitespace-nowrap rounded-full bg-racing px-3 py-1 font-sans text-[10.5px] font-medium uppercase tracking-[0.1em] text-white shadow-[0_4px_10px_rgba(10,56,33,0.22)]">
                    Recommended route
                  </span>
                )}
                <h3 className="font-serif text-[24px] font-medium leading-[1.1] text-obsidian">{r.label}</h3>
                <dl className="mt-3 divide-y divide-hairline">
                  {FEATURES.map((f) => (
                    <div key={f.label} className="flex items-start gap-3 py-3">
                      <f.icon size={24} strokeWidth={1.6} aria-hidden className="mt-0.5 shrink-0 text-racing" />
                      <div className="min-w-0">
                        <dt className="font-serif text-[16px] font-medium text-obsidian">{f.label}</dt>
                        <dd className="mt-0.5 font-sans text-[13.5px] leading-[1.5] text-graphite">
                          <CellValue feature={f} route={r.key} />
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </div>

        {/* ======================= REBUILD ADVISORY + CAVEAT ======================= */}
        <div
          data-fade-up
          className="glass-frosted relative mt-6 grid min-w-0 gap-6 border-l-[5px] border-l-racing p-5 sm:mt-8 sm:p-7 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-0 lg:p-8"
        >
          <div className="min-w-0 lg:pr-8">
            <h3 className="font-serif text-[26px] font-medium leading-[1.1] text-obsidian sm:text-[32px]">
              Why rebuilding is often the better route
            </h3>
            <ul className="mt-5 grid min-w-0 gap-x-8 gap-y-4 sm:grid-cols-2 sm:gap-y-5">
              {REBUILD_REASONS.map((t) => (
                <li key={t} className="flex min-w-0 items-start gap-3">
                  <CircleCheck size={26} strokeWidth={1.6} aria-hidden className="mt-px shrink-0 text-racing" />
                  <span className="font-sans text-[14px] leading-[1.5] text-graphite sm:text-[14.5px]">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 border-t border-hairline pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <Info size={30} strokeWidth={1.6} aria-hidden className="text-racing" />
            <p className="mt-3 font-sans text-[16px] leading-[1.55] text-obsidian sm:text-[18px]">
              {CAVEAT}
            </p>
          </div>
        </div>

        {/* ======================= COMPLETE PRICE NOTE ======================= */}
        <div
          data-fade-up
          className="glass-soft mt-5 flex min-w-0 flex-col gap-2.5 p-4 sm:mt-6 sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-4"
        >
          <p className="flex shrink-0 items-center gap-2.5 font-serif text-[19px] font-medium italic text-racing sm:text-[21px]">
            <Info size={22} strokeWidth={1.7} aria-hidden className="shrink-0" />
            Price note:
          </p>
          <span aria-hidden className="hidden h-9 w-px shrink-0 bg-obsidian/20 sm:block" />
          <p className="font-sans text-[12.5px] leading-[1.55] text-graphite sm:text-[13px]">{PRICE_NOTE}</p>
        </div>
      </div>

      {/* approved layered divider at the section end */}
      <SectionDivider position="bottom" />
    </section>
  );
}