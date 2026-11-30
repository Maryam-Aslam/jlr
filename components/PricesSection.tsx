"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  CalendarDays,
  Car,
  Gauge,
  Info,
  Layers,
  Settings,
  Wrench,
} from "lucide-react";

/** Same wrapper as Header / Hero / EnginesGlance. */
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

const REGISTRATION_NOTE =
  "Within the L663 range the price depends on the engine and is confirmed from your registration. Collection and return are quoted in advance.";

const SUMMARY = [
  {
    id: "rebuild" as const,
    icon: Settings,
    tag: "01",
    title: "Engine Rebuild",
    price: "£4,794 – £9,600",
    note: "12 months, unlimited mileage",
  },
  {
    id: "supply-fit" as const,
    icon: Layers,
    tag: "02",
    title: "Supply & Fit",
    price: "£5,340 – £10,500",
    note: "12 months, subject to terms",
  },
  {
    id: "engine-only" as const,
    icon: null,
    tag: "03",
    title: "Engine Only",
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

function EngineIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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

export default function PricesSection() {
  const [focusedCol, setFocusedCol] = useState<"rebuild" | "supply-fit">("rebuild");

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
      className="pb-14 pt-12 sm:pb-16 sm:pt-14 lg:pb-24 lg:pt-20"
    >
      <div style={{ position: "relative", zIndex: 1 }} className={WRAP}>
        {/* TOP SPLIT: HEADING + 3 SUMMARY CARDS ON LEFT, BORDERLESS ENGINE PHOTO ON RIGHT */}
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10 xl:gap-14">
          <div className="min-w-0">
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-racing sm:w-11" />
              <Gauge size={14} className="text-racing" aria-hidden />
              Transparent Starting Rates
            </p>

            <h2 className="h2 mt-3.5 sm:mt-4">
              Land Rover Defender Engine
              <span className="block italic text-racing">Rebuild and Supply &amp; Fit Prices</span>
            </h2>

            <div className="mt-4 flex items-center gap-4">
              <span aria-hidden className="h-[2px] w-16 shrink-0 bg-racing" />
              <p className="intro text-graphite">
                Prices depend on the engine and the service you choose.
              </p>
            </div>

            <ul className="mt-7 grid gap-3.5 sm:grid-cols-3 sm:gap-4 lg:mt-8">
              {SUMMARY.map((s) => {
                const isSelectable = s.id === "rebuild" || s.id === "supply-fit";
                const isActive = isSelectable && focusedCol === s.id;

                return (
                  <li
                    key={s.title}
                    onMouseEnter={() => {
                      if (isSelectable) setFocusedCol(s.id);
                    }}
                    className={`relative flex flex-col justify-between overflow-hidden rounded-[18px] border px-4 py-5 text-center transition-colors duration-200 sm:px-5 sm:py-6 ${
                      isActive
                        ? "border-racing/45 bg-alabaster shadow-[0_10px_24px_rgba(10,56,33,0.08)]"
                        : "border-frost bg-alabaster/95 shadow-[0_4px_14px_rgba(10,56,33,0.04)]"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`inset-x-0 top-0 h-[3px] bg-gradient-to-r from-highlight to-racing absolute ${
                        isActive ? "opacity-100" : "opacity-35"
                      }`}
                    />

                    <span
                      aria-hidden
                      className="right-3.5 top-2.5 font-serif text-[13px] italic text-racing/45 absolute"
                    >
                      {s.tag}
                    </span>

                    <p className="flex items-center justify-center gap-2 font-sans text-[15px] font-medium text-obsidian xl:text-[16px]">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-racing/[0.08] text-racing">
                        {s.icon ? (
                          <s.icon size={18} strokeWidth={1.6} aria-hidden />
                        ) : (
                          <EngineIcon className="h-[19px] w-[19px]" />
                        )}
                      </span>
                      <span>{s.title}</span>
                    </p>

                    {s.price ? (
                      <p className="price-fig mx-auto mt-3.5 inline-flex items-center justify-center rounded-full border border-racing/15 bg-layer/70 px-3.5 py-1.5 text-[18px] sm:px-4 sm:text-[20px] xl:text-[22px]">
                        {s.price}
                      </p>
                    ) : (
                      <a
                        href="#quote"
                        className="mx-auto mt-3.5 inline-flex min-h-[38px] items-center gap-1 rounded-full border border-racing bg-white-arch px-4 font-serif text-[14.5px] font-medium italic text-racing transition-colors duration-200 hover:bg-racing hover:text-white-arch sm:text-[15.5px]"
                      >
                        <span>Request Current Price</span>
                        <ArrowUpRight size={14} aria-hidden />
                      </a>
                    )}

                    <p className="note mt-3 text-graphite">{s.note}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* BORDERLESS ENGINE PHOTO */}
          <div className="min-w-0">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(10,56,33,0.12)] sm:aspect-[4/3] sm:rounded-[26px]">
              <Image
                src="/images/engine-new.png"
                alt="Rebuilt Land Rover Defender engine assembly on workshop bench"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* APPLICATION PRICING TABLE */}
        <div className="mt-10 overflow-hidden rounded-[18px] border border-frost bg-alabaster shadow-[0_10px_28px_rgba(10,56,33,0.05)] lg:mt-12">
          <table className="w-full border-collapse text-left max-sm:block">
            <caption className="sr-only">
              Land Rover Defender engine rebuild and supply and fit starting prices by application
            </caption>
            <thead className="max-sm:sr-only">
              <tr className="bg-racing text-white-arch">
                <th
                  scope="col"
                  className="w-[36%] px-4 py-4 font-sans text-[14.5px] font-medium tracking-wide sm:px-6 sm:text-[15.5px]"
                >
                  <span className="flex items-center gap-3">
                    <Car size={20} strokeWidth={1.5} aria-hidden className="shrink-0" />
                    Application
                  </span>
                </th>
                <th
                  scope="col"
                  className="w-[16%] px-2 py-4 text-center font-sans text-[14.5px] font-medium tracking-wide sm:text-[15.5px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={18} strokeWidth={1.5} aria-hidden className="shrink-0" />
                    Years
                  </span>
                </th>
                <th
                  scope="col"
                  onClick={() => setFocusedCol("rebuild")}
                  className={`w-[24%] cursor-pointer px-3 py-4 text-center font-sans text-[14.5px] font-medium tracking-wide transition-colors sm:text-[15.5px] ${
                    focusedCol === "rebuild" ? "bg-highlight text-white" : "text-white-arch/80 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Wrench size={18} strokeWidth={1.5} aria-hidden className="shrink-0" />
                    Rebuild from
                  </span>
                </th>
                <th
                  scope="col"
                  onClick={() => setFocusedCol("supply-fit")}
                  className={`w-[24%] cursor-pointer px-3 py-4 text-center font-sans text-[14.5px] font-medium tracking-wide transition-colors sm:text-[15.5px] ${
                    focusedCol === "supply-fit" ? "bg-highlight text-white" : "text-white-arch/80 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Layers size={18} strokeWidth={1.5} aria-hidden className="shrink-0" />
                    Supply &amp; Fit from
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {ROWS.map((r) => (
                <tr
                  key={r.app}
                  className="border-t border-frost transition-colors duration-150 first:border-t-0 hover:bg-layer/40 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:gap-y-3 max-sm:p-4 max-sm:[&:not(:first-child)]:border-t"
                >
                  <th
                    scope="row"
                    className="px-4 py-4 align-middle sm:px-6 sm:py-5 max-sm:col-span-2 max-sm:p-0"
                  >
                    <span className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className="mt-[7px] h-3 w-2.5 shrink-0 bg-racing"
                        style={{ clipPath: "polygon(0 0,100% 50%,0 100%)" }}
                      />
                      <span className="font-sans text-[15px] font-medium leading-[1.35] text-obsidian sm:text-[16px]">
                        {r.app}
                        {r.sub && (
                          <span className="mt-0.5 block font-sans text-[13.5px] font-normal text-graphite">
                            {r.sub}
                          </span>
                        )}
                      </span>
                    </span>
                  </th>

                  <td
                    data-label="Years"
                    className="whitespace-nowrap px-2 py-4 text-center align-middle font-sans text-[14.5px] tabular-nums text-graphite sm:text-[15.5px] max-sm:col-span-2 max-sm:p-0 max-sm:text-left max-sm:before:mr-2 max-sm:before:text-[12.5px] max-sm:before:font-medium max-sm:before:text-racing/80 max-sm:before:content-[attr(data-label)_':']"
                  >
                    {r.years}
                  </td>

                  <td
                    data-label="Rebuild from"
                    className={`whitespace-nowrap px-3 py-4 text-center align-middle font-serif text-[20px] font-medium tabular-nums transition-colors sm:text-[22px] xl:text-[26px] max-sm:rounded-xl max-sm:border max-sm:p-3 max-sm:text-left max-sm:before:mb-1 max-sm:before:block max-sm:before:font-sans max-sm:before:text-[12px] max-sm:before:font-normal max-sm:before:text-graphite max-sm:before:content-[attr(data-label)] ${
                      focusedCol === "rebuild"
                        ? "bg-racing/[0.05] text-racing max-sm:border-racing/30 max-sm:bg-white-arch"
                        : "text-racing/80 max-sm:border-frost max-sm:bg-white-arch"
                    }`}
                  >
                    {r.rebuild}
                  </td>

                  <td
                    data-label="Supply & Fit from"
                    className={`whitespace-nowrap px-3 py-4 text-center align-middle font-serif text-[20px] font-medium tabular-nums transition-colors sm:text-[22px] xl:text-[26px] max-sm:rounded-xl max-sm:border max-sm:p-3 max-sm:text-left max-sm:before:mb-1 max-sm:before:block max-sm:before:font-sans max-sm:before:text-[12px] max-sm:before:font-normal max-sm:before:text-graphite max-sm:before:content-[attr(data-label)] ${
                      focusedCol === "supply-fit"
                        ? "bg-racing/[0.05] text-racing max-sm:border-racing/30 max-sm:bg-white-arch"
                        : "text-racing/80 max-sm:border-frost max-sm:bg-white-arch"
                    }`}
                  >
                    {r.supply}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* NOTES BENEATH THE TABLE */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-6">
          <div className="flex items-start gap-4 rounded-[14px] border border-frost bg-alabaster p-4 font-sans text-[14px] leading-[1.55] text-graphite sm:p-5">
            <Info size={24} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0 text-racing" />
            <p className="border-l border-racing/20 pl-4">{REGISTRATION_NOTE}</p>
          </div>

          <div className="flex flex-col gap-3 rounded-[14px] border border-frost bg-alabaster p-4 font-sans text-[13.5px] leading-[1.55] text-graphite sm:flex-row sm:items-center sm:gap-5 sm:p-5">
            <span
              className="inline-flex shrink-0 items-center self-start bg-gradient-to-b from-highlight to-racing px-6 py-2 font-serif text-[17px] font-medium italic text-white-arch"
              style={{ clipPath: "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)" }}
            >
              Price note:
            </span>
            <p>{PRICE_NOTE}</p>
          </div>
        </div>
      </div>
    </section>
  );
}