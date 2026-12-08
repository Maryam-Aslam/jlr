"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import { Cog, ShieldCheck, Truck, UserCog, Wrench } from "lucide-react";
import QuoteForm from "./QuoteForm";
import { SERVICES, type Service } from "@/lib/catalogue";
import { useReveal } from "@/lib/useReveal";

export type HeroPriceRow = {
  id: "rebuild" | "supply-fit" | "engine-only";
  iconType: "cog" | "wrench";
  label: string;
  priceNum?: number;
  pricePre?: string;
  pricePost?: string;
  priceText?: string;
  text: string;
};

export type HeroDynamicData = {
  eyebrow?: string;
  title?: string;
  intro?: string;
  carSrc?: string;
  carAlt?: string;
  priceNote?: string;
  disclaimer?: string;
  rows?: readonly HeroPriceRow[];
};

const DEFAULT_PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

const DEFAULT_DISCLAIMER =
  "Prices are starting prices and vary with the engine; your exact price is confirmed from your registration.";

const DEFAULT_ROWS: readonly HeroPriceRow[] = [
  {
    id: "rebuild",
    iconType: "cog",
    label: "Engine rebuild:",
    pricePre: "from £",
    priceNum: 4794,
    pricePost: ".",
    text: "Your own engine, rebuilt by dedicated JLR engine technicians. 12-month unlimited-mileage warranty.",
  },
  {
    id: "supply-fit",
    iconType: "wrench",
    label: "Supply & fit:",
    pricePre: "from £",
    priceNum: 5340,
    pricePost: ".",
    text: "A replacement engine matched to your registration, supplied and fitted at our Billericay workshop.",
  },
  {
    id: "engine-only",
    iconType: "cog",
    label: "Engine only:",
    priceText: "UK delivery.",
    text: "Request Current Price & Availability for the engine without fitting.",
  },
];

const TRUST = [
  { icon: ShieldCheck, a: "12-month unlimited-mileage", b: "rebuild and fitted-engine warranty" },
  { icon: null, a: "15+ years' JLR", b: "engine experience" },
  { icon: UserCog, a: "Dedicated JLR", b: "engine technicians" },
  { icon: Truck, a: "UK-wide", b: "collection and delivery" },
] as const;

const CAR_W = 773;
const CAR_H = 509;
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

function HeroSoftDivider() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 -bottom-px z-0 h-[40px] sm:h-[52px] lg:h-[64px]"
    >
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-full w-full overflow-visible" fill="none">
        <defs>
          <filter id="hero-soft-shadow" x="-5%" y="-40%" width="110%" height="200%">
            <feDropShadow dx="0" dy="-2" stdDeviation="4" floodColor="#1B1C1C" floodOpacity="0.06" />
          </filter>
          <linearGradient id="hero-soft-edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0A3821" stopOpacity="0" />
            <stop offset="0.62" stopColor="#174F31" stopOpacity="0.5" />
            <stop offset="1" stopColor="#0A3821" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <path
          d="M0 56C240 20 560 84 900 50S1280 16 1440 28V100H0Z"
          fill="#E9E4E1"
          fillOpacity="0.75"
          filter="url(#hero-soft-shadow)"
        />
        <path
          d="M0 70C300 40 640 92 980 64S1320 36 1440 46V100H0Z"
          fill="#F4F0EB"
          filter="url(#hero-soft-shadow)"
        />
        <path d="M0 84C360 62 740 100 1060 76S1330 56 1440 62V100H0Z" fill="#F8F4F1" />
        <path
          d="M0 84C360 62 740 100 1060 76S1330 56 1440 62"
          stroke="#FFFFFF"
          strokeOpacity="0.9"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M620 93C900 90 1200 68 1440 55V61C1200 74 900 94 620 93Z" fill="url(#hero-soft-edge)" />
      </svg>
    </div>
  );
}

