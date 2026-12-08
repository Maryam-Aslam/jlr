"use client";

import { useId, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { SectionDivider } from "./SectionDivider";

/** Matched to the green in image_6ea22e.png (#0A3821 / #0E3F26) */
const MATCHED_GREEN = "#0A3821";
const MATCHED_GREEN_LIGHT = "#0E3F26";

/** Same wrapper as the other sections (1440px reference, 60px margins, 1320px content). */
const WRAP = "container-page";

/** Light overlay over sectionone.png so the background texture stays clear. */
const DEFAULT_OVERLAY =
  "bg-[linear-gradient(180deg,rgba(248,244,241,0.34)_0%,rgba(248,244,241,0.18)_50%,rgba(248,244,241,0.32)_100%)]";

/** Soft left-side wash over logistics-bg.png so the heading stays readable and the right image is clearer. */
const TOP_BANNER_FADE =
  "bg-[linear-gradient(90deg,rgba(248,244,241,0.78)_0%,rgba(248,244,241,0.44)_38%,rgba(248,244,241,0.02)_72%,rgba(248,244,241,0)_100%)]";

/** Slanted left edge for the right-side recovery highlight panel. */
const SLANT_CALLOUT = "polygon(10% 0, 100% 0, 100% 100%, 0 100%)";

const RECOVERY_COPY =
  "UK-wide recovery can be arranged through independent recovery providers from £70, the actual amount determined by distance and vehicle location. You receive the provider's charge before booking; we add no markup. Recovery and return transport are quoted separately where required.";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

export type LogisticsCardIconKey =
  | "shield"
  | "wrench"
  | "engine"
  | "truck"
  | "pin"
  | "calendar";

export type LogisticsCoverageCardItem = {
  title: string;
  text: string;
  icon?: LogisticsCardIconKey;
};

export type LogisticsCoverageDynamicData = {
  modelName?: string;
  topBannerSrc?: string;
  topBannerAlt?: string;
  warrantyHref?: string;
  recoveryTitle?: string;
  recoveryCopy?: string;
  recoveryEyebrow?: string;
  recoveryPrice?: string;
  recoveryTag?: string;
  priceNote?: string;
  cards?: readonly LogisticsCoverageCardItem[];
};

const DEFAULT_CARDS: readonly LogisticsCoverageCardItem[] = [
  {
    title: "Rebuild",
    text: "12-month unlimited-mileage warranty, subject to terms.",
    icon: "shield",
  },
  {
    title: "Supply & fit",
    text: "Confirmed in writing according to engine and supplier before you agree.",
    icon: "wrench",
  },
  {
    title: "Engine only",
    text: "Warranty confirmed on the quotation.",
    icon: "engine",
  },
  {
    title: "Collection",
    text: "UK-wide vehicle collection and return, quoted in advance. Vehicles from Europe are recovered on an individual quote.",
    icon: "truck",
  },
  {
    title: "Drop-off",
    text: "Bring the vehicle to our Billericay workshop.",
    icon: "pin",
  },
  {
    title: "Timing",
    text: "No delivery timetable is promised until sourcing and transport are confirmed.",
    icon: "calendar",
  },
];

function GlassHexes({
  className = "",
  viewBox,
  shapes,
}: {
  className?: string;
  viewBox: string;
  shapes: { cx: number; cy: number; r: number }[];
}) {
  const uid = useId().replace(/:/g, "");
  const fillId = `lc-gh-fill-${uid}`;
  const shadowId = `lc-gh-shadow-${uid}`;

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
      .map((pt) => pt.join(","))
      .join(" ");
  };

  return (
    <svg
      aria-hidden
      viewBox={viewBox}
      fill="none"
      className={`pointer-events-none absolute hidden select-none lg:block ${className}`}
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F4F0EB" stopOpacity="0.72" />
        </linearGradient>
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="4"
            floodColor="#121816"
            floodOpacity="0.1"
          />
        </filter>
      </defs>
      {shapes.map(({ cx, cy, r }) => (
        <g key={`${cx}-${cy}`}>
          <polygon
            points={hex(cx, cy, r)}
            fill={`url(#${fillId})`}
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinejoin="round"
            filter={`url(#${shadowId})`}
          />
          <polygon
            points={hex(cx, cy, r - 4.5)}
            stroke="#121816"
            strokeOpacity="0.07"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}

function FlatbedTruckIcon({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 88 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
      style={style}
    >
      <path d="M4 28h46V18l-4 10" />
      <path d="M4 28v4h10m14 0h22" />
      <path d="M50 32h8m14 0h10v-9l-7-11H50v20" />
      <path d="M56 15h14l4 8H56v-8Z" />
      <circle cx="21" cy="33" r="5.5" />
      <circle cx="65" cy="33" r="5.5" />
    </svg>
  );
}

function EngineIcon({ className = "" }: { className?: string }) {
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

function renderLogisticsCardIcon(icon?: LogisticsCardIconKey) {
  switch (icon) {
    case "wrench":
      return <Wrench size={42} strokeWidth={2.1} />;
    case "engine":
      return <EngineIcon className="h-[44px] w-[44px]" />;
    case "truck":
      return <Truck size={42} strokeWidth={2.1} />;
    case "pin":
      return <MapPin size={42} strokeWidth={2.1} />;
    case "calendar":
      return <CalendarDays size={42} strokeWidth={2.1} />;
    case "shield":
    default:
      return <ShieldCheck size={42} strokeWidth={2.1} />;
  }
}

function localizeModelText(text: string, modelName: string): string {
  if (modelName === "Land Rover Defender") return text;
  return text
    .replaceAll("Land Rover Defender", modelName)
    .replaceAll("Defender", modelName);
}

type Props = {
  data?: LogisticsCoverageDynamicData;
  backgroundSrc?: string;
  overlayClassName?: string;
  topBannerSrc?: string;
  topBannerAlt?: string;
  warrantyHref?: string;
};

export default function LogisticsCoverage({
  data,
  backgroundSrc = "/images/sectionone.png",
  overlayClassName = DEFAULT_OVERLAY,
  topBannerSrc = "/images/logistics-bg.png",
  topBannerAlt,
  warrantyHref = "/warranty",
}: Props) {
  const modelName = data?.modelName ?? "Land Rover Defender";
  const bannerSrc = data?.topBannerSrc ?? topBannerSrc;
  const bannerAlt =
    data?.topBannerAlt ??
    topBannerAlt ??
    `Green ${modelName} on a UK rural road`;
  const href = data?.warrantyHref ?? warrantyHref;
  const recoveryTitle = data?.recoveryTitle ?? "Vehicle recovery:";
  const recoveryCopy = localizeModelText(
    data?.recoveryCopy ?? RECOVERY_COPY,
    modelName
  );
  const recoveryEyebrow = data?.recoveryEyebrow ?? "UK recovery";
  const recoveryPrice = data?.recoveryPrice ?? "From £70";
  const recoveryTag = data?.recoveryTag ?? "Zero markup";
  const priceNote = localizeModelText(data?.priceNote ?? PRICE_NOTE, modelName);
  const cards = data?.cards?.length ? data.cards : DEFAULT_CARDS;

  return (
    <section
      id="logistics"
      className="relative isolate -mt-1 overflow-x-clip bg-alabaster pb-6 pt-0 sm:-mt-2 sm:pb-8 lg:-mt-2 lg:pb-10"
    >
      {backgroundSrc && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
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

      <GlassHexes
        viewBox="0 0 170 130"
        shapes={[
          { cx: 62, cy: 52, r: 38 },
          { cx: 130, cy: 88, r: 26 },
        ]}
        className="right-[3.5%] top-3 -z-[5] h-[116px] w-[152px]"
      />

      <div className={`${WRAP} relative z-10 pt-2 sm:pt-3 lg:pt-3`}>
        <div
          className="relative min-w-0 overflow-hidden rounded-[20px] border bg-white-arch/40 shadow-[0_8px_24px_-12px_rgba(20,23,21,0.14)]"
          style={{ borderColor: `${MATCHED_GREEN}40` }}
        >
          {bannerSrc && (
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <Image
                src={bannerSrc}
                alt={bannerAlt}
                fill
                sizes="(min-width: 1024px) 1320px, 94vw"
                className="object-cover object-right contrast-[1.04] saturate-[1.05]"
              />
              <div className={`absolute inset-0 ${TOP_BANNER_FADE}`} />
            </div>
          )}

          <div className="relative flex min-h-[190px] max-w-[680px] flex-col justify-center px-6 py-6 sm:min-h-[220px] sm:px-9 sm:py-7 lg:min-h-[250px] lg:py-8 lg:pl-28">
            <p className="eyebrow flex items-center gap-3 font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.18em] text-obsidian">
              Logistics &amp; Coverage
              <span
                aria-hidden
                className="hidden h-[1.5px] w-24 sm:block"
                style={{ backgroundColor: `${MATCHED_GREEN}80` }}
              />
            </p>

            <h2 className="mt-2 font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.015em] text-obsidian sm:text-[36px] xl:text-[44px]">
              Warranty, Delivery
              <span className="block italic" style={{ color: MATCHED_GREEN_LIGHT }}>
                and Collection
              </span>
            </h2>
          </div>
        </div>

        <div
          className="glass-frosted mt-3.5 grid min-w-0 overflow-hidden rounded-[16px] border border-l-[6px] shadow-[0_8px_22px_-10px_rgba(20,23,21,0.14)] lg:grid-cols-[auto_minmax(0,1fr)_290px] lg:items-stretch"
          style={{
            borderColor: `${MATCHED_GREEN}33`,
            borderLeftColor: MATCHED_GREEN,
          }}
        >
          <div className="hidden items-center pl-7 pr-3 lg:flex">
            <FlatbedTruckIcon
              className="h-[52px] w-[98px]"
              style={{ color: MATCHED_GREEN_LIGHT }}
            />
          </div>

          <div className="min-w-0 px-6 py-4 lg:px-5 lg:py-5">
            <h3 className="flex items-center gap-3 font-serif text-[23px] font-semibold leading-[1.2] text-obsidian xl:text-[25px]">
              <FlatbedTruckIcon
                className="h-[34px] w-[66px] shrink-0 lg:hidden"
                style={{ color: MATCHED_GREEN_LIGHT }}
              />
              {recoveryTitle}
            </h3>
            <p className="mt-1.5 font-sans text-[14px] font-normal leading-[1.6] text-graphite">
              {recoveryCopy}
            </p>
          </div>

          <div
            className="relative flex flex-col items-center justify-center border-r-[5px] px-6 py-4 text-center lg:pl-10"
            style={{
              clipPath: SLANT_CALLOUT,
              borderRightColor: MATCHED_GREEN,
              background: `linear-gradient(135deg, ${MATCHED_GREEN}14 0%, ${MATCHED_GREEN_LIGHT}29 100%)`,
            }}
          >
            <p className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.18em] text-obsidian">
              {recoveryEyebrow}
            </p>
            <p
              className="mt-0.5 font-serif text-[32px] font-medium italic leading-[1.15]"
              style={{ color: MATCHED_GREEN_LIGHT }}
            >
              {recoveryPrice}
            </p>
            <p className="mt-0.5 font-serif text-[17px] font-medium italic leading-[1.25] text-obsidian">
              {recoveryTag}
            </p>
          </div>
        </div>

        <div
          className="glass-soft mt-3 flex min-w-0 flex-col gap-3 rounded-[14px] border px-6 py-3 shadow-[0_4px_14px_-10px_rgba(20,23,21,0.12)] sm:flex-row sm:items-center sm:gap-5"
          style={{ borderColor: `${MATCHED_GREEN}33` }}
        >
          <span
            className="inline-flex shrink-0 items-center self-start rounded-full border-2 px-4 py-1.5 font-serif text-[17px] font-medium italic leading-[1.25] sm:self-auto"
            style={{
              borderColor: `${MATCHED_GREEN}73`,
              backgroundColor: `${MATCHED_GREEN}14`,
              color: MATCHED_GREEN,
            }}
          >
            Price note:
          </span>
          <p className="min-w-0 font-sans text-[13px] font-normal leading-[1.5] text-graphite">
            {priceNote}
          </p>
        </div>

        <ul className="mt-3.5 grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, idx) => (
            <li
              key={`${c.title}-${idx}`}
              className="glass-frosted relative flex min-w-0 items-start gap-4 overflow-hidden rounded-[16px] border border-t-[3px] px-6 py-4 shadow-[0_8px_20px_-10px_rgba(20,23,21,0.14)]"
              style={{
                borderColor: `${MATCHED_GREEN}2E`,
                borderTopColor: MATCHED_GREEN,
              }}
            >
              <span
                aria-hidden
                className="mt-0.5 shrink-0"
                style={{ color: MATCHED_GREEN_LIGHT }}
              >
                {renderLogisticsCardIcon(c.icon)}
              </span>
              <div className="min-w-0">
                <h3 className="font-serif text-[23px] font-semibold leading-[1.25] text-obsidian xl:text-[25px]">
                  {c.title}
                </h3>
                <p className="mt-1 font-sans text-[14px] font-normal leading-[1.6] text-graphite">
                  {localizeModelText(c.text, modelName)}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-3.5 flex sm:justify-end">
          <Link
            href={href}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border-2 bg-white-arch/95 px-7 font-sans text-[15px] font-medium leading-[1.4] shadow-[0_4px_14px_-8px_rgba(10,56,33,0.25)] transition-colors duration-200 hover:text-white-arch sm:w-auto"
            style={{
              borderColor: MATCHED_GREEN,
              color: MATCHED_GREEN,
            }}
          >
            Read the warranty terms
            <ArrowRight size={20} strokeWidth={2.1} aria-hidden />
          </Link>
        </div>
      </div>

      <SectionDivider position="bottom" />
    </section>
  );
}