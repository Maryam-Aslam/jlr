"use client";

import { useId, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

/** Brand palette: Forest #063C29, Emerald #08794D, Near Black #121816 */
const GREEN_GRADIENT = "bg-[linear-gradient(180deg,#0C5B3A_0%,#063C29_100%)]";

/** Shared wrapper (same as the other sections). */
const WRAP = "mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

/** Model pages live under this path: /models/defender-90-d250 etc. Change if your routes differ. */
const MODEL_BASE = "/models";

/**
 * Vehicle visual per body size using /images/hero-car.webp.
 */
const VEHICLE_IMAGES: Record<"90" | "110" | "130", { src: string; width: number; height: number }> = {
  "90": { src: "/images/hero-car.webp", width: 679, height: 451 },
  "110": { src: "/images/hero-car.webp", width: 679, height: 451 },
  "130": { src: "/images/hero-car.webp", width: 679, height: 451 },
};

const STEPS = [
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
] as const;

const SERVICES = ["Rebuild", "Supply & Fit", "Engine Only"] as const;
type Service = (typeof SERVICES)[number];

const REASSURANCE = "Free, no obligation • Engine code & warranty confirmed in writing.";

/** Defender L663 body sizes: 5 + 6 + 3 = 14 model pages. */
const BODY_SIZES: {
  size: "90" | "110" | "130";
  twoCol: boolean;
  models: { engine: string; slug: string }[];
}[] = [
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

const modelLabel = (size: string, engine: string) => `Defender ${size} ${engine} (L663)`;

/**
 * Embossed glass hexagons (desktop only): flat-top hexagons with a soft fill,
 * a thick rounded rim, and a gentle shadow.
 */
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
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#121816" floodOpacity="0.1" />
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
          return <circle key={i} cx={12 + Math.cos(a) * 7.8} cy={12 + Math.sin(a) * 7.8} r="1.25" fill="#F6D44A" />;
        })}
      </svg>
      <span className="font-sans text-[12px] font-semibold leading-none tracking-wide">GB</span>
    </span>
  );
}

