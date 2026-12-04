import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Info,
  MapPin,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";

/** Same wrapper as the other sections (1440px reference, 60px margins, 1320px content). */
const WRAP = "container-page";

/** Light overlay (Architectural White #F8F4F1) that keeps text readable over the background image. */
const DEFAULT_OVERLAY =
  "bg-[linear-gradient(180deg,rgba(248,244,241,0.35)_0%,rgba(248,244,241,0.12)_50%,rgba(248,244,241,0.3)_100%)]";

/** Slanted left edge of the vehicle image panel. */
const SLANT_IMAGE = "polygon(9% 0,100% 0,100% 100%,0 100%)";
const SLANT_IMAGE_INNER = "polygon(calc(9% + 3px) 0,100% 0,100% 100%,3px 100%)";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

/** Outline engine icon (lucide has no engine glyph). */
function EngineIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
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

const CARDS = [
  {
    title: "Rebuild",
    text: "12-month unlimited-mileage warranty, subject to terms.",
    icon: ShieldCheck,
  },
  {
    title: "Supply & fit",
    text: "Confirmed in writing according to engine and supplier before you agree.",
    icon: Wrench,
  },
  {
    title: "Engine only",
    text: "Warranty confirmed on the quotation.",
    icon: null, // engine glyph
  },
  {
    title: "Collection",
    text: "UK-wide vehicle collection and return, quoted in advance. Vehicles from Europe are recovered on an individual quote.",
    icon: Truck,
  },
  {
    title: "Drop-off",
    text: "Bring the vehicle to our Billericay workshop.",
    icon: MapPin,
  },
  {
    title: "Timing",
    text: "No delivery timetable is promised until sourcing and transport are confirmed.",
    icon: CalendarDays,
  },
] as const;

/** Faint hexagon outlines beside the heading (desktop only). */
function HexDecor({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 130"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={`pointer-events-none hidden text-racing/[0.2] lg:block ${className}`}
    >
      <polygon points="40,6 80,6 100,40 80,74 40,74 20,40" />
      <polygon points="78,68 106,68 120,92 106,116 78,116 64,92" />
    </svg>
  );
}

type Props = {
  /** Background image slot (default /images/sectiononebg.png in /public). Pass "" to disable. */
  backgroundSrc?: string;
  /** Tailwind classes for the readability overlay. Pass "" to remove it. */
  overlayClassName?: string;
  /** Vehicle image shown top-right (the reference uses a road photo of a green Defender). */
  imageSrc?: string;
  imageAlt?: string;
  /** Target of the "Read the warranty terms" button. */
  warrantyHref?: string;
};

