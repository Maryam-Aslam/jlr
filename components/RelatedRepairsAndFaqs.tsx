"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  ChevronRight,
  Cog,
  Disc3,
  Link2,
  Blocks,
  Minus,
  Phone,
  Plus,
} from "lucide-react";

/** Approved palette (01 / Final website colour palette) */
const RACING_GREEN = "#0A3821";
const HERITAGE_GREEN = "#0E3F26";
const OBSIDIAN = "#1B1C1C";
const GREEN_GRADIENT = "bg-[linear-gradient(180deg,#174F31_0%,#0A3821_100%)]";

/** Shared wrapper matching the rest of the page. */
const WRAP = "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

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

function Eyebrow({ label, className = "" }: { label: string; className?: string }) {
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
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="1" stopColor="#EFF3F0" stopOpacity="0.82" />
        </linearGradient>
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor={OBSIDIAN} floodOpacity="0.08" />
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
          strokeWidth="6.5"
          strokeLinejoin="round"
          filter={`url(#${shadowId})`}
        />
      ))}
    </svg>
  );
}

function RepairIcon({ type }: { type: RepairCard["icon"] }) {
  const iconMap = {
    chain: Link2,
    head: Cog,
    gasket: Disc3,
    engine: Blocks,
    fleet: Building2,
  } as const;
  const Icon = iconMap[type];

  return (
    <span className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[12px] border border-[#CBE0D5] bg-[#EBF4EE] text-[#0E3F26] shadow-[0_2px_5px_rgba(10,56,33,0.06)] sm:h-[46px] sm:w-[46px]">
      <Icon className="h-[28px] w-[28px]" strokeWidth={1.9} />
    </span>
  );
}

function RepairCardItem({ item }: { item: RepairCard }) {
  const compact = !item.codes;

  return (
    <Link
      href={item.href}
      className={`group relative flex h-full min-w-0 overflow-hidden rounded-[17px] border border-[#E5E5E0] bg-white/95 shadow-[0_8px_22px_rgba(10,56,33,0.055)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E3F26]/40 hover:shadow-[0_12px_28px_rgba(10,56,33,0.09)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3F26] ${
        compact
          ? "min-h-[104px] flex-row items-start gap-4 p-[17px] sm:min-h-[100px] sm:p-5"
          : "min-h-[150px] flex-col justify-between p-[18px] sm:min-h-[144px] sm:p-5"
      }`}
    >
      <span aria-hidden className="pointer-events-none absolute inset-y-3 left-0 w-[3.5px] rounded-r-full bg-[#0A3821]" />

      <div className={`flex min-w-0 items-start gap-3.5 pl-1 ${compact ? "min-h-full flex-1" : ""}`}>
        <RepairIcon type={item.icon} />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex min-w-0 items-start justify-between gap-2">
            <h3 className="min-w-0 font-serif text-[19px] font-medium leading-[1.18] text-[#1B1C1C] group-hover:text-[#0E3F26] sm:text-[21px]">
              {item.title}
            </h3>
            <ChevronRight className="mt-1 h-[17px] w-[17px] shrink-0 text-[#0E3F26] transition-transform group-hover:translate-x-0.5" strokeWidth={1.9} />
          </div>
          <p className={`font-sans text-[13px] font-normal leading-[1.5] text-[#202122]/80 ${compact ? "mt-1.5" : "mt-3 min-h-[38px]"}`}>
            {item.lead}
          </p>
        </div>
      </div>

      {item.codes && item.codes.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1.5 pl-[1px] sm:mt-2">
          {item.codes.map((code) => (
            <span key={code} className="rounded-full border border-[#A9CDBA] bg-[#EAF3ED] px-[10px] py-[3px] font-sans text-[11px] font-medium leading-[1.2] tracking-[0.01em] text-[#0A3821]">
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
  timingChainImageSrc = "/images/new-engine.png",
  defenderRoadImageSrc = "/images/defender-mountain-road.jpg",
  workshopImageSrc = "/images/billericay-workshop.jpg",
}: {
  backgroundSrc?: string;
  timingChainImageSrc?: string;
  defenderRoadImageSrc?: string;
  workshopImageSrc?: string;
}) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  function toggleFaq(id: string) {
    setOpenFaqId((prev) => (prev === id ? "" : id));
  }

  return (
    <section
      aria-labelledby="related-repairs-heading"
      className="relative isolate overflow-x-clip bg-[#F8F4F1] text-[#1B1C1C]"
    >
      {/* Silky sectionone.png background layer */}
      {backgroundSrc && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
          <Image
            src={backgroundSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-white/45" />
        </div>
      )}

      {/* Top-left British Racing Green corner wedge */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-0 top-0 z-10 hidden h-[68px] w-[68px] lg:block ${GREEN_GRADIENT}`}
        style={{ clipPath: "polygon(0 0,100% 0,0 100%)" }}
      />

      {/* ================= BLOCK 1: RELATED REPAIRS & SERVICES ================= */}
      <div className="relative pt-9 pb-6 sm:pt-11 lg:pt-[62px] lg:pb-7">
        {/* Top-right new-engine.png visual masked cleanly into the upper-right composition */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 -z-10 h-[190px] w-[72%] overflow-hidden sm:h-[225px] lg:h-[285px] lg:w-[61%]"
          style={{
            clipPath: "polygon(25% 0,100% 0,100% 100%,0 100%)",
            WebkitMaskImage: "linear-gradient(to bottom,#000 0%,#000 82%,transparent 100%)",
            maskImage: "linear-gradient(to bottom,#000 0%,#000 82%,transparent 100%)",
          }}
        >
          <Image
            src={timingChainImageSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="object-cover object-[58%_48%]"
          />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#F8F4F1]/20" />
        </div>

        {/* Hex pair floating near heading & chain edge */}
        <HexPair className="left-[2%] top-7 z-10 h-[100px] w-[150px] xl:left-[1%]" />

        <div className={`${WRAP} relative z-10`}>
          <Eyebrow label="Specialist workshop repairs" />

          <h2
            id="related-repairs-heading"
            className="mt-3 max-w-[540px] font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.015em] text-[#1B1C1C] sm:text-[38px] lg:text-[42px]"
          >
            Related Repairs
            <span className="block italic text-[#0E3F26]">and Services</span>
          </h2>

          {/* Row 1: 3 cards */}
          <div className="mt-6 grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[14px]">
            {TOP_REPAIRS.map((item) => (
              <RepairCardItem key={item.title} item={item} />
            ))}
          </div>

          {/* Row 2: 2 cards */}
          <div className="mt-[14px] grid auto-rows-fr gap-3 sm:grid-cols-2 lg:gap-[14px]">
            {SECOND_ROW_REPAIRS.map((item) => (
              <RepairCardItem key={item.title} item={item} />
            ))}
          </div>

          {/* Quick directory link bar */}
          <nav
            aria-label="Engine and model directory links"
            className="mt-4 rounded-[14px] border border-[#E5E5E0] bg-white/90 px-3 py-[10px] shadow-[0_4px_14px_rgba(10,56,33,0.045)] sm:px-4"
          >
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-sans text-[11px] font-normal text-[#202122]/80 sm:gap-x-4 sm:text-[12px]">
              {QUICK_LINKS.map((link, idx) => (
                <li key={link.href} className="flex items-center gap-3 sm:gap-4">
                  <Link
                    href={link.href}
                    className="hover:text-[#0E3F26] hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3F26]"
                  >
                    {link.label}
                  </Link>
                  {idx < QUICK_LINKS.length - 1 && (
                    <span aria-hidden className="text-[#202122]/25">
                      |
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Wave separator with green crest */}
      <div aria-hidden className="relative h-[38px] w-full overflow-hidden sm:h-[52px]">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" fill="none" className="h-full w-full">
          <path d="M0 32C420 74 960 65 1440 14V90H0Z" fill="#E9E4E1" fillOpacity="0.65" />
          <path d="M640 44C980 42 1240 28 1440 10V18C1240 34 980 47 640 44Z" fill={RACING_GREEN} />
          <path d="M0 44C440 82 980 74 1440 24V90H0Z" fill="#F8F4F1" />
        </svg>
      </div>

      {/* ================= BLOCK 2: LAND ROVER DEFENDER ENGINE FAQS ================= */}
      <div className="relative pt-4 pb-8 sm:pt-5 lg:pt-6">
        <div className={WRAP}>
          <div className="grid items-start gap-7 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.45fr)] lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.62fr)] lg:gap-9 xl:gap-10">
            {/* Left column: Heading + Defender on mountain road + Registration CTA card */}
            <div className="relative min-w-0">
              <Eyebrow label="Frequently asked questions" />

              <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.015em] text-[#1B1C1C] sm:text-[38px] lg:text-[42px]">
                Land Rover
                <span className="block">Defender</span>
                <span className="block italic text-[#0E3F26]">Engine FAQs</span>
              </h2>

              <p className="mt-3 max-w-[330px] font-sans text-[13px] font-normal leading-[1.6] text-[#202122]/80 sm:text-[14px]">
                Clear answers on rebuild costs, L316 vs. L663 identification, V8 pricing and European imports.
              </p>

              {/* Defender on mountain road visual with diagonal green/white edge */}
              <div className="relative mt-5 overflow-hidden rounded-[16px] bg-[#F9F5F2] shadow-[0_10px_24px_rgba(10,56,33,0.07)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={defenderRoadImageSrc}
                    alt="Land Rover Defender driving along a mountain road"
                    fill
                    sizes="(min-width: 1024px) 390px, 100vw"
                    className="scale-[1.55] object-cover object-[52%_70%]"
                  />
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A3821]/15 via-transparent to-transparent" />
                  <span aria-hidden className="absolute inset-y-0 right-0 w-[4px] bg-[#0E3F26]" style={{ clipPath: "polygon(100% 0,100% 100%,0 100%)" }} />
                </div>
              </div>

              {/* "Need exact engine confirmation?" CTA card */}
              <div className="relative z-10 mx-auto -mt-7 w-[min(92%,310px)] rounded-[16px] border border-[#E5E5E0] bg-white/95 p-4 text-center shadow-[0_12px_26px_rgba(10,56,33,0.09)] backdrop-blur-md sm:ml-10 sm:mr-0">
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0E3F26]" strokeWidth={1.85} />
                  <p className="font-serif text-[17px] font-medium leading-snug text-[#1B1C1C]">
                    Need exact engine confirmation?
                  </p>
                </div>

                <Link
                  href="#how-to-order"
                  className="mt-3 inline-flex h-[40px] w-full items-center justify-center gap-1.5 rounded-full border border-[#0E3F26]/45 bg-[#E6F1EB] px-4 font-sans text-[13px] font-medium text-[#0A3821] transition-colors hover:bg-[#D8EAE0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3F26]"
                >
                  <span>Enter Registration</span>
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            {/* Right column: Accordion FAQ list */}
            <div className="relative min-w-0">
              <div className="divide-y divide-[#E4E4DF] overflow-hidden rounded-[18px] border border-[#E8E7E2] bg-white/95 shadow-[0_10px_28px_rgba(10,56,33,0.055)]">
                {FAQS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  const panelId = `faq-panel-${item.id}`;
                  return (
                    <div
                      key={item.id}
                      className={`transition-colors ${isOpen ? "bg-[#F9F5F2]" : "bg-white"}`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(item.id)}
                        className="flex w-full items-center justify-between gap-4 px-4 py-[11px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0E3F26] sm:px-5 sm:py-[12px]"
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span aria-hidden className="h-5 w-[3px] shrink-0 rounded-full bg-[#0E3F26]" />
                          <span className="font-serif text-[16px] font-medium leading-[1.35] text-[#1B1C1C] sm:text-[17px]">
                            {item.question}
                          </span>
                        </span>

                        <span
                          aria-hidden
                          className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full border border-[#C6DDD0] bg-[#ECF5EF] text-[#0E3F26]"
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                          ) : (
                            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div id={panelId} className="px-4 pb-3 pl-8 sm:px-5 sm:pb-4 sm:pl-10">
                          <p className="font-sans text-[13px] font-normal leading-[1.6] text-[#202122]/80 sm:text-[13.5px]">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Lower-right decorative hex pair */}
              <HexPair className="-bottom-12 -right-4 h-[120px] w-[185px]" />
            </div>
          </div>

          {/* Price note strip */}
          <div className="relative z-10 mt-8 flex flex-col items-start gap-3 rounded-[16px] border border-[#E5E5E0] bg-white/95 px-4 py-3.5 shadow-[0_6px_18px_rgba(10,56,33,0.05)] sm:flex-row sm:items-center sm:gap-4 sm:px-5">
            <span className="shrink-0 rounded-full border border-[#96C7AE] bg-[#EAF4EE] px-3.5 py-1 font-serif text-[14px] italic font-medium text-[#0A3821]">
              Price note:
            </span>
            <span aria-hidden className="hidden h-7 w-px bg-[#E5E5E0] sm:block" />
            <p className="font-sans text-[13px] font-normal leading-[1.5] text-[#202122]/85">
              All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.
            </p>
          </div>
        </div>
      </div>

      {/* ================= BLOCK 3: BILLERICAY ENGINE WORKSHOP BANNER ================= */}
      <div className={`${WRAP} relative z-10 pb-10 pt-3 sm:pb-12 lg:pb-16`}>
        <div className="relative overflow-hidden rounded-[20px] border border-[#E6E6E0] bg-white/95 shadow-[0_12px_30px_rgba(10,56,33,0.065)]">
          <div className="grid items-center lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.72fr)_minmax(0,0.82fr)]">
            {/* Left: Workshop details */}
            <div className="p-5 sm:p-6 lg:p-7">
              <Eyebrow label="Billericay engine workshop" />

              <h2 className="mt-3 font-serif text-[28px] font-medium leading-[1.15] text-[#1B1C1C] sm:text-[34px]">
                <span className="italic text-[#0E3F26]">Contact our</span> Billericay engine workshop
              </h2>

              <p className="mt-3 font-sans text-[13px] font-normal leading-[1.5] text-[#202122]/85">
                JLR Engine Specialists Ltd (Company No. 16500838) · Unit A5, Windsor Road Commercial Estate, Ramsden Heath, Billericay, Essex, CM11 1QE.
              </p>

              <p className="mt-4 font-sans text-[13px] font-normal text-[#202122]/65">
                We are an independent specialist, not affiliated with Jaguar Land Rover.
              </p>
            </div>

            {/* Middle: Phone pill & green Contact Us button */}
            <div className="flex flex-col items-start justify-center gap-3.5 border-t border-[#E5E5E0] px-6 py-5 lg:border-l lg:border-t-0 lg:px-6">
              <a
                href="tel:02034884649"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#96C7AE]/80 bg-[#EAF4EE] px-4 py-2 font-sans text-[16px] font-medium text-[#0A3821] transition-colors hover:bg-[#DDF0E5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3F26]"
              >
                <Phone className="h-4 w-4 text-[#0E3F26]" strokeWidth={1.9} />
                <span>0203 488 4649</span>
              </a>

              <Link
                href="/contact"
                className={`inline-flex h-[42px] min-w-[164px] items-center justify-center gap-2 rounded-full px-5 font-sans text-[15px] font-medium text-white shadow-[0_8px_18px_rgba(10,56,33,0.22)] transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3F26] ${GREEN_GRADIENT}`}
              >
                <span>Contact Us</span>
                <span aria-hidden>→</span>
              </Link>
            </div>

            {/* Right: Workshop storefront photo */}
            <div className="relative h-full min-h-[210px] w-full overflow-hidden sm:min-h-[240px] lg:min-h-[250px]" style={{ clipPath: "polygon(18% 0,100% 0,100% 100%,0 100%)" }}>
              <Image
                src={workshopImageSrc}
                alt="JLR Engine Specialist workshop unit A5 in Billericay"
                fill
                sizes="(min-width: 1024px) 32vw, 100vw"
                className="object-cover object-center"
              />
              <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-white/70 to-transparent lg:block" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-right British Racing Green corner wedge */}
      <span
        aria-hidden
        className={`pointer-events-none absolute bottom-0 right-0 z-10 hidden h-[68px] w-[68px] lg:block ${GREEN_GRADIENT}`}
        style={{ clipPath: "polygon(100% 0,100% 100%,0 100%)" }}
      />
    </section>
  );
}