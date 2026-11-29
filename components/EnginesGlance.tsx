"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Car, Fuel, MapPin, Zap } from "lucide-react";
import { ENGINES, gbp, type EngineEntry } from "@/lib/engines";
import { useScrollReveal } from "@/lib/useScrollReveal";

/** Same wrapper as Header.tsx and Hero.tsx. */
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

/** Outline engine icon (lucide has no engine glyph). */
function EngineIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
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

function EngineCard({ e }: { e: EngineEntry }) {
  const FuelIcon = e.fuel === "Hybrid" ? Zap : Fuel;
  return (
    <li data-reveal className="group relative">
      <div className="glass-frosted relative flex h-full flex-col overflow-hidden !rounded-[16px] p-5 pt-14 transition-[transform,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_10px_28px_rgba(10,56,33,0.10)] sm:p-6 sm:pt-6">
        {/* generation + years tab */}
        <span
          className="absolute right-4 top-0 flex h-9 items-center bg-gradient-to-b from-highlight to-cta pl-8 pr-9 font-sans text-[13px] leading-none tracking-[0.01em] text-white shadow-[0_4px_10px_rgba(10,56,33,0.18)] sm:right-5 sm:text-[14px]"
          style={{ clipPath: "polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)", borderRadius: "0 0 6px 6px" }}
        >
          <b className="font-medium">{e.generation}</b>
          <span aria-hidden className="mx-2.5 h-3.5 w-px bg-white/50" />
          {e.years}
        </span>

        <div className="flex flex-1 items-center gap-4 sm:gap-5 sm:pt-6">
          <Image
            src={`/images/engine-${e.image}.png`}
            alt=""
            width={387}
            height={343}
            className="h-auto w-[104px] shrink-0 sm:w-[124px] xl:w-[140px]"
            sizes="140px"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-serif text-[22px] font-medium leading-[1.15] text-obsidian xl:text-[24px]">{e.name}</h3>
            <p className="mt-1 font-sans text-[14px] leading-[1.4] text-graphite">{e.detail}</p>
            <p className="mt-3 flex items-center gap-2.5 border-b border-hairline pb-3 font-sans text-[13.5px] text-graphite">
              <FuelIcon size={16} strokeWidth={1.6} aria-hidden className="shrink-0 text-racing" />
              <span>{e.fuel}</span>
              <span aria-hidden className="h-3.5 w-px bg-obsidian/30" />
              <span>Code: {e.code}</span>
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="font-sans text-[13px] text-graphite">
            From:
            <span className="mt-0.5 block whitespace-nowrap font-serif text-[22px] font-medium leading-[1.15] text-racing sm:text-[24px] xl:text-[26px]">
              {gbp(e.rebuild)} / {gbp(e.supplyFit)}
            </span>
          </p>
          <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-racing shadow-[0_3px_10px_rgba(0,0,0,0.12)] transition-colors group-hover:bg-cta group-hover:text-white">
            <ArrowRight size={18} />
          </span>
        </div>

        {/* whole card is the link */}
        <Link
          href={`/engines/${e.slug}`}
          className="absolute inset-0 rounded-[16px]"
          aria-label={`${e.name} ${e.detail}, ${e.generation} ${e.years}, code ${e.code}. Rebuild from ${gbp(e.rebuild)}, supply and fit from ${gbp(e.supplyFit)}`}
        />
      </div>
    </li>
  );
}

/** Crisp white + British Racing Green bottom border strip with no off-white tint. */
function SectionBottomStrip() {
  return (
    <div
      aria-hidden
      className="pointer-events-none relative inset-x-0 z-10 h-[52px] w-full overflow-hidden bg-white sm:h-[68px] lg:h-[84px]"
    >
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="block h-full w-full" fill="none">
        <path d="M0 36L460 92L940 78L1440 34V100H0V36Z" fill="#F7F9F8" />
        <path d="M0 54L520 96L1020 86L1440 52V100H0V54Z" fill="#EDF1EF" />
        <path d="M0 72L580 99L1080 93L1440 70V100H0V72Z" fill="#FFFFFF" />
        <path d="M0 24L220 100H0V24Z" fill="#005627" />
      </svg>
    </div>
  );
}

