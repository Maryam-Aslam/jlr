"use client";

import Image from "next/image";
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

/** Balanced frosted glass with cool-sage tint so the background texture stays clear */
const GLASS =
  "border border-[#0A3821]/20 bg-[linear-gradient(135deg,rgba(244,246,245,0.52)_0%,rgba(244,246,245,0.28)_100%)] shadow-[0_14px_38px_rgba(10,56,33,0.08),inset_0_1px_0_rgba(248,250,249,0.78),inset_0_-1px_0_rgba(248,250,249,0.3)] backdrop-blur-xl backdrop-saturate-150";

const GLASS_SUBTLE =
  "border border-[#0A3821]/18 bg-[linear-gradient(135deg,rgba(244,246,245,0.44)_0%,rgba(244,246,245,0.22)_100%)] shadow-[0_8px_22px_rgba(10,56,33,0.06),inset_0_1px_0_rgba(248,250,249,0.68)] backdrop-blur-lg backdrop-saturate-150";

const DEFAULT_OVERLAY =
  "bg-[linear-gradient(180deg,rgba(243,245,244,0.34)_0%,rgba(235,240,237,0.2)_55%,rgba(243,245,244,0.34)_100%)]";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

export type FitmentStepItem = {
  icon?: "car" | "file" | "globe" | "shield";
  title: string;
  text: string;
  imageSrc?: string;
  imageAlt?: string;
};

export type FeatureKey = "get" | "best" | "price" | "warranty";

export type ServiceRouteItem = {
  id: string;
  name: string;
  recommended?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  values: Record<FeatureKey, string | null>;
};

export type FitmentAndRoutesDynamicData = {
  modelName?: string;
  steps?: readonly FitmentStepItem[];
  routes?: readonly ServiceRouteItem[];
  rebuildReasons?: readonly string[];
  rebuildCaveat?: string;
  priceNote?: string;
  stepImages?: readonly string[];
  routeImages?: Partial<Record<string, string>>;
};

const DEFAULT_STEPS: readonly FitmentStepItem[] = [
  {
    icon: "car",
    title: "Enter your registration",
    text: "We match the generation, year and badge.",
  },
  {
    icon: "file",
    title: "Send what you have",
    text: "VIN, engine number, output, fuel type and a photo of the engine plate if you are unsure.",
  },
  {
    icon: "globe",
    title: "Imported or European-market vehicle?",
    text: "These can carry engine specifications not sold in the UK. The VIN and engine number settle it.",
  },
  {
    icon: "shield",
    title: "We confirm the code before we quote",
    text: "Matching covers the block, heads, sump, mountings, turbo hardware, injectors, emissions equipment and electronics, not just the badge.",
  },
];

const FEATURES: readonly { key: FeatureKey; label: string; icon: LucideIcon }[] =
  [
    { key: "get", label: "What you get", icon: Settings },
    { key: "best", label: "Best when", icon: Crosshair },
    { key: "price", label: "Price", icon: Coins },
    { key: "warranty", label: "Warranty", icon: ShieldCheck },
  ];

