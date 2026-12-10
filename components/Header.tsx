"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

import {
  MODELS_NAV,
  type BrandGroup,
  type ModelNavItem,
} from "@/lib/models-nav";
import { ENGINES_NAV } from "@/lib/engines-nav";
import { VARIANTS_NAV } from "@/lib/variants-nav";
import { CITIES_NAV } from "@/lib/cities-nav";
import { SERVICES_NAV } from "@/lib/services-nav";
import { LEGAL_NAV } from "@/lib/legal-nav";

// Folders 02–07 (excludes 01-homepage)
const NAV = [
  { label: "Engines", href: "/engines", menu: "engines" as const },
  { label: "Models", href: "/models", menu: "models" as const },
  { label: "Variants", href: "/variants", menu: "variants" as const },
  { label: "Cities", href: "/cities", menu: "cities" as const },
  { label: "Services", href: "/services", menu: "services" as const },
  { label: "Legal Policies", href: "/legal", menu: "legal" as const },
];

type MenuKey = "engines" | "models" | "variants" | "cities" | "services" | "legal" | null;

const WRAP =
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2.5 sm:gap-3.5 xl:gap-4"
      aria-label="JLR Engine Specialists home"
    >
      <span className="font-serif text-[34px] font-medium leading-none tracking-[-0.03em] text-racing min-[375px]:text-[40px] sm:text-[46px] xl:text-[52px]">
        JLR
      </span>

      <span className="h-7 w-px bg-obsidian/35 min-[375px]:h-8 sm:h-10" />

      <span className="font-sans text-[10px] font-medium leading-[1.25] tracking-[0.2em] text-obsidian min-[375px]:text-[11px] min-[375px]:tracking-[0.24em] sm:text-[12.5px] xl:text-[14px] xl:tracking-[0.26em]">
        ENGINE
        <br />
        SPECIALISTS
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);

  const [activeBrand, setActiveBrand] = useState<BrandGroup>(MODELS_NAV[1]);
  const [activeModel, setActiveModel] = useState<ModelNavItem>(MODELS_NAV[1].models[3]);

  const [mobileMenu, setMobileMenu] = useState<MenuKey>(null);
  const [mobileBrand, setMobileBrand] = useState<string | null>("Range Rover");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setOpen(false);
    setMobileMenu(null);
  }, [pathname]);

  function closeDesktopMenus() {
    setActiveMenu(null);
  }

  function handleSelectBrand(group: BrandGroup) {
    setActiveBrand(group);
    setActiveModel(group.models[0]);
  }

  return (
    <header
      onMouseLeave={closeDesktopMenus}
      className={`sticky top-0 z-40 -mb-[65px] border-b border-hairline bg-header-white/98 backdrop-blur-xs transition-[box-shadow,border-color,background-color] duration-300 sm:-mb-[77px] ${
        scrolled || open || activeMenu !== null
          ? "border-[#D8E0DA] bg-header-white shadow-[0_10px_28px_rgba(10,56,33,0.11),0_2px_6px_rgba(17,25,21,0.05)]"
          : "shadow-[0_8px_24px_rgba(10,56,33,0.08),0_2px_6px_rgba(17,25,21,0.04)]"
      }`}
    >
      <div
        className={`${WRAP} flex h-[64px] items-center justify-between gap-3 sm:h-[76px] lg:gap-4 xl:gap-6`}
      >
        <Logo />

        {/* Desktop Navigation (02–07) */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-4 lg:flex xl:gap-7 2xl:gap-8"
        >
          {NAV.map((n) => {
            const isActive = activeMenu === n.menu;

            return (
              <div
                key={n.label}
                onMouseEnter={() => setActiveMenu(n.menu)}
                className="relative flex h-[76px] items-center"
              >
                <Link
                  href={n.href}
                  onClick={closeDesktopMenus}
                  aria-expanded={isActive}
                  className={`inline-flex items-center gap-1 whitespace-nowrap font-sans text-[13.5px] font-medium leading-[1.4] transition-colors xl:text-[14.5px] ${
                    isActive ? "text-racing" : "text-obsidian hover:text-racing"
                  }`}
                >
                  {n.label}
                  <ChevronDown
                    size={14}
                    aria-hidden
                    className={`transition-transform duration-200 ${
                      isActive ? "rotate-180 text-racing" : ""
                    }`}
                  />
                </Link>
              </div>
            );
          })}
        </nav>

        {/* CTA and Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/services/get-a-quote"
            className="btn-cta !min-h-[44px] shrink-0 whitespace-nowrap !px-3.5 !text-[14px] max-sm:hidden lg:!min-h-[48px] xl:!px-5 xl:!text-[15px]"
          >
            Request a Quote <ArrowRight size={16} aria-hidden />
          </Link>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-lg border border-hairline bg-white/70 text-obsidian transition-colors hover:bg-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Desktop Models Mega Menu */}
      {activeMenu === "models" && (
        <div
          onMouseEnter={() => setActiveMenu("models")}
          className="fixed inset-x-0 top-[64px] z-40 hidden border-t border-hairline bg-header-white shadow-[0_24px_48px_rgba(10,56,33,0.14)] sm:top-[76px] lg:block"
        >
          <div className={`${WRAP} py-5`}>
            <div className="grid grid-cols-[220px_250px_1fr] overflow-hidden rounded-2xl border border-[#D8E0DA] bg-white">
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
                            <ChevronRight size={15} />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <Link
                  href="/models"
                  onClick={closeDesktopMenus}
                  className="mt-4 flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2.5 font-sans text-[13px] font-medium text-racing transition-colors hover:border-racing hover:bg-racing/5"
                >
                  <span>All Models</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="border-r border-hairline p-3.5">
                <p className="px-3 pb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian/50">
                  {activeBrand.brand} ({activeBrand.models.length})
                </p>
                <ul className="space-y-0.5">
                  {activeBrand.models.map((model) => {
                    const active = activeModel.slug === model.slug;
                    return (
                      <li key={model.slug}>
                        <Link
                          href={`/models/${model.slug}`}
                          onMouseEnter={() => setActiveModel(model)}
                          onClick={closeDesktopMenus}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 font-sans text-[14px] font-medium transition-colors ${
                            active
                              ? "bg-racing/10 text-racing"
                              : "text-obsidian hover:bg-[#F8FAF8] hover:text-racing"
                          }`}
                        >
                          <span>{model.name}</span>
                          <ChevronRight size={14} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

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
                      onClick={closeDesktopMenus}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-racing px-4 py-2 font-sans text-[13px] font-medium text-white transition-opacity hover:opacity-90"
                    >
                      View Model <ArrowRight size={14} />
                    </Link>
                  </div>

                  <div className="mt-4">
                    <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-obsidian/65">
                      Variants ({activeModel.variants.length})
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {activeModel.variants.map((variant) => (
                        <Link
                          key={variant}
                          href={`/models/${activeModel.slug}#variants`}
                          onClick={closeDesktopMenus}
                          className="rounded-full border border-hairline bg-[#F8FAF8] px-3 py-1 font-sans text-[12.5px] font-medium text-obsidian transition-colors hover:border-racing hover:bg-racing/8 hover:text-racing"
                        >
                          {variant}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-obsidian/65">
                      Generations ({activeModel.generations.length})
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-3">
                      {activeModel.generations.map((generation) => (
                        <li key={generation}>
                          <Link
                            href={`/models/${activeModel.slug}#generations`}
                            onClick={closeDesktopMenus}
                            className="inline-flex items-center gap-2 rounded-lg border border-hairline px-3 py-1.5 font-sans text-[13px] font-medium text-racing transition-colors hover:border-racing hover:bg-racing/5"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-racing" />
                            {generation}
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

      {/* Desktop Engines Dropdown */}
      {activeMenu === "engines" && (
        <div
          onMouseEnter={() => setActiveMenu("engines")}
          className="fixed inset-x-0 top-[64px] z-40 hidden border-t border-hairline bg-header-white shadow-[0_24px_48px_rgba(10,56,33,0.14)] sm:top-[76px] lg:block"
        >
          <div className={`${WRAP} py-5`}>
            <div className="rounded-2xl border border-[#D8E0DA] bg-white p-5">
              <div className="mb-4 flex items-center justify-between border-b border-hairline pb-4">
                <div>
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-racing">
                    02 · Engine Pages
                  </p>
                  <h3 className="mt-1 font-serif text-[26px] font-medium text-obsidian">
                    Browse Engines
                  </h3>
                </div>
                <Link
                  href="/engines"
                  onClick={closeDesktopMenus}
                  className="inline-flex items-center gap-2 rounded-full bg-racing px-4 py-2 font-sans text-[13px] font-medium text-white hover:opacity-90"
                >
                  All Engines <ArrowRight size={14} />
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-2 xl:grid-cols-4">
                {ENGINES_NAV.map((engine) => (
                  <Link
                    key={engine.slug}
                    href={`/engines/${engine.slug}`}
                    onClick={closeDesktopMenus}
                    className="flex items-center justify-between rounded-lg border border-transparent bg-[#F8FAF8] px-3.5 py-3 font-sans text-[14px] font-medium text-obsidian transition-colors hover:border-racing/20 hover:bg-racing/5 hover:text-racing"
                  >
                    {engine.name}
                    <ChevronRight size={14} className="opacity-50" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Variants Dropdown */}
      {activeMenu === "variants" && (
        <div
          onMouseEnter={() => setActiveMenu("variants")}
          className="fixed inset-x-0 top-[64px] z-40 hidden border-t border-hairline bg-header-white shadow-[0_24px_48px_rgba(10,56,33,0.14)] sm:top-[76px] lg:block"
        >
          <div className={`${WRAP} py-5`}>
            <div className="flex max-h-[72vh] flex-col rounded-2xl border border-[#D8E0DA] bg-white p-5">
              <div className="mb-4 flex shrink-0 items-center justify-between border-b border-hairline pb-4">
                <div>
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-racing">
                    04 · Variant Pages ({VARIANTS_NAV.length})
                  </p>
                  <h3 className="mt-1 font-serif text-[26px] font-medium text-obsidian">
                    Browse Variants
                  </h3>
                </div>
                <Link
                  href="/variants"
                  onClick={closeDesktopMenus}
                  className="inline-flex items-center gap-2 rounded-full bg-racing px-4 py-2 font-sans text-[13px] font-medium text-white hover:opacity-90"
                >
                  All Variants <ArrowRight size={14} />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2 overflow-y-auto pr-1 md:grid-cols-3 xl:grid-cols-4">
                {VARIANTS_NAV.map((variant) => (
                  <Link
                    key={variant.slug}
                    href={`/variants/${variant.slug}`}
                    onClick={closeDesktopMenus}
                    className="flex items-center justify-between gap-2 rounded-lg border border-transparent bg-[#F8FAF8] px-3.5 py-2.5 font-sans text-[13.5px] font-medium text-obsidian transition-colors hover:border-racing/20 hover:bg-racing/5 hover:text-racing"
                  >
                    <span className="truncate">{variant.name}</span>
                    <ChevronRight size={14} className="shrink-0 opacity-50" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Cities Dropdown */}
      {activeMenu === "cities" && (
        <div
          onMouseEnter={() => setActiveMenu("cities")}
          className="fixed inset-x-0 top-[64px] z-40 hidden border-t border-hairline bg-header-white shadow-[0_24px_48px_rgba(10,56,33,0.14)] sm:top-[76px] lg:block"
        >
          <div className={`${WRAP} py-5`}>
            <div className="flex max-h-[72vh] flex-col rounded-2xl border border-[#D8E0DA] bg-white p-5">
              <div className="mb-4 flex shrink-0 items-center justify-between border-b border-hairline pb-4">
                <div>
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-racing">
                    05 · City Pages ({CITIES_NAV.length})
                  </p>
                  <h3 className="mt-1 font-serif text-[26px] font-medium text-obsidian">
                    Browse Cities
                  </h3>
                </div>
                <Link
                  href="/cities"
                  onClick={closeDesktopMenus}
                  className="inline-flex items-center gap-2 rounded-full bg-racing px-4 py-2 font-sans text-[13px] font-medium text-white hover:opacity-90"
                >
                  All Cities <ArrowRight size={14} />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2 overflow-y-auto pr-1 md:grid-cols-3 xl:grid-cols-4">
                {CITIES_NAV.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/cities/${city.slug}`}
                    onClick={closeDesktopMenus}
                    className="flex items-center justify-between gap-2 rounded-lg border border-transparent bg-[#F8FAF8] px-3.5 py-2.5 font-sans text-[13.5px] font-medium text-obsidian transition-colors hover:border-racing/20 hover:bg-racing/5 hover:text-racing"
                  >
                    <span className="truncate">{city.name}</span>
                    <ChevronRight size={14} className="shrink-0 opacity-50" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Services Dropdown */}
      {activeMenu === "services" && (
        <div
          onMouseEnter={() => setActiveMenu("services")}
          className="fixed inset-x-0 top-[64px] z-40 hidden border-t border-hairline bg-header-white shadow-[0_24px_48px_rgba(10,56,33,0.14)] sm:top-[76px] lg:block"
        >
          <div className={`${WRAP} py-5`}>
            <div className="flex max-h-[72vh] flex-col rounded-2xl border border-[#D8E0DA] bg-white p-5">
              <div className="mb-4 flex shrink-0 items-center justify-between border-b border-hairline pb-4">
                <div>
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-racing">
                    06 · Essential &amp; Service Pages ({SERVICES_NAV.length})
                  </p>
                  <h3 className="mt-1 font-serif text-[26px] font-medium text-obsidian">
                    Browse Services
                  </h3>
                </div>
                <Link
                  href="/services"
                  onClick={closeDesktopMenus}
                  className="inline-flex items-center gap-2 rounded-full bg-racing px-4 py-2 font-sans text-[13px] font-medium text-white hover:opacity-90"
                >
                  All Services <ArrowRight size={14} />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2 overflow-y-auto pr-1 md:grid-cols-3 xl:grid-cols-4">
                {SERVICES_NAV.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={closeDesktopMenus}
                    className="flex items-center justify-between gap-2 rounded-lg border border-transparent bg-[#F8FAF8] px-3.5 py-2.5 font-sans text-[13.5px] font-medium text-obsidian transition-colors hover:border-racing/20 hover:bg-racing/5 hover:text-racing"
                  >
                    <span className="truncate">{service.name}</span>
                    <ChevronRight size={14} className="shrink-0 opacity-50" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Legal Policies Dropdown */}
      {activeMenu === "legal" && (
        <div
          onMouseEnter={() => setActiveMenu("legal")}
          className="fixed inset-x-0 top-[64px] z-40 hidden border-t border-hairline bg-header-white shadow-[0_24px_48px_rgba(10,56,33,0.14)] sm:top-[76px] lg:block"
        >
          <div className={`${WRAP} py-5`}>
            <div className="rounded-2xl border border-[#D8E0DA] bg-white p-5">
              <div className="mb-4 flex items-center justify-between border-b border-hairline pb-4">
                <div>
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-racing">
                    07 · Legal Policies ({LEGAL_NAV.length})
                  </p>
                  <h3 className="mt-1 font-serif text-[26px] font-medium text-obsidian">
                    Legal Policies &amp; Warranties
                  </h3>
                </div>
                <Link
                  href="/legal"
                  onClick={closeDesktopMenus}
                  className="inline-flex items-center gap-2 rounded-full bg-racing px-4 py-2 font-sans text-[13px] font-medium text-white hover:opacity-90"
                >
                  All Legal <ArrowRight size={14} />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                {LEGAL_NAV.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/legal/${doc.slug}`}
                    onClick={closeDesktopMenus}
                    className="flex items-center justify-between gap-2 rounded-lg border border-transparent bg-[#F8FAF8] px-3.5 py-3 font-sans text-[13.5px] font-medium text-obsidian transition-colors hover:border-racing/20 hover:bg-racing/5 hover:text-racing"
                  >
                    <span className="truncate">
                      {doc.name.replace(/\s*\|\s*Jaguar Land Rover Specialist$/i, "")}
                    </span>
                    <ChevronRight size={14} className="shrink-0 opacity-50" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-hairline bg-header-white shadow-[0_12px_24px_rgba(10,56,33,0.1)] sm:max-h-[calc(100dvh-76px)] lg:hidden"
        >
          <ul className={`${WRAP} flex flex-col py-3`}>
            {NAV.map((n) => {
              const expanded = mobileMenu === n.menu;
              return (
                <li key={n.label} className="border-b border-hairline last:border-0">
                  <div className="flex min-h-12 items-center justify-between">
                    <Link
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="font-sans text-[16px] font-medium text-obsidian"
                    >
                      {n.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Expand ${n.label}`}
                      aria-expanded={expanded}
                      onClick={() => setMobileMenu(expanded ? null : n.menu)}
                      className="grid h-10 w-10 place-items-center text-obsidian"
                    >
                      <ChevronDown
                        size={18}
                        className={expanded ? "rotate-180 text-racing" : ""}
                      />
                    </button>
                  </div>

                  {expanded && n.menu === "models" && (
                    <div className="mb-3 space-y-2 rounded-xl border border-hairline bg-[#F8FAF8] p-2.5">
                      {MODELS_NAV.map((group) => {
                        const brandExpanded = mobileBrand === group.brand;
                        return (
                          <div key={group.brand} className="rounded-lg bg-white px-3 py-1.5">
                            <button
                              type="button"
                              onClick={() => setMobileBrand(brandExpanded ? null : group.brand)}
                              className="flex w-full items-center justify-between py-2 font-sans text-[14px] font-semibold text-racing"
                            >
                              {group.brand}
                              <ChevronDown
                                size={15}
                                className={brandExpanded ? "rotate-180" : ""}
                              />
                            </button>
                            {brandExpanded && (
                              <ul className="space-y-1 border-t border-hairline pb-2 pt-1.5">
                                {group.models.map((model) => (
                                  <li key={model.slug}>
                                    <Link
                                      href={`/models/${model.slug}`}
                                      onClick={() => setOpen(false)}
                                      className="flex items-center justify-between rounded-md px-2 py-1.5 font-sans text-[14px] text-obsidian hover:bg-racing/5 hover:text-racing"
                                    >
                                      <span>{model.name}</span>
                                      <span className="text-[11px] text-obsidian/50">
                                        {model.variants.length} variants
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

                  {expanded && n.menu === "engines" && (
                    <div className="mb-3 rounded-xl border border-hairline bg-[#F8FAF8] p-2.5">
                      <ul className="max-h-72 space-y-1.5 overflow-y-auto pr-1">
                        {ENGINES_NAV.map((engine) => (
                          <li key={engine.slug}>
                            <Link
                              href={`/engines/${engine.slug}`}
                              onClick={() => setOpen(false)}
                              className="flex min-h-10 items-center justify-between rounded-lg bg-white px-2.5 py-2 font-sans text-[13px] font-medium text-obsidian hover:bg-racing/5 hover:text-racing"
                            >
                              {engine.name}
                              <ChevronRight size={13} />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {expanded && n.menu === "variants" && (
                    <div className="mb-3 rounded-xl border border-hairline bg-[#F8FAF8] p-2.5">
                      <ul className="max-h-72 space-y-1.5 overflow-y-auto pr-1">
                        {VARIANTS_NAV.map((variant) => (
                          <li key={variant.slug}>
                            <Link
                              href={`/variants/${variant.slug}`}
                              onClick={() => setOpen(false)}
                              className="flex min-h-10 items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-2 font-sans text-[13px] font-medium text-obsidian hover:bg-racing/5 hover:text-racing"
                            >
                              <span className="truncate">{variant.name}</span>
                              <ChevronRight size={13} className="shrink-0" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {expanded && n.menu === "cities" && (
                    <div className="mb-3 rounded-xl border border-hairline bg-[#F8FAF8] p-2.5">
                      <ul className="max-h-72 space-y-1.5 overflow-y-auto pr-1">
                        {CITIES_NAV.map((city) => (
                          <li key={city.slug}>
                            <Link
                              href={`/cities/${city.slug}`}
                              onClick={() => setOpen(false)}
                              className="flex min-h-10 items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-2 font-sans text-[13px] font-medium text-obsidian hover:bg-racing/5 hover:text-racing"
                            >
                              <span className="truncate">{city.name}</span>
                              <ChevronRight size={13} className="shrink-0" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {expanded && n.menu === "services" && (
                    <div className="mb-3 rounded-xl border border-hairline bg-[#F8FAF8] p-2.5">
                      <ul className="max-h-72 space-y-1.5 overflow-y-auto pr-1">
                        {SERVICES_NAV.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              onClick={() => setOpen(false)}
                              className="flex min-h-10 items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-2 font-sans text-[13px] font-medium text-obsidian hover:bg-racing/5 hover:text-racing"
                            >
                              <span className="truncate">{service.name}</span>
                              <ChevronRight size={13} className="shrink-0" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {expanded && n.menu === "legal" && (
                    <div className="mb-3 rounded-xl border border-hairline bg-[#F8FAF8] p-2.5">
                      <ul className="space-y-1.5">
                        {LEGAL_NAV.map((doc) => (
                          <li key={doc.slug}>
                            <Link
                              href={`/legal/${doc.slug}`}
                              onClick={() => setOpen(false)}
                              className="flex min-h-10 items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-2 font-sans text-[13px] font-medium text-obsidian hover:bg-racing/5 hover:text-racing"
                            >
                              <span className="truncate">
                                {doc.name.replace(/\s*\|\s*Jaguar Land Rover Specialist$/i, "")}
                              </span>
                              <ChevronRight size={13} className="shrink-0" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}

            <li className="pt-3 sm:hidden">
              <Link
                href="/services/get-a-quote"
                onClick={() => setOpen(false)}
                className="btn-cta w-full"
              >
                Request a Quote <ArrowRight size={16} aria-hidden />
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}