"use client";

import { useRef } from "react";
import Image from "next/image";
import { AlertTriangle, FileText, Layers, Scale, Settings, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import { useScrollReveal } from "@/lib/useScrollReveal";

/** Same wrapper as the other sections. */
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";
const HEX = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)";
const BG_W = 1264;
const BG_H = 848;

const SCOPE: { icon: LucideIcon; label: string; text: string }[] = [
  { icon: ShieldCheck, label: "Covered", text: "Rebuild of your original engine, including removal and refitting for the specified application." },
  { icon: Layers, label: "Priced separately", text: "Replacement crankshaft, turbo(s) and any other badly damaged component." },
  { icon: Truck, label: "Also quoted separately", text: "Vehicle collection and return, and recovery from Europe." },
  { icon: ShieldCheck, label: "Warranty", text: "12 months, unlimited mileage, subject to terms." },
  { icon: AlertTriangle, label: "Honest limits", text: "We can’t promise every engine can be recovered, and we don’t promise every rebuild uses identical parts." },
];

const SUPPLY: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Settings, title: "Included", text: "The correct engine matched to your registration, supplied and fitted at our workshop." },
  { icon: ShieldCheck, title: "Warranty", text: "12 months unlimited mileage, subject to written terms and the first service." },
  { icon: FileText, title: "Paperwork", text: "The V5C must be updated with the new engine number (a receipt is needed). The VIN does not change." },
  { icon: Scale, title: "Risk to weigh", text: "A donor engine has a history you can’t see, and variants differ in outputs, turbos and ancillaries." },
];

const PRICE_NOTE =
  "All advertised starting prices include VAT. The final written quotation confirms the agreed scope, with any additional repairs authorised separately before work begins. Recovery and return transport are quoted separately where required.";

const H2 = "font-serif text-[clamp(30px,3.06vw,44px)] font-medium leading-[1.15] text-obsidian";

/** Hexagon badge. "green" = layered glass-metal badge with a soft glow; "light" = white badge. */
function Hex({ icon: Icon, tone }: { icon: LucideIcon; tone: "green" | "light" }) {
  const size = "h-[52px] w-[52px] xl:h-[clamp(46px,4vw,60px)] xl:w-[clamp(46px,4vw,60px)]";
  const icon = "h-[22px] w-[22px] xl:h-[clamp(20px,1.8vw,26px)] xl:w-[clamp(20px,1.8vw,26px)]";
  if (tone === "light") {
    return (
      <span aria-hidden className={`grid shrink-0 place-items-center bg-white text-racing shadow-[0_8px_20px_rgba(10,56,33,0.12)] ${size}`} style={{ clipPath: HEX }}>
        <Icon strokeWidth={1.5} className={icon} />
      </span>
    );
  }
  return (
    <span aria-hidden className="shrink-0 drop-shadow-[0_6px_10px_rgba(10,56,33,0.28)] transition-transform duration-300 group-hover:scale-105">
      {/* outer ring: light-to-dark green */}
      <span className={`grid place-items-center bg-[linear-gradient(145deg,#7FD1A4,#1E6F4C_45%,#06231A)] p-[2px] ${size}`} style={{ clipPath: HEX }}>
        {/* inner badge with a soft highlight */}
        <span
          className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,#2F8F63,#14573A_55%,#0A3821)] text-white"
          style={{ clipPath: HEX }}
        >
          <Icon strokeWidth={1.6} className={icon} />
        </span>
      </span>
    </span>
  );
}

const HeadA = () => (
  <div data-reveal>
    <h2 className={`${H2} xl:text-[clamp(28px,2.55vw,40px)]`}>
      Land Rover Defender Engine Rebuild Cost
      <span className="mt-1 block text-[clamp(24px,2.1vw,30px)] italic leading-[1.2] text-racing xl:text-[clamp(18px,1.85vw,27px)]">What the Starting Price Covers</span>
    </h2>
    <span aria-hidden className="mt-4 block h-[3px] w-[60px] bg-racing" />
  </div>
);

const HeadB = () => (
  <div data-reveal>
    <h2 className={H2}>
      Land Rover Defender Replacement Engine
      <span className="mt-1 block italic text-racing">Supply &amp; Fit Cost</span>
    </h2>
    <span aria-hidden className="mt-4 block h-[3px] w-[60px] bg-racing" />
  </div>
);

const Ledger = () => (
  <ul data-reveal className="flex flex-col gap-2.5 xl:gap-[clamp(6px,0.7vw,10px)]">
    {SCOPE.map((r, i) => (
      <li
        key={r.label}
        className="group relative flex items-center gap-4 overflow-hidden rounded-[20px] border border-white bg-[linear-gradient(100deg,rgba(255,255,255,0.97),rgba(255,255,255,0.78)_60%,rgba(240,246,242,0.7))] py-3 pl-5 pr-4 shadow-[0_10px_28px_rgba(10,56,33,0.08),inset_0_1px_0_#fff] ring-1 ring-racing/10 backdrop-blur-md transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(10,56,33,0.14),inset_0_1px_0_#fff] sm:pr-6 xl:gap-[clamp(10px,1.2vw,18px)] xl:py-[clamp(6px,0.7vw,10px)]"
      >
        {/* green accent edge */}
        <span aria-hidden className="absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-[#3FA877] to-racing" />
        {/* soft green glow in the corner */}
        <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#1E6F4C]/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
        <Hex icon={r.icon} tone="green" />
        <div className="relative flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
          <p className="shrink-0 font-serif text-[21px] font-medium leading-[1.15] text-racing sm:w-[10rem] xl:w-[clamp(7.5rem,11vw,11rem)] xl:text-[clamp(17px,1.55vw,22px)]">{r.label}</p>
          <span aria-hidden className="hidden h-9 w-px shrink-0 bg-gradient-to-b from-transparent via-racing/30 to-transparent sm:block" />
          <p className="font-sans text-[14px] leading-[1.55] text-graphite xl:text-[clamp(12px,0.97vw,14px)]">{r.text}</p>
        </div>
        <span aria-hidden className="relative hidden font-serif text-[22px] italic leading-none text-racing/25 sm:block xl:text-[clamp(18px,1.7vw,26px)]">0{i + 1}</span>
      </li>
    ))}
  </ul>
);

