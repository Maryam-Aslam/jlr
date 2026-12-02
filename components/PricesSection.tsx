import {
  ArrowUpRight,
  CalendarDays,
  Car,
  Info,
  Layers,
  Settings,
  Wrench,
} from "lucide-react";

/** Same wrapper as Header / Hero / EnginesGlance. */
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const SLANT_BADGE = "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)";

/** Icon sizing: summary panel icons are large and bold, table header icons are medium. */
const SUMMARY_ICON_SIZE = 30;
const SUMMARY_ICON_STROKE = 2.1;
const HEADER_ICON_SIZE = 22;
const HEADER_ICON_STROKE = 2;

const PRICE_NOTE =
  "All starting prices include VAT. Final quotation confirms the agreed scope, with any extra repairs authorised separately.";

const REGISTRATION_NOTE = [
  "Within the L663 range the price depends on the engine and is confirmed from your registration.",
  "Collection and return are quoted in advance.",
];

const SUMMARY = [
  {
    title: "Engine Rebuild",
    icon: Settings,
    price: "£4,794 – £9,600",
    note: "12 months, unlimited mileage",
  },
  {
    title: "Supply & Fit",
    icon: Layers,
    price: "£5,340 – £10,500",
    note: "12 months, subject to terms",
  },
  {
    title: "Engine Only",
    icon: null,
    price: null,
    note: "Confirmed on your quotation",
  },
] as const;

const ROWS = [
  {
    app: "Defender L316 2.2 Puma",
    sub: null,
    years: "2012 – 2016",
    rebuild: "£4,794",
    supply: "£5,340",
  },
  {
    app: "Defender L663 Ingenium engines",
    sub: "(2.0 four-cylinder, 3.0 six-cylinder)",
    years: "2020 – 2026",
    rebuild: "£5,994 – £7,194",
    supply: "£6,660 – £7,980",
  },
  {
    app: "Defender L663 5.0 supercharged V8 (P525 / P425)",
    sub: null,
    years: "2021 – 2026",
    rebuild: "£8,394",
    supply: "£9,300",
  },
] as const;

/** Bold engine icon used for the "Engine Only" summary. */
function EngineIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={SUMMARY_ICON_STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {/* left shaft */}
      <path d="M2 10.5v5M2 13h3" />
      {/* engine block */}
      <path d="M5 9h3.5V7.5H15V9h2.5l1.5 1.5h2V17h-2l-1.5 1.5H9L5 14.5V9z" />
      {/* top nub */}
      <path d="M9.5 7.5V5.5h4v2" />
    </svg>
  );
}

/** "JLR | ENGINE SPECIALISTS" lockup with a fading rule, as in the section 03 reference. */
function BrandLockup() {
  return (
    <div className="flex items-center gap-4">
      <div className="flex shrink-0 items-center gap-3">
        <span className="font-serif text-[26px] font-bold leading-none tracking-tight text-obsidian sm:text-[28px]">
          JLR
        </span>
        <span aria-hidden className="h-7 w-px bg-obsidian/30" />
        <span className="font-sans text-[9px] font-semibold uppercase leading-[1.25] tracking-[0.2em] text-graphite sm:text-[10px]">
          Engine
          <br />
          Specialists
        </span>
      </div>
      <span
        aria-hidden
        className="h-px max-w-[300px] flex-1 bg-gradient-to-r from-obsidian/60 to-transparent"
      />
    </div>
  );
}

