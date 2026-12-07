"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { MODELS_NAV, type BrandGroup, type ModelNavItem } from "@/lib/models-nav";

const NAV = [
  { label: "Models", href: "/models", menu: "models" as const },
  { label: "Engines", href: "#engines", menu: "engines" as const },
  { label: "Problems & Symptoms", href: "#problems" },
  { label: "Guides", href: "#guides" },
  { label: "Research & Compare", href: "#research" },
  { label: "Data & Tools", href: "#tools" },
];

/** Same wrapper as Hero.tsx so the logo and hero edges line up. */
const WRAP = "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3.5 xl:gap-4" aria-label="JLR Engine Specialists home">
      <span className="font-serif text-[34px] font-medium leading-none tracking-[-0.03em] text-racing min-[375px]:text-[40px] sm:text-[46px] xl:text-[52px]">
        JLR
      </span>
      <span className="h-7 w-px bg-obsidian/35 min-[375px]:h-8 sm:h-10" aria-hidden />
      <span className="font-sans text-[10px] font-medium leading-[1.25] tracking-[0.2em] text-obsidian min-[375px]:text-[11px] min-[375px]:tracking-[0.24em] sm:text-[12.5px] xl:text-[14px] xl:tracking-[0.26em]">
        ENGINE<br />SPECIALISTS
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Desktop mega-menu state
  const [modelsOpen, setModelsOpen] = useState(false);
  const [activeBrand, setActiveBrand] = useState<BrandGroup>(MODELS_NAV[1]); // Range Rover
  const [activeModel, setActiveModel] = useState<ModelNavItem>(MODELS_NAV[1].models[3]); // Velar

  // Mobile accordion state
  const [mobileModelsOpen, setMobileModelsOpen] = useState(false);
  const [mobileBrand, setMobileBrand] = useState<string | null>("Range Rover");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setModelsOpen(false);
    setOpen(false);
  }, [pathname]);

  function handleSelectBrand(group: BrandGroup) {
    setActiveBrand(group);
    setActiveModel(group.models[0]);
  }

  return (
    <header
      onMouseLeave={() => setModelsOpen(false)}
      className={`sticky top-0 z-40 -mb-[65px] border-b border-hairline bg-header-white/98 backdrop-blur-xs transition-[box-shadow,border-color,background-color] duration-300 sm:-mb-[77px] ${
        scrolled || open || modelsOpen
          ? "border-[#D8E0DA] bg-header-white shadow-[0_10px_28px_rgba(10,56,33,0.11),0_2px_6px_rgba(17,25,21,0.05)]"
          : "shadow-[0_8px_24px_rgba(10,56,33,0.08),0_2px_6px_rgba(17,25,21,0.04)]"
      }`}
    >
      <div className={`${WRAP} flex h-[64px] items-center justify-between gap-3 sm:h-[76px] lg:gap-4 xl:gap-8`}>
        <Logo />

        {/* Desktop Nav */}
        <nav aria-label="Main" className="hidden items-center gap-3.5 lg:flex xl:gap-6 2xl:gap-8">
          {NAV.map((n) => {
            const isModels = n.menu === "models";
            return (
              <div
                key={n.label}
                onMouseEnter={() => setModelsOpen(isModels)}
                className="relative flex h-[76px] items-center"
              >
                <Link
                  href={n.href}
                  onClick={() => setModelsOpen(false)}
                  aria-expanded={isModels ? modelsOpen : undefined}
                  className={`inline-flex items-center gap-1 whitespace-nowrap font-sans text-[13.5px] font-medium leading-[1.4] transition-colors xl:text-[14px] ${
                    isModels && modelsOpen ? "text-racing" : "text-obsidian hover:text-racing"
                  }`}
                >
                  {n.label}
                  {n.menu && (
                    <ChevronDown
                      size={14}
                      aria-hidden
                      className={`transition-transform duration-200 ${
                        isModels && modelsOpen ? "rotate-180 text-racing" : ""
                      }`}
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#quote"
            className="btn-cta !min-h-[44px] shrink-0 whitespace-nowrap !px-3.5 !text-[14px] max-sm:hidden lg:!min-h-[48px] xl:!px-5 xl:!text-[15px]"
          >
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

      {/* Desktop 3-Column Models Mega-Menu (floating overlay) */}
      {modelsOpen && (
        <div
          onMouseEnter={() => setModelsOpen(true)}
          onMouseLeave={() => setModelsOpen(false)}
          className="fixed inset-x-0 top-[64px] z-40 hidden border-t border-hairline bg-header-white shadow-[0_24px_48px_rgba(10,56,33,0.14)] sm:top-[76px] lg:block"
        >
          <div className={`${WRAP} py-5`}>
            <div className="grid grid-cols-[220px_250px_1fr] overflow-hidden rounded-2xl border border-[#D8E0DA] bg-white">
              {/* Column 1: Brand Marque */}
              <div className="flex flex-col justify-between border-r border-hairline bg-[#F8FAF8] p-3.5">
                <div>
                  <p className="px-3 pb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian/50">
                    Select Brand
                  </p>
                  <ul className="space-y-1">
                    {MODELS_NAV.map((group) => {
                      const active = activeBrand.brand === group.brand;
                      return (
                        <li key={group.brand}>
                          <button
                            type="button"
                            onMouseEnter={() => handleSelectBrand(group)}
                            onClick={() => handleSelectBrand(group)}
                            className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left font-sans text-[14px] font-medium transition-colors ${
                              active
                                ? "bg-racing text-white"
                                : "text-obsidian hover:bg-racing/8 hover:text-racing"
                            }`}
                          >
                            <span>{group.brand}</span>
                            <ChevronRight size={15} className={active ? "opacity-90" : "opacity-40"} />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <Link
                  href="/models"
                  onClick={() => setModelsOpen(false)}
                  className="mt-4 flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2.5 font-sans text-[13px] font-medium text-racing transition-colors hover:border-racing hover:bg-racing/5"
                >
                  <span>All 17 Models</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Column 2: Models under selected Brand */}
              <div className="border-r border-hairline p-3.5">
                <p className="px-3 pb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian/50">
                  {activeBrand.brand} ({activeBrand.models.length})
                </p>
                <ul className="space-y-0.5">
                  {activeBrand.models.map((m) => {
                    const active = activeModel.slug === m.slug;
                    return (
                      <li key={m.slug}>
                        <Link
                          href={`/models/${m.slug}`}
                          onMouseEnter={() => setActiveModel(m)}
                          onClick={() => setModelsOpen(false)}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 font-sans text-[14px] font-medium transition-colors ${
                            active
                              ? "bg-racing/10 text-racing"
                              : "text-obsidian hover:bg-[#F8FAF8] hover:text-racing"
                          }`}
                        >
                          <span>{m.name}</span>
                          <ChevronRight size={14} className={active ? "text-racing" : "opacity-35"} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Column 3: Overview, Variants & Generations */}
              <div className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                    <div>
                      <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-racing">
                        {activeBrand.brand}
                      </span>
                      <h3 className="mt-0.5 font-serif text-[26px] font-medium leading-tight text-obsidian">
                        {activeModel.name} Overview
                      </h3>
                    </div>
                    <Link
                      href={`/models/${activeModel.slug}`}
                      onClick={() => setModelsOpen(false)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-racing px-4 py-2 font-sans text-[13px] font-medium text-white transition-opacity hover:opacity-90"
                    >
                      View Model <ArrowRight size={14} />
                    </Link>
                  </div>

                  {/* Variants */}
                  <div className="mt-4">
                    <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-obsidian/65">
                      Variants ({activeModel.variants.length})
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {activeModel.variants.map((variant) => (
                        <Link
                          key={variant}
                          href={`/models/${activeModel.slug}#variants`}
                          onClick={() => setModelsOpen(false)}
                          className="rounded-full border border-hairline bg-[#F8FAF8] px-3 py-1 font-sans text-[12.5px] font-medium text-obsidian transition-colors hover:border-racing hover:bg-racing/8 hover:text-racing"
                        >
                          {variant}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Generations */}
                  <div className="mt-5">
                    <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-obsidian/65">
                      Generations ({activeModel.generations.length})
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-3">
                      {activeModel.generations.map((gen) => (
                        <li key={gen}>
                          <Link
                            href={`/models/${activeModel.slug}#generations`}
                            onClick={() => setModelsOpen(false)}
                            className="inline-flex items-center gap-2 rounded-lg border border-hairline px-3 py-1.5 font-sans text-[13px] font-medium text-racing transition-colors hover:border-racing hover:bg-racing/5"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-racing" />
                            {gen}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-hairline bg-header-white shadow-[0_12px_24px_rgba(10,56,33,0.1)] sm:max-h-[calc(100dvh-76px)] lg:hidden"
        >
          <ul className={`${WRAP} flex flex-col py-3`}>
            {NAV.map((n) => {
              if (n.menu === "models") {
                return (
                  <li key={n.label} className="border-b border-hairline">
                    <div className="flex min-h-12 items-center justify-between">
                      <Link
                        href="/models"
                        onClick={() => setOpen(false)}
                        className="font-sans text-[16px] font-medium text-obsidian"
                      >
                        Models
                      </Link>
                      <button
                        type="button"
                        aria-label="Expand models"
                        aria-expanded={mobileModelsOpen}
                        onClick={() => setMobileModelsOpen((v) => !v)}
                        className="grid h-10 w-10 place-items-center text-obsidian"
                      >
                        <ChevronDown
                          size={18}
                          className={`transition-transform ${mobileModelsOpen ? "rotate-180 text-racing" : ""}`}
                        />
                      </button>
                    </div>

                    {mobileModelsOpen && (
                      <div className="mb-3 space-y-2 rounded-xl border border-hairline bg-[#F8FAF8] p-2.5">
                        {MODELS_NAV.map((group) => {
                          const isExpanded = mobileBrand === group.brand;
                          return (
                            <div key={group.brand} className="rounded-lg bg-white px-3 py-1.5">
                              <button
                                type="button"
                                onClick={() => setMobileBrand(isExpanded ? null : group.brand)}
                                className="flex w-full items-center justify-between py-2 font-sans text-[14px] font-semibold text-racing"
                              >
                                <span>{group.brand}</span>
                                <ChevronDown
                                  size={15}
                                  className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                                />
                              </button>

                              {isExpanded && (
                                <ul className="space-y-1 border-t border-hairline pb-2 pt-1.5">
                                  {group.models.map((m) => (
                                    <li key={m.slug}>
                                      <Link
                                        href={`/models/${m.slug}`}
                                        onClick={() => setOpen(false)}
                                        className="flex items-center justify-between rounded-md px-2 py-1.5 font-sans text-[14px] text-obsidian hover:bg-racing/5 hover:text-racing"
                                      >
                                        <span>{m.name}</span>
                                        <span className="text-[11px] text-obsidian/50">
                                          {m.variants.length} variants
                                        </span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={n.label} className="border-b border-hairline last:border-0">
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center justify-between font-sans text-[16px] font-medium text-obsidian"
                  >
                    {n.label}
                    {n.menu && <ChevronDown size={16} aria-hidden />}
                  </Link>
                </li>
              );
            })}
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