"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
} from "lucide-react";

/** Approved palette (01 / Final website colour palette) */
const RACING_GREEN = "#0A3821";
const OBSIDIAN = "#1B1C1C";
const GREEN_GRADIENT = "bg-[linear-gradient(180deg,#174F31_0%,#0A3821_100%)]";

/** Transparent frosted glass surfaces */
const GLASS =
  "border border-[#0A3821]/18 bg-white/45 shadow-[0_12px_30px_rgba(10,56,33,0.07),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl backdrop-saturate-150";

const GLASS_SOFT =
  "border border-[#0A3821]/16 bg-white/35 shadow-[0_8px_20px_rgba(10,56,33,0.05),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-lg backdrop-saturate-150";

/** 1440px reference, 1320px max content width, 60px horizontal margins on desktop. */
const WRAP =
  "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-[60px]";

type RepairCard = {
  title: string;
  href: string;
  lead: string;
  codes?: string[];
  icon: "chain" | "head" | "gasket" | "engine" | "fleet";
};

const TOP_REPAIRS: RepairCard[] = [
  {
    title: "Timing chain replacement",
    href: "/services/timing-chain-replacement",
    lead: "Commonly reported on the",
    codes: ["204DTA", "PT204", "508PS"],
    icon: "chain",
  },
  {
    title: "Cylinder head repair",
    href: "/services/cylinder-head-repair",
    lead: "Overheating after cooling-system and coolant-leak problems, reported on the",
    codes: ["PT204", "508PS"],
    icon: "head",
  },
  {
    title: "Head gasket replacement",
    href: "/services/head-gasket-replacement",
    lead: "Overheating after cooling-system and coolant-leak problems, reported on the",
    codes: ["PT204", "508PS"],
    icon: "gasket",
  },
];

const SECOND_ROW_REPAIRS: RepairCard[] = [
  {
    title: "Engine exchange",
    href: "/services/engine-exchange",
    lead: "A replacement engine supplied and fitted, with your old unit handled on your quote terms.",
    icon: "engine",
  },
  {
    title: "Fleet and commercial enquiries",
    href: "/services/fleet-commercial",
    lead: "Businesses and commercial vehicles.",
    icon: "fleet",
  },
];

const QUICK_LINKS = [
  { label: "Land Rover engines and models", href: "/engines" },
  { label: "Land Rover engine problems", href: "/engine-problems" },
  { label: "All models", href: "/models" },
  { label: "All engines by code", href: "/engines/by-code" },
  { label: "Engine codes A to Z", href: "/engines/codes-a-to-z" },
  { label: "Engine problems", href: "/problems" },
] as const;

type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

const FAQS: FaqItem[] = [
  {
    id: "rebuild-cost",
    question: "What does a Defender engine rebuild cost?",
    answer:
      "Rebuilds start from £4,794 and run up to £9,600 depending on the engine. The older 2.2 Puma is at the lower end and the 5.0 supercharged V8 is among the higher-priced applications. Extra damaged parts found at inspection, such as a crankshaft, are priced separately.",
  },
  {
    id: "identify-engine",
    question: "How do I tell which Defender engine I have?",
    answer:
      "Share your vehicle registration or VIN and we will verify the exact factory engine code, displacement, and build specification before quoting.",
  },
  {
    id: "supply-and-fit-cost",
    question: "What does supply and fit cost for a Defender?",
    answer:
      "Supply and fit pricing depends on the engine family, whether an exchange unit applies, and ancillary components required. We provide an itemised written quote up front.",
  },
  {
    id: "engine-only",
    question: "Can I buy a Defender engine without fitting?",
    answer:
      "Yes. Supply-only engines are available for workshops and trade buyers, with delivery or collection arranged to suit your schedule.",
  },
  {
    id: "rebuild-or-replace",
    question: "Should I rebuild or replace my Defender engine?",
    answer:
      "If your core block and major castings are sound, a rebuild restores factory tolerances on your existing unit; where damage is extensive or turnaround is critical, an exchange or replacement engine is often faster.",
  },
  {
    id: "european-imports",
    question: "Do you work on Defenders brought from Europe?",
    answer:
      "Yes. We work on UK and European-spec Defenders, confirming the exact engine code and market configuration by VIN or engine number.",
  },
  {
    id: "v8-rebuild-price",
    question: "Is the Defender V8 rebuild more expensive?",
    answer:
      "Yes. The 5.0-litre supercharged V8 carries higher component, machining, and assembly costs than four- or six-cylinder diesel and petrol variants.",
  },
  {
    id: "puma-2-2",
    question: "Do you rebuild the Defender 2.2 Puma?",
    answer:
      "Yes. We carry out rebuilds and repairs on the 2.2 Puma diesel engine, typically sitting near the entry point of our rebuild pricing range.",
  },
  {
    id: "body-size-price",
    question: "Does 90, 110 or 130 change the price?",
    answer:
      "Engine pricing is driven primarily by engine code and specification rather than wheelbase alone, though access, bay time, and transport details for 90, 110, or 130 models are confirmed on your quote.",
  },
];

function TimingChainIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M11 17 17 11" />
      <path d="M8.8 13.5 6.4 15.9a3.3 3.3 0 0 0 4.66 4.66l2.4-2.4" />
      <path d="M14.5 9.9l2.4-2.4a3.3 3.3 0 0 1 4.66 4.66l-2.4 2.4" />
      <circle cx="9.3" cy="18.7" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="18.7" cy="9.3" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CylinderHeadIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M7 17.5H5.2A1.7 1.7 0 0 1 3.5 15.8v-2.4A1.7 1.7 0 0 1 5.2 11.7H7l1.8-3h10.4l1.8 3h1.8a1.7 1.7 0 0 1 1.7 1.7v2.4a1.7 1.7 0 0 1-1.7 1.7H21l-1.2 3H8.2L7 17.5Z" />
      <circle cx="11.1" cy="14" r="1.7" />
      <circle cx="16.9" cy="14" r="1.7" />
    </svg>
  );
}

function HeadGasketIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <rect x="3.5" y="8" width="21" height="12" rx="3" />
      <circle cx="8.8" cy="14" r="2.3" />
      <circle cx="14" cy="14" r="2.3" />
      <circle cx="19.2" cy="14" r="2.3" />
    </svg>
  );
}

function EngineBlockIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M3.5 12v4.8M5.8 13.2h2.4v-3h3V8h7V10.5h2.2v2.2H22.5V11H24.5v7H22.5v-1.8H20.8v3.5h-9.6l-2.4-1.8v-2.9H5.8" />
      <path d="M12.2 8V6.2h3.6V8M14 13.2v4.2" />
    </svg>
  );
}

function Eyebrow({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span aria-hidden className="h-[2px] w-7 bg-[#0A3821]" />
      <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.22em] text-[#1B1C1C]">
        {label}
      </span>
      <span
        aria-hidden
        className="hidden h-px max-w-[220px] flex-1 bg-gradient-to-r from-[#1B1C1C]/30 to-transparent sm:block"
      />
    </div>
  );
}

