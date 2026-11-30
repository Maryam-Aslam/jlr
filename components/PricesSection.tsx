"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { ArrowUpRight, CalendarDays, Car, Gauge, Info, Layers, Settings, Sparkles, Wrench } from "lucide-react";
import { useScrollReveal } from "@/lib/useScrollReveal";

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
  const root = useRef<HTMLElement>(null);
  const featureRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const [focusedCol, setFocusedCol] = useState<"rebuild" | "supply">("rebuild");

  useScrollReveal(root);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Ambient floating drift on decorative orbs & badges
      el.querySelectorAll<HTMLElement>("[data-drift]").forEach((node, idx) => {
        gsap.to(node, {
          y: idx % 2 === 0 ? -10 : 10,
          x: idx % 2 === 0 ? 6 : -6,
          duration: 3.4 + idx * 0.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      // Continuous glass sheen sweep across engine showcase card
      const sheen = el.querySelector<HTMLElement>("[data-sheen]");
      if (sheen) {
        gsap.fromTo(
          sheen,
          { xPercent: -140, opacity: 0 },
          {
            xPercent: 240,
            opacity: 1,
            duration: 1.5,
            ease: "power2.inOut",
            repeat: -1,
            repeatDelay: 3.8,
          }
        );
      }

      if (featureRef.current) {
        gsap.from(featureRef.current, {
          y: 34,
          opacity: 0,
          scale: 0.97,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featureRef.current,
            start: "top 84%",
            once: true,
          },
        });

        gsap.to(featureRef.current.querySelector("[data-engine-img]"), {
          yPercent: -5,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: featureRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.75,
          },
        });
      }

      if (tableRef.current) {
        gsap.from(tableRef.current.querySelectorAll("[data-price-row]"), {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: tableRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="prices"
      ref={root}
      className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,#FAF7F2_0%,#F4EDE1_48%,#FAF7F2_100%)] pb-14 pt-12 sm:pb-16 sm:pt-14 lg:pb-24 lg:pt-20"
    >
      {/* Ambient creamy-green lighting orbs (pure CSS, zero image borders/bg) */}
      <div
        aria-hidden
        data-drift
        className="pointer-events-none absolute -right-24 top-14 -z-10 h-[440px] w-[440px] rounded-full bg-[#E3D6C0]/65 blur-3xl"
      />
      <div
        aria-hidden
        data-drift
        className="pointer-events-none absolute -left-24 bottom-24 -z-10 h-[360px] w-[360px] rounded-full bg-racing/[0.06] blur-3xl"
      />

      <div className={WRAP}>
        {/* TOP SPLIT: HEADING + 3 SUMMARY CARDS ON LEFT, ANIMATED ENGINE SHOWCASE ON RIGHT */}
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10 xl:gap-14">
          <div className="min-w-0">
            <p data-reveal className="eyebrow flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-racing sm:w-11" />
              <Gauge size={14} className="text-racing" aria-hidden />
              Transparent Starting Rates
            </p>

            <h2
              data-reveal
              className="mt-3.5 font-serif text-[30px] font-medium leading-[1.12] tracking-[-0.015em] text-obsidian sm:mt-4 sm:text-[38px] xl:text-[44px] xl:leading-[1.15]"
            >
              Land Rover Defender Engine
              <span className="block italic text-racing">Rebuild and Supply &amp; Fit Prices</span>
            </h2>

            <div data-reveal className="mt-4 flex items-center gap-4">
              <span aria-hidden className="h-[2px] w-16 shrink-0 bg-racing" />
              <p className="font-sans text-[15.5px] leading-[1.55] text-graphite sm:text-[16px] xl:text-[17px]">
                Prices depend on the engine and the service you choose.
              </p>
            </div>

            {/* 3 INTERACTIVE SERVICE SUMMARY CARDS */}
            <ul data-reveal className="mt-7 grid gap-3.5 sm:grid-cols-3 sm:gap-4 lg:mt-9">
              {SUMMARY.map((s) => {
                const isSelectable = s.id === "rebuild" || s.id === "supply-fit";
                const isActive = isSelectable && focusedCol === s.id;

                return (
                  <li
                    key={s.title}
                    onMouseEnter={() => {
                      if (isSelectable) setFocusedCol(s.id);
                    }}
                    className={`group relative flex flex-col justify-between overflow-hidden rounded-[20px] border px-4 py-5 text-center transition-all duration-300 hover:-translate-y-1.5 sm:px-5 sm:py-6 ${
                      isActive
                        ? "border-racing/45 bg-[linear-gradient(155deg,#FFFDF9_0%,#EFE7D8_100%)] shadow-[0_18px_38px_rgba(10,56,33,0.14),inset_0_1px_0_#FFFFFF]"
                        : "border-[#E6DDD0] bg-[linear-gradient(150deg,#FFFDF9_0%,#F4EDE1_100%)] shadow-[0_8px_24px_rgba(10,56,33,0.06),inset_0_1px_0_#FFFFFF] hover:border-racing/35 hover:shadow-[0_14px_32px_rgba(10,56,33,0.12)]"
                    }`}
                  >
                    {/* Animated top accent bar */}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#2E8B5F] via-racing to-[#0A3821] transition-transform duration-500 ${
                        isActive ? "scale-x-100" : "scale-x-[0.25] group-hover:scale-x-100"
                      }`}
                    />

                    {/* Subtle corner glow on hover */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#1E6F4C]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    />

                    <span
                      aria-hidden
                      className="absolute right-3.5 top-2.5 font-serif text-[13px] italic text-racing/40 transition-colors group-hover:text-racing"
                    >
                      {s.tag}
                    </span>

                    <p className="flex items-center justify-center gap-2 font-sans text-[15.5px] font-medium text-obsidian xl:text-[17px]">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-racing/[0.08] text-racing transition-transform duration-300 group-hover:scale-110 group-hover:bg-racing group-hover:text-[#FAF7F2]">
                        {s.icon ? (
                          <s.icon size={18} strokeWidth={1.7} aria-hidden />
                        ) : (
                          <EngineIcon className="h-[19px] w-[19px]" />
                        )}
                      </span>
                      <span>{s.title}</span>
                    </p>

                    {s.price ? (
                      <p className="mx-auto mt-3.5 inline-flex items-center justify-center rounded-full border border-racing/20 bg-[#E4EFE7]/90 px-3.5 py-1.5 font-serif text-[18px] font-medium leading-[1.2] text-racing transition-transform duration-300 group-hover:scale-[1.03] sm:px-4 sm:text-[19px] xl:text-[21px]">
                        {s.price}
                      </p>
                    ) : (
                      <a
                        href="#quote"
                        className="mx-auto mt-3.5 inline-flex min-h-[38px] items-center gap-1 rounded-full border border-racing bg-[#FFFDF9] px-4 font-serif text-[14.5px] font-medium italic text-racing transition-all duration-300 hover:bg-racing hover:text-[#FAF7F2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-racing sm:text-[15.5px]"
                      >
                        <span>Request Current Price</span>
                        <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                      </a>
                    )}

                    <p className="mt-3 font-sans text-[13px] leading-[1.45] text-graphite">{s.note}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* RIGHT SHOWCASE CARD FOR engine-new.png WITH ANIMATED SHEEN & FLOATING SPEC PILLS */}
          <div ref={featureRef} className="min-w-0">
            <div className="group relative overflow-hidden rounded-[24px] border border-[#E6DDD0] bg-[linear-gradient(155deg,#FFFDF9_0%,#F1E8D8_100%)] p-3 shadow-[0_22px_54px_rgba(10,56,33,0.12),inset_0_1px_0_#FFFFFF] sm:rounded-[30px] sm:p-4">
              {/* Sweeping light beam */}
              <div
                aria-hidden
                data-sheen
                className="pointer-events-none absolute inset-y-0 z-20 w-28 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#EAE2D5] sm:aspect-[4/3] sm:rounded-[22px]">
                <div data-engine-img className="h-full w-full will-change-transform">
                  <Image
                    src="/images/engine-new.png"
                    alt="Rebuilt Land Rover Defender engine assembly on workshop bench"
                    fill
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                {/* Rich British Racing Green & warm obsidian gradient scrim */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#072918]/85 via-[#0A3821]/35 to-transparent"
                />

                <div className="relative z-10 flex h-full flex-col justify-between p-3.5 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      data-drift
                      className="inline-flex items-center gap-2 rounded-full border border-[#E6DDD0] bg-[#FAF7F2]/95 px-3 py-1 font-sans text-[11.5px] font-medium text-racing shadow-[0_6px_16px_rgba(10,56,33,0.14)] backdrop-blur-sm"
                    >
                      <span className="relative flex h-2 w-2" aria-hidden>
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#249663] opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#166541]" />
                      </span>
                      Workshop Bench Spec
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#0A3821]/85 px-3 py-1 font-sans text-[11px] font-medium tracking-wide text-[#FAF7F2] shadow-sm backdrop-blur-sm">
                      <Sparkles size={11} className="text-[#8CE0B5]" aria-hidden />
                      JLR Rebuilt &amp; Tested
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-3 text-[#FAF7F2]">
                    <div>
                      <p className="font-serif text-[19px] font-medium leading-tight sm:text-[22px]">
                        Precision Engine Assembly
                      </p>
                      <p className="mt-0.5 font-sans text-[12px] text-[#FAF7F2]/85 sm:text-[13px]">
                        Matched by registration, build year &amp; engine code
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* APPLICATION PRICING TABLE WITH INTERACTIVE COLUMN HIGHLIGHT */}
        <div
          ref={tableRef}
          data-reveal
          className="mt-9 overflow-hidden rounded-[20px] border border-[#E6DDD0] bg-[linear-gradient(180deg,#FFFDF9_0%,#F8F3EA_100%)] shadow-[0_16px_40px_rgba(10,56,33,0.09),inset_0_1px_0_#FFFFFF] lg:mt-12"
        >
          {/* Quick interactive focus switcher for Rebuild vs Supply & Fit */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DDD0] bg-[#F4EDE1]/80 px-4 py-2.5 sm:px-6">
            <span className="font-sans text-[12px] font-medium text-graphite">
              Highlight starting column:
            </span>
            <div className="inline-flex rounded-full border border-[#DFD4C2] bg-[#FFFDF9] p-0.5">
              <button
                type="button"
                onClick={() => setFocusedCol("rebuild")}
                className={`rounded-full px-3 py-1 font-sans text-[11.5px] font-medium transition-all ${
                  focusedCol === "rebuild"
                    ? "bg-racing text-[#FAF7F2] shadow-sm"
                    : "text-graphite hover:text-racing"
                }`}
              >
                Rebuild from
              </button>
              <button
                type="button"
                onClick={() => setFocusedCol("supply")}
                className={`rounded-full px-3 py-1 font-sans text-[11.5px] font-medium transition-all ${
                  focusedCol === "supply"
                    ? "bg-racing text-[#FAF7F2] shadow-sm"
                    : "text-graphite hover:text-racing"
                }`}
              >
                Supply &amp; Fit from
              </button>
            </div>
          </div>

          <table role="table" className="w-full border-collapse text-left max-sm:block">
            <caption className="sr-only">
              Land Rover Defender engine rebuild and supply and fit starting prices by application
            </caption>
            <thead role="rowgroup" className="max-sm:sr-only">
              <tr role="row" className="bg-gradient-to-r from-[#0A3821] via-[#14573A] to-[#0A3821] text-[#FAF7F2]">
                <th
                  role="columnheader"
                  scope="col"
                  className="w-[36%] px-4 py-4 font-sans text-[14.5px] font-medium tracking-wide sm:px-6 sm:text-[15.5px]"
                >
                  <span className="flex items-center gap-3">
                    <Car size={22} strokeWidth={1.5} aria-hidden className="shrink-0 text-[#9CE3BE]" />
                    Application
                  </span>
                </th>
                <th
                  role="columnheader"
                  scope="col"
                  className="w-[16%] px-2 py-4 text-center font-sans text-[14.5px] font-medium tracking-wide sm:text-[15.5px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={20} strokeWidth={1.5} aria-hidden className="shrink-0 text-[#9CE3BE]" />
                    Years
                  </span>
                </th>
                <th
                  role="columnheader"
                  scope="col"
                  onClick={() => setFocusedCol("rebuild")}
                  className={`w-[24%] cursor-pointer px-3 py-4 text-center font-sans text-[14.5px] font-medium tracking-wide transition-colors sm:text-[15.5px] ${
                    focusedCol === "rebuild" ? "bg-white/10 text-white" : "text-[#FAF7F2]/80 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Wrench size={20} strokeWidth={1.5} aria-hidden className="shrink-0 text-[#9CE3BE]" />
                    Rebuild from
                  </span>
                </th>
                <th
                  role="columnheader"
                  scope="col"
                  onClick={() => setFocusedCol("supply")}
                  className={`w-[24%] cursor-pointer px-3 py-4 text-center font-sans text-[14.5px] font-medium tracking-wide transition-colors sm:text-[15.5px] ${
                    focusedCol === "supply" ? "bg-white/10 text-white" : "text-[#FAF7F2]/80 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Layers size={20} strokeWidth={1.5} aria-hidden className="shrink-0 text-[#9CE3BE]" />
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
                  data-price-row
                  className="group/row border-t border-[#E6DDD0] transition-colors duration-200 first:border-t-0 hover:bg-[#F2E9DA]/80 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:gap-y-3 max-sm:p-4 max-sm:[&:not(:first-child)]:border-t"
                >
                  <th
                    role="rowheader"
                    scope="row"
                    className="px-4 py-4 align-middle sm:px-6 sm:py-5 max-sm:col-span-2 max-sm:p-0"
                  >
                    <span className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className="mt-[7px] h-3 w-2.5 shrink-0 bg-racing transition-transform duration-300 group-hover/row:translate-x-1 group-hover/row:scale-110"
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
                    role="cell"
                    data-label="Years"
                    className="whitespace-nowrap px-2 py-4 text-center align-middle font-sans text-[14.5px] tabular-nums text-graphite sm:text-[15.5px] max-sm:col-span-2 max-sm:p-0 max-sm:text-left max-sm:before:mr-2 max-sm:before:text-[12.5px] max-sm:before:font-medium max-sm:before:text-racing/80 max-sm:before:content-[attr(data-label)_':']"
                  >
                    {r.years}
                  </td>

                  <td
                    role="cell"
                    data-label="Rebuild from"
                    className={`whitespace-nowrap px-3 py-4 text-center align-middle font-serif text-[20px] font-medium tabular-nums transition-all duration-300 sm:text-[22px] xl:text-[26px] max-sm:rounded-xl max-sm:border max-sm:p-3 max-sm:text-left max-sm:before:mb-1 max-sm:before:block max-sm:before:font-sans max-sm:before:text-[12px] max-sm:before:font-normal max-sm:before:text-graphite max-sm:before:content-[attr(data-label)] ${
                      focusedCol === "rebuild"
                        ? "bg-racing/[0.05] text-racing max-sm:border-racing/30 max-sm:bg-[#FFFDF9] max-sm:shadow-[0_4px_14px_rgba(10,56,33,0.08)]"
                        : "text-racing/80 max-sm:border-[#E6DDD0] max-sm:bg-[#FFFDF9]"
                    }`}
                  >
                    {r.rebuild}
                  </td>

                  <td
                    role="cell"
                    data-label="Supply & Fit from"
                    className={`whitespace-nowrap px-3 py-4 text-center align-middle font-serif text-[20px] font-medium tabular-nums transition-all duration-300 sm:text-[22px] xl:text-[26px] max-sm:rounded-xl max-sm:border max-sm:p-3 max-sm:text-left max-sm:before:mb-1 max-sm:before:block max-sm:before:font-sans max-sm:before:text-[12px] max-sm:before:font-normal max-sm:before:text-graphite max-sm:before:content-[attr(data-label)] ${
                      focusedCol === "supply"
                        ? "bg-racing/[0.05] text-racing max-sm:border-racing/30 max-sm:bg-[#FFFDF9] max-sm:shadow-[0_4px_14px_rgba(10,56,33,0.08)]"
                        : "text-racing/80 max-sm:border-[#E6DDD0] max-sm:bg-[#FFFDF9]"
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
        <div data-reveal className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-6">
          <div className="flex items-start gap-4 rounded-[16px] border border-[#E6DDD0] bg-[#FFFDF9]/90 p-4 font-sans text-[14px] leading-[1.55] text-graphite shadow-[0_4px_14px_rgba(10,56,33,0.04)] transition-colors duration-200 hover:border-racing/25 sm:p-5">
            <Info size={26} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0 text-racing" />
            <p className="border-l border-racing/25 pl-4">{REGISTRATION_NOTE}</p>
          </div>

          <div className="flex flex-col gap-3 rounded-[16px] border border-[#E6DDD0] bg-[#FFFDF9]/90 p-4 font-sans text-[13.5px] leading-[1.55] text-graphite shadow-[0_4px_14px_rgba(10,56,33,0.04)] transition-colors duration-200 hover:border-racing/25 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
            <span
              className="inline-flex shrink-0 items-center self-start bg-gradient-to-b from-highlight to-racing px-6 py-2 font-serif text-[17px] font-medium italic text-[#FAF7F2] shadow-sm"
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