export default function LogisticsCoverage({
  backgroundSrc = "/images/sectiononebg.png",
  overlayClassName = DEFAULT_OVERLAY,
  imageSrc = "/images/four.png",
  imageAlt = "Green Land Rover Defender used for UK-wide collection and delivery",
  warrantyHref = "/warranty",
}: Props) {
  return (
    <section
      id="logistics"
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

      <div className={WRAP}>
        {/* HEADING + VEHICLE IMAGE */}
        <div className="grid min-w-0 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-8 xl:gap-12">
          <div className="relative min-w-0 lg:pl-24">
            <HexDecor className="absolute -left-2 top-1/2 h-[120px] w-[110px] -translate-y-1/2" />

            <p className="eyebrow flex items-center gap-3 font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.18em] text-obsidian">
              Logistics &amp; Coverage
              <span aria-hidden className="hidden h-px w-24 bg-obsidian/30 sm:block" />
            </p>
            <h2 className="mt-3 font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-obsidian min-[380px]:text-[30px] sm:text-[36px] xl:text-[44px]">
              Warranty, Delivery
              <span className="block italic text-racing">and Collection</span>
            </h2>
          </div>

          {/* Vehicle image with a slanted green-edged frame */}
          <div className="relative mx-auto aspect-[16/9] w-full min-w-0 max-w-[620px] lg:ml-auto lg:aspect-[16/8]">
            <div
              aria-hidden
              className="absolute inset-0 rounded-[22px] bg-racing"
              style={{ clipPath: SLANT_IMAGE }}
            />
            <div
              className="absolute inset-0 overflow-hidden rounded-[22px] bg-[linear-gradient(145deg,#F8F4F1_0%,#E9E4E1_100%)]"
              style={{ clipPath: SLANT_IMAGE_INNER }}
            >
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(min-width: 1024px) 560px, 94vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* VEHICLE RECOVERY BANNER */}
        <div className="glass-frosted mt-7 grid min-w-0 gap-5 overflow-hidden border-l-4 border-l-racing p-6 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,260px)] lg:items-center lg:gap-8">
          <Truck
            size={56}
            strokeWidth={1.3}
            aria-hidden
            className="hidden text-racing lg:block"
          />

          <div className="min-w-0">
            <h3 className="flex items-center gap-3 font-serif text-[22px] font-medium leading-[1.25] text-obsidian xl:text-[24px]">
              <Truck size={28} strokeWidth={1.5} aria-hidden className="shrink-0 text-racing lg:hidden" />
              Vehicle recovery:
            </h3>
            <p className="mt-2 font-sans text-[14px] font-normal leading-[1.6] text-graphite">
              UK-wide recovery can be arranged through independent recovery providers{" "}
              <strong className="font-medium text-racing">from £70</strong>, the actual amount
              determined by distance and vehicle location. You receive the provider&rsquo;s charge
              before booking; we add no markup. Where required, recovery is quoted separately.
            </p>
          </div>

          <div className="rounded-[14px] bg-[linear-gradient(135deg,rgba(23,79,49,0.05)_0%,rgba(23,79,49,0.12)_100%)] px-5 py-4 text-center">
            <p className="font-sans text-[12px] font-medium uppercase leading-[1.4] tracking-[0.18em] text-obsidian">
              UK recovery
            </p>
            <p className="mt-1 font-serif text-[32px] font-medium italic leading-[1.15] text-racing">
              From £70
            </p>
            <p className="font-serif text-[17px] font-medium italic leading-[1.3] text-obsidian">
              Zero markup
            </p>
          </div>
        </div>

        {/* PRICE NOTE */}
        <div className="glass-soft mt-6 flex min-w-0 flex-col gap-3 p-6 sm:flex-row sm:items-center sm:gap-5">
          <span className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-racing/30 bg-white-arch px-4 py-2 font-serif text-[18px] font-medium italic leading-[1.3] text-racing sm:self-auto">
            <Info size={18} strokeWidth={2} aria-hidden />
            Price note:
          </span>
          <p className="min-w-0 font-sans text-[13px] font-normal leading-[1.5] text-graphite">
            {PRICE_NOTE}
          </p>
        </div>

        {/* SIX INFORMATION CARDS (3 x 2 on desktop) */}
        <ul className="mt-6 grid min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c) => (
            <li
              key={c.title}
              className="glass-frosted relative flex min-w-0 items-start gap-4 overflow-hidden p-6"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-highlight to-racing"
              />
              <span aria-hidden className="mt-0.5 shrink-0 text-racing">
                {c.icon ? (
                  <c.icon size={34} strokeWidth={1.5} />
                ) : (
                  <EngineIcon className="h-[36px] w-[36px]" />
                )}
              </span>
              <div className="min-w-0">
                <h3 className="font-serif text-[22px] font-medium leading-[1.25] text-obsidian xl:text-[24px]">
                  {c.title}
                </h3>
                <p className="mt-1.5 font-sans text-[14px] font-normal leading-[1.6] text-graphite">
                  {c.text}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* WARRANTY TERMS BUTTON */}
        <div className="mt-6 flex sm:justify-end">
          <Link
            href={warrantyHref}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-racing bg-white-arch/80 px-7 font-sans text-[15px] font-medium leading-[1.4] text-racing transition-colors duration-200 hover:bg-racing hover:text-white-arch sm:w-auto"
          >
            Read the warranty terms
            <ArrowRight size={18} strokeWidth={1.8} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}