"use client";

import { useId, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

/** Brand palette: Forest #063C29, Emerald #08794D, Near Black #121816 */
const GREEN_GRADIENT = "bg-[linear-gradient(180deg,#0C5B3A_0%,#063C29_100%)]";

/** Transparent frosted glass matching your other sections */
const GLASS =
  "border border-[#063C29]/18 bg-[linear-gradient(135deg,rgba(255,255,255,0.44)_0%,rgba(255,255,255,0.22)_100%)] shadow-[0_14px_38px_rgba(6,60,41,0.08),inset_0_1px_0_rgba(255,255,255,0.75),inset_0_-1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl backdrop-saturate-150";

const GLASS_SUBTLE =
  "border border-[#063C29]/15 bg-[linear-gradient(135deg,rgba(255,255,255,0.34)_0%,rgba(255,255,255,0.16)_100%)] shadow-[0_8px_22px_rgba(6,60,41,0.06),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-lg backdrop-saturate-150";

/** Shared wrapper (same as the other sections). */
const WRAP =
  "mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

/** Model pages live under this path: /models/defender-90-d250 etc. Change if your routes differ. */
const MODEL_BASE = "/models";

/**
 * Default vehicle visual per body size (used as fallback when no per-model image is supplied).
 */
const VEHICLE_IMAGES: Record<
  "90" | "110" | "130",
  { src: string; width: number; height: number }
> = {
  "90": { src: "/images/first.png", width: 679, height: 451 },
  "110": { src: "/images/second.png", width: 679, height: 451 },
  "130": { src: "/images/third.png", width: 679, height: 451 },
};

export type OrderStepItem = {
  n: string;
  title: string;
  text: string;
};

export type DirectoryModelLink = {
  engine: string;
  slug: string;
};

export type DirectoryBodyGroup = {
  size: "90" | "110" | "130";
  twoCol: boolean;
  models: readonly DirectoryModelLink[];
};

export type OrderAndDirectoryDynamicData = {
  modelName?: string;
  steps?: readonly OrderStepItem[];
  reassurance?: string;
  directoryHeadingLead?: string;
  directoryHeadingItalic?: string;
  directoryIntro?: string;
  bodySizes?: readonly DirectoryBodyGroup[];
  vehicleImages?: Partial<Record<"90" | "110" | "130", string>>;
};

const DEFAULT_STEPS: readonly OrderStepItem[] = [
  {
    n: "01",
    title: "Identify the vehicle",
    text: "Registration, or choose your model and variant. Add VIN or engine number if you have it.",
  },
  {
    n: "02",
    title: "Choose the service",
    text: "Rebuild, supply & fit, or engine only.",
  },
  {
    n: "03",
    title: "Receive your quote",
    text: "We confirm the engine code, price, what is included, any exchange terms and the warranty.",
  },
  {
    n: "04",
    title: "Agree the route",
    text: "Collection or drop-off for fitted work, or delivery for engine only.",
  },
];

const SERVICES = ["Rebuild", "Supply & Fit", "Engine Only"] as const;
type Service = (typeof SERVICES)[number];

const DEFAULT_REASSURANCE =
  "Free, no obligation \u2022 Engine code & warranty confirmed in writing.";

/** Defender L663 body sizes: 5 + 6 + 3 = 14 model pages. */
const DEFAULT_BODY_SIZES: readonly DirectoryBodyGroup[] = [
  {
    size: "90",
    twoCol: true,
    models: [
      { engine: "D250", slug: "defender-90-d250" },
      { engine: "D300", slug: "defender-90-d300" },
      { engine: "P300", slug: "defender-90-p300" },
      { engine: "P400", slug: "defender-90-p400" },
      { engine: "P525 (5.0 V8)", slug: "defender-90-p525" },
    ],
  },
  {
    size: "110",
    twoCol: true,
    models: [
      { engine: "D250", slug: "defender-110-d250" },
      { engine: "D300", slug: "defender-110-d300" },
      { engine: "P300", slug: "defender-110-p300" },
      { engine: "P400", slug: "defender-110-p400" },
      { engine: "P400e", slug: "defender-110-p400e" },
      { engine: "P525 (5.0 V8)", slug: "defender-110-p525" },
    ],
  },
  {
    size: "130",
    twoCol: false,
    models: [
      { engine: "D250", slug: "defender-130-d250" },
      { engine: "D300", slug: "defender-130-d300" },
      { engine: "P400", slug: "defender-130-p400" },
    ],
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
  const fillId = `gh-fill-${uid}`;
  const shadowId = `gh-shadow-${uid}`;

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
          <stop offset="0" stopColor="#FAF6F0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#EFE8DE" stopOpacity="0.75" />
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
            stroke="#F6F1EA"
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

/** GB number-plate badge for the registration field. */
function PlateBadge() {
  return (
    <span className="flex w-[56px] shrink-0 flex-col items-center justify-center gap-0.5 bg-[#1B4EA3] text-white">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={+(12 + Math.cos(a) * 7.8).toFixed(2)}
              cy={+(12 + Math.sin(a) * 7.8).toFixed(2)}
              r="1.25"
              fill="#F6D44A"
            />
          );
        })}
      </svg>
      <span className="font-sans text-[12px] font-semibold leading-none tracking-wide">
        GB
      </span>
    </span>
  );
}

