"use client";

import Image from "next/image";
import SectionDivider from "./SectionDivider";
import {
  CheckCircle2,
  Coins,
  Crosshair,
  FileText,
  Globe,
  Info,
  Car,
  Settings,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

const WRAP =
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

const DEFAULT_OVERLAY =
  "bg-[linear-gradient(180deg,rgba(248,244,241,0.42)_0%,rgba(248,244,241,0.18)_50%,rgba(248,244,241,0.36)_100%)]";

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

type FeatureKey = "get" | "best" | "price" | "warranty";

const FEATURES: { key: FeatureKey; label: string; icon: LucideIcon }[] = [
  { key: "get", label: "What you get", icon: Settings },
  { key: "best", label: "Best when", icon: Crosshair },
  { key: "price", label: "Price", icon: Coins },
  { key: "warranty", label: "Warranty", icon: ShieldCheck },
];

const ROUTES: {
  id: string;
  name: string;
  recommended?: boolean;
  values: Record<FeatureKey, string | null>;
}[] = [
  {
    id: "rebuild",
    name: "Rebuild your engine",
    recommended: true,
    values: {
      get: "Your original engine, rebuilt",
      best: "The engine can be recovered",
      price: "From £4,794",
      warranty: "12 months, unlimited mileage",
    },
  },
  {
    id: "supply-fit",
    name: "Supply & fit",
    values: {
      get: "A replacement engine, supplied and fitted",
      best: "The original can’t be recovered, or you prefer a swap",
      price: "From £5,340",
      warranty: "12 months unlimited mileage, subject to supply-and-fit terms",
    },
  },
  {
    id: "engine-only",
    name: "Engine only",
    values: {
      get: "A replacement engine delivered to you",
      best: "Your own garage is fitting it",
      price: null,
      warranty: "Confirmed on your quotation",
    },
  },
];

const REBUILD_REASONS = [
  "You keep your original engine and its engine number.",
  "There is no unknown donor history: mileage, repairs and how it was treated.",
  "Compatibility is built in. Outputs, turbos and electronics vary even on the same code.",
  "You know what was replaced.",
];

const REBUILD_CAVEAT =
  "We can’t promise a rebuild is possible until we inspect the engine, and a replacement is the right answer when the original can’t be recovered or you prefer a swap.";

function HexDecor({ className = "", uid }: { className?: string; uid: string }) {
  const fillId = `hx-fill-${uid}`;
  const shadowId = `hx-shadow-${uid}`;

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

  const shapes = [
    { cx: 66, cy: 98, r: 36 },
    { cx: 148, cy: 58, r: 54 },
  ];

  return (
    <svg
      aria-hidden
      viewBox="0 0 220 150"
      fill="none"
      className={`pointer-events-none hidden select-none lg:block ${className}`}
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F4F0EB" stopOpacity="0.7" />
        </linearGradient>
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="4"
            floodColor="#1B1C1C"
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
            strokeWidth="7"
            strokeLinejoin="round"
            filter={`url(#${shadowId})`}
          />
          <polygon
            points={hex(cx, cy, r - 5)}
            stroke="#1B1C1C"
            strokeOpacity="0.07"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}

function SilkDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none h-[28px] w-full sm:h-[40px] lg:h-[52px] ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        className="h-full w-full [mask-image:linear-gradient(to_bottom,#000_55%,transparent_100%)]"
      >
        <path
          d="M0 62C240 24 520 96 860 58S1280 16 1440 40V120H0Z"
          fill="#E9E4E1"
          fillOpacity="0.55"
        />
        <path
          d="M0 80C300 50 600 104 940 74S1300 40 1440 58V120H0Z"
          fill="#F4F0EB"
          fillOpacity="0.9"
        />
        <path
          d="M0 96C360 72 700 110 1020 88S1320 68 1440 78V120H0Z"
          fill="#FFFFFF"
          fillOpacity="0.75"
        />
        <path
          d="M0 96C360 72 700 110 1020 88S1320 68 1440 78"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M0 99C360 75 700 113 1020 91S1320 71 1440 81"
          stroke="#1B1C1C"
          strokeOpacity="0.07"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-2.5 font-sans !text-[11px] font-medium uppercase leading-[1.4] !tracking-[0.18em] text-obsidian sm:gap-4 sm:!text-[12px] sm:!tracking-[0.22em]">
      <span aria-hidden className="h-[2px] w-6 shrink-0 bg-racing sm:w-12" />
      <span>{children}</span>
    </p>
  );
}

function RecommendedBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-gradient-to-b from-highlight to-racing px-3 py-1 font-sans text-[10.5px] font-medium uppercase leading-[1.3] tracking-[0.1em] text-white-arch shadow-[0_3px_8px_rgba(10,56,33,0.2)] lg:px-4 lg:py-1.5 lg:text-[12px] ${className}`}
    >
      Recommended route
    </span>
  );
}

function RouteValue({
  route,
  feature,
}: {
  route: (typeof ROUTES)[number];
  feature: FeatureKey;
}) {
  const value = route.values[feature];

  if (feature === "price") {
    return value ? (
      <span className="font-serif text-[23px] font-medium leading-[1.15] text-racing sm:text-[26px] lg:text-[32px]">
        {value}
      </span>
    ) : (
      <a
        href="#quote"
        className="inline-flex min-h-[40px] items-center font-serif text-[15px] font-semibold italic leading-[1.4] text-racing underline decoration-racing/60 underline-offset-4 transition-colors hover:decoration-racing lg:text-[18px]"
      >
        Request Current Price &amp; Availability
      </a>
    );
  }

  return (
    <span className="font-sans text-[13.5px] font-normal leading-[1.6] text-obsidian sm:text-[14px] lg:text-[15px]">
      {value}
    </span>
  );
}

type Props = {
  backgroundSrc?: string;
  overlayClassName?: string;
};

const H2 =
  "mt-3 max-w-[900px] font-serif text-[26px] font-medium leading-[1.15] tracking-[-0.015em] text-obsidian min-[380px]:text-[30px] sm:mt-3.5 sm:text-[38px] lg:text-[44px]";

const TH_SERIF =
  "font-serif text-[20px] font-semibold leading-[1.25] text-obsidian lg:text-[22px]";

export default function FitmentAndRoutes({
  backgroundSrc = "/images/sectionone.png",
  overlayClassName = DEFAULT_OVERLAY,
}: Props) {
  return (
    <section
      id="fitment-routes"
      className="relative isolate overflow-x-clip bg-alabaster pb-12 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14"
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

      <div className={`${WRAP} relative z-10`}>
        {/* PART 1: EXACT FITMENT VERIFICATION */}
        <div className="relative">
          <HexDecor
            uid="p1"
            className="absolute -top-4 right-[3%] h-[150px] w-[220px]"
          />

          <Eyebrow>Exact fitment verification</Eyebrow>
          <h2 className={H2}>
            How to Identify the Right
            <span className="block italic text-racing">
              Land Rover Defender Engine
            </span>
          </h2>

          <ol className="relative mt-5 grid min-w-0 gap-3.5 sm:mt-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-5">
            <span
              aria-hidden
              className="absolute left-[12.5%] right-[12.5%] top-[22px] hidden h-px bg-[#0A3821]/25 lg:block"
            />

            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="relative flex min-w-0 flex-col sm:items-center"
                >
                  {/* Desktop centered step circle */}
                  <span
                    aria-hidden
                    className="relative z-10 hidden h-[44px] w-[44px] shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#236B46,#12472B_58%,#082E1B)] font-serif text-[19px] font-medium leading-none text-white shadow-[0_6px_14px_rgba(8,46,27,0.28)] ring-4 ring-[#F8F4F1] sm:grid"
                  >
                    0{i + 1}
                  </span>

                  <div className="relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#DCE4DF] bg-[#FAF8F5]/95 p-4 shadow-[0_8px_22px_rgba(10,56,33,0.05)] backdrop-blur-md sm:mt-3.5 sm:rounded-[20px] sm:border-white/80 sm:px-6 sm:py-5 sm:shadow-[0_12px_28px_rgba(10,56,33,0.06)]">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#0A3821]"
                    />

                    {/* Mobile top row: step badge + icon */}
                    <div className="flex items-center justify-between gap-3 sm:block">
                      <Icon
                        size={30}
                        strokeWidth={1.85}
                        aria-hidden
                        className="shrink-0 text-[#0A3821] sm:h-[38px] sm:w-[38px]"
                      />
                      <span
                        aria-hidden
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#236B46,#12472B_58%,#082E1B)] font-serif text-[14px] font-medium leading-none text-white shadow-xs sm:hidden"
                      >
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-[19px] font-semibold leading-[1.22] text-[#1B1C1C] sm:mt-3 sm:text-[23px]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-[13.5px] font-normal leading-[1.55] text-[#4A4C4B] sm:mt-2 sm:text-[14px] sm:leading-[1.6]">
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <SilkDivider className="mt-3 mb-2 sm:mt-2 sm:mb-5" />

        {/* PART 2: CHOOSE YOUR SERVICE ROUTE */}
        <div className="relative">
          <HexDecor
            uid="p2"
            className="absolute -top-4 right-[3%] h-[150px] w-[220px]"
          />

          <Eyebrow>Choose your service route</Eyebrow>
          <h2 className={H2}>
            Rebuild, Supply &amp; Fit or Engine Only:
            <span className="block italic text-racing">
              Which Is Right for Your Defender?
            </span>
          </h2>

          <div className="mt-6 hidden rounded-[22px] border border-frost/80 bg-white-arch/90 shadow-[0_14px_34px_rgba(27,28,28,0.07)] backdrop-blur-md md:block">
            <table className="w-full table-fixed border-collapse text-left">
              <caption className="sr-only">
                Comparison of Land Rover Defender engine rebuild, supply and fit,
                and engine only routes
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className={`w-[22%] px-5 pb-4 pt-8 align-bottom lg:px-7 ${TH_SERIF}`}
                  >
                    Feature
                  </th>
                  {ROUTES.map((r) => (
                    <th
                      key={r.id}
                      scope="col"
                      className={`relative px-5 pb-4 pt-8 align-bottom lg:px-6 ${TH_SERIF} ${
                        r.recommended
                          ? "rounded-t-[20px] border-t-[3px] border-t-racing bg-gradient-to-b from-racing/[0.12] to-racing/[0.05]"
                          : "border-l border-frost/70"
                      }`}
                    >
                      {r.recommended && (
                        <RecommendedBadge className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap" />
                      )}
                      {r.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEATURES.map((f, rowIdx) => {
                  const Icon = f.icon;
                  const last = rowIdx === FEATURES.length - 1;
                  return (
                    <tr
                      key={f.key}
                      className="border-t border-frost/70 lg:h-16"
                    >
                      <th
                        scope="row"
                        className="px-5 py-3.5 align-middle lg:px-7"
                      >
                        <span className="flex items-center gap-3 lg:gap-4">
                          <Icon
                            size={28}
                            strokeWidth={1.5}
                            aria-hidden
                            className="shrink-0 text-racing lg:h-[32px] lg:w-[32px]"
                          />
                          <span className="font-serif text-[18px] font-semibold leading-[1.25] text-obsidian lg:text-[20px]">
                            {f.label}
                          </span>
                        </span>
                      </th>
                      {ROUTES.map((r) => (
                        <td
                          key={r.id}
                          className={`px-5 py-3.5 align-middle lg:px-6 ${
                            r.recommended
                              ? `bg-racing/[0.06] ${
                                  last ? "rounded-b-[20px]" : ""
                                }`
                              : "border-l border-frost/70"
                          }`}
                        >
                          <RouteValue route={r} feature={f.key} />
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <ul className="mt-5 grid gap-5 md:hidden">
            {ROUTES.map((r) => (
              <li
                key={r.id}
                className={`relative min-w-0 rounded-[18px] border p-4 shadow-[0_8px_22px_rgba(27,28,28,0.06)] ${
                  r.recommended
                    ? "border-racing/45 bg-racing/[0.06] pt-6"
                    : "border-frost bg-white-arch/95"
                }`}
              >
                {r.recommended && (
                  <RecommendedBadge className="absolute left-4 top-0 -translate-y-1/2" />
                )}
                <h3 className="font-serif text-[21px] font-semibold leading-[1.25] text-obsidian">
                  {r.name}
                </h3>
                <dl className="mt-3 divide-y divide-frost/80">
                  {FEATURES.map((f) => {
                    const Icon = f.icon;
                    return (
                      <div
                        key={f.key}
                        className="flex items-start gap-3 py-2.5 last:pb-0"
                      >
                        <Icon
                          size={22}
                          strokeWidth={1.5}
                          aria-hidden
                          className="mt-0.5 shrink-0 text-racing"
                        />
                        <div className="min-w-0">
                          <dt className="font-serif text-[16px] font-semibold leading-[1.25] text-obsidian">
                            {f.label}
                          </dt>
                          <dd className="mt-0.5">
                            <RouteValue route={r} feature={f.key} />
                          </dd>
                        </div>
                      </div>
                    );
                  })}
                </dl>
              </li>
            ))}
          </ul>

          <div className="glass-frosted mt-5 grid min-w-0 overflow-hidden rounded-[18px] border-l-[4px] border-l-racing p-4 sm:mt-6 sm:rounded-[22px] sm:border-l-[5px] sm:p-6 lg:grid-cols-[minmax(0,1.55fr)_1px_minmax(0,1fr)] lg:gap-8">
            <div className="min-w-0">
              <h3 className="font-serif text-[21px] font-medium leading-[1.22] text-obsidian sm:text-[28px] lg:text-[30px]">
                Why rebuilding is often the better route
              </h3>
              <ul className="mt-3 grid divide-y divide-frost/80 sm:mt-5 sm:grid-cols-2 sm:divide-y-0">
                {REBUILD_REASONS.map((reason, i) => (
                  <li
                    key={reason}
                    className={`flex min-w-0 items-start gap-3 py-2.5 sm:gap-3.5 sm:py-3.5 ${
                      i < 2 ? "sm:border-b sm:border-frost/80" : ""
                    } ${
                      i % 2 === 0
                        ? "sm:border-r sm:border-frost/80 sm:pr-6"
                        : "sm:pl-6"
                    }`}
                  >
                    <CheckCircle2
                      size={22}
                      strokeWidth={1.5}
                      aria-hidden
                      className="mt-0.5 shrink-0 text-racing sm:h-[28px] sm:w-[28px]"
                    />
                    <p className="font-sans text-[13.5px] font-normal leading-[1.55] text-obsidian sm:text-[14px] lg:text-[15px] lg:leading-[1.6]">
                      {reason}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <span
              aria-hidden
              className="my-4 block h-px bg-racing/20 sm:my-5 lg:my-0 lg:h-auto lg:w-px"
            />

            <div className="min-w-0 self-center">
              <Info
                size={28}
                strokeWidth={1.5}
                aria-hidden
                className="text-racing sm:h-[34px] sm:w-[34px]"
              />
              <p className="mt-2.5 font-sans text-[14px] font-normal leading-[1.6] text-obsidian sm:mt-3 sm:text-[16px] lg:text-[17px]">
                {REBUILD_CAVEAT}
              </p>
            </div>
          </div>

          <div className="glass-soft mt-5 flex min-w-0 flex-col gap-2.5 rounded-[18px] p-4 sm:mt-6 sm:flex-row sm:items-center sm:gap-6 sm:rounded-[22px] sm:px-7 sm:py-5">
            <div className="flex shrink-0 items-center gap-3">
              <span
                aria-hidden
                className="grid h-9 w-9 place-items-center rounded-full border-2 border-racing text-racing sm:h-11 sm:w-11"
              >
                <Info size={18} strokeWidth={2} className="sm:h-[22px] sm:w-[22px]" />
              </span>
              <span className="font-serif text-[18px] font-medium italic leading-[1.25] text-racing sm:text-[20px]">
                Price note:
              </span>
            </div>
            <span
              aria-hidden
              className="hidden h-12 w-px shrink-0 bg-obsidian/20 sm:block"
            />
            <p className="min-w-0 font-sans text-[12.5px] font-normal leading-[1.55] text-graphite sm:text-[13px]">
              {PRICE_NOTE}
            </p>
          </div>
        </div>
      </div>
      <SectionDivider position="bottom" />
    </section>
  );
}