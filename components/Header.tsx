"use client";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

const NAV = [
  { label: "Engines", href: "#engines", menu: true },
  { label: "Models", href: "#models", menu: true },
  { label: "Services", href: "#services", menu: true },
  { label: "About Us", href: "#about" },
  { label: "Warranty", href: "#warranty" },
  { label: "Contact", href: "#contact" },
];

/** Same wrapper as Hero.tsx so the logo and hero edges line up. */
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

export function Logo() {
  return (
    <a href="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3.5 xl:gap-4" aria-label="JLR Engine Specialists home">
      <span className="font-serif text-[34px] font-medium leading-none tracking-[-0.03em] text-racing min-[375px]:text-[40px] sm:text-[46px] xl:text-[52px]">
        JLR
      </span>
      <span className="h-7 w-px bg-obsidian/35 min-[375px]:h-8 sm:h-10" aria-hidden />
      <span className="font-sans text-[10px] font-medium leading-[1.25] tracking-[0.2em] text-obsidian min-[375px]:text-[11px] min-[375px]:tracking-[0.24em] sm:text-[12.5px] xl:text-[14px] xl:tracking-[0.26em]">
        ENGINE<br />SPECIALISTS
      </span>
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 -mb-[65px] border-b border-hairline bg-header-white/98 backdrop-blur-xs transition-[box-shadow,border-color,background-color] duration-300 sm:-mb-[77px] ${
        scrolled || open
          ? "border-[#D8E0DA] bg-header-white shadow-[0_10px_28px_rgba(10,56,33,0.11),0_2px_6px_rgba(17,25,21,0.05)]"
          : "shadow-[0_8px_24px_rgba(10,56,33,0.08),0_2px_6px_rgba(17,25,21,0.04)]"
      }`}
    >
      <div className={`${WRAP} flex h-[64px] items-center justify-between gap-3 sm:h-[76px] lg:gap-4 xl:gap-8`}>
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-3.5 lg:flex xl:gap-7 2xl:gap-9">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="inline-flex items-center gap-1 whitespace-nowrap font-sans text-[13.5px] font-medium leading-[1.4] text-obsidian transition-colors hover:text-racing xl:text-[14px]"
            >
              {n.label}
              {n.menu && <ChevronDown size={14} aria-hidden />}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#quote" className="btn-cta !min-h-[44px] shrink-0 whitespace-nowrap !px-3.5 !text-[14px] max-sm:hidden lg:!min-h-[48px] xl:!px-5 xl:!text-[15px]">
            Request a Quote <ArrowRight size={16} aria-hidden />
          </a>
          <button
            className="grid h-11 w-11 place-items-center rounded-lg border border-hairline bg-white/70 text-obsidian transition-colors hover:bg-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-hairline bg-header-white shadow-[0_12px_24px_rgba(10,56,33,0.1)] sm:max-h-[calc(100dvh-76px)] lg:hidden">
          <ul className={`${WRAP} flex flex-col py-3`}>
            {NAV.map((n) => (
              <li key={n.label} className="border-b border-hairline last:border-0">
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center justify-between font-sans text-[16px] font-medium text-obsidian"
                >
                  {n.label}
                  {n.menu && <ChevronDown size={16} aria-hidden />}
                </a>
              </li>
            ))}
            <li className="pt-3 sm:hidden">
              <a href="#quote" onClick={() => setOpen(false)} className="btn-cta w-full">
                Request a Quote <ArrowRight size={16} aria-hidden />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}