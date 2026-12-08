"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowRight,
  Car,
  Check,
  ChevronDown,
  Info,
  LayoutGrid,
  Search,
} from "lucide-react";
import { GENERATIONS, SERVICES, type Generation, type Service } from "@/lib/catalogue";

type Mode = "registration" | "model";

type Props = {
  service: Service;
  onServiceChange: (s: Service) => void;
};

/** SVG Union Jack: emoji flags do not render on Windows. */
function UkFlag() {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden width="22" height="11" viewBox="0 0 60 30">
      <clipPath id={`${id}s`}>
        <path d="M0 0v30h60V0z" />
      </clipPath>
      <clipPath id={`${id}t`}>
        <path d="M30 15h30v15zv15H0V15zH0V0zV0h30z" />
      </clipPath>
      <g clipPath={`url(#${id}s)`}>
        <path d="M0 0v30h60V0z" fill="#012169" />
        <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0l60 30M60 0L0 30" clipPath={`url(#${id}t)`} stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

type DropdownOption = {
  value: string;
  label: string;
  meta?: string;
};

/** Custom floating dropdown with search, active states, and keyboard support. */
function BespokeDropdown({
  label,
  placeholder,
  value,
  options,
  onChange,
  searchable = false,
  badgeText,
}: {
  label: string;
  placeholder: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  searchable?: boolean;
  badgeText?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value);

  const filteredOptions = query.trim()
    ? options.filter(
        (opt) =>
          opt.label.toLowerCase().includes(query.toLowerCase()) ||
          opt.meta?.toLowerCase().includes(query.toLowerCase())
      )
    : options;

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("keydown", handleKeyDown);
      if (searchable) {
        requestAnimationFrame(() => searchInputRef.current?.focus());
      }
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, searchable]);

  function handleSelect(nextValue: string) {
    onChange(nextValue);
    setOpen(false);
    setQuery("");
  }

  return (
    <div ref={containerRef} className="relative">
      <span className="sr-only">{label}</span>

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((prev) => !prev)}
        className={`group flex min-h-[54px] w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left font-sans transition-all focus:outline-none focus:ring-2 focus:ring-racing ${
          open
            ? "border-racing bg-white shadow-[0_8px_24px_rgba(10,56,33,0.12)] ring-2 ring-racing/20"
            : selectedOption
              ? "border-racing/40 bg-white/95 hover:border-racing/70 hover:bg-white"
              : "border-hairline bg-white/85 hover:border-racing/40 hover:bg-white"
        }`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2">
          {badgeText && (
            <span className="inline-flex shrink-0 items-center rounded-md bg-racing/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-racing">
              {badgeText}
            </span>
          )}
          <span
            className={`truncate text-[13.5px] leading-snug ${
              selectedOption ? "font-medium text-obsidian" : "font-normal text-obsidian/55"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>

        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-all ${
            open
              ? "rotate-180 bg-racing text-white"
              : "bg-racing/10 text-racing group-hover:bg-racing/15"
          }`}
        >
          <ChevronDown size={15} strokeWidth={2.2} aria-hidden />
        </span>
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 overflow-hidden rounded-2xl border border-racing/15 bg-white/98 p-1.5 shadow-[0_18px_40px_rgba(10,56,33,0.16)] backdrop-blur-2xl"
        >
          {searchable && (
            <div className="mb-1 flex items-center gap-2 rounded-xl border border-hairline bg-obsidian/[0.03] px-2.5 py-1.5 focus-within:border-racing focus-within:bg-white">
              <Search size={14} className="shrink-0 text-racing/70" aria-hidden />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter variant..."
                className="w-full bg-transparent text-[13px] text-obsidian outline-none placeholder:text-obsidian/40"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-[11px] font-medium text-obsidian/50 hover:text-obsidian"
                >
                  Clear
                </button>
              )}
            </div>
          )}

          <div className="max-h-56 space-y-0.5 overflow-y-auto pr-0.5">
            {filteredOptions.length === 0 ? (
              <div className="px-3 py-5 text-center text-[13px] text-obsidian/55">
                No matching variants found.
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(opt.value)}
                    className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left transition-colors ${
                      isSelected
                        ? "bg-cta text-white"
                        : "text-obsidian hover:bg-racing/[0.07]"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13.5px] font-medium leading-snug">
                        {opt.label}
                      </div>
                      {opt.meta && (
                        <div
                          className={`truncate text-[11px] ${
                            isSelected ? "text-white/80" : "text-obsidian/55"
                          }`}
                        >
                          {opt.meta}
                        </div>
                      )}
                    </div>

                    {isSelected && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20">
                        <Check size={12} strokeWidth={2.5} aria-hidden />
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Hero quote module. Frosted-glass surface with balanced padding and compact vertical rhythm.
 */
export default function QuoteForm({ service, onServiceChange }: Props) {
  const [mode, setMode] = useState<Mode>("registration");
  const [reg, setReg] = useState("");
  const [gen, setGen] = useState<Generation>("L663");
  const [variant, setVariant] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const engineOnly = service === "engine-only";
  const cta = engineOnly ? "Request Current Price & Availability" : "Request My Engine Quote";

  const generationOptions: DropdownOption[] = Object.entries(GENERATIONS).map(([k, g]) => ({
    value: k,
    label: g.label,
    meta: `${g.variants.length} ${g.variants.length === 1 ? "variant" : "variants"}`,
  }));

  const variantOptions: DropdownOption[] = GENERATIONS[gen].variants.map((v) => ({
    value: v,
    label: v,
    meta: GENERATIONS[gen].label,
  }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (mode === "registration" && reg.trim().length < 2) {
      setError("Please enter your registration.");
      return;
    }
    if (mode === "model" && !variant) {
      setError("Please choose your variant.");
      return;
    }
    setError("");
    // TODO: send { mode, reg | gen + variant, service } to your quote endpoint / CRM.
    setSent(true);
  }

  return (
    <form
      id="quote"
      onSubmit={submit}
      noValidate
      aria-labelledby="quote-title"
      className="scroll-mt-28 rounded-[22px] border border-white/90 bg-white/80 p-4 shadow-[0_14px_38px_rgba(10,56,33,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl sm:p-5"
    >
      <h2
        id="quote-title"
        className="text-center font-serif text-[23px] font-medium leading-[1.2] tracking-[-0.01em] text-obsidian min-[375px]:text-[26px] sm:text-[28px]"
      >
        Request Your Free Engine Quote
      </h2>

      {/* Tabs (labels stay on one line) */}
      <div
        role="tablist"
        aria-label="How to identify your Defender"
        className="mt-3 grid grid-cols-[0.75fr_1.25fr] gap-1 rounded-xl bg-white/60 p-1 ring-1 ring-black/[0.04] sm:grid-cols-2"
      >
        {([
          ["registration", "Registration", Car],
          ["model", "Choose your model & variant", LayoutGrid],
        ] as const).map(([id, label, Icon]) => {
          const active = mode === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setMode(id);
                setError("");
              }}
              className={`flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-center font-sans text-[11.5px] font-medium leading-[1.2] transition-all min-[375px]:text-[12.5px] sm:gap-2 sm:px-3 sm:text-[13.5px] ${
                active
                  ? "bg-cta text-white shadow-sm"
                  : "text-obsidian hover:bg-white/80"
              }`}
            >
              <Icon
                size={16}
                aria-hidden
                className="hidden shrink-0 min-[400px]:block sm:h-[17px] sm:w-[17px]"
              />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab panel */}
      <div className="mt-2.5" role="tabpanel">
        {mode === "registration" ? (
          <label className="flex h-[54px] overflow-hidden rounded-xl border border-hairline bg-white/85 transition-all focus-within:border-racing focus-within:bg-white focus-within:ring-2 focus-within:ring-racing/25">
            <span className="grid w-[56px] shrink-0 place-items-center bg-racing text-[11px] font-medium leading-none text-white">
              <span className="flex flex-col items-center gap-1">
                <UkFlag />
                UK
              </span>
            </span>
            <span className="sr-only">Vehicle registration</span>
            <input
              value={reg}
              onChange={(e) => setReg(e.target.value.toUpperCase())}
              placeholder="e.g. AB12 CDE"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={9}
              className="w-full min-w-0 bg-transparent px-3.5 font-sans text-[17px] font-medium uppercase tracking-wider text-obsidian outline-none placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-obsidian/40"
            />
          </label>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            <BespokeDropdown
              label="Generation"
              placeholder="Select generation"
              badgeText="Gen"
              value={gen}
              options={generationOptions}
              onChange={(v) => {
                setGen(v as Generation);
                setVariant("");
                setError("");
              }}
            />
            <BespokeDropdown
              label="Variant"
              placeholder="Choose variant"
              badgeText="Spec"
              value={variant}
              options={variantOptions}
              searchable={variantOptions.length > 5}
              onChange={(v) => {
                setVariant(v);
                setError("");
              }}
            />
          </div>
        )}
      </div>

      {/* Service */}
      <fieldset className="mt-2.5">
        <legend className="sr-only">Service</legend>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {SERVICES.map((s) => {
            const on = service === s.id;
            return (
              <label
                key={s.id}
                className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 py-1.5 text-center font-sans text-[11.5px] font-medium leading-[1.2] transition-all has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-racing min-[375px]:text-[12.5px] sm:px-3 sm:text-[13.5px] ${
                  on
                    ? "border-cta bg-white text-obsidian shadow-xs"
                    : "border-transparent bg-white/65 text-obsidian/80 hover:bg-white/90"
                }`}
              >
                <input
                  type="radio"
                  name="service"
                  value={s.id}
                  checked={on}
                  onChange={() => onServiceChange(s.id)}
                  className="sr-only"
                />
                {on && (
                  <Check
                    size={15}
                    aria-hidden
                    className="hidden shrink-0 rounded-full bg-cta p-[2.5px] text-white sm:block"
                  />
                )}
                <span>{s.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="mt-2 px-0.5 font-sans text-[13px] text-[#8a1c1c]">
          {error}
        </p>
      )}

      {sent ? (
        <p
          role="status"
          className="mt-3 rounded-xl border border-racing/15 bg-white/90 p-3.5 text-center font-sans text-[14px] leading-[1.5] text-obsidian"
        >
          Thank you. We will confirm your engine code, price and warranty in writing.
        </p>
      ) : (
        <button
          type="submit"
          className="btn-cta mt-3 min-h-[48px] w-full px-4 py-2.5 text-center font-serif !text-[16px] min-[375px]:!text-[17px] sm:!text-[19px]"
        >
          <span>{cta}</span> <ArrowRight size={18} aria-hidden className="shrink-0" />
        </button>
      )}

      <p className="mt-2.5 flex items-start justify-center gap-1.5 text-center font-sans text-[12px] leading-[1.45] text-obsidian/75 sm:items-center sm:text-[13px]">
        <Info size={14} aria-hidden className="mt-[2px] shrink-0 text-racing/80 sm:mt-0" />
        <span>Final quote subject to engine identification and agreed scope.</span>
      </p>
    </form>
  );
}