const Price = () => (
  <div data-reveal className="text-center xl:text-left">
    <p
      className="inline-flex bg-[linear-gradient(90deg,#1E6F4C,#0A3821)] px-8 py-1.5 font-serif text-[clamp(20px,1.67vw,24px)] font-medium italic text-white"
      style={{ clipPath: "polygon(16px 0,100% 0,calc(100% - 16px) 100%,0 100%)" }}
    >
      Price:
    </p>
    <p
      className="mt-1.5 block bg-[linear-gradient(90deg,#174F31,#0A3821)] px-6 py-3 text-center font-serif text-[clamp(24px,2.22vw,32px)] font-medium leading-[1.15] text-white shadow-[0_14px_30px_rgba(10,56,33,0.25)] xl:max-w-[26rem]"
      style={{ clipPath: "polygon(20px 0,100% 0,calc(100% - 20px) 100%,0 100%)" }}
    >
      £5,340 – £9,300
    </p>
    <p className="mt-2 text-center font-sans text-[13px] leading-[1.5] text-graphite xl:max-w-[26rem]">(depending on the engine)</p>
  </div>
);

const Info = () => (
  <ul data-reveal className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-y-0">
    {SUPPLY.map((s, i) => (
      <li key={s.title} className={`flex flex-col items-center px-4 text-center xl:px-6 ${i > 0 ? "xl:border-l xl:border-black/15" : ""}`}>
        <Hex icon={s.icon} tone="light" />
        <h3 className="mt-3 font-serif text-[24px] font-medium leading-[1.25] text-racing">{s.title}</h3>
        <p className="mt-2 max-w-[300px] font-sans text-[14px] leading-[1.6] text-graphite">{s.text}</p>
      </li>
    ))}
  </ul>
);

const Note = () => (
  <div data-reveal className="glass-soft flex flex-col gap-4 !rounded-[18px] px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
    <span
      className="inline-flex shrink-0 items-center self-start bg-[linear-gradient(90deg,#1E6F4C,#0A3821)] px-9 py-3 font-serif text-[clamp(20px,1.67vw,24px)] font-medium italic text-white"
      style={{ clipPath: "polygon(16px 0,100% 0,calc(100% - 16px) 100%,0 100%)" }}
    >
      Price note:
    </span>
    <p className="font-sans text-[13px] leading-[1.5] text-graphite sm:text-[14px]">{PRICE_NOTE}</p>
  </div>
);

export default function RebuildScope() {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root);

  return (
    <section id="rebuild-scope" ref={root} className="relative isolate overflow-x-clip bg-white">
      {/* ===== DESKTOP (1280px+): your artwork is the background, text sits in its empty areas ===== */}
      <div className="relative mx-auto hidden w-full max-w-[1600px] xl:block" style={{ aspectRatio: `${BG_W} / ${BG_H}` }}>
        {/* artwork fades softly into the white page on every side (no grey strips or hard edges) */}
        <div aria-hidden className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_right,transparent,#000_7%,#000_96%,transparent)]">
          <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_7%,#000_90%,transparent)]">
            <Image src="/images/sec-four.png" alt="" fill priority sizes="(min-width: 1600px) 1600px, 100vw" className="object-cover brightness-[1.03] saturate-[0.95]" />
          </div>
        </div>

        {/* A: heading above the engine, ledger on the right */}
        <div className="absolute left-[3.5%] top-[3.5%] w-[25%]"><HeadA /></div>
        <div className="absolute right-[3%] top-[4.5%] w-[47%]"><Ledger /></div>

        {/* B: heading + price on the left of the Defender */}
        <div className="absolute bottom-[4%] left-[4.5%] w-[34%] min-w-[400px]">
          <HeadB />
          <div className="mt-4"><Price /></div>
        </div>
      </div>

      <div className={`${WRAP} hidden pb-16 pt-2 xl:block`}>
        <Info />
        <div className="mt-10"><Note /></div>
      </div>

      {/* ===== PHONE / TABLET (below 1280px): stacked, using crops of the same artwork ===== */}
      <div className={`${WRAP} py-12 sm:py-16 xl:hidden`}>
        <HeadA />
        <div data-reveal className="mx-auto mt-6 max-w-[520px] overflow-hidden rounded-[24px] shadow-[0_14px_40px_rgba(20,24,28,0.10)]">
          <Image src="/images/sec-four-engine.png" alt="Land Rover Defender engine" width={420} height={375} sizes="(min-width: 640px) 520px, 100vw" className="h-auto w-full" />
        </div>
        <div className="mt-6"><Ledger /></div>

        <div className="my-10 h-px bg-gradient-to-r from-transparent via-black/20 to-transparent" />

        <HeadB />
        <div data-reveal className="mx-auto mt-6 max-w-[620px] overflow-hidden rounded-[24px] shadow-[0_14px_40px_rgba(20,24,28,0.10)]">
          <Image src="/images/hero-phon.png" alt="Land Rover Defender" width={704} height={488} sizes="(min-width: 640px) 620px, 100vw" className="h-auto w-full" />
        </div>
        <div className="mt-6"><Price /></div>
        <div className="mt-10"><Info /></div>
        <div className="mt-10"><Note /></div>
      </div>
    </section>
  );
}