/** Rounded hexagon engine photo with slim green ribbons on the right-hand facets. */
function HexEngine() {
  return (
    <div className="relative mx-auto flex aspect-[1.06/1] w-full max-w-[300px] items-center justify-center sm:max-w-[400px] lg:ml-auto lg:mr-0 lg:max-w-[420px] xl:max-w-[470px]">
      <svg
        viewBox="0 0 440 410"
        className="h-full w-full overflow-visible drop-shadow-[0_18px_30px_rgba(10,56,33,0.2)]"
        role="img"
        aria-label="Rebuilt Land Rover Defender engine"
      >
        <defs>
          <path
            id="pr-hex-shape"
            d="M132 14 L308 14 Q329 14 340 32 L416 182 Q426 205 416 228 L340 378 Q329 396 308 396 L132 396 Q111 396 100 378 L24 228 Q14 205 24 182 L100 32 Q111 14 132 14 Z"
          />
          <clipPath id="pr-hex-clip">
            <use href="#pr-hex-shape" />
          </clipPath>
          <linearGradient id="pr-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1D8E54" />
            <stop offset="55%" stopColor="#0C4A2B" />
            <stop offset="100%" stopColor="#052314" />
          </linearGradient>
        </defs>

        {/* Slim layered green ribbons, mirrored onto the right-hand facets */}
        <g transform="translate(440 0) scale(-1 1)">
          <path
            d="M112 8 L130 4 L44 176 Q36 205 46 234 L106 378 L88 372 L24 226 Q14 202 25 174 Z"
            fill="#07331D"
            opacity="0.88"
          />
          <path
            d="M92 22 L114 12 L28 180 Q20 205 30 230 L88 366 L70 360 L12 224 Q2 198 14 172 Z"
            fill="url(#pr-emerald)"
          />
        </g>

        <g clipPath="url(#pr-hex-clip)">
          <image
            href="/images/engine-new.png"
            x="0"
            y="0"
            width="440"
            height="410"
            preserveAspectRatio="xMidYMid slice"
          />
          <use href="#pr-hex-shape" fill="none" stroke="#FFFFFF" strokeWidth="12" />
        </g>
        <use href="#pr-hex-shape" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
      </svg>
    </div>
  );
}

const PRICE_CELL =
  "min-w-0 border-l border-frost px-3 py-3 text-center align-middle font-sans font-bold tabular-nums text-racing sm:whitespace-nowrap sm:text-[20px] xl:text-[22px] " +
  "max-sm:rounded-xl max-sm:border max-sm:border-frost max-sm:bg-white-arch max-sm:px-2.5 max-sm:py-3 max-sm:text-left max-sm:text-[14.5px] max-sm:leading-snug min-[390px]:max-sm:px-3 min-[390px]:max-sm:text-[15.5px] " +
  "max-sm:before:mb-1 max-sm:before:block max-sm:before:font-sans max-sm:before:text-[11.5px] max-sm:before:font-normal max-sm:before:text-graphite max-sm:before:content-[attr(data-label)]";

