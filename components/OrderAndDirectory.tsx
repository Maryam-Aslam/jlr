"use client";

import { useId, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

/** Brand palette (handover brief): Forest #063C29, Emerald #08794D, Near Black #121816 */
const FOREST = "#063C29";
const EMERALD = "#08794D";
const GREEN_GRADIENT = "bg-[linear-gradient(180deg,#0C5B3A_0%,#063C29_100%)]";

/** Shared wrapper (same as the other sections). */
const WRAP = "mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

/** Model pages live under this path: /models/defender-90-d250 etc. Change if your routes differ. */
const MODEL_BASE = "/models";

/**
 * Vehicle visual per body size. These point at the existing 110 image until the three
 * L663 renders exist. Then just change the src values, e.g. "/images/defender-90-l663.webp".
 */
const VEHICLE_IMAGES: Record<"90" | "110" | "130", { src: string; width: number; height: number }> = {
  "90": { src: "/images/def110-45.webp", width: 679, height: 451 },
  "110": { src: "/images/def110-45.webp", width: 679, height: 451 },
  "130": { src: "/images/def110-45.webp", width: 679, height: 451 },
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
 * Approved section divider: shallow, smooth overlapping white silk curves with a restrained
 * British Racing Green edge that tapers to nothing as it runs left.
 */
function SectionDivider({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-[44px] w-full overflow-visible sm:h-[58px] lg:h-[76px] ${className}`}
      fill="none"
    >
      <defs>
        <filter id={`${id}-soft`} x="-5%" y="-40%" width="110%" height="200%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor={FOREST} floodOpacity="0.08" />
        </filter>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={FOREST} stopOpacity="0" />
          <stop offset="68%" stopColor={FOREST} stopOpacity="0.45" />
          <stop offset="100%" stopColor={FOREST} stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <path
        d="M0 50C300 18 700 78 1000 54S1340 20 1440 28C1340 44 1060 84 760 90C420 98 160 72 0 50Z"
        fill="#FFFFFF"
        fillOpacity="0.88"
        filter={`url(#${id}-soft)`}
      />
      <path
        d="M0 64C380 94 760 82 1100 58S1360 38 1440 40C1300 60 1000 96 700 98C380 98 120 86 0 64Z"
        fill="#FFFFFF"
        fillOpacity="0.65"
        filter={`url(#${id}-soft)`}
      />
      <path d="M680 82C980 68 1240 42 1440 28V32C1240 48 980 75 680 82Z" fill={`url(#${id}-edge)`} />
    </svg>
  );
}

/** Soft embossed rounded hexagon (white, gentle shadow, faint emerald rim). */
const HEX_PATH =
  "M132 14 L308 14 Q329 14 340 32 L416 182 Q426 205 416 228 L340 378 Q329 396 308 396 L132 396 Q111 396 100 378 L24 228 Q14 205 24 182 L100 32 Q111 14 132 14 Z";

function SoftHex({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden
      viewBox="0 0 440 410"
      className={`pointer-events-none absolute hidden drop-shadow-[0_10px_14px_rgba(6,60,41,0.1)] lg:block ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E9EFEA" />
        </linearGradient>
      </defs>
      <path d={HEX_PATH} fill={`url(#${id}-fill)`} stroke="#FFFFFF" strokeWidth="8" />
      <path d={HEX_PATH} fill="none" stroke={EMERALD} strokeOpacity="0.12" strokeWidth="2" />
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
  /** Faded mountains behind the directory heading (right side). Pass "" for none. */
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
      className="relative isolate overflow-x-clip bg-[#F7FAF8] pt-14 text-[#121816] lg:pt-20"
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
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-white/35" />
        </>
      )}

      {/* Green corner wedge and soft hexagons (desktop only) */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-0 top-0 -z-[5] hidden h-[68px] w-[68px] lg:block ${GREEN_GRADIENT}`}
        style={{ clipPath: "polygon(0 0,100% 0,0 100%)" }}
      />
      <SoftHex className="right-6 top-6 -z-[5] h-[96px] w-[104px]" />
      <SoftHex className="right-[76px] top-[68px] -z-[5] h-[72px] w-[78px]" />
      <SoftHex className="bottom-[120px] left-[3%] -z-[5] h-[92px] w-[100px]" />

      {/* ===== TOP BAND: heading, 4-step guide | quote form ===== */}
      <div className={WRAP}>
        <div className="flex items-center gap-3">
          <span aria-hidden className="h-[2px] w-7 bg-[#063C29]" />
          <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.22em]">
            Simple quotation process
          </span>
          <span
            aria-hidden
            className="hidden h-px max-w-[260px] flex-1 bg-gradient-to-r from-[#121816]/40 to-transparent sm:block"
          />
        </div>

        <h2 className="mt-4 max-w-[900px] font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.01em] min-[380px]:text-[32px] sm:text-[38px] lg:text-[44px]">
          How to Order a Land Rover Defender Engine
          <span className="block italic text-[#08794D]">or Book a Rebuild</span>
        </h2>

        <div className="mt-7 grid min-w-0 items-start gap-10 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-12 xl:gap-16">
          {/* Vertical four-step guide */}
          <ol className="relative min-w-0 before:absolute before:bottom-[26px] before:left-[26px] before:top-[26px] before:w-px before:bg-[#08794D]/35 lg:pt-2">
            {STEPS.map((s) => (
              <li key={s.n} className="relative flex min-w-0 gap-5 pb-7 last:pb-0 sm:gap-6">
                <span
                  aria-hidden
                  className="relative z-10 grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border border-white bg-[radial-gradient(circle_at_35%_30%,#FFFFFF_0%,#E3EFE7_100%)] font-serif text-[22px] font-medium text-[#08794D] shadow-[0_6px_14px_rgba(6,60,41,0.14)]"
                >
                  {s.n}
                </span>
                <div className="min-w-0 pt-0.5">
                  <h3 className="font-serif text-[24px] font-medium leading-[1.25]">{s.title}</h3>
                  <p className="mt-1.5 max-w-[420px] font-sans text-[14px] leading-[1.6] text-[#121816]/85">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Quote form */}
          <div className="relative min-w-0 overflow-hidden rounded-[22px] border border-[#E6ECE8] bg-white/92 p-6 shadow-[0_18px_40px_rgba(6,60,41,0.09)] backdrop-blur-md sm:p-7">
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#08794D]" />

            <h3 className="font-serif text-[26px] font-medium leading-[1.2] text-[#121816] sm:text-[30px]">
              Request Your Free Engine Quote
            </h3>

            <form onSubmit={onSubmit} noValidate className="mt-6">
              {mode === "reg" ? (
                <div className="flex overflow-hidden rounded-[10px] border border-[#DCE3DF] bg-white focus-within:border-[#08794D] focus-within:ring-2 focus-within:ring-[#08794D]/15">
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
                <div className="overflow-hidden rounded-[10px] border border-[#DCE3DF] bg-white focus-within:border-[#08794D] focus-within:ring-2 focus-within:ring-[#08794D]/15">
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

              <fieldset className="mt-6">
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
                        className={`min-h-[44px] rounded-full border px-3.5 font-sans text-[14px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08794D] ${
                          active
                            ? "border-[#8CC5A8]/60 bg-[#E3EFE7] text-[#063C29] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
                            : "border-[#E3E9E5] bg-white text-[#121816] hover:border-[#08794D]/40"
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

              <p className="mt-4 text-center font-sans text-[12.5px] leading-[1.5] text-[#121816]/75">{REASSURANCE}</p>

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

      {/* Approved layered divider between the two bands */}
      <SectionDivider className="mb-1 mt-6 lg:mb-2 lg:mt-8" />

      {/* ===== BOTTOM BAND: body-size directory ===== */}
      <div className="relative">
        {mountainSrc && mountainOk && (
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-0 h-[170px] w-[88%] opacity-80 sm:h-[230px] sm:w-[70%] lg:h-[300px] lg:w-[58%] lg:opacity-95"
            style={{
              WebkitMaskImage:
                "linear-gradient(to left, #000 40%, transparent 100%), linear-gradient(to bottom, #000 55%, transparent 100%)",
              WebkitMaskComposite: "source-in",
              maskImage:
                "linear-gradient(to left, #000 40%, transparent 100%), linear-gradient(to bottom, #000 55%, transparent 100%)",
              maskComposite: "intersect",
            }}
          >
            <Image
              src={mountainSrc}
              alt=""
              fill
              sizes="(min-width: 1024px) 58vw, 90vw"
              onError={() => setMountainOk(false)}
              className="object-cover object-right-top"
            />
          </div>
        )}

        <div className={`${WRAP} relative`}>
          <div className="relative">
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-[2px] w-7 bg-[#063C29]" />
              <span className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.22em]">
                Body-size directory
              </span>
              <span
                aria-hidden
                className="hidden h-px max-w-[240px] flex-1 bg-gradient-to-r from-[#121816]/40 to-transparent sm:block"
              />
            </div>

            <h2 className="mt-4 font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.01em] min-[380px]:text-[32px] sm:text-[38px] lg:text-[44px]">
              Defender 90, 110 and 130
              <span className="block italic text-[#08794D]">by Engine</span>
            </h2>
            <p className="mt-4 font-sans text-[17px] leading-[1.6] text-[#121816]/85">
              Body-size pages for the Defender L663:
            </p>
          </div>

          <ul className="relative mt-7 grid min-w-0 gap-6 md:grid-cols-3">
            {BODY_SIZES.map((b) => (
              <li
                key={b.size}
                className="relative min-w-0 overflow-hidden rounded-[20px] border border-[#E6ECE8] bg-white/95 p-6 shadow-[0_14px_32px_rgba(6,60,41,0.08)] backdrop-blur-md"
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
                <div className="relative -mx-6 mt-3 aspect-[4/3] overflow-hidden">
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
                    className="relative h-full w-full object-contain"
                  />
                </div>

                <nav aria-label={`Defender ${b.size} engine pages`} className="mt-4">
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
                            className="flex min-h-[44px] items-center justify-center rounded-full border border-[#DCE3DF] bg-white px-3 py-2 text-balance text-center font-sans text-[13px] font-medium leading-[1.35] text-[#121816] shadow-[0_3px_10px_rgba(6,60,41,0.06)] transition-colors hover:border-[#08794D]/50 hover:text-[#08794D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08794D]"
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

      {/* Approved layered divider closing the section */}
      <SectionDivider className="mt-8 lg:mt-10" />
    </section>
  );
}