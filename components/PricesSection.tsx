"use client";

import { useRef } from "react";
import Image from "next/image";
import { CalendarDays, Car, Info, Layers, Settings, Wrench } from "lucide-react";
import { useScrollReveal } from "@/lib/useScrollReveal";

/** Same wrapper as Header / Hero / EnginesGlance. */
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

const REGISTRATION_NOTE =
  "Within the L663 range the price depends on the engine and is confirmed from your registration. Collection and return are quoted in advance.";

/**
 * Prices and ranges from the approved Section 3 mockup.
 * CHECK with client: Section 2 cards show higher figures for some engines (e.g. 5.0 V8 £13,980 / £15,540,
 * D200 from £5,394) than the ranges below. Edit here once confirmed.
 */
const SUMMARY = [
  { icon: Settings, title: "Engine Rebuild", price: "£4,794 – £9,600", note: "12 months, unlimited mileage" },
  { icon: Layers, title: "Supply & Fit", price: "£5,340 – £10,500", note: "12 months, subject to terms" },
  { icon: null, title: "Engine Only", price: null, note: "Confirmed on your quotation" },
] as const;

const ROWS = [
  { app: "Defender L316 2.2 Puma", sub: null, years: "2012 – 2016", rebuild: "£4,794", supply: "£5,340" },
  {
    app: "Defender L663 Ingenium engines",
    sub: "(2.0 four-cylinder, 3.0 six-cylinder)",
    years: "2020 – 2026",
    rebuild: "£5,994 – £7,194",
    supply: "£6,660 – £7,980",
  },
  { app: "Defender L663 5.0 supercharged V8 (P525 / P425)", sub: null, years: "2021 – 2026", rebuild: "£8,394", supply: "£9,300" },
] as const;

function EngineIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M6 20v10M10 22h4v-6h6v-4h10v4h4v4h4v-3h4v14h-4v-3h-4v6H18l-4-4v-4h-4" />
      <path d="M18 12V9h8v3M24 24v8M20 28h8" />
    </svg>
  );
}