const DEFAULT_ROUTES: readonly ServiceRouteItem[] = [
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
      best: "The original can\u2019t be recovered, or you prefer a swap",
      price: "From £5,340",
      warranty:
        "12 months unlimited mileage, subject to supply-and-fit terms",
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

/** Column widths of the desktop table (first column + three equal route columns). */
const FIRST_COL = 22;
const ROUTE_COL = (100 - FIRST_COL) / 3;

const DEFAULT_REBUILD_REASONS: readonly string[] = [
  "You keep your original engine and its engine number.",
  "There is no unknown donor history: mileage, repairs and how it was treated.",
  "Compatibility is built in. Outputs, turbos and electronics vary even on the same code.",
  "You know what was replaced.",
];

const DEFAULT_REBUILD_CAVEAT =
  "We can\u2019t promise a rebuild is possible until we inspect the engine, and a replacement is the right answer when the original can\u2019t be recovered or you prefer a swap.";

function stepIcon(kind?: FitmentStepItem["icon"]): LucideIcon {
  if (kind === "file") return FileText;
  if (kind === "globe") return Globe;
  if (kind === "shield") return ShieldCheck;
  return Car;
}

function TopSectionDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative left-1/2 z-20 w-screen -translate-x-1/2 select-none leading-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-[40px] w-full sm:h-[52px] lg:h-[62px]"
      >
        <defs>
          <linearGradient id="fitGreenTop" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#051E12" stopOpacity="0.96" />
            <stop offset="34%" stopColor="#0A3821" stopOpacity="0.9" />
            <stop offset="72%" stopColor="#174F31" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#2F5943" stopOpacity="0.24" />
          </linearGradient>

          <linearGradient id="fitEmeraldTop" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#174F31" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#2F5E46" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#567C68" stopOpacity="0.18" />
          </linearGradient>

          <linearGradient id="fitSageTop" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4A6B5A" stopOpacity="0.62" />
            <stop offset="52%" stopColor="#7A9486" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#9DB2A6" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        <path
          d="M0 22C320 64 740 12 1440 48V68C740 32 320 82 0 42Z"
          fill="url(#fitSageTop)"
        />
        <path
          d="M0 28C350 66 780 18 1440 50V60C780 28 350 74 0 38Z"
          fill="url(#fitEmeraldTop)"
        />
        <path
          d="M0 16C340 54 770 10 1440 42V50C770 18 340 62 0 26Z"
          fill="url(#fitGreenTop)"
        />
        <path
          d="M0 26C345 62 775 18 1440 48"
          stroke="#174F31"
          strokeWidth="1.5"
          strokeOpacity="0.72"
        />
      </svg>
    </div>
  );
}

function BottomSectionDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative left-1/2 z-20 -mb-[10px] w-screen -translate-x-1/2 select-none leading-none sm:-mb-[12px] lg:-mb-[14px] ${className}`}
    >
      <svg
        viewBox="0 0 1440 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-[44px] w-full sm:h-[56px] lg:h-[68px]"
      >
        <defs>
          <linearGradient id="fitGreenBottom" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#051E12" stopOpacity="0.96" />
            <stop offset="34%" stopColor="#0A3821" stopOpacity="0.9" />
            <stop offset="72%" stopColor="#174F31" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#2F5943" stopOpacity="0.24" />
          </linearGradient>

          <linearGradient
            id="fitEmeraldBottom"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#174F31" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#2F5E46" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#567C68" stopOpacity="0.18" />
          </linearGradient>

          <linearGradient id="fitSageBottom" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4A6B5A" stopOpacity="0.62" />
            <stop offset="52%" stopColor="#7A9486" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#9DB2A6" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        <path
          d="M0 66C320 24 740 76 1440 40V20C740 56 320 6 0 46Z"
          fill="url(#fitSageBottom)"
        />
        <path
          d="M0 60C350 22 780 70 1440 38V28C780 60 350 14 0 50Z"
          fill="url(#fitEmeraldBottom)"
        />
        <path
          d="M0 72C340 34 770 78 1440 46V38C770 70 340 26 0 62Z"
          fill="url(#fitGreenBottom)"
        />
        <path
          d="M0 62C345 26 775 70 1440 40"
          stroke="#174F31"
          strokeWidth="1.5"
          strokeOpacity="0.72"
        />
      </svg>
    </div>
  );
}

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
          <stop offset="0" stopColor="#F4F6F5" stopOpacity="0.88" />
          <stop offset="1" stopColor="#DCE6E0" stopOpacity="0.55" />
        </linearGradient>
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="4"
            floodColor="#0A3821"
            floodOpacity="0.1"
          />
        </filter>
      </defs>

      {shapes.map(({ cx, cy, r }) => (
        <g key={`${cx}-${cy}`}>
          <polygon
            points={hex(cx, cy, r)}
            fill={`url(#${fillId})`}
            stroke="#F4F6F5"
            strokeWidth="6"
            strokeLinejoin="round"
            filter={`url(#${shadowId})`}
          />
          <polygon
            points={hex(cx, cy, r - 4.5)}
            stroke="#0A3821"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-2.5 font-sans !text-[11px] font-medium uppercase leading-[1.4] !tracking-[0.18em] text-[#1B1C1C] sm:gap-4 sm:!text-[12px] sm:!tracking-[0.22em]">
      <span aria-hidden className="h-[2px] w-6 shrink-0 bg-[#0A3821] sm:w-12" />
      <span>{children}</span>
    </p>
  );
}

function RecommendedBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-[linear-gradient(135deg,#174F31_0%,#0A3821_100%)] px-3.5 py-1 font-sans text-[10.5px] font-medium uppercase leading-[1.3] tracking-[0.1em] text-[#F4F6F5] shadow-[0_4px_10px_rgba(10,56,33,0.22)] lg:px-4 lg:py-1.5 lg:text-[12px] ${className}`}
    >
      Recommended route
    </span>
  );
}

function RouteValue({
  route,
  feature,
  modelName,
}: {
  route: ServiceRouteItem;
  feature: FeatureKey;
  modelName: string;
}) {
  const value = route.values[feature];

  if (feature === "price") {
    return value ? (
      <span className="font-serif text-[23px] font-medium leading-[1.15] text-[#0A3821] sm:text-[26px] lg:text-[32px]">
        {value}
      </span>
    ) : (
      <a
        href="#quote"
        className="inline-flex min-h-[40px] items-center font-serif text-[15px] font-semibold italic leading-[1.4] text-[#0A3821] underline decoration-[#0A3821]/60 underline-offset-4 transition-colors hover:text-[#174F31] hover:decoration-[#174F31] lg:text-[18px]"
      >
        Request Current Price &amp; Availability
      </a>
    );
  }

  const display =
    typeof value === "string"
      ? value
          .replaceAll("Land Rover Defender", modelName)
          .replaceAll("Defender", modelName)
      : value;

  return (
    <span className="font-sans text-[13.5px] font-normal leading-[1.6] text-[#1B1C1C] sm:text-[14px] lg:text-[15px]">
      {display}
    </span>
  );
}

type Props = {
  data?: FitmentAndRoutesDynamicData;
  backgroundSrc?: string;
  overlayClassName?: string;
};

/** Main H2: kept medium weight */
const H2 =
  "mt-3 max-w-[900px] font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-[#1B1C1C] min-[380px]:text-[32px] sm:mt-3.5 sm:text-[42px] lg:text-[48px]";

/** Secondary/table headings: bold */
const TH_SERIF =
  "font-serif text-[21px] font-semibold leading-[1.25] text-[#1B1C1C] lg:text-[24px]";