export default function Hero({ data }: { data?: HeroDynamicData }) {
  const root = useRef<HTMLElement>(null);
  const [service, setService] = useState<Service>("rebuild");
  const bgRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  useReveal(root);

  const eyebrow = data?.eyebrow ?? "Land Rover Defender Engine Specialists";
  const title = data?.title ?? "Land Rover Defender Replacement Engines for Sale";
  const intro =
    data?.intro ??
    "Billericay JLR engine specialists. We rebuild, supply and fit, and source engines for every Defender, from the 2.2 Puma to the supercharged V8.";
  const carSrc = data?.carSrc ?? "/images/front.png";
  const carAlt = data?.carAlt ?? "Green Land Rover Defender 90 in an architectural studio";
  const priceNote = data?.priceNote ?? DEFAULT_PRICE_NOTE;
  const disclaimer = data?.disclaimer ?? DEFAULT_DISCLAIMER;
  const rows = data?.rows ?? DEFAULT_ROWS;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (bgRef.current) gsap.fromTo(bgRef.current, { scale: 1.1 }, { scale: 1, duration: 2.4, ease: "power2.out" });

      gsap.from(el.querySelectorAll("[data-word]"), {
        yPercent: 115,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.07,
        delay: 0.15,
      });
      gsap.from(el.querySelectorAll("[data-line]"), {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        ease: "power3.inOut",
        delay: 0.5,
      });

      if (carRef.current) {
        gsap.fromTo(
          carRef.current,
          { x: 140, opacity: 0, scale: 0.94 },
          { x: 0, opacity: 1, scale: 1, duration: 1.5, ease: "power3.out", delay: 0.45 }
        );
      }

      el.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
        const target = Number(n.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          delay: 0.7,
          onUpdate: () => {
            n.textContent = Math.round(o.v).toLocaleString("en-GB");
          },
          onComplete: () => {
            n.textContent = target.toLocaleString("en-GB");
          },
        });
      });
    });

    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (hover: hover)", () => {
      const carX = carRef.current ? gsap.quickTo(carRef.current, "x", { duration: 1, ease: "power3.out" }) : null;
      const carY = carRef.current ? gsap.quickTo(carRef.current, "y", { duration: 1, ease: "power3.out" }) : null;
      const bgX = bgRef.current ? gsap.quickTo(bgRef.current, "x", { duration: 1.4, ease: "power3.out" }) : null;
      const bgY = bgRef.current ? gsap.quickTo(bgRef.current, "y", { duration: 1.4, ease: "power3.out" }) : null;
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        carX?.(nx * -18);
        carY?.(ny * -10);
        bgX?.(nx * 8);
        bgY?.(ny * 5);
      };
      el.addEventListener("mousemove", move);
      return () => el.removeEventListener("mousemove", move);
    });

    return () => mm.revert();
  }, [title]);

  function pick(s: Service) {
    setService(s);
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <section
      ref={root}
      className="relative isolate overflow-x-clip bg-white-arch pb-14 pt-[calc(64px+16px)] sm:pb-14 sm:pt-[calc(76px+24px)] lg:pb-20 lg:pt-[calc(76px+28px)]"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[1060px] [mask-image:linear-gradient(to_bottom,#000_84%,transparent)] sm:h-[1180px] lg:inset-0 lg:h-auto lg:[mask-image:none]"
      >
        <div ref={bgRef} className="absolute -inset-3 will-change-transform">
          <Image
            src="/images/hero-bg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[76%_100%] lg:object-[right_bottom]"
          />
        </div>
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(248,244,241,0.72),rgba(248,244,241,0.08)_58%)] lg:block" />
      </div>
      <HeroSoftDivider />

      <div className={`${WRAP} relative`}>
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-6 xl:gap-10">
          <div className="relative order-1 flex min-w-0 flex-col lg:order-2">
            <div data-reveal className="relative z-10 mx-auto w-full max-w-[540px] lg:ml-auto lg:mr-0">
              <QuoteForm service={service} onServiceChange={setService} />
            </div>

            <div
              ref={carRef}
              className="relative mx-auto -mb-4 mt-0 w-full max-w-[560px] will-change-transform sm:-mb-6 lg:-mb-14 lg:ml-auto lg:mr-0 lg:-mt-1 lg:max-w-[600px]"
            >
              <Image
                src={carSrc}
                alt={carAlt}
                width={CAR_W}
                height={CAR_H}
                priority
                sizes="(min-width: 1024px) 640px, 100vw"
                className="h-auto w-full drop-shadow-[0_18px_22px_rgba(10,20,14,0.18)]"
              />
            </div>
          </div>

          <div className="order-2 min-w-0 lg:order-1">
            <p data-reveal className="eyebrow flex items-center gap-3 !text-[11px] sm:gap-4 sm:!text-[12px]">
              <span data-line aria-hidden className="h-px w-8 shrink-0 bg-racing sm:w-11" />
              {eyebrow}
            </p>

            <h1 className="mt-4 max-w-[600px] font-serif text-[34px] font-medium leading-[1.08] tracking-[-0.015em] text-obsidian min-[375px]:text-[40px] sm:text-[46px] lg:text-[52px] xl:text-[58px] xl:leading-[1.1]">
              {title.split(" ").map((w, i) => (
                <span key={`${w}-${i}`}>
                  <span className="inline-block overflow-hidden pb-[0.14em] align-bottom -mb-[0.14em]">
                    <span data-word className="inline-block">
                      {w}
                    </span>
                  </span>{" "}
                </span>
              ))}
            </h1>
            <span data-line aria-hidden className="mt-1.5 block h-[2px] w-20 bg-racing" />

            <p data-reveal className="mt-3 max-w-[540px] font-sans text-[15px] leading-[1.6] text-graphite sm:text-[16px] xl:text-[17px]">
              {intro}
            </p>

            <ul
              data-reveal
              className="glass-frosted mt-3 max-w-[680px] !rounded-[20px] px-4 py-0 shadow-[0_14px_36px_rgba(10,56,33,0.08)] sm:px-6"
            >
              {rows.map((r) => {
                const IconComp = r.iconType === "wrench" ? Wrench : Cog;
                return (
                  <li
                    key={r.id}
                    className="grid grid-cols-[32px_1px_minmax(0,1fr)] items-center gap-x-3 gap-y-2 border-b border-frost py-2.5 last:border-b-0 min-[375px]:grid-cols-[36px_1px_minmax(0,1fr)] min-[375px]:gap-x-4 sm:grid-cols-[38px_1px_minmax(0,185px)_1px_minmax(0,1fr)] lg:grid-cols-[34px_1px_minmax(0,175px)_1px_minmax(0,1fr)] xl:grid-cols-[40px_1px_minmax(0,210px)_1px_minmax(0,1fr)]"
                  >
                    <IconComp size={32} strokeWidth={1.3} aria-hidden className="text-racing xl:h-[34px] xl:w-[34px]" />
                    <span aria-hidden className="h-12 w-px bg-obsidian/20" />
                    <div className="min-w-0">
                      <p className="font-serif text-[19px] font-medium leading-[1.2] text-obsidian min-[375px]:text-[20px] sm:text-[21px] xl:text-[22px]">
                        {r.label}
                      </p>
                      <p className="whitespace-nowrap font-serif text-[24px] font-medium leading-[1.15] text-racing min-[375px]:text-[27px] sm:text-[28px] lg:text-[26px] xl:text-[32px]">
                        {typeof r.priceNum === "number" ? (
                          <>
                            {r.pricePre ?? "from £"}
                            <span data-count={r.priceNum}>{r.priceNum.toLocaleString("en-GB")}</span>
                            {r.pricePost ?? "."}
                          </>
                        ) : (
                          r.priceText ?? "UK delivery."
                        )}
                      </p>
                    </div>
                    <span aria-hidden className="hidden h-12 w-px bg-obsidian/20 sm:block" />
                    <p className="col-span-3 font-sans text-[14px] leading-[1.6] text-graphite sm:col-span-1">
                      {r.text}
                    </p>
                  </li>
                );
              })}
            </ul>

            <p
              data-reveal
              className="mt-3 max-w-[600px] font-serif text-[18px] italic leading-[1.35] text-obsidian sm:text-[20px]"
            >
              {disclaimer}
            </p>

            <p data-reveal className="note mt-3 max-w-[640px] border-l-2 border-racing pl-4 font-sans text-graphite">
              <strong className="font-medium text-racing">Price note:</strong> {priceNote}
            </p>
          </div>
        </div>

        <ul
          data-reveal
          className="mt-3 grid overflow-hidden rounded-xl bg-heritage text-white shadow-[0_16px_36px_rgba(10,56,33,0.22)] sm:grid-cols-2 xl:grid-cols-4"
        >
          {TRUST.map((t) => (
            <li
              key={t.a}
              className="flex items-center gap-3 border-t border-white/15 px-5 py-3 first:border-t-0 sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(even)]:border-white/15 xl:border-t-0 xl:[&:not(:first-child)]:border-l xl:[&:not(:first-child)]:border-white/15"
            >
              {t.icon ? (
                <t.icon size={32} strokeWidth={1.25} aria-hidden className="shrink-0" />
              ) : (
                <span
                  aria-hidden
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/75 font-serif text-[12px] leading-none"
                >
                  15+
                </span>
              )}
              <p className="font-serif text-[16px] leading-[1.25] xl:text-[15.5px]">
                {t.a}
                <br />
                {t.b}
              </p>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[14px] text-graphite">
          <span className="inline-flex items-center gap-2 font-medium text-racing">
            <span aria-hidden className="inline-block h-4 w-[2px] bg-racing" />
            Choose your service:
          </span>
          {SERVICES.map((s, i) => (
            <span key={s.id} className="contents">
              {i > 0 && <span aria-hidden className="text-obsidian/40">·</span>}
              <button
                type="button"
                onClick={() => pick(s.id)}
                className="underline decoration-obsidian/50 underline-offset-4 transition-colors hover:text-racing hover:decoration-racing"
              >
                {s.id === "engine-only" ? "Engine only (supply)" : s.label}
              </button>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}