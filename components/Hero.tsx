"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Cog, ShieldCheck, Truck, UserCog, Wrench } from "lucide-react";
import QuoteForm from "./QuoteForm";
import { SERVICES, type Service } from "@/lib/catalogue";
import { useReveal } from "@/lib/useReveal";

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

const ROWS = [
  {
    icon: Cog,
    label: "Engine rebuild:",
    value: "from £4,794.",
    text: "Your own engine, rebuilt by dedicated JLR engine technicians. 12-month unlimited-mileage warranty.",
  },
  {
    icon: Wrench,
    label: "Supply & fit:",
    value: "from £5,340.",
    text: "A replacement engine matched to your registration, supplied and fitted at our Billericay workshop.",
  },
  {
    icon: Cog,
    label: "Engine only:",
    value: "UK delivery.",
    text: "Request Current Price & Availability for the engine without fitting.",
  },
] as const;

const TRUST = [
  { icon: ShieldCheck, a: "12-month unlimited-mileage", b: "rebuild and fitted-engine warranty" },
  { icon: null, a: "15+ years' JLR", b: "engine experience" },
  { icon: UserCog, a: "Dedicated JLR", b: "engine technicians" },
  { icon: Truck, a: "UK-wide", b: "collection and delivery" },
] as const;

/**
- Hero artwork size in pixels (public/images/hero-bg.png).
- If you export the image at a different size, change ONLY these two numbers.
- Recommended: 2400 x 1792 (4:3).
 */
const HERO_W = 2400;
const HERO_H = 1792;

/**
- Where the car's tyres end inside hero-bg.png, as a fraction of the image height (0.79 = 79% down).
- The hero is cut just below this point. Gap under the car too big? Lower it. Car cut off? Raise it.
 */
const HERO_CAR_BOTTOM = 0.81;

/**
- Phone / tablet artwork (public/images/phone-hero.png): a tighter crop of the car.
- Recommended: 1200 x 1000 px. If you export a different size, change only these two numbers.
 */
const PHONE_W = 1200;
const PHONE_H = 1000;

/** Page wrapper, shared with Header.tsx: content capped at 1380px (1500px incl. 60px margins) so big screens keep generous side space. */
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

/**
- Curved section divider (handover section 05): shallow overlapping layers with one thin
- British Racing Green edge. The front layer's colours match the top of the next section's artwork
- (top-border.png) so the join is seamless.
 */
