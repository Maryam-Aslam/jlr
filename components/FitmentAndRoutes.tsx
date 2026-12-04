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

/** Same wrapper as Header.tsx and Hero.tsx (60px margins from 1440px). */
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

/** Light overlay (Architectural White #F8F4F1) that keeps text readable over the background image. */
const DEFAULT_OVERLAY =
  "bg-[linear-gradient(180deg,rgba(248,244,241,0.35)_0%,rgba(248,244,241,0.12)_50%,rgba(248,244,241,0.3)_100%)]";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

/* -------------------------------------------------------------------------- */
/*  Content                                                                   */
/* -------------------------------------------------------------------------- */

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Car, title: "Enter your registration", text: "We match the generation, year and badge." },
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
      price: null, // rendered as the "Request Current Price & Availability" link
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

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Embossed glass hexagons, top-right of each block (desktop only): flat-top hexagons with a soft
 * white fill, a thick rounded white rim, a faint etched inner line and a gentle shadow.
 * A large one sits upper-right with a smaller one lower-left, overlapping, as in the design.
 * `uid` keeps the gradient/filter ids unique when the decoration is used more than once.
 */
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
    { cx: 66, cy: 98, r: 36 }, // smaller, lower-left
    { cx: 148, cy: 58, r: 54 }, // larger, upper-right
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
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#1B1C1C" floodOpacity="0.1" />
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

/**
 * Soft silk-fold divider between the two parts: full-width, neutral greys and whites only
 * (no green), with a white highlight edge and a faint shadow line so it reads as a raised fold.
 */
function SilkDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none relative left-1/2 h-[34px] w-screen -translate-x-1/2 sm:h-[42px] lg:h-[52px] ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        className="h-full w-full [mask-image:linear-gradient(to_bottom,#000_55%,transparent_100%)]"
      >
        <path d="M0 62C240 24 520 96 860 58S1280 16 1440 40V120H0Z" fill="#E9E4E1" fillOpacity="0.55" />
        <path d="M0 80C300 50 600 104 940 74S1300 40 1440 58V120H0Z" fill="#F4F0EB" fillOpacity="0.9" />
        <path d="M0 96C360 72 700 110 1020 88S1320 68 1440 78V120H0Z" fill="#FFFFFF" fillOpacity="0.75" />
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

/** Eyebrow: Montserrat 12px / 500 / 1.4 */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-3 font-sans !text-[11px] font-medium uppercase leading-[1.4] !tracking-[0.2em] text-obsidian sm:gap-4 sm:!text-[12px] sm:!tracking-[0.22em]">
      <span aria-hidden className="h-[2px] w-7 shrink-0 bg-racing sm:w-12" />
      {children}
    </p>
  );
}

function RecommendedBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-gradient-to-b from-highlight to-racing px-3.5 py-1 font-sans text-[11px] font-medium uppercase leading-[1.4] tracking-[0.1em] text-white-arch shadow-[0_3px_8px_rgba(10,56,33,0.2)] md:px-3 md:py-1 md:text-[11px] lg:px-4 lg:py-1.5 lg:text-[12.5px] ${className}`}
    >
      Recommended route
    </span>
  );
}

/** One cell value (shared by the desktop table and the phone cards). */
function RouteValue({ route, feature }: { route: (typeof ROUTES)[number]; feature: FeatureKey }) {
  const value = route.values[feature];

  if (feature === "price") {
    return value ? (
      /* Pricing figures: Cormorant Garamond 32px / 500 / 1.15 */
      <span className="font-serif text-[26px] font-medium leading-[1.15] text-racing lg:text-[32px]">
        {value}
      </span>
    ) : (
      <a
        href="#quote"
        className="inline-flex min-h-[44px] items-center font-serif text-[16px] font-semibold italic leading-[1.4] text-racing underline decoration-racing/60 underline-offset-4 transition-colors hover:decoration-racing lg:text-[18px]"
      >
        Request Current Price &amp; Availability
      </a>
    );
  }

  return (
    <span className="font-sans text-[14px] font-normal leading-[1.6] text-obsidian lg:text-[15px]">
      {value}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

type Props = {
  /** Background image slot (default /images/sectionone.png in /public). Pass "" to disable. */
  backgroundSrc?: string;
  /** Tailwind classes for the readability overlay. Pass "" to remove it. */
  overlayClassName?: string;
};

/** H2: Cormorant Garamond 44px / 500 / 1.15 (desktop) */
const H2 =
  "mt-4 max-w-[900px] font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.015em] text-obsidian min-[380px]:text-[32px] sm:text-[38px] lg:text-[44px]";

/** Serif table heading, as in the design: Cormorant Garamond 22px / 600 / 1.25 */
const TH_SERIF = "font-serif text-[20px] font-semibold leading-[1.25] text-obsidian lg:text-[22px]";

export default function FitmentAndRoutes({
  backgroundSrc = "/images/sectionone.png",
  overlayClassName = DEFAULT_OVERLAY,
}: Props) {
  return (
    <section
      id="fitment-routes"
      className="relative isolate overflow-x-clip bg-alabaster pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-24 lg:pt-12"
    >
      {/* Background image slot + readability overlay (behind all content) */}
      {backgroundSrc && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <Image src={backgroundSrc} alt="" fill sizes="100vw" className="object-cover object-center" />
          {overlayClassName && <div className={`absolute inset-0 ${overlayClassName}`} />}
        </div>
      )}

      <div className={`${WRAP} relative z-10`}>
        {/* ============================================================== */}
        {/* PART 1: EXACT FITMENT VERIFICATION (four connected steps)       */}
        {/* ============================================================== */}
        <div className="relative">
          <HexDecor uid="p1" className="absolute -top-4 right-[3%] h-[150px] w-[220px]" />

          <Eyebrow>Exact fitment verification</Eyebrow>
          <h2 className={H2}>
            How to Identify the Right
            <span className="block italic text-racing">Land Rover Defender Engine</span>
          </h2>

          <ol className="relative mt-7 grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-9 lg:grid-cols-4 lg:gap-6">
            {/* vertical line (phones) */}
            <span aria-hidden className="absolute bottom-8 left-[22px] top-8 w-px bg-racing/30 sm:hidden" />
            {/* horizontal line through the four numbers (desktop) */}
            <span
              aria-hidden
              className="absolute left-[12.5%] right-[12.5%] top-[26px] hidden h-px bg-racing/30 lg:block"
            />

            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="relative grid min-w-0 grid-cols-[44px_minmax(0,1fr)] items-start gap-3.5 sm:flex sm:flex-col sm:gap-0"
                >
                  <span
                    aria-hidden
                    className="relative z-10 mt-3.5 grid h-11 w-11 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#2A7A52,#174F31_55%,#0A3821)] font-serif text-[19px] font-medium leading-none text-white-arch shadow-[0_6px_14px_rgba(10,56,33,0.25)] ring-4 ring-white-arch/80 sm:mx-auto sm:mt-0 sm:h-[52px] sm:w-[52px] sm:text-[22px]"
                  >
                    0{i + 1}
                  </span>

                  {/* card padding 24px */}
                  <div className="glass-frosted relative flex h-full min-w-0 flex-col rounded-[22px] p-4 sm:mt-5 sm:p-6">
                    {/* green top edge, inset so it follows the card curve */}
                    <span
                      aria-hidden
                      className="absolute inset-x-6 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-highlight to-racing"
                    />
                    <Icon
                      size={30}
                      strokeWidth={1.4}
                      aria-hidden
                      className="shrink-0 text-racing sm:h-[38px] sm:w-[38px] xl:h-[42px] xl:w-[42px]"
                    />
                    {/* H4 card heading: 24px / 600 / 1.25 */}
                    <h3 className="mt-3 font-serif text-[22px] font-semibold leading-[1.25] text-obsidian sm:text-[24px]">
                      {step.title}
                    </h3>
                    {/* Card description: 14px / 400 / 1.6 */}
                    <p className="mt-2 font-sans text-[14px] font-normal leading-[1.6] text-graphite">
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <SilkDivider className="my-4 sm:my-6 lg:my-8" />

        {/* ============================================================== */}
        {/* PART 2: CHOOSE YOUR SERVICE ROUTE (four-column comparison)      */}
        {/* ============================================================== */}
        <div className="relative">
          <HexDecor uid="p2" className="absolute -top-4 right-[3%] h-[150px] w-[220px]" />

          <Eyebrow>Choose your service route</Eyebrow>
          <h2 className={H2}>
            Rebuild, Supply &amp; Fit or Engine Only:
            <span className="block italic text-racing">Which Is Right for Your Defender?</span>
          </h2>

          {/* Desktop / tablet: real four-column table */}
          <div className="mt-7 hidden rounded-[22px] border border-frost/80 bg-white-arch/90 shadow-[0_14px_34px_rgba(27,28,28,0.07)] backdrop-blur-md md:block">
            <table className="w-full table-fixed border-collapse text-left">
              <caption className="sr-only">
                Comparison of Land Rover Defender engine rebuild, supply and fit, and engine only routes
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className={`w-[22%] px-4 pb-4 pt-8 align-bottom lg:px-7 ${TH_SERIF}`}
                  >
                    Feature
                  </th>
                  {ROUTES.map((r) => (
                    <th
                      key={r.id}
                      scope="col"
                      className={`relative px-4 pb-4 pt-8 align-bottom lg:px-6 ${TH_SERIF} ${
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
                    /* minimum row height 64px */
                    <tr key={f.key} className="border-t border-frost/70 lg:h-16">
                      <th scope="row" className="px-4 py-3 align-middle lg:px-7">
                        <span className="flex items-center gap-3 lg:gap-4">
                          <Icon
                            size={28}
                            strokeWidth={1.4}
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
                          className={`px-4 py-3 align-middle lg:px-6 ${
                            r.recommended
                              ? `bg-racing/[0.06] ${last ? "rounded-b-[20px]" : ""}`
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

          {/* Phones: one card per route, rebuild first and highlighted */}
          <ul className="mt-7 grid gap-6 md:hidden">
            {ROUTES.map((r) => (
              <li
                key={r.id}
                className={`relative min-w-0 rounded-[20px] border p-4 shadow-[0_8px_22px_rgba(27,28,28,0.06)] min-[375px]:p-5 ${
                  r.recommended ? "border-racing/40 bg-racing/[0.06] pt-7" : "border-frost bg-white-arch/90"
                }`}
              >
                {r.recommended && (
                  <>
                    <span
                      aria-hidden
                      className="absolute inset-x-5 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-highlight to-racing"
                    />
                    <RecommendedBadge className="absolute left-4 top-0 -translate-y-1/2" />
                  </>
                )}
                <h3 className="font-serif text-[24px] font-semibold leading-[1.25] text-obsidian">
                  {r.name}
                </h3>
                <dl className="mt-3.5 divide-y divide-frost/80">
                  {FEATURES.map((f) => {
                    const Icon = f.icon;
                    return (
                      <div key={f.key} className="flex items-start gap-3 py-3 last:pb-0">
                        <Icon size={26} strokeWidth={1.4} aria-hidden className="mt-0.5 shrink-0 text-racing" />
                        <div className="min-w-0">
                          <dt className="font-serif text-[18px] font-semibold leading-[1.25] text-obsidian">
                            {f.label}
                          </dt>
                          <dd className="mt-1">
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

          {/* Split rebuild advisory + caveat */}
          <div className="glass-frosted mt-6 grid min-w-0 overflow-hidden rounded-[22px] border-l-[5px] border-l-racing p-5 sm:p-6 lg:grid-cols-[minmax(0,1.55fr)_1px_minmax(0,1fr)] lg:gap-8">
            <div className="min-w-0">
              {/* H3 subsection heading: 30px / 500 / 1.2 */}
              <h3 className="font-serif text-[24px] font-medium leading-[1.2] text-obsidian sm:text-[30px]">
                Why rebuilding is often the better route
              </h3>
              <ul className="mt-4 grid sm:mt-5 sm:grid-cols-2">
                {REBUILD_REASONS.map((reason, i) => (
                  <li
                    key={reason}
                    className={`flex min-w-0 items-start gap-3 py-3 sm:gap-3.5 sm:py-3.5 ${
                      i < 2 ? "sm:border-b sm:border-frost/80" : ""
                    } ${i % 2 === 0 ? "sm:border-r sm:border-frost/80 sm:pr-6" : "sm:pl-6"}`}
                  >
                    <CheckCircle2
                      size={26}
                      strokeWidth={1.5}
                      aria-hidden
                      className="mt-0.5 shrink-0 text-racing sm:h-[28px] sm:w-[28px]"
                    />
                    <p className="font-sans text-[14px] font-normal leading-[1.6] text-obsidian lg:text-[15px]">
                      {reason}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <span aria-hidden className="my-5 block h-px bg-racing/20 lg:my-0 lg:h-auto lg:w-px" />

            <div className="min-w-0 self-center">
              <Info size={34} strokeWidth={1.5} aria-hidden className="text-racing" />
              <p className="mt-3 font-sans text-[16px] font-normal leading-[1.6] text-obsidian lg:text-[17px]">
                {REBUILD_CAVEAT}
              </p>
            </div>
          </div>

          {/* Complete price note */}
          <div className="glass-soft mt-6 flex min-w-0 flex-col gap-3 rounded-[22px] p-4 sm:flex-row sm:items-center sm:gap-6 sm:px-7 sm:py-5">
            <div className="flex shrink-0 items-center gap-3.5">
              <span
                aria-hidden
                className="grid h-11 w-11 place-items-center rounded-full border-2 border-racing text-racing"
              >
                <Info size={22} strokeWidth={2} />
              </span>
              <span className="font-serif text-[20px] font-medium italic leading-[1.25] text-racing">
                Price note:
              </span>
            </div>
            <span aria-hidden className="hidden h-12 w-px shrink-0 bg-obsidian/20 sm:block" />
            {/* Notes and disclaimers: Montserrat 13px / 400 / 1.5 */}
            <p className="min-w-0 font-sans text-[13px] font-normal leading-[1.5] text-graphite">
              {PRICE_NOTE}
            </p>
          </div>
        </div>
      </div>
      <SectionDivider position="bottom" />
    </section>
  );
}