export default function PricesSection() {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root);

  return (
    <section
      id="prices"
      ref={root}
      className="relative isolate overflow-hidden bg-white pb-14 pt-12 max-lg:bg-[url('/images/sec-three.png')] max-lg:bg-cover max-lg:bg-[position:left_bottom] max-lg:bg-no-repeat sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16"
    >
      {/* desktop artwork (sec-three.png, 3:2): engine image sits top-right, so content is spaced to clear it */}
      <div
        aria-hidden
        className="absolute right-0 top-0 -z-10 hidden aspect-[3/2] w-full max-w-[1600px] [mask-image:linear-gradient(to_bottom,#000_85%,transparent)] lg:block"
      >
        <div className="absolute inset-0 min-[1600px]:[mask-image:linear-gradient(to_right,transparent,#000_14%)]">
          <Image src="/images/sec-three.png" alt="" fill sizes="(min-width: 1600px) 1600px, 100vw" className="object-cover object-[right_top]" />
        </div>
      </div>
      <div className={WRAP}>
        {/* HEADING + SERVICE SUMMARIES (left), engine image sits in the artwork on the right at lg+ */}
        <div className="lg:max-w-[64%]">
          <h2 data-reveal className="font-serif text-[30px] font-medium leading-[1.12] tracking-[-0.015em] text-obsidian sm:text-[38px] xl:text-[44px] xl:leading-[1.15]">
            Land Rover Defender Engine
            <span className="block italic text-racing">Rebuild and Supply &amp; Fit Prices</span>
          </h2>
          <div data-reveal className="mt-4 flex items-center gap-4">
            <span aria-hidden className="h-[2px] w-16 shrink-0 bg-racing" />
            <p className="font-sans text-[16px] leading-[1.5] text-graphite xl:text-[17px]">
              Prices depend on the engine and the service you choose.
            </p>
          </div>

          {/* engine image: phones and tablets (on desktop it is part of the section artwork) */}
          <div data-reveal className="mx-auto mt-6 w-full max-w-[300px] overflow-hidden rounded-[28px] sm:max-w-[340px] lg:hidden">
            <Image src="/images/three.png" alt="Land Rover Defender engine" width={516} height={464} sizes="340px" className="h-auto w-full" />
          </div>

          <ul data-reveal className="glass-frosted mt-7 grid overflow-hidden !rounded-[20px] sm:grid-cols-3 lg:mt-9">
            {SUMMARY.map((s, i) => (
              <li
                key={s.title}
                className={`flex flex-col items-center px-5 py-5 text-center sm:py-6 ${i > 0 ? "border-t border-hairline sm:border-l sm:border-t-0" : ""}`}
              >
                <p className="flex items-center gap-2.5 font-sans text-[16px] font-medium text-obsidian xl:text-[17px]">
                  {s.icon ? <s.icon size={26} strokeWidth={1.5} aria-hidden className="text-racing" /> : <EngineIcon className="h-[28px] w-[28px] text-racing" />}
                  {s.title}
                </p>
                {s.price ? (
                  <p className="mt-3 whitespace-nowrap rounded-full bg-[#DCEBE0]/70 px-4 py-1.5 font-serif text-[20px] font-medium leading-[1.2] text-racing xl:text-[22px]">
                    {s.price}
                  </p>
                ) : (
                  <a
                    href="#quote"
                    className="mt-3 inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full border border-racing px-4 font-serif text-[15px] font-medium italic xl:px-5 text-racing transition-colors hover:bg-racing hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-racing xl:text-[17px]"
                  >
                    Request Current Price
                  </a>
                )}
                <p className="mt-3 font-sans text-[13.5px] leading-[1.4] text-graphite">{s.note}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* APPLICATION PRICING TABLE (real table; stacks into cards on phones) */}
        <div data-reveal className="glass-frosted mt-8 overflow-hidden !rounded-[18px] lg:mt-[clamp(2.5rem,calc(min(100vw,1600px)*0.325-410px),8rem)]">
          <table role="table" className="w-full border-collapse text-left max-sm:block">
            <caption className="sr-only">Land Rover Defender engine rebuild and supply and fit starting prices by application</caption>
            <thead role="rowgroup" className="max-sm:sr-only">
              <tr role="row" className="bg-gradient-to-b from-highlight to-racing text-white">
                <th role="columnheader" scope="col" className="w-[34%] px-4 py-3.5 font-sans text-[15px] font-medium sm:px-6 sm:text-[16px]">
                  <span className="flex items-center gap-3">
                    <Car size={26} strokeWidth={1.4} aria-hidden className="shrink-0" />
                    Application
                  </span>
                </th>
                <th role="columnheader" scope="col" className="w-[17%] px-2 py-3.5 text-center font-sans text-[15px] font-medium sm:text-[16px]">
                  <span className="inline-flex items-center gap-2.5">
                    <CalendarDays size={24} strokeWidth={1.4} aria-hidden className="shrink-0" />
                    Years
                  </span>
                </th>
                <th role="columnheader" scope="col" className="w-[24%] px-3 py-3.5 text-center font-sans text-[15px] font-medium sm:text-[16px]">
                  <span className="inline-flex items-center gap-2.5">
                    <Wrench size={24} strokeWidth={1.4} aria-hidden className="shrink-0" />
                    Rebuild from
                  </span>
                </th>
                <th role="columnheader" scope="col" className="w-[23%] px-3 py-3.5 text-center font-sans text-[15px] font-medium sm:text-[16px]">
                  <span className="inline-flex items-center gap-2.5">
                    <Layers size={24} strokeWidth={1.4} aria-hidden className="shrink-0" />
                    Supply &amp; Fit from
                  </span>
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup" className="max-sm:block">
              {ROWS.map((r) => (
                <tr
                  key={r.app}
                  role="row"
                  className="border-t border-hairline first:border-t-0 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:gap-y-3 max-sm:p-4 max-sm:[&:not(:first-child)]:border-t"
                >
                  <th role="rowheader" scope="row" className="px-4 py-4 align-middle sm:px-6 sm:py-[18px] max-sm:col-span-2 max-sm:p-0">
                    <span className="flex items-start gap-3">
                      <span aria-hidden className="mt-[7px] h-3 w-2.5 shrink-0 bg-racing" style={{ clipPath: "polygon(0 0,100% 50%,0 100%)" }} />
                      <span className="font-sans text-[15px] font-medium leading-[1.3] text-obsidian sm:text-[16px]">
                        {r.app}
                        {r.sub && <span className="block text-[14px] font-normal text-graphite">{r.sub}</span>}
                      </span>
                    </span>
                  </th>
                  <td
                    role="cell"
                    data-label="Years"
                    className="whitespace-nowrap px-2 py-4 text-center align-middle font-sans text-[15px] tabular-nums text-graphite sm:text-[16px] max-sm:col-span-2 max-sm:p-0 max-sm:text-left max-sm:before:mr-2 max-sm:before:text-[13px] max-sm:before:text-graphite/70 max-sm:before:content-[attr(data-label)_':']"
                  >
                    {r.years}
                  </td>
                  <td
                    role="cell"
                    data-label="Rebuild from"
                    className="whitespace-nowrap px-3 py-4 text-center align-middle font-serif text-[20px] font-medium tabular-nums text-racing sm:text-[22px] xl:text-[26px] max-sm:p-0 max-sm:text-left max-sm:before:block max-sm:before:font-sans max-sm:before:text-[13px] max-sm:before:font-normal max-sm:before:text-graphite/70 max-sm:before:content-[attr(data-label)]"
                  >
                    {r.rebuild}
                  </td>
                  <td
                    role="cell"
                    data-label="Supply & Fit from"
                    className="whitespace-nowrap px-3 py-4 text-center align-middle font-serif text-[20px] font-medium tabular-nums text-racing sm:text-[22px] xl:text-[26px] max-sm:p-0 max-sm:text-left max-sm:before:block max-sm:before:font-sans max-sm:before:text-[13px] max-sm:before:font-normal max-sm:before:text-graphite/70 max-sm:before:content-[attr(data-label)]"
                  >
                    {r.supply}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* NOTES beneath the table: registration-dependent pricing, VAT, repairs, transport */}
        <div data-reveal className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-8">
          <p className="flex items-start gap-4 font-sans text-[14px] leading-[1.55] text-graphite">
            <Info size={30} strokeWidth={1.4} aria-hidden className="mt-0.5 shrink-0 text-racing" />
            <span className="border-l border-obsidian/25 pl-4">{REGISTRATION_NOTE}</span>
          </p>
          <p className="note glass-soft flex flex-col gap-3 !rounded-[14px] px-5 py-4 font-sans text-graphite sm:flex-row sm:items-center sm:gap-5">
            <span
              className="inline-flex shrink-0 items-center self-start bg-gradient-to-b from-highlight to-racing px-7 py-2 font-serif text-[18px] font-medium italic text-white"
              style={{ clipPath: "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)" }}
            >
              Price note:
            </span>
            <span>{PRICE_NOTE}</span>
          </p>
        </div>
      </div>
    </section>
  );
}