function HeroDivider() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px z-0 h-[44px] sm:h-[64px] lg:h-[92px]">
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="h-full w-full" fill="none">
        <defs>
          {/* desktop: matches the full-width top artwork */}
          <linearGradient id="hd-front-lg" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#E8EAE9" />
            <stop offset="0.2" stopColor="#E2E2E2" />
            <stop offset="0.4" stopColor="#EEF0EF" />
            <stop offset="0.6" stopColor="#FDFDFD" />
            <stop offset="0.93" stopColor="#FFFFFF" />
            <stop offset="0.945" stopColor="#A7CFB4" />
            <stop offset="0.975" stopColor="#005627" />
          </linearGradient>
          {/* mobile / tablet: the artwork is zoomed to its right side */}
          <linearGradient id="hd-front-sm" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#F4F4F3" />
            <stop offset="0.8" stopColor="#FFFFFF" />
            <stop offset="0.88" stopColor="#A7CFB4" />
            <stop offset="0.93" stopColor="#005627" />
          </linearGradient>
          <linearGradient id="hd-green" x1="520" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#0A3821" stopOpacity="0" />
            <stop offset="0.4" stopColor="#0A3821" stopOpacity="0.55" />
            <stop offset="1" stopColor="#0A3821" />
          </linearGradient>
        </defs>
        <path d="M0 62C260 18 560 90 860 52S1290 8 1440 22V110H0Z" fill="#E9E4E1" fillOpacity="0.85" />
        <path d="M0 80C300 40 620 98 920 66S1300 28 1440 40V110H0Z" fill="#F4F0EB" />
        <path className="lg:hidden" d="M0 94C340 66 700 108 1000 84S1330 54 1440 60V110H0Z" fill="url(#hd-front-sm)" />
        <path className="hidden lg:block" d="M0 94C340 66 700 108 1000 84S1330 54 1440 60V110H0Z" fill="url(#hd-front-lg)" />
        <path d="M520 102C740 106 960 92 1140 76S1360 56 1440 52" stroke="url(#hd-green)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [service, setService] = useState<Service>("rebuild");
  useReveal(root);

  /** Choose-your-service links: preselect the enquiry type and jump to the quote module. */
  function pick(s: Service) {
    setService(s);
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <section
      ref={root}
      style={{ "--hero-ratio": HERO_H / HERO_W, "--hero-car": HERO_CAR_BOTTOM } as React.CSSProperties}
      className="relative isolate overflow-x-clip bg-white pb-14 pt-8 sm:pb-14 sm:pt-10 lg:pb-[60px] lg:pt-11 min-[1360px]:flex min-[1360px]:min-h-[calc(var(--hero-ratio)*min(100vw,1600px)*var(--hero-car)+217px)] min-[1360px]:flex-col min-[1360px]:overflow-clip"
    >
      {/* Hero artwork (desktop): the studio and the Defender are one image (hero-bg.png) */}
      <div aria-hidden style={{ aspectRatio: `${HERO_W} / ${HERO_H}` }} className="absolute right-0 top-0 -z-10 hidden w-full max-w-[1600px] min-[1360px]:block">
        <Image
          src="/images/main.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1600px) 1600px, 100vw"
          className="object-cover object-[right_bottom]"
        />
      </div>
      <HeroDivider />

      <div className={`${WRAP} relative z-10 min-[1360px]:flex min-[1360px]:flex-1 min-[1360px]:flex-col`}>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-6 xl:gap-10">
          {/* LEFT: editorial column */}
          <div className="min-w-0">
            <p data-reveal className="eyebrow flex items-center gap-3 !text-[11px] sm:gap-4 sm:!text-[12px]">
              <span aria-hidden className="h-px w-8 shrink-0 bg-racing sm:w-11" />
              Land Rover Defender Engine Specialists
            </p>

            {/* H1: 58px / 500 / 1.10 at desktop, scales down on smaller screens */}
            <h1
              data-reveal
              className="mt-5 max-w-[600px] font-serif text-[36px] font-medium leading-[1.08] tracking-[-0.015em] text-obsidian sm:text-[46px] lg:text-[52px] xl:text-[58px] xl:leading-[1.1]"
            >
              Land Rover Defender Replacement Engines for Sale
            </h1>
            <span data-reveal aria-hidden className="mt-5 block h-[2px] w-20 bg-racing" />

            {/* Intro: 17px / 400 / 1.6 */}
            <p data-reveal className="mt-5 max-w-[540px] font-sans text-[16px] leading-[1.6] text-graphite xl:text-[17px]">
              Billericay JLR engine specialists. We rebuild, supply and fit, and source engines for
              every Defender, from the 2.2 Puma to the supercharged V8.
            </p>

            {/* phones & tablets: its own artwork (phone-hero.png) right after description */}
            <div data-reveal className="mx-auto mt-6 w-full max-w-[560px] overflow-hidden rounded-2xl shadow-[0_10px_30px_rgba(10,56,33,0.12)] min-[1360px]:hidden lg:mx-0 lg:max-w-[540px]">
              <Image
                src="/images/sec-four-car.png"
                alt="Dark green Land Rover Defender 110 in an architectural studio"
                width={PHONE_W}
                height={PHONE_H}
                priority
                sizes="(min-width: 1024px) 540px, (min-width: 640px) 560px, 100vw"
                className="h-auto w-full"
              />
            </div>

            {/* Service and price rows */}
            <ul className="mt-7 max-w-[680px]">
              {ROWS.map((r) => (
                <li
                  key={r.label}
                  data-reveal
                  className="grid grid-cols-[36px_1px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 border-b border-frost py-4 first:pt-0 last:border-b-0 sm:grid-cols-[40px_1px_minmax(0,215px)_1px_minmax(0,1fr)] sm:gap-x-4"
                >
                  <r.icon size={34} strokeWidth={1.3} aria-hidden className="text-racing" />
                  <span aria-hidden className="h-12 w-px bg-obsidian/20" />
                  <div className="min-w-0">
                    <p className="font-serif text-[20px] font-medium leading-[1.2] text-obsidian sm:text-[22px]">{r.label}</p>
                    {/* Pricing figures: 32px / 500 / 1.15 */}
                    <p className="whitespace-nowrap font-serif text-[27px] font-medium leading-[1.15] text-racing sm:text-[30px] xl:text-[32px]">
                      {r.value}
                    </p>
                  </div>
                  <span aria-hidden className="hidden h-12 w-px bg-obsidian/20 sm:block" />
                  {/* Card description: 14px / 400 */}
                  <p className="col-span-3 font-sans text-[14px] leading-[1.5] text-graphite sm:col-span-1">{r.text}</p>
                </li>
              ))}
            </ul>

            <p data-reveal className="mt-5 max-w-[600px] font-serif text-[17px] italic leading-[1.35] text-obsidian sm:text-[18px]">
              Prices are starting prices and vary with the engine; your exact price is confirmed from
              your registration.
            </p>

            {/* Notes and disclaimers: 13px / 400 / 1.5 */}
            <p data-reveal className="note mt-4 max-w-[640px] border-l-2 border-racing pl-4 font-sans text-graphite">
              <strong className="font-medium text-racing">Price note:</strong> {PRICE_NOTE}
            </p>
          </div>

          {/* RIGHT: quote module (on desktop the Defender is part of the background artwork) */}
          <div className="relative flex min-w-0 flex-col">
            <div data-reveal className="relative z-10 w-full lg:ml-auto lg:max-w-[540px]">
              <QuoteForm service={service} onServiceChange={setService} />
            </div>
          </div>
        </div>

        {/* Full-width trust strip */}
        <ul data-reveal className="mt-7 grid overflow-hidden rounded-xl bg-heritage text-white min-[1360px]:mt-auto sm:grid-cols-2 xl:grid-cols-4">
          {TRUST.map((t) => (
            <li
              key={t.a}
              className="flex items-center gap-3 border-t border-white/15 px-5 py-4 first:border-t-0 sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(even)]:border-white/15 xl:border-t-0 xl:[&:not(:first-child)]:border-l xl:[&:not(:first-child)]:border-white/15"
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

        {/* Choose your service: preselects the quote module */}
        <div data-reveal className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[14px] text-graphite">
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