function HexPair({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const fillId = `faq-hx-fill-${uid}`;
  const shadowId = `faq-hx-shadow-${uid}`;

  const hex = (cx: number, cy: number, r: number) => {
    const h = r * 0.866;
    return [
      [cx - r / 2, cy - h],
      [cx + r / 2, cy - h],
      [cx + r, cy],
      [cx + r / 2, cy + h],
      [cx - r / 2, cy + h],
      [cx - r, cy],
    ]
      .map((p) => p.join(","))
      .join(" ");
  };

  return (
    <svg
      aria-hidden
      viewBox="0 0 210 140"
      fill="none"
      className={`pointer-events-none absolute hidden select-none lg:block ${className}`}
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="1" stopColor="#EFF3F0" stopOpacity="0.72" />
        </linearGradient>
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow
            dx="0"
            dy="5"
            stdDeviation="5"
            floodColor={OBSIDIAN}
            floodOpacity="0.08"
          />
        </filter>
      </defs>
      {[
        { cx: 72, cy: 62, r: 46 },
        { cx: 148, cy: 96, r: 28 },
      ].map(({ cx, cy, r }) => (
        <polygon
          key={`${cx}-${cy}`}
          points={hex(cx, cy, r)}
          fill={`url(#${fillId})`}
          stroke="#FFFFFF"
          strokeOpacity="0.9"
          strokeWidth="6"
          strokeLinejoin="round"
          filter={`url(#${shadowId})`}
        />
      ))}
    </svg>
  );
}

function RepairIcon({ type }: { type: RepairCard["icon"] }) {
  return (
    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-[#0A3821]/20 bg-white/45 text-[#0E3F26] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)] backdrop-blur-md">
      {type === "chain" && <TimingChainIcon className="h-8 w-8" />}
      {type === "head" && <CylinderHeadIcon className="h-8 w-8" />}
      {type === "gasket" && <HeadGasketIcon className="h-8 w-8" />}
      {type === "engine" && <EngineBlockIcon className="h-8 w-8" />}
      {type === "fleet" && <Building2 className="h-8 w-8" strokeWidth={2.2} />}
    </span>
  );
}

function RepairCardItem({ item }: { item: RepairCard }) {
  const compact = !item.codes;
  const inlineCodes = item.codes && item.codes.length <= 2;

  return (
    <Link
      href={item.href}
      className={`group relative flex h-full min-w-0 overflow-hidden rounded-[18px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E3F26]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3F26] ${GLASS} ${
        compact
          ? "min-h-[124px] flex-row items-center gap-4 p-5 sm:p-6"
          : "min-h-[188px] flex-col justify-between p-5 sm:p-6"
      }`}
    >
      <div
        className={`flex min-w-0 items-start gap-4 ${compact ? "w-full items-center" : ""}`}
      >
        <RepairIcon type={item.icon} />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex min-w-0 items-start justify-between gap-2">
            <h3 className="min-w-0 font-serif text-[22px] font-medium leading-[1.15] text-[#1B1C1C] group-hover:text-[#0E3F26] sm:text-[26px]">
              {item.title}
            </h3>
            <ArrowRight
              className="mt-1 h-5 w-5 shrink-0 text-[#0E3F26] transition-transform group-hover:translate-x-0.5"
              strokeWidth={2.2}
              aria-hidden
            />
          </div>

          <p
            className={`font-sans text-[15px] font-normal leading-[1.6] text-[#202122]/85 sm:text-[16px] ${
              compact ? "mt-1.5" : "mt-2.5"
            }`}
          >
            {item.lead}
            {inlineCodes && item.codes && (
              <span className="ml-2 inline-flex flex-wrap items-center gap-1.5 align-middle">
                {item.codes.map((code) => (
                  <span
                    key={code}
                    className="rounded-full border border-[#0A3821]/20 bg-white/45 px-3 py-0.5 font-sans text-[12px] font-medium leading-[1.2] text-[#0A3821] backdrop-blur-sm"
                  >
                    {code}
                  </span>
                ))}
              </span>
            )}
          </p>
        </div>
      </div>

      {!inlineCodes && item.codes && item.codes.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {item.codes.map((code) => (
            <span
              key={code}
              className="rounded-full border border-[#0A3821]/20 bg-white/45 px-3 py-0.5 font-sans text-[12px] font-medium leading-[1.2] text-[#0A3821] backdrop-blur-sm"
            >
              {code}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}

export default function RelatedRepairsAndFaqs({
  backgroundSrc = "/images/sectionone.png",
  timingChainImageSrc = "/images/engine-new.png",
  /** Rocky mountain & gravel scene behind the Defender cut-out. */
  faqImageSrc = "/images/rockey.png",
  /** Defender cut-out already added. */
  heroCarSrc = "/images/defender-car.png",
  workshopImageSrc = "/images/billericay-workshop.jpg",
}: {
  backgroundSrc?: string;
  timingChainImageSrc?: string;
  faqImageSrc?: string;
  heroCarSrc?: string;
  workshopImageSrc?: string;
}) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  function toggleFaq(id: string) {
    setOpenFaqId((prev) => (prev === id ? FAQS[0].id : id));
  }

  return (
    <section
      aria-labelledby="related-repairs-heading"
      className="relative isolate -mt-5 overflow-x-clip bg-[#F8F4F1] text-[#1B1C1C] sm:-mt-7 lg:-mt-8"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, #000 56px, #000 100%)",
        maskImage:
          "linear-gradient(to bottom, transparent 0%, #000 56px, #000 100%)",
      }}
    >
      {/* Blended top transition into the previous section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-14 bg-gradient-to-b from-[#F8F4F1] via-[#F8F4F1]/65 to-transparent"
      />

      {/* Silky sectionone.png background layer */}
      {backgroundSrc && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
        >
          <Image
            src={backgroundSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-white/25" />
        </div>
      )}

      {/* ================= BLOCK 1: RELATED REPAIRS & SERVICES ================= */}
      <div className="relative pb-6 pt-12 sm:pt-14 lg:pb-7 lg:pt-[88px]">
        {/* Top-to-bottom angled timing chain photo sloping down-right */}
        <div
          aria-hidden
          className="pointer-events-none right-0 top-0 -z-10 h-[240px] w-full overflow-hidden sm:h-[280px] lg:absolute lg:h-[325px] lg:w-[68%]"
          style={{
            clipPath: "polygon(34% 0, 100% 0, 100% 100%, 54% 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 0%, #000 72%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, #000 0%, #000 72%, transparent 100%)",
          }}
        >
          <Image
            src={timingChainImageSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 68vw, 100vw"
            className="object-cover object-[76%_42%]"
          />
        </div>

        {/* Hex pair floating near heading & chain edge */}
        <HexPair className="left-[2%] top-7 z-10 h-[100px] w-[150px] xl:left-[1%]" />

        <div className={`${WRAP} relative z-10`}>
          <Eyebrow label="Specialist workshop repairs" />

          <h2
            id="related-repairs-heading"
            className="mt-3 max-w-[540px] font-serif text-[32px] font-medium leading-[1.15] tracking-[-0.015em] text-[#1B1C1C] sm:text-[38px] lg:text-[44px]"
          >
            Related Repairs
            <span className="block italic text-[#0E3F26]">and Services</span>
          </h2>

          {/* Row 1: 3 cards */}
          <div className="mt-7 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {TOP_REPAIRS.map((item) => (
              <RepairCardItem key={item.title} item={item} />
            ))}
          </div>

          {/* Row 2: 2 cards */}
          <div className="mt-4 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:mt-6 lg:gap-6">
            {SECOND_ROW_REPAIRS.map((item) => (
              <RepairCardItem key={item.title} item={item} />
            ))}
          </div>

          {/* Quick directory link bar */}
          <nav
            aria-label="Engine and model directory links"
            className={`mt-5 rounded-[14px] px-3 py-3 sm:px-4 ${GLASS_SOFT}`}
          >
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-sans text-[13px] font-medium leading-[1.4] text-[#0E3F26] sm:gap-x-4">
              {QUICK_LINKS.map((link, idx) => (
                <li key={link.href} className="flex items-center gap-3 sm:gap-4">
                  <Link
                    href={link.href}
                    className="hover:text-[#0A3821] hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3F26]"
                  >
                    {link.label}
                  </Link>
                  {idx < QUICK_LINKS.length - 1 && (
                    <span aria-hidden className="text-[#0E3F26]/30">
                      |
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Wave separator */}
      <div
        aria-hidden
        className="relative h-[38px] w-full overflow-hidden sm:h-[52px]"
      >
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          fill="none"
          className="h-full w-full"
        >
          <path
            d="M0 32C420 74 960 65 1440 14V90H0Z"
            fill="#E9E4E1"
            fillOpacity="0.45"
          />
          <path
            d="M640 44C980 42 1240 28 1440 10V18C1240 34 980 47 640 44Z"
            fill={RACING_GREEN}
            fillOpacity="0.55"
          />
          <path
            d="M0 44C440 82 980 74 1440 24V90H0Z"
            fill="#F8F4F1"
            fillOpacity="0.55"
          />
        </svg>
      </div>

      {/* ================= BLOCK 2: LAND ROVER DEFENDER ENGINE FAQS ================= */}
      <div className="relative pb-8 pt-4 sm:pt-5 lg:pt-6">
        <div className={`${WRAP} relative z-10`}>
          <div className="grid items-start gap-7 md:grid-cols-[minmax(0,0.86fr)_minmax(0,1.44fr)] lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.6fr)] lg:gap-8">
            {/* Left column: Heading + Rocky bg & Defender cut-out + CTA card */}
            <div className="relative min-w-0">
              <Eyebrow label="Frequently asked questions" />

              <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.15] tracking-[-0.015em] text-[#1B1C1C] sm:text-[38px] lg:text-[44px]">
                Land Rover
                <span className="block">Defender</span>
                <span className="block italic text-[#0E3F26]">Engine FAQs</span>
              </h2>

              <p className="mt-3.5 max-w-[340px] font-sans text-[14px] font-normal leading-[1.6] text-[#202122]/85">
                Clear answers on rebuild costs, L316 vs. L663 identification, V8
                pricing and European imports.
              </p>

              {/*
                Rocky scene + Defender cut-out (same idea as the rebuild section's left panel):
                the scenery bleeds to the left edge of the screen and ends in a slanted right edge
                with a thin green line, so it never runs under the FAQ glass. --bl is the distance
                from the screen edge to the column.
              */}
              <div className="relative mt-6 h-[320px] w-full [--bl:16px] sm:h-[360px] sm:[--bl:24px] md:h-[400px] lg:h-[440px] lg:[--bl:calc(max(0px,(100vw_-_1440px)/2)_+_40px)] xl:h-[480px] xl:[--bl:calc(max(0px,(100vw_-_1440px)/2)_+_60px)]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-[var(--bl)] -right-4 overflow-hidden sm:-right-6 md:-right-[46%] md:[clip-path:polygon(0_0,64%_0,100%_100%,0_100%)]"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent 0, #000 24px, #000 calc(100% - 24px), transparent 100%)",
                    maskImage:
                      "linear-gradient(to bottom, transparent 0, #000 24px, #000 calc(100% - 24px), transparent 100%)",
                  }}
                >
                  {faqImageSrc && (
                    <Image
                      src={faqImageSrc}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      className="object-cover object-center"
                    />
                  )}

                  {/* British Racing Green lines that follow the slanted edge: one bold, one fine */}
                  <svg
                    aria-hidden
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="absolute inset-0 hidden h-full w-full md:block"
                  >
                    <line
                      x1="63.4"
                      y1="0"
                      x2="99.4"
                      y2="100"
                      stroke="#0A3821"
                      strokeOpacity="0.9"
                      strokeWidth="4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <line
                      x1="60.6"
                      y1="0"
                      x2="96.6"
                      y2="100"
                      stroke="#174F31"
                      strokeOpacity="0.55"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>

                {/* Defender cut-out sitting on the road, bottom-left */}
                {heroCarSrc && (
                  <div className="pointer-events-none absolute inset-0 z-10 flex items-end justify-start pb-3 sm:pb-4">
                    <div className="relative h-[80%] w-full max-w-[480px]">
                      <Image
                        src={heroCarSrc}
                        alt="Land Rover Defender"
                        fill
                        sizes="(min-width: 1280px) 40vw, (min-width: 768px) 42vw, 100vw"
                        className="object-contain object-left-bottom drop-shadow-[0_14px_20px_rgba(10,56,33,0.28)]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Left-aligned glass "Need exact engine confirmation?" CTA card */}
              <div
                className={`relative z-20 -mt-8 w-full max-w-[330px] rounded-[18px] border-[#0E3F26]/25 p-4 text-center sm:p-5 ${GLASS}`}
              >
                <div className="flex items-center justify-center gap-2.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#0E3F26]/25 bg-white/65 text-[#0E3F26]">
                    <ShieldCheck
                      className="h-[22px] w-[22px]"
                      strokeWidth={2.2}
                    />
                  </span>
                  <p className="font-serif text-[17px] font-medium leading-[1.25] text-[#1B1C1C]">
                    Need exact engine confirmation?
                  </p>
                </div>

                <Link
                  href="#how-to-order"
                  className="mt-3.5 inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#0E3F26]/45 bg-white/65 px-4 font-sans text-[14px] font-medium leading-[1.4] text-[#0A3821] backdrop-blur-md transition-colors hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3F26]"
                >
                  <span>Enter Registration</span>
                  <ArrowRight
                    className="h-[18px] w-[18px]"
                    strokeWidth={2.2}
                    aria-hidden
                  />
                </Link>
              </div>
            </div>

            {/* Right column: Transparent Accordion FAQ list (always keeps one open) */}
            <div className="relative min-w-0">
              <div
                className={`divide-y divide-[#0A3821]/12 overflow-hidden rounded-[18px] ${GLASS} !bg-white/65`}
              >
                {FAQS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  const panelId = `faq-panel-${item.id}`;
                  return (
                    <div
                      key={item.id}
                      className="bg-transparent transition-colors"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(item.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0E3F26] sm:px-6 sm:py-5"
                      >
                        <span className="font-serif text-[19px] font-medium leading-[1.3] text-[#1B1C1C] sm:text-[21px]">
                          {item.question}
                        </span>

                        <span
                          aria-hidden
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#0E3F26]/25 bg-white/60 text-[#0E3F26]"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" strokeWidth={2.3} />
                          ) : (
                            <Plus className="h-4 w-4" strokeWidth={2.3} />
                          )}
                        </span>
                      </button>

                      <div
                        id={panelId}
                        hidden={!isOpen}
                        className="px-5 pb-5 sm:px-6 sm:pb-6"
                      >
                        <p className="font-sans text-[15px] font-normal leading-[1.65] text-[#202122]/85 sm:text-[16px]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Lower-right decorative hex pair */}
              <HexPair className="-bottom-12 -right-4 h-[120px] w-[185px]" />
            </div>
          </div>

          {/* Transparent Price note strip */}
          <div
            className={`relative z-10 mt-7 flex flex-col items-start gap-3 rounded-[16px] px-4 py-3.5 sm:flex-row sm:items-center sm:gap-4 sm:px-5 ${GLASS_SOFT}`}
          >
            <span className="shrink-0 rounded-full border border-[#0E3F26]/25 bg-transparent px-3.5 py-1 font-serif text-[15px] italic font-medium leading-[1.25] text-[#0A3821]">
              Price note:
            </span>
            <span
              aria-hidden
              className="hidden h-7 w-px bg-[#0A3821]/15 sm:block"
            />
            <p className="font-sans text-[13px] font-normal leading-[1.5] text-[#202122]/85">
              All advertised starting prices include VAT. The final written
              quotation confirms the agreed scope, with any additional repairs
              authorised separately before work begins. Recovery and return
              transport are quoted separately where required.
            </p>
          </div>
        </div>
      </div>

      {/* ================= BLOCK 3: BILLERICAY ENGINE WORKSHOP BANNER ================= */}
      <div className={`${WRAP} relative z-10 pb-10 pt-3 sm:pb-12 lg:pb-[80px]`}>
        <div
          className={`relative overflow-hidden rounded-[20px] border-r-[3px] border-r-[#0E3F26]/80 ${GLASS}`}
        >
          <div className="grid items-center lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.72fr)_minmax(0,0.82fr)]">
            {/* Left: Workshop details */}
            <div className="p-5 sm:p-6 lg:p-[24px]">
              <Eyebrow label="Billericay engine workshop" />

              <h3 className="mt-3 font-serif text-[26px] font-medium leading-[1.2] text-[#1B1C1C] sm:text-[30px]">
                <span className="italic text-[#0E3F26]">Contact our</span>{" "}
                Billericay engine workshop
              </h3>

              <p className="mt-4 font-sans text-[14px] font-normal leading-[1.6] text-[#202122]/85">
                JLR Engine Specialists Ltd (Company No. 16500838) · Unit A5,
                Windsor Road Commercial Estate, Ramsden Heath, Billericay,
                Essex, CM11 1QE.
              </p>

              <p className="mt-3 font-sans text-[13px] font-normal leading-[1.5] text-[#202122]/65">
                We are an independent specialist, not affiliated with Jaguar Land
                Rover.
              </p>
            </div>

            {/* Middle: Phone pill & green Contact Us button */}
            <div className="flex flex-col items-start justify-center gap-3.5 border-t border-[#0A3821]/12 px-6 py-5 lg:border-l lg:border-t-0 lg:px-6">
              <a
                href="tel:02034884649"
                className="inline-flex h-[48px] items-center gap-2.5 rounded-full border border-[#0E3F26]/25 bg-transparent px-4 font-sans text-[15px] font-medium leading-[1.4] text-[#0A3821] backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3F26]"
              >
                <Phone className="h-5 w-5 text-[#0E3F26]" strokeWidth={2.2} />
                <span>0203 488 4649</span>
              </a>

              <Link
                href="/contact"
                className={`inline-flex h-[48px] min-w-[164px] items-center justify-center gap-2 rounded-full px-5 font-sans text-[15px] font-medium leading-[1.4] text-white shadow-[0_8px_18px_rgba(10,56,33,0.22)] transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3F26] ${GREEN_GRADIENT}`}
              >
                <span>Contact Us</span>
                <ArrowRight
                  className="h-5 w-5"
                  strokeWidth={2.2}
                  aria-hidden
                />
              </Link>
            </div>

            {/* Right: Workshop storefront photo with slanted left edge & green accent */}
            <div
              className="relative h-full min-h-[210px] w-full overflow-hidden border-r-[4px] border-r-[#0E3F26] sm:min-h-[240px] lg:min-h-[250px]"
              style={{ clipPath: "polygon(18% 0,100% 0,100% 100%,0 100%)" }}
            >
              <Image
                src={workshopImageSrc}
                alt="JLR Engine Specialist workshop unit A5 in Billericay"
                fill
                sizes="(min-width: 1024px) 32vw, 100vw"
                className="object-cover object-center"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-[4px] bg-[#0E3F26]/75 lg:block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}