type OrderAndDirectoryProps = {
  data?: OrderAndDirectoryDynamicData;
  /** Full-section background (default /images/sectionone.png). Pass "" for none. */
  backgroundSrc?: string;
  /** Merged mountains behind the directory heading (right side). Pass "" for none. */
  mountainSrc?: string;
};

export default function OrderAndDirectory({
  data,
  backgroundSrc = "/images/sectionone.png",
  mountainSrc = "/images/directory-mountains.webp",
}: OrderAndDirectoryProps) {
  const uid = useId();
  const [mountainOk, setMountainOk] = useState(true);
  const [mode, setMode] = useState<"reg" | "model">("reg");
  const [reg, setReg] = useState("");
  const [model, setModel] = useState("");
  const [service, setService] = useState<Service>("Rebuild");
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const modelName = data?.modelName ?? "Land Rover Defender";
  const shortModel = modelName.replace(/^Land Rover\s+/i, "");
  const steps = data?.steps?.length ? data.steps : DEFAULT_STEPS;
  const reassurance = data?.reassurance ?? DEFAULT_REASSURANCE;
  const bodySizes = data?.bodySizes?.length ? data.bodySizes : DEFAULT_BODY_SIZES;

  const formatVariantLabel = (size: string, engine: string) =>
    `${shortModel} ${size} ${engine} (L663)`;

  const directoryHeadingLead =
    data?.directoryHeadingLead ?? `${shortModel} 90, 110 and 130`;
  const directoryHeadingItalic = data?.directoryHeadingItalic ?? "by Engine";
  const directoryIntro =
    data?.directoryIntro ?? `Body-size pages for the ${shortModel} L663:`;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mode === "reg" && !reg.trim()) {
      setNotice({
        ok: false,
        text: "Please enter your registration, or choose your model and variant.",
      });
      return;
    }
    if (mode === "model" && !model) {
      setNotice({
        ok: false,
        text: "Please choose your model and variant.",
      });
      return;
    }
    const what =
      mode === "reg"
        ? reg.trim().toUpperCase()
        : bodySizes
            .flatMap((b) =>
              b.models.map((m) => ({
                s: m.slug,
                l: formatVariantLabel(b.size, m.engine),
              }))
            )
            .find((m) => m.s === model)?.l;
    setNotice({
      ok: true,
      text: `Quote request noted for ${what} (${service}).`,
    });
  }

  const inputBase =
    "h-[52px] w-full min-w-0 bg-transparent px-4 font-sans text-[16px] text-[#121816] placeholder:text-[#121816]/40 focus:outline-none";

  return (
    <section
      id="how-to-order"
      className="relative isolate overflow-x-clip bg-transparent pt-0 text-[#121816]"
    >
      {backgroundSrc && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 100%)",
          }}
        >
          <Image
            src={backgroundSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-white/35" />
        </div>
      )}

      <GlassHexes
        viewBox="0 0 170 130"
        shapes={[
          { cx: 62, cy: 52, r: 38 },
          { cx: 130, cy: 88, r: 26 },
        ]}
        className="right-[4%] top-8 -z-[5] h-[120px] w-[156px]"
      />
      <GlassHexes
        viewBox="0 0 110 100"
        shapes={[{ cx: 55, cy: 50, r: 38 }]}
        className="bottom-6 left-[2.5%] -z-[5] h-[88px] w-[96px]"
      />

      {/* ===== TOP BAND: heading, 4-step guide | quote form ===== */}
      <div className={`${WRAP} pt-2 sm:pt-3 lg:pt-3`}>
        <div className="flex items-center gap-3">
          <span aria-hidden className="h-[2px] w-7 bg-[#063C29]" />
          <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.22em] text-[#121816]">
            Simple quotation process
          </span>
          <span
            aria-hidden
            className="hidden h-px max-w-[260px] flex-1 bg-gradient-to-r from-[#121816]/40 to-transparent sm:block"
          />
        </div>

        <h2 className="mt-2 max-w-[900px] font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.01em] text-[#121816] min-[380px]:text-[32px] sm:text-[38px] lg:text-[44px]">
          How to Order a {modelName} Engine
          <span className="block italic text-[#08794D]">or Book a Rebuild</span>
        </h2>

        <div className="mt-5 grid min-w-0 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-10 xl:gap-14">
          <ol className="relative min-w-0 before:absolute before:bottom-[26px] before:left-[26px] before:top-[26px] before:w-px before:bg-[#08794D]/35">
            {steps.map((s) => (
              <li
                key={s.n}
                className="relative flex min-w-0 gap-5 pb-5 last:pb-0 sm:gap-6"
              >
                <span
                  aria-hidden
                  className={`relative z-10 grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full font-serif text-[22px] font-medium text-[#08794D] ${GLASS_SUBTLE}`}
                >
                  {s.n}
                </span>
                <div className="min-w-0 pt-0.5">
                  <h3 className="font-serif text-[24px] font-semibold leading-[1.25] text-[#121816]">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 max-w-[420px] font-sans text-[14px] font-normal leading-[1.6] text-[#121816]/90">
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div
            className={`relative min-w-0 overflow-hidden rounded-[22px] p-5 sm:p-6 ${GLASS}`}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#08794D]"
            />

            <h3 className="font-serif text-[26px] font-medium leading-[1.2] text-[#121816] sm:text-[30px]">
              Request Your Free Engine Quote
            </h3>

            <form onSubmit={onSubmit} noValidate className="mt-4">
              {mode === "reg" ? (
                <div
                  className={`flex overflow-hidden rounded-[10px] focus-within:border-[#08794D] focus-within:ring-2 focus-within:ring-[#08794D]/15 ${GLASS_SUBTLE}`}
                >
                  <PlateBadge />
                  <label htmlFor={`${uid}-reg`} className="sr-only">
                    Vehicle registration
                  </label>
                  <input
                    id={`${uid}-reg`}
                    type="text"
                    value={reg}
                    onChange={(e) => {
                      setReg(e.target.value);
                      setNotice(null);
                    }}
                    placeholder="ENTER REG"
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    maxLength={8}
                    className={`${inputBase} text-[19px] font-normal uppercase tracking-[0.08em] placeholder:tracking-[0.08em]`}
                  />
                </div>
              ) : (
                <div
                  className={`overflow-hidden rounded-[10px] focus-within:border-[#08794D] focus-within:ring-2 focus-within:ring-[#08794D]/15 ${GLASS_SUBTLE}`}
                >
                  <label htmlFor={`${uid}-model`} className="sr-only">
                    {shortModel} model and variant
                  </label>
                  <select
                    id={`${uid}-model`}
                    value={model}
                    onChange={(e) => {
                      setModel(e.target.value);
                      setNotice(null);
                    }}
                    className={`${inputBase} appearance-none`}
                  >
                    <option value="">Choose your model &amp; variant</option>
                    {bodySizes.map((b) => (
                      <optgroup
                        key={b.size}
                        label={`${shortModel} ${b.size}`}
                      >
                        {b.models.map((m) => (
                          <option key={m.slug} value={m.slug}>
                            {formatVariantLabel(b.size, m.engine)}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setMode(mode === "reg" ? "model" : "reg");
                  setNotice(null);
                }}
                className="mt-3 font-sans text-[14px] font-medium text-[#08794D] underline underline-offset-4 hover:text-[#063C29] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08794D]"
              >
                {mode === "reg"
                  ? "Or choose your model & variant"
                  : "Or enter your registration"}
              </button>

              <fieldset className="mt-4">
                <legend className="sr-only">Service</legend>
                <div className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-3">
                  {SERVICES.map((s) => {
                    const active = service === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setService(s)}
                        className={`min-h-[46px] rounded-full border px-3.5 font-sans text-[14px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08794D] ${
                          active
                            ? "border-[#08794D]/60 bg-[#08794D]/18 text-[#063C29] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md"
                            : "border-[#063C29]/15 bg-white/25 text-[#121816] backdrop-blur-md hover:border-[#08794D]/40"
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <button
                type="submit"
                className={`mt-4 flex h-[48px] w-full items-center justify-center rounded-[10px] font-sans text-[15px] font-medium text-white shadow-[0_8px_18px_rgba(6,60,41,0.22)] transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08794D] ${GREEN_GRADIENT}`}
              >
                Get Free Quote
              </button>

              <p className="mt-3.5 text-center font-sans text-[13px] font-normal leading-[1.5] text-[#121816]/80">
                {reassurance}
              </p>

              <p
                role="status"
                aria-live="polite"
                className={
                  notice
                    ? `mt-3 rounded-[10px] border px-3.5 py-2 font-sans text-[13px] leading-[1.5] backdrop-blur-md ${
                        notice.ok
                          ? "border-[#08794D]/30 bg-[#08794D]/15 text-[#063C29]"
                          : "border-[#B3261E]/30 bg-[#B3261E]/12 text-[#8C1D18]"
                      }`
                    : "sr-only"
                }
              >
                {notice?.text}
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM BAND: body-size directory ===== */}
      <div className="relative mt-7 pb-4 sm:mt-8 sm:pb-5 lg:mt-9 lg:pb-6">
        {mountainSrc && mountainOk && (
          <div
            aria-hidden
            className="pointer-events-none absolute -top-10 right-0 z-0 h-[250px] w-full sm:-top-12 sm:h-[290px] sm:w-[86%] lg:-top-14 lg:h-[340px] lg:w-[70%] xl:w-[68%]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to left, #000 58%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 18%, #000 76%, transparent 100%)",
              WebkitMaskComposite: "source-in",
              maskImage:
                "linear-gradient(to left, #000 58%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 18%, #000 76%, transparent 100%)",
              maskComposite: "intersect",
            }}
          >
            <Image
              src={mountainSrc}
              alt=""
              fill
              sizes="(min-width: 1280px) 68vw, (min-width: 1024px) 70vw, 100vw"
              onError={() => setMountainOk(false)}
              className="object-cover object-[74%_24%] opacity-100"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-gradient-to-l from-transparent via-white/10 to-white/55"
            />
          </div>
        )}

        <div className={`${WRAP} relative z-10`}>
          <div className="relative">
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-[2px] w-7 bg-[#063C29]" />
              <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.22em] text-[#121816]">
                Body-size directory
              </span>
              <span
                aria-hidden
                className="hidden h-px max-w-[240px] flex-1 bg-gradient-to-r from-[#121816]/40 to-transparent sm:block"
              />
            </div>

            <h2 className="mt-2.5 font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.01em] text-[#121816] min-[380px]:text-[32px] sm:text-[38px] lg:text-[44px]">
              {directoryHeadingLead}
              <span className="block italic text-[#08794D]">
                {directoryHeadingItalic}
              </span>
            </h2>
            <p className="mt-2.5 font-sans text-[17px] font-normal leading-[1.6] text-[#121816]">
              {directoryIntro}
            </p>
          </div>

          <ul className="relative mt-5 grid min-w-0 gap-5 md:grid-cols-3">
            {bodySizes.map((b) => {
              const cardSrc =
                data?.vehicleImages?.[b.size] ?? VEHICLE_IMAGES[b.size].src;
              const { width, height } = VEHICLE_IMAGES[b.size];

              return (
                <li
                  key={b.size}
                  className={`relative min-w-0 overflow-hidden rounded-[20px] px-5 pb-3.5 pt-5 sm:px-6 sm:pb-4 sm:pt-5 ${GLASS}`}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#08794D]"
                  />

                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-serif text-[26px] font-medium leading-[1.2] text-[#121816] sm:text-[30px]">
                      {shortModel} {b.size}
                    </h3>
                    <span className="rounded-full border border-[#08794D]/35 bg-[#08794D]/12 px-3 py-0.5 font-sans text-[12px] font-medium text-[#063C29] backdrop-blur-sm">
                      L663
                    </span>
                  </div>

                  <div className="relative mt-2 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-[14px] border border-[#063C29]/12 bg-transparent">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-[16%] bottom-[8%] h-[14%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(6,60,41,0.18)_0%,transparent_72%)] blur-md"
                    />
                    <Image
                      src={cardSrc}
                      alt={`${modelName} ${b.size}`}
                      width={width}
                      height={height}
                      sizes="(min-width: 1280px) 440px, (min-width: 768px) 34vw, 94vw"
                      style={{
                        WebkitMaskImage:
                          "radial-gradient(ellipse 84% 78% at 50% 50%, #000 72%, transparent 100%)",
                        maskImage:
                          "radial-gradient(ellipse 84% 78% at 50% 50%, #000 72%, transparent 100%)",
                      }}
                      className="relative h-full w-full object-contain px-5 py-1 mix-blend-multiply"
                    />
                  </div>

                  <nav
                    aria-label={`${shortModel} ${b.size} engine pages`}
                    className="mt-1.5"
                  >
                    <ul
                      className={`grid gap-1.5 ${
                        b.twoCol
                          ? "grid-cols-1 min-[520px]:grid-cols-2 md:grid-cols-1 xl:grid-cols-2"
                          : "grid-cols-1"
                      }`}
                    >
                      {b.models.map((m, i) => {
                        const odd =
                          b.twoCol &&
                          b.models.length % 2 === 1 &&
                          i === b.models.length - 1;
                        return (
                          <li
                            key={m.slug}
                            className={
                              odd
                                ? "min-[520px]:col-span-2 md:col-span-1 xl:col-span-2"
                                : ""
                            }
                          >
                            <Link
                              href={`${MODEL_BASE}/${m.slug}`}
                              className="flex min-h-[42px] items-center justify-center rounded-full border border-[#063C29]/18 bg-white/30 px-2.5 py-1.5 text-balance text-center font-sans text-[12.5px] font-medium leading-[1.35] text-[#063C29] shadow-[0_3px_10px_rgba(6,60,41,0.06)] backdrop-blur-md transition-colors hover:border-[#08794D]/50 hover:bg-white/45 hover:text-[#08794D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08794D] sm:text-[13px]"
                            >
                              {formatVariantLabel(b.size, m.engine)}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}