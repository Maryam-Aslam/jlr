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

/** Same wrapper as the other sections (1440px reference, 60px margins, 1320px content). */
const WRAP = "container-page";

/** Light overlay (Architectural White #F8F4F1) that keeps text readable over the background image. */
const DEFAULT_OVERLAY =
  "bg-[linear-gradient(180deg,rgba(248,244,241,0.35)_0%,rgba(248,244,241,0.12)_50%,rgba(248,244,241,0.3)_100%)]";

const SLANT_MARK = "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

/* -------------------------------------------------------------------------- */
/*  Content                                                                   */
/* -------------------------------------------------------------------------- */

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

/** Faint hexagon outlines, top-right of each block (desktop only). */
function HexDecor({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={`pointer-events-none hidden text-racing/[0.2] lg:block ${className}`}
    >
      <polygon points="150,10 200,10 225,50 200,90 150,90 125,50" />
      <polygon points="90,60 128,60 147,92 128,124 90,124 71,92" />
    </svg>
  );
}

/** Two fine lines with a slanted green mark, used between the two parts. */
function LayeredDivider() {
  return (
    <div className="my-10 sm:my-12 lg:my-14" aria-hidden>
      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-racing/25" />
        <span className="h-2.5 w-6 bg-racing" style={{ clipPath: SLANT_MARK }} />
        <span className="h-px flex-1 bg-racing/25" />
      </div>
      <span className="mx-auto mt-1 block h-px w-[94%] bg-racing/10" />
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-3 font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.18em] text-obsidian">
      <span aria-hidden className="h-[2px] w-8 shrink-0 bg-racing sm:w-11" />
      {children}
    </p>
  );
}

function RecommendedBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-gradient-to-b from-highlight to-racing px-3.5 py-1 font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-white-arch shadow-[0_3px_8px_rgba(10,56,33,0.18)] ${className}`}
    >
      Recommended route
    </span>
  );
}

/** One cell value (shared by the desktop table and the phone cards). */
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
      <span className="font-serif text-[28px] font-medium leading-[1.15] text-racing xl:text-[32px]">
        {value}
      </span>
    ) : (
      <a
        href="#quote"
        className="inline-flex min-h-[48px] items-center font-serif text-[17px] font-medium italic leading-[1.3] text-racing underline decoration-racing/50 underline-offset-4 transition-colors hover:decoration-racing"
      >
        Request Current Price &amp; Availability
      </a>
    );
  }

  return (
    <span className="font-sans text-[14px] font-normal leading-[1.6] text-graphite">{value}</span>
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

export default function FitmentAndRoutes({
  backgroundSrc = "/images/sectionone.png",
  overlayClassName = DEFAULT_OVERLAY,
}: Props) {
  return (
    <section
      id="fitment-routes"
      className="relative isolate overflow-x-clip bg-alabaster py-10 sm:py-14 lg:py-20"
    >
      {/* Background image slot + readability overlay (behind all content) */}
      {backgroundSrc && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <Image
            src={backgroundSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          {overlayClassName && <div className={`absolute inset-0 ${overlayClassName}`} />}
        </div>
      )}

      <div className={`${WRAP} relative`}>
        {/* ============================================================== */}
        {/* PART 1: EXACT FITMENT VERIFICATION (four connected steps)       */}
        {/* ============================================================== */}
        <div className="relative">
          <HexDecor className="absolute -top-2 right-0 h-[130px] w-[195px]" />

          <Eyebrow>Exact fitment verification</Eyebrow>
          <h2 className="mt-3 max-w-[760px] font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-obsidian min-[380px]:text-[30px] sm:text-[36px] xl:text-[44px]">
            How to Identify the Right
            <span className="block italic text-racing">Land Rover Defender Engine</span>
          </h2>

          <ol className="relative mt-7 grid min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* connecting line behind the numbers (desktop) */}
            <span
              aria-hidden
              className="absolute left-[12.5%] right-[12.5%] top-[22px] hidden h-px bg-racing/30 lg:block"
            />

            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="relative flex min-w-0 flex-col">
                  <span
                    aria-hidden
                    className="relative z-10 mx-auto grid h-11 w-11 place-items-center rounded-full bg-[linear-gradient(145deg,#174F31,#0A3821)] font-serif text-[18px] font-medium leading-none text-white-arch shadow-[0_6px_14px_rgba(10,56,33,0.22)]"
                  >
                    0{i + 1}
                  </span>

                  <div className="glass-frosted relative -mt-[22px] flex h-full min-w-0 flex-col overflow-hidden p-6 pt-[46px]">
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-highlight to-racing"
                    />
                    <Icon size={30} strokeWidth={1.6} aria-hidden className="text-racing" />
                    <h3 className="mt-3 font-serif text-[22px] font-medium leading-[1.25] text-obsidian xl:text-[24px]">
                      {step.title}
                    </h3>
                    <p className="mt-2 font-sans text-[14px] font-normal leading-[1.6] text-graphite">
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <LayeredDivider />

        {/* ============================================================== */}
        {/* PART 2: CHOOSE YOUR SERVICE ROUTE (four-column comparison)      */}
        {/* ============================================================== */}
        <div className="relative">
          <HexDecor className="absolute -top-2 right-0 h-[130px] w-[195px]" />

          <Eyebrow>Choose your service route</Eyebrow>
          <h2 className="mt-3 max-w-[900px] font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-obsidian min-[380px]:text-[30px] sm:text-[36px] xl:text-[44px]">
            Rebuild, Supply &amp; Fit or Engine Only:
            <span className="block italic text-racing">Which Is Right for Your Defender?</span>
          </h2>

          {/* Desktop / tablet: real four-column table */}
          <div className="mt-7 hidden overflow-hidden rounded-[18px] border border-frost bg-white-arch/90 shadow-[0_12px_30px_rgba(10,56,33,0.07)] backdrop-blur-md md:block">
            <table className="w-full table-fixed border-collapse text-left">
              <caption className="sr-only">
                Comparison of Land Rover Defender engine rebuild, supply and fit, and engine only routes
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-[22%] px-6 pb-4 pt-7 align-bottom font-sans text-[15px] font-medium leading-[1.4] text-obsidian"
                  >
                    Feature
                  </th>
                  {ROUTES.map((r) => (
                    <th
                      key={r.id}
                      scope="col"
                      className={`relative border-l border-frost px-5 pb-4 pt-7 align-bottom font-serif text-[20px] font-medium leading-[1.25] text-obsidian xl:text-[24px] ${
                        r.recommended
                          ? "border-t-[3px] border-t-racing bg-racing/[0.06]"
                          : ""
                      }`}
                    >
                      {r.recommended && (
                        <RecommendedBadge className="absolute left-1/2 top-2 -translate-x-1/2 whitespace-nowrap" />
                      )}
                      <span className={r.recommended ? "block pt-3" : ""}>{r.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEATURES.map((f) => {
                  const Icon = f.icon;
                  return (
                    <tr key={f.key} className="border-t border-frost lg:h-16">
                      <th
                        scope="row"
                        className="px-6 py-4 align-middle font-sans text-[15px] font-medium leading-[1.4] text-obsidian"
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={26} strokeWidth={1.5} aria-hidden className="shrink-0 text-racing" />
                          {f.label}
                        </span>
                      </th>
                      {ROUTES.map((r) => (
                        <td
                          key={r.id}
                          className={`border-l border-frost px-5 py-4 align-middle ${
                            r.recommended ? "bg-racing/[0.06]" : ""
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
                className={`relative min-w-0 overflow-hidden rounded-[18px] border p-6 shadow-[0_8px_22px_rgba(10,56,33,0.06)] ${
                  r.recommended
                    ? "border-racing/40 bg-racing/[0.05]"
                    : "border-frost bg-white-arch/90"
                }`}
              >
                {r.recommended && (
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-highlight to-racing"
                  />
                )}
                {r.recommended && <RecommendedBadge className="mb-3" />}
                <h3 className="font-serif text-[24px] font-medium leading-[1.25] text-obsidian">
                  {r.name}
                </h3>
                <dl className="mt-4 divide-y divide-frost">
                  {FEATURES.map((f) => {
                    const Icon = f.icon;
                    return (
                      <div key={f.key} className="py-3">
                        <dt className="flex items-center gap-2 font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-racing">
                          <Icon size={16} strokeWidth={1.7} aria-hidden className="shrink-0" />
                          {f.label}
                        </dt>
                        <dd className="mt-1.5">
                          <RouteValue route={r} feature={f.key} />
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </li>
            ))}
          </ul>

          {/* Split rebuild advisory + caveat */}
          <div className="glass-frosted mt-6 grid min-w-0 overflow-hidden border-l-4 border-l-racing p-6 lg:grid-cols-[minmax(0,1.5fr)_1px_minmax(0,1fr)] lg:gap-8">
            <div className="min-w-0">
              <h3 className="font-serif text-[24px] font-medium leading-[1.2] text-obsidian sm:text-[30px]">
                Why rebuilding is often the better route
              </h3>
              <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {REBUILD_REASONS.map((reason) => (
                  <li key={reason} className="flex min-w-0 items-start gap-3">
                    <CheckCircle2
                      size={24}
                      strokeWidth={1.6}
                      aria-hidden
                      className="mt-0.5 shrink-0 text-racing"
                    />
                    <p className="font-sans text-[14px] font-normal leading-[1.6] text-graphite">
                      {reason}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <span aria-hidden className="my-6 block h-px bg-racing/20 lg:my-0 lg:h-auto lg:w-px" />

            <div className="min-w-0 self-center">
              <Info size={28} strokeWidth={1.6} aria-hidden className="text-racing" />
              <p className="mt-3 font-serif text-[19px] font-medium leading-[1.35] text-obsidian xl:text-[21px]">
                {REBUILD_CAVEAT}
              </p>
            </div>
          </div>

          {/* Complete price note */}
          <div className="glass-soft mt-6 flex min-w-0 flex-col gap-3 p-6 sm:flex-row sm:items-center sm:gap-5">
            <div className="flex shrink-0 items-center gap-3">
              <span
                aria-hidden
                className="grid h-10 w-10 place-items-center rounded-full border-2 border-racing text-racing"
              >
                <Info size={20} strokeWidth={2} />
              </span>
              <span className="font-serif text-[19px] font-medium italic leading-[1.3] text-racing">
                Price note:
              </span>
            </div>
            <span aria-hidden className="hidden h-10 w-px shrink-0 bg-racing/25 sm:block" />
            <p className="min-w-0 font-sans text-[13px] font-normal leading-[1.5] text-graphite">
              {PRICE_NOTE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}