export default function FitmentAndRoutes({
  data,
  backgroundSrc = "/images/sectionone.png",
  overlayClassName = DEFAULT_OVERLAY,
}: Props) {
  const modelName = data?.modelName ?? "Land Rover Defender";
  const steps = data?.steps?.length ? data.steps : DEFAULT_STEPS;
  const routes = data?.routes?.length ? data.routes : DEFAULT_ROUTES;
  const rebuildReasons = data?.rebuildReasons?.length
    ? data.rebuildReasons
    : DEFAULT_REBUILD_REASONS;
  const rebuildCaveat = data?.rebuildCaveat ?? DEFAULT_REBUILD_CAVEAT;
  const priceNote = data?.priceNote ?? PRICE_NOTE;
  const recommendedIndex = routes.findIndex((r) => r.recommended);

  return (
    <section
      id="fitment-routes"
      className="relative isolate overflow-x-clip pb-0 pt-0 text-[#202122]"
    >
      <TopSectionDivider />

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

      <div
        className={`${WRAP} relative z-10 pb-2 pt-3 sm:pb-3 sm:pt-4 lg:pb-4 lg:pt-5`}
      >
        {/* PART 1: EXACT FITMENT VERIFICATION */}
        <div className="relative">
          <HexDecor
            uid="p1"
            className="absolute -top-4 right-[3%] h-[150px] w-[220px]"
          />

          <Eyebrow>Exact fitment verification</Eyebrow>
          <h2 className={H2}>
            How to Identify the Right
            <span className="mt-1 block font-serif font-medium italic text-[#0A3821]">
              {modelName} Engine
            </span>
          </h2>

          <ol className="relative mt-5 grid min-w-0 gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5">
            <span
              aria-hidden
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[22px] z-0 hidden h-px bg-[#0A3821]/25 lg:block"
            />

            {steps.map((step, i) => {
              const Icon = stepIcon(step.icon);
              const stepImg = step.imageSrc ?? data?.stepImages?.[i];
              return (
                <li
                  key={`${step.title}-${i}`}
                  className="relative flex min-w-0 flex-col sm:items-center"
                >
                  <span
                    aria-hidden
                    className="relative z-10 hidden h-[44px] w-[44px] shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_25%,#1E633F,#0A3821_68%,#051E12)] font-serif text-[19px] font-medium leading-none text-[#F4F6F5] shadow-[0_6px_14px_rgba(10,56,33,0.28)] ring-4 ring-[#F4F6F5]/90 sm:grid"
                  >
                    0{i + 1}
                  </span>

                  <div
                    className={`relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[20px] p-5 pt-5 transition-all hover:border-[#0A3821]/35 sm:mt-2.5 sm:px-6 sm:pb-5 sm:pt-6 ${GLASS}`}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 top-0 h-[5px] bg-[linear-gradient(90deg,#0A3821_0%,#174F31_55%,#0A3821_100%)]"
                    />

                    {stepImg && (
                      <div className="relative mb-3.5 h-32 w-full overflow-hidden rounded-xl border border-[#0A3821]/15 bg-[#F4F6F5]/70">
                        <Image
                          src={stepImg}
                          alt={step.imageAlt ?? `${modelName} — ${step.title}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-contain p-2"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3 sm:block">
                      <Icon
                        size={30}
                        strokeWidth={1.85}
                        aria-hidden
                        className="shrink-0 text-[#0A3821] sm:h-[36px] sm:w-[36px]"
                      />
                      <span
                        aria-hidden
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_25%,#1E633F,#0A3821_68%,#051E12)] font-serif text-[14px] font-medium leading-none text-[#F4F6F5] shadow-xs sm:hidden"
                      >
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-[21px] font-semibold leading-[1.22] text-[#1B1C1C] sm:mt-3.5 sm:text-[24px]">
                      {step.title}
                    </h3>
                    <p className="mt-2 font-sans text-[13.5px] font-normal leading-[1.58] text-[#262927] sm:text-[14px] sm:leading-[1.6]">
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* PART 2: CHOOSE YOUR SERVICE ROUTE */}
        <div className="relative mt-6 sm:mt-7 lg:mt-8">
          <HexDecor
            uid="p2"
            className="absolute -top-4 right-[3%] h-[150px] w-[220px]"
          />

          <Eyebrow>Choose your service route</Eyebrow>
          <h2 className={H2}>
            Rebuild, Supply &amp; Fit or Engine Only:
            <span className="mt-1 block font-serif font-medium italic text-[#0A3821]">
              Which Is Right for Your {modelName}?
            </span>
          </h2>

          <div
            className={`relative mt-6 hidden rounded-[22px] md:block ${GLASS}`}
          >
            {recommendedIndex >= 0 && (
              <div
                aria-hidden
                className="pointer-events-none absolute -top-3 bottom-0 z-0"
                style={{
                  left: `${FIRST_COL + recommendedIndex * ROUTE_COL}%`,
                  width: `${ROUTE_COL}%`,
                }}
              >
                <div className="absolute inset-0 overflow-hidden rounded-[18px] border border-[#0A3821]/25 bg-gradient-to-b from-[#DCEADF]/70 to-[#E9F1EC]/35 shadow-[0_10px_26px_rgba(10,56,33,0.08)]" />
                <RecommendedBadge className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap" />
              </div>
            )}

            <table className="relative z-10 w-full table-fixed border-collapse text-left">
              <caption className="sr-only">
                Comparison of {modelName} engine rebuild, supply and fit, and
                engine only routes
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className={`px-5 pb-3.5 pt-7 align-bottom lg:px-7 ${TH_SERIF}`}
                    style={{ width: `${FIRST_COL}%` }}
                  >
                    Feature
                  </th>
                  {routes.map((r) => {
                    const routeImg = r.imageSrc ?? data?.routeImages?.[r.id];
                    return (
                      <th
                        key={r.id}
                        scope="col"
                        className={`px-5 pb-3.5 pt-7 align-bottom lg:px-6 ${TH_SERIF} ${
                          r.recommended ? "" : "border-l border-[#0A3821]/15"
                        }`}
                      >
                        {routeImg && (
                          <div className="relative mb-3 h-28 w-full overflow-hidden rounded-xl border border-[#0A3821]/15 bg-[#F4F6F5]/70">
                            <Image
                              src={routeImg}
                              alt={r.imageAlt ?? `${modelName} — ${r.name}`}
                              fill
                              sizes="25vw"
                              className="object-contain p-2"
                            />
                          </div>
                        )}
                        <div>{r.name}</div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {FEATURES.map((f) => {
                  const Icon = f.icon;
                  return (
                    <tr
                      key={f.key}
                      className="border-t border-[#0A3821]/12 lg:h-16"
                    >
                      <th
                        scope="row"
                        className="px-5 py-3 align-middle lg:px-7"
                      >
                        <span className="flex items-center gap-3 lg:gap-4">
                          <Icon
                            size={28}
                            strokeWidth={1.6}
                            aria-hidden
                            className="shrink-0 text-[#0A3821] lg:h-[32px] lg:w-[32px]"
                          />
                          <span className="font-serif text-[19px] font-semibold leading-[1.25] text-[#1B1C1C] lg:text-[21px]">
                            {f.label}
                          </span>
                        </span>
                      </th>
                      {routes.map((r) => (
                        <td
                          key={r.id}
                          className={`px-5 py-3 align-middle lg:px-6 ${
                            r.recommended ? "" : "border-l border-[#0A3821]/15"
                          }`}
                        >
                          <RouteValue
                            route={r}
                            feature={f.key}
                            modelName={modelName}
                          />
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <ul className="mt-5 grid gap-4 md:hidden">
            {routes.map((r) => {
              const routeImg = r.imageSrc ?? data?.routeImages?.[r.id];
              return (
                <li
                  key={r.id}
                  className={`relative min-w-0 rounded-[18px] p-5 ${GLASS} ${
                    r.recommended ? "border-[#0A3821]/45 pt-6" : ""
                  }`}
                >
                  {r.recommended && (
                    <RecommendedBadge className="absolute left-4 top-0 -translate-y-1/2" />
                  )}
                  {routeImg && (
                    <div className="relative mb-3 h-32 w-full overflow-hidden rounded-xl border border-[#0A3821]/15 bg-[#F4F6F5]/70">
                      <Image
                        src={routeImg}
                        alt={r.imageAlt ?? `${modelName} — ${r.name}`}
                        fill
                        sizes="100vw"
                        className="object-contain p-2"
                      />
                    </div>
                  )}
                  <h3 className="font-serif text-[22px] font-semibold leading-[1.25] text-[#1B1C1C]">
                    {r.name}
                  </h3>
                  <dl className="mt-3 divide-y divide-[#0A3821]/15">
                    {FEATURES.map((f) => {
                      const Icon = f.icon;
                      return (
                        <div
                          key={f.key}
                          className="flex items-start gap-3 py-2.5 last:pb-0"
                        >
                          <Icon
                            size={22}
                            strokeWidth={1.6}
                            aria-hidden
                            className="mt-0.5 shrink-0 text-[#0A3821]"
                          />
                          <div className="min-w-0">
                            <dt className="font-serif text-[17px] font-semibold leading-[1.25] text-[#1B1C1C]">
                              {f.label}
                            </dt>
                            <dd className="mt-0.5">
                              <RouteValue
                                route={r}
                                feature={f.key}
                                modelName={modelName}
                              />
                            </dd>
                          </div>
                        </div>
                      );
                    })}
                  </dl>
                </li>
              );
            })}
          </ul>

          <div
            className={`mt-4 grid min-w-0 overflow-hidden rounded-[22px] border-l-[4px] border-l-[#0A3821] p-4 sm:mt-5 sm:border-l-[5px] sm:p-5 lg:grid-cols-[minmax(0,1.55fr)_1px_minmax(0,1fr)] lg:gap-7 ${GLASS}`}
          >
            <div className="min-w-0">
              <h3 className="font-serif text-[22px] font-semibold leading-[1.22] text-[#1B1C1C] sm:text-[28px] lg:text-[32px]">
                Why rebuilding is often the better route
              </h3>
              <ul className="mt-3 grid divide-y divide-[#0A3821]/12 sm:mt-4 sm:grid-cols-2 sm:divide-y-0">
                {rebuildReasons.map((reason, i) => (
                  <li
                    key={`${reason}-${i}`}
                    className={`flex min-w-0 items-start gap-3 py-2 sm:gap-3.5 sm:py-3 ${
                      i < 2 ? "sm:border-b sm:border-[#0A3821]/12" : ""
                    } ${
                      i % 2 === 0
                        ? "sm:border-r sm:border-[#0A3821]/12 sm:pr-6"
                        : "sm:pl-6"
                    }`}
                  >
                    <CheckCircle2
                      size={22}
                      strokeWidth={1.6}
                      aria-hidden
                      className="mt-0.5 shrink-0 text-[#0A3821] sm:h-[28px] sm:w-[28px]"
                    />
                    <p className="font-sans text-[13.5px] font-normal leading-[1.55] text-[#1B1C1C] sm:text-[14px] lg:text-[15px] lg:leading-[1.6]">
                      {reason}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <span
              aria-hidden
              className="my-3 block h-px bg-[#0A3821]/20 sm:my-4 lg:my-0 lg:h-auto lg:w-px"
            />

            <div className="min-w-0 self-center">
              <Info
                size={28}
                strokeWidth={1.6}
                aria-hidden
                className="text-[#0A3821] sm:h-[34px] sm:w-[34px]"
              />
              <p className="mt-2 font-sans text-[14px] font-normal leading-[1.6] text-[#1B1C1C] sm:mt-2.5 sm:text-[16px] lg:text-[17px]">
                {rebuildCaveat}
              </p>
            </div>
          </div>

          <div
            className={`mt-4 flex min-w-0 flex-col gap-2.5 rounded-[22px] p-4 sm:mt-5 sm:flex-row sm:items-center sm:gap-6 sm:px-7 sm:py-4 ${GLASS_SUBTLE}`}
          >
            <div className="flex shrink-0 items-center gap-3">
              <span
                aria-hidden
                className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#0A3821] text-[#0A3821] sm:h-11 sm:w-11"
              >
                <Info
                  size={18}
                  strokeWidth={2}
                  className="sm:h-[22px] sm:w-[22px]"
                />
              </span>
              <span className="font-serif text-[18px] font-semibold italic leading-[1.25] text-[#0A3821] sm:text-[20px]">
                Price note:
              </span>
            </div>
            <span
              aria-hidden
              className="hidden h-12 w-px shrink-0 bg-[#0A3821]/20 sm:block"
            />
            <p className="min-w-0 font-sans text-[12.5px] font-normal leading-[1.55] text-[#262927] sm:text-[13px]">
              {priceNote}
            </p>
          </div>
        </div>
      </div>

      <BottomSectionDivider className="mt-1 sm:mt-2" />
    </section>
  );
}