export default function OrderAndDirectory({
  backgroundSrc = "/images/sectionone.png",
  mountainSrc = "/images/directory-mountains.webp",
}: {
  /** Full-section background (default /images/sectionone.png). Pass "" for none. */
  backgroundSrc?: string;
  /** Merged mountains behind the directory heading (right side). Pass "" for none. */
  mountainSrc?: string;
}) {
  const uid = useId();
  const [mountainOk, setMountainOk] = useState(true);
  const [mode, setMode] = useState<"reg" | "model">("reg");
  const [reg, setReg] = useState("");
  const [model, setModel] = useState("");
  const [service, setService] = useState<Service>("Rebuild");
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mode === "reg" && !reg.trim()) {
      setNotice({ ok: false, text: "Please enter your registration, or choose your model and variant." });
      return;
    }
    if (mode === "model" && !model) {
      setNotice({ ok: false, text: "Please choose your model and variant." });
      return;
    }
    const what =
      mode === "reg"
        ? reg.trim().toUpperCase()
        : BODY_SIZES.flatMap((b) => b.models.map((m) => ({ s: m.slug, l: modelLabel(b.size, m.engine) }))).find(
            (m) => m.s === model
          )?.l;
    setNotice({ ok: true, text: `Quote request noted for ${what} (${service}).` });
  }

  const inputBase =
    "h-[52px] w-full min-w-0 bg-transparent px-4 font-sans text-[16px] text-[#121816] placeholder:text-[#121816]/35 focus:outline-none";

  return (
    <section
      id="how-to-order"
      className="relative isolate overflow-x-clip bg-[#F7FAF8] pt-10 text-[#121816] sm:pt-12 lg:pt-14"
    >
      {/* Optional generated silk background */}
      {backgroundSrc && (
        <>
          <Image
            src={backgroundSrc}
            alt=""
            fill
            sizes="100vw"
            className="pointer-events-none -z-10 object-cover object-center"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[#F7FAF8]/35" />
        </>
      )}

      {/* Top-left green corner wedge (desktop only) */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-0 top-0 -z-[5] hidden h-[68px] w-[68px] lg:block ${GREEN_GRADIENT}`}
        style={{ clipPath: "polygon(0 0,100% 0,0 100%)" }}
      />

      {/* Embossed glass hexagons: pair top-right, single bottom-left (desktop only) */}
      <GlassHexes
        viewBox="0 0 170 130"
        shapes={[
          { cx: 62, cy: 52, r: 38 },
          { cx: 130, cy: 88, r: 26 },
        ]}
        className="right-[4%] top-4 -z-[5] h-[120px] w-[156px]"
      />
      <GlassHexes
        viewBox="0 0 110 100"
        shapes={[{ cx: 55, cy: 50, r: 38 }]}
        className="bottom-8 left-[2.5%] -z-[5] h-[88px] w-[96px]"
      />

      {/* ===== TOP BAND: heading, 4-step guide | quote form ===== */}
      <div className={WRAP}>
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

        <h2 className="mt-3 max-w-[900px] font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.01em] text-[#121816] min-[380px]:text-[32px] sm:text-[38px] lg:text-[44px]">
          How to Order a Land Rover Defender Engine
          <span className="block italic text-[#08794D]">or Book a Rebuild</span>
        </h2>

        <div className="mt-7 grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-12 xl:gap-16">
          {/* Vertical four-step guide */}
          <ol className="relative min-w-0 before:absolute before:bottom-[26px] before:left-[26px] before:top-[26px] before:w-px before:bg-[#08794D]/35">
            {STEPS.map((s) => (
              <li key={s.n} className="relative flex min-w-0 gap-5 pb-6 last:pb-0 sm:gap-6">
                <span
                  aria-hidden
                  className="relative z-10 grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border border-[#DCEAE2] bg-[radial-gradient(circle_at_35%_30%,#F8FBF9_0%,#E3EFE7_100%)] font-serif text-[22px] font-medium text-[#08794D] shadow-[0_6px_14px_rgba(6,60,41,0.14)]"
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

          {/* Quote form */}
          <div className="relative min-w-0 overflow-hidden rounded-[22px] border border-[#E6ECE8] bg-[#FAFDFB]/95 p-6 shadow-[0_18px_40px_rgba(6,60,41,0.09)] backdrop-blur-md sm:p-7">
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#08794D]" />

            <h3 className="font-serif text-[26px] font-medium leading-[1.2] text-[#121816] sm:text-[30px]">
              Request Your Free Engine Quote
            </h3>

            <form onSubmit={onSubmit} noValidate className="mt-5">
              {mode === "reg" ? (
                <div className="flex overflow-hidden rounded-[10px] border border-[#DCE3DF] bg-[#FBFDFC] focus-within:border-[#08794D] focus-within:ring-2 focus-within:ring-[#08794D]/15">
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
                <div className="overflow-hidden rounded-[10px] border border-[#DCE3DF] bg-[#FBFDFC] focus-within:border-[#08794D] focus-within:ring-2 focus-within:ring-[#08794D]/15">
                  <label htmlFor={`${uid}-model`} className="sr-only">
                    Defender model and variant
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
                    {BODY_SIZES.map((b) => (
                      <optgroup key={b.size} label={`Defender ${b.size}`}>
                        {b.models.map((m) => (
                          <option key={m.slug} value={m.slug}>
                            {modelLabel(b.size, m.engine)}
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
                {mode === "reg" ? "Or choose your model & variant" : "Or enter your registration"}
              </button>

              <fieldset className="mt-5">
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
                        className={`min-h-[48px] rounded-full border px-3.5 font-sans text-[14px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08794D] ${
                          active
                            ? "border-[#8CC5A8]/60 bg-[#E3EFE7] text-[#063C29] shadow-[inset_0_1px_0_rgba(220,234,226,0.8)]"
                            : "border-[#DCE3DF] bg-[#F7FAF8] text-[#121816] hover:border-[#08794D]/40"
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
                className={`mt-5 flex h-[48px] w-full items-center justify-center rounded-[10px] font-sans text-[15px] font-medium text-white shadow-[0_8px_18px_rgba(6,60,41,0.22)] transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08794D] ${GREEN_GRADIENT}`}
              >
                Get Free Quote
              </button>

              <p className="mt-4 text-center font-sans text-[13px] font-normal leading-[1.5] text-[#121816]/80">
                {REASSURANCE}
              </p>

              <p
                role="status"
                aria-live="polite"
                className={
                  notice
                    ? `mt-3 rounded-[10px] border px-3.5 py-2 font-sans text-[13px] leading-[1.5] ${
                        notice.ok
                          ? "border-[#08794D]/25 bg-[#EEF6F1] text-[#063C29]"
                          : "border-[#B3261E]/25 bg-[#FDF1F0] text-[#8C1D18]"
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
      <div className="relative mt-10 pb-8 sm:mt-12 lg:mt-14 lg:pb-10">
        {mountainSrc && mountainOk && (
          <div
            aria-hidden
            className="pointer-events-none absolute -top-12 right-0 z-0 h-[260px] w-full sm:-top-14 sm:h-[310px] sm:w-[86%] lg:-top-16 lg:h-[370px] lg:w-[70%] xl:w-[68%]"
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
              className="absolute inset-0 bg-gradient-to-l from-transparent via-[#F7FAF8]/10 to-[#F7FAF8]/55"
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

            <h2 className="mt-3 font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.01em] text-[#121816] min-[380px]:text-[32px] sm:text-[38px] lg:text-[44px]">
              Defender 90, 110 and 130
              <span className="block italic text-[#08794D]">by Engine</span>
            </h2>
            <p className="mt-4 font-sans text-[17px] font-normal leading-[1.6] text-[#121816]">
              Body-size pages for the Defender L663:
            </p>
          </div>

          <ul className="relative mt-7 grid min-w-0 gap-6 md:grid-cols-3">
            {BODY_SIZES.map((b) => (
              <li
                key={b.size}
                className="relative min-w-0 overflow-hidden rounded-[20px] border border-[#E6ECE8] bg-[#FAFDFB]/95 p-6 shadow-[0_14px_32px_rgba(6,60,41,0.08)] backdrop-blur-md"
              >
                <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#08794D]" />

                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-serif text-[26px] font-medium leading-[1.2] text-[#121816] sm:text-[30px]">
                    Defender {b.size}
                  </h3>
                  <span className="rounded-full border border-[#8CC5A8]/60 bg-[#E8F2EC] px-3 py-0.5 font-sans text-[12px] font-medium text-[#063C29]">
                    L663
                  </span>
                </div>

                {/* Full-bleed studio stage: silk planes + glossy floor behind a large vehicle */}
                <div className="relative -mx-6 mt-2 aspect-[4/3] overflow-hidden">
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(180deg,#FFFFFF_0%,#F5F8F6_58%,#ECF1EE_100%)]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.92)_100%)]"
                    style={{ clipPath: "polygon(0 54%,100% 18%,100% 100%,0 100%)" }}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-x-[10%] bottom-[8%] h-[14%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(6,60,41,0.16)_0%,transparent_72%)] blur-md"
                  />
                  <Image
                    src={VEHICLE_IMAGES[b.size].src}
                    alt={`Land Rover Defender ${b.size} in Keswick Green`}
                    width={VEHICLE_IMAGES[b.size].width}
                    height={VEHICLE_IMAGES[b.size].height}
                    sizes="(min-width: 1280px) 440px, (min-width: 768px) 34vw, 94vw"
                    className="relative h-full w-full object-contain px-6 pb-2"
                  />
                </div>

                <nav aria-label={`Defender ${b.size} engine pages`} className="mt-3">
                  <ul
                    className={`grid gap-2.5 ${
                      b.twoCol ? "grid-cols-1 min-[520px]:grid-cols-2 md:grid-cols-1 xl:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {b.models.map((m, i) => {
                      const odd = b.twoCol && b.models.length % 2 === 1 && i === b.models.length - 1;
                      return (
                        <li key={m.slug} className={odd ? "min-[520px]:col-span-2 md:col-span-1 xl:col-span-2" : ""}>
                          <Link
                            href={`${MODEL_BASE}/${m.slug}`}
                            className="flex min-h-[48px] items-center justify-center rounded-full border border-[#DCE3DF] bg-[#FAFDFB] px-2 py-2 text-balance text-center font-sans text-[12.5px] font-medium leading-[1.35] text-[#063C29] shadow-[0_3px_10px_rgba(6,60,41,0.06)] transition-colors hover:border-[#08794D]/50 hover:text-[#08794D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08794D] sm:text-[13px]"
                          >
                            {modelLabel(b.size, m.engine)}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}