export default function PricesSection() {
  return (
    <section
      id="prices"
      style={{
        position: "relative",
        overflowX: "clip",
        backgroundImage: "url('/images/mybg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="isolate pb-9 pt-8 sm:pb-10 sm:pt-11 lg:pb-12 lg:pt-14"
    >
      <div style={{ position: "relative", zIndex: 10 }} className={WRAP}>
        {/* TOP SPLIT: BRAND + HEADING + GLASS SUMMARY PANEL | HEXAGON ENGINE PHOTO */}
        <div className="grid min-w-0 items-center gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-8 xl:gap-12">
          <div className="min-w-0">
            <BrandLockup />

            <h2 className="h2 mt-4 font-serif text-[30px] font-extrabold leading-[1.08] tracking-[-0.02em] text-obsidian min-[390px]:text-[32px] sm:mt-5 sm:text-[42px] sm:font-medium sm:leading-[1.05] lg:text-[46px] xl:text-[52px]">
              Land Rover Defender Engine
              <span className="block font-serif text-[32px] font-extrabold italic leading-[1.08] text-racing min-[390px]:text-[34px] sm:text-[44px] sm:font-bold lg:text-[48px] xl:text-[54px]">
                Rebuild and Supply &amp; Fit Prices
              </span>
            </h2>

            <div className="mt-3 flex items-center gap-4">
              <span aria-hidden className="h-[2px] w-10 shrink-0 bg-racing sm:w-12" />
              <p className="intro text-graphite">
                Prices depend on the engine and the service you choose.
              </p>
            </div>

            {/* Three service summaries in one panel, separated by fine dividers */}
            <ul className="mt-5 grid min-w-0 grid-cols-1 divide-y divide-racing/15 overflow-hidden rounded-[20px] border border-white/70 bg-white/60 shadow-[0_12px_30px_rgba(10,56,33,0.08),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-6">
              {SUMMARY.map((s) => (
                <li
                  key={s.title}
                  className="flex flex-col items-center justify-between px-4 py-4 text-center sm:px-4 sm:py-5"
                >
                  <p className="flex items-center justify-center gap-3 font-sans text-[16px] font-semibold text-obsidian xl:text-[18px]">
                    <span className="grid h-9 w-9 shrink-0 place-items-center text-racing">
                      {s.icon ? (
                        <s.icon size={SUMMARY_ICON_SIZE} strokeWidth={SUMMARY_ICON_STROKE} aria-hidden />
                      ) : (
                        <EngineIcon className="h-[32px] w-[32px]" />
                      )}
                    </span>
                    <span>{s.title}</span>
                  </p>

                  {s.price ? (
                    <p className="price-fig mx-auto mt-3 inline-flex items-center justify-center rounded-full bg-[#DCEADF] px-3.5 py-1.5 text-[16px] min-[390px]:text-[17px] sm:px-3 sm:text-[17px] xl:px-4 xl:text-[20px]">
                      {s.price}
                    </p>
                  ) : (
                    <a
                      href="#quote"
                      className="mx-auto mt-3 inline-flex min-h-[38px] items-center gap-1 rounded-full border border-racing bg-white-arch px-4 font-serif text-[14.5px] font-medium italic text-racing transition-colors duration-200 hover:bg-racing hover:text-white-arch sm:text-[15px]"
                    >
                      <span>Request Current Price</span>
                      <ArrowUpRight size={14} strokeWidth={2} aria-hidden />
                    </a>
                  )}

                  <p className="note mt-2.5 text-graphite">{s.note}</p>
                </li>
              ))}
            </ul>
          </div>

          <HexEngine />
        </div>

        {/* APPLICATION PRICING TABLE */}
        <div className="mt-6 min-w-0 overflow-hidden rounded-[18px] border border-white/70 bg-white/85 shadow-[0_12px_30px_rgba(10,56,33,0.07)] backdrop-blur-md lg:mt-7">
          <table className="w-full border-collapse text-left max-sm:block">
            <caption className="sr-only">
              Land Rover Defender engine rebuild and supply and fit starting prices by application
            </caption>
            <thead className="max-sm:sr-only">
              <tr className="bg-[linear-gradient(90deg,#0A3821_0%,#14573A_100%)] text-white-arch">
                <th
                  scope="col"
                  className="w-[36%] px-4 py-3.5 font-sans text-[14.5px] font-medium tracking-wide sm:px-6 sm:text-[15.5px]"
                >
                  <span className="flex items-center gap-3">
                    <Car size={HEADER_ICON_SIZE + 2} strokeWidth={HEADER_ICON_STROKE} aria-hidden className="shrink-0" />
                    Application
                  </span>
                </th>
                <th
                  scope="col"
                  className="w-[16%] border-l border-white/15 px-2 py-3.5 text-center font-sans text-[14.5px] font-medium tracking-wide sm:text-[15.5px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={HEADER_ICON_SIZE} strokeWidth={HEADER_ICON_STROKE} aria-hidden className="shrink-0" />
                    Years
                  </span>
                </th>
                <th
                  scope="col"
                  className="w-[24%] border-l border-white/15 px-3 py-3.5 text-center font-sans text-[14.5px] font-medium tracking-wide sm:text-[15.5px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Wrench size={HEADER_ICON_SIZE} strokeWidth={HEADER_ICON_STROKE} aria-hidden className="shrink-0" />
                    Rebuild from
                  </span>
                </th>
                <th
                  scope="col"
                  className="w-[24%] border-l border-white/15 px-3 py-3.5 text-center font-sans text-[14.5px] font-medium tracking-wide sm:text-[15.5px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Layers size={HEADER_ICON_SIZE} strokeWidth={HEADER_ICON_STROKE} aria-hidden className="shrink-0" />
                    Supply &amp; Fit from
                  </span>
                </th>
              </tr>
            </thead>

            <tbody className="max-sm:block">
              {ROWS.map((r) => (
                <tr
                  key={r.app}
                  className="border-t border-frost/70 first:border-t-0 max-sm:grid max-sm:min-w-0 max-sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-sm:gap-x-2.5 max-sm:gap-y-2.5 max-sm:p-3.5 min-[390px]:max-sm:gap-x-3 max-sm:[&:not(:first-child)]:border-t"
                >
                  <th
                    scope="row"
                    className="min-w-0 px-4 py-3 align-middle sm:px-6 sm:py-3.5 max-sm:col-span-2 max-sm:p-0"
                  >
                    <span className="flex items-start gap-2.5 sm:gap-3">
                      <span
                        aria-hidden
                        className="mt-[6px] h-3 w-2.5 shrink-0 bg-racing"
                        style={{ clipPath: "polygon(0 0,100% 50%,0 100%)" }}
                      />
                      <span className="min-w-0 font-sans text-[15px] font-semibold leading-[1.35] text-obsidian sm:text-[16px]">
                        {r.app}
                        {r.sub && (
                          <span className="mt-0.5 block font-sans text-[13px] font-normal text-graphite sm:text-[13.5px]">
                            {r.sub}
                          </span>
                        )}
                      </span>
                    </span>
                  </th>

                  <td
                    data-label="Years"
                    className="min-w-0 border-l border-frost px-2 py-3 text-center align-middle font-sans text-[14.5px] tabular-nums text-graphite sm:whitespace-nowrap sm:text-[15.5px] max-sm:col-span-2 max-sm:border-l-0 max-sm:p-0 max-sm:text-left max-sm:text-[13.5px] max-sm:before:mr-2 max-sm:before:text-[12px] max-sm:before:font-medium max-sm:before:text-racing/80 max-sm:before:content-[attr(data-label)_':']"
                  >
                    {r.years}
                  </td>

                  <td data-label="Rebuild from" className={PRICE_CELL}>
                    {r.rebuild}
                  </td>

                  <td data-label="Supply & Fit from" className={PRICE_CELL}>
                    {r.supply}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* NOTES BENEATH THE TABLE */}
        <div className="mt-5 grid min-w-0 items-center gap-4 lg:mt-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-0">
          <div className="flex min-w-0 items-start gap-3 font-sans text-[13px] leading-[1.5] text-graphite sm:items-center sm:gap-4 sm:text-[13.5px] lg:pr-6">
            <span
              aria-hidden
              className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-racing text-racing sm:mt-0 sm:h-10 sm:w-10"
            >
              <Info size={20} strokeWidth={2.1} className="sm:h-[22px] sm:w-[22px]" />
            </span>
            <p className="min-w-0 border-l border-racing/25 pl-3 sm:pl-4">
              {REGISTRATION_NOTE.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>

          <div className="min-w-0 lg:border-l lg:border-racing/20 lg:pl-6">
            <div className="flex flex-col gap-2.5 rounded-[20px] border border-white/70 bg-white/60 p-2.5 font-sans text-[13px] leading-[1.5] text-graphite shadow-[0_8px_22px_rgba(10,56,33,0.07)] backdrop-blur-md sm:flex-row sm:items-center sm:gap-4 sm:rounded-full sm:p-1.5 sm:pr-5">
              <span
                className="inline-flex shrink-0 items-center justify-center self-start bg-gradient-to-b from-highlight to-racing px-6 py-2 font-serif text-[16px] font-medium italic text-white-arch sm:self-auto"
                style={{ clipPath: SLANT_BADGE }}
              >
                Price note:
              </span>
              <p>{PRICE_NOTE}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}