type Props = {
  /** Fitment note from the supplied copy, shown beneath the grid (not included in the handover files). */
  fitmentNote?: string;
};

export default function EnginesGlance({ fitmentNote }: Props) {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root);

  return (
    <>
      <section
        id="engines"
        ref={root}
        className="relative isolate overflow-x-clip bg-white pb-8 pt-0 sm:pb-14 lg:pb-28 lg:pt-20"
      >
        {/* top border artwork (includes the Defender + green shapes). In flow on mobile/tablet, behind the content on desktop. */}
        <div
          aria-hidden
          className="pointer-events-none relative h-[55vw] [mask-image:linear-gradient(to_bottom,#000_78%,transparent)] bg-[url('/images/top-border.png')] bg-[length:222%_auto] bg-[position:right_top] bg-no-repeat md:h-[42vw] md:bg-[length:170%_auto] lg:absolute lg:inset-x-0 lg:top-0 lg:-z-10 lg:h-[24.8vw] lg:bg-[length:100%_auto] lg:bg-[position:center_top]"
        />

        <div className={`${WRAP} mt-2 lg:mt-0`}>
          {/* OVERVIEW */}
          <div className="relative flex items-center lg:min-h-[calc(24.8vw-90px)]">
            <div className="lg:max-w-[46%]">
              <h2 data-reveal className="font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.015em] text-obsidian sm:text-[38px] xl:text-[44px] xl:leading-[1.15]">
                Land Rover Defender Engines
                <span className="block italic text-racing">at a Glance</span>
              </h2>
              <span data-reveal aria-hidden className="mt-4 block h-[2px] w-16 bg-racing" />
              <p data-reveal className="mt-4 max-w-[600px] font-sans text-[16px] leading-[1.6] text-graphite xl:text-[17px]">
                The Defender name covers two mechanically unrelated vehicles: the earlier L316 and the modern L663. Body length alone can&rsquo;t identify a replacement engine, so we match yours by build year, badge and engine number.
              </p>
            </div>
          </div>

          {/* FOUR INFORMATION CARDS */}
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 xl:grid-cols-4 xl:gap-5">
            {INFO.map((c) => (
              <li key={c.title} data-reveal className="glass-frosted flex items-center gap-4 !rounded-[14px] p-5">
                <c.icon {...({ size: 36, strokeWidth: 1.4 } as object)} className="h-9 w-9 shrink-0 text-racing" aria-hidden />
                <span aria-hidden className="h-14 w-[2px] shrink-0 bg-racing/80" />
                <div className="min-w-0">
                  <h3 className="font-sans text-[14.5px] font-medium leading-[1.3] text-obsidian">{c.title}</h3>
                  <p className="mt-1 font-sans text-[13px] leading-[1.45] text-graphite">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <hr className="my-10 border-hairline lg:my-12" />

          {/* ENGINE-CODE DIRECTORY: static grid, no slider */}
          <div>
            <h2 data-reveal className="max-w-[1000px] font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-obsidian sm:text-[34px] xl:text-[44px]">
              Land Rover Defender Engines by Year, Generation and <em className="text-racing">Engine Code</em>
            </h2>
            <span data-reveal aria-hidden className="mt-4 block h-[2px] w-16 bg-racing" />
            <p data-reveal className="mt-4 font-sans text-[16px] leading-[1.6] text-graphite">
              Find your generation, year and engine code. The price column shows rebuild / supply &amp; fit starting prices.
            </p>
          </div>

          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {ENGINES.map((e) => (
              <EngineCard key={e.slug} e={e} />
            ))}
          </ul>

          {/* Fitment + price notes beneath the full grid */}
          <div data-reveal className="mt-8 space-y-3">
            {fitmentNote && <p className="note glass-soft px-5 py-4 font-sans text-graphite">{fitmentNote}</p>}
            <p className="note glass-soft border-l-2 !border-l-racing px-5 py-4 font-sans text-graphite">
              <strong className="font-medium text-racing">Price note:</strong> {PRICE_NOTE}
            </p>
          </div>
        </div>
      </section>
      <SectionBottomStrip />
    </>
  );
}