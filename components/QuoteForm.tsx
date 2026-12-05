"use client";
import { useId, useState } from "react";
import { ArrowRight, Car, Check, ChevronDown, Info, LayoutGrid } from "lucide-react";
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
      <clipPath id={`${id}s`}><path d="M0 0v30h60V0z" /></clipPath>
      <clipPath id={`${id}t`}><path d="M30 15h30v15zv15H0V15zH0V0zV0h30z" /></clipPath>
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

/** Select with a visible dropdown chevron (native arrow removed for a consistent look). */
function SelectField({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-[54px] w-full appearance-none rounded-lg border border-hairline bg-white/80 pl-3 pr-10 font-sans text-[14px] text-obsidian focus:outline-none focus:ring-2 focus:ring-racing"
      >
        {children}
      </select>
      <ChevronDown
        size={18}
        strokeWidth={2}
        aria-hidden
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-racing"
      />
    </label>
  );
}

/**
 * Hero quote module. Uses the same frosted-glass surface as the prices section summary panel
 * (white/80, white border, inset highlight, backdrop blur) with slim side padding.
 * Heights follow the spec: input 54px, button 48px.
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
      className="scroll-mt-28 rounded-[22px] border border-white/90 bg-white/80 px-3 pb-3 pt-3 shadow-[0_14px_38px_rgba(10,56,33,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl sm:px-4 xl:px-4"
    >
      <h2
        id="quote-title"
        className="text-center font-serif text-[23px] font-medium leading-[1.2] tracking-[-0.01em] text-obsidian min-[375px]:text-[26px] sm:text-[28px] xl:text-[30px]"
      >
        Request Your Free Engine Quote
      </h2>

      {/* Tabs (labels stay on one line) */}
      <div
        role="tablist"
        aria-label="How to identify your Defender"
        className="mt-2 grid grid-cols-[0.72fr_1.28fr] gap-1 rounded-xl bg-white/50 p-1 sm:grid-cols-2"
      >
        {([
          ["registration", "Registration", Car],
          ["model", "Choose your model & variant", LayoutGrid],
        ] as const).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={mode === id}
            onClick={() => {
              setMode(id);
              setError("");
            }}
            className={`flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-1.5 py-1 text-center font-sans text-[11px] font-medium leading-[1.2] transition-colors min-[375px]:text-[12px] sm:gap-2 sm:px-2 sm:text-[13.5px] ${
              mode === id ? "bg-cta text-white shadow-sm" : "text-obsidian hover:bg-white/70"
            }`}
          >
            <Icon size={16} aria-hidden className="hidden shrink-0 min-[400px]:block sm:h-[18px] sm:w-[18px]" />
            <span>{label}</span>
            {id === "model" && (
              <ChevronDown size={14} strokeWidth={2.2} aria-hidden className="shrink-0 sm:h-4 sm:w-4" />
            )}
          </button>
        ))}
      </div>

      {/* Tab panel */}
      <div className="mt-2.5" role="tabpanel">
        {mode === "registration" ? (
          <label className="flex h-[54px] overflow-hidden rounded-lg border border-hairline bg-white/80 focus-within:ring-2 focus-within:ring-racing">
            <span className="grid w-[54px] shrink-0 place-items-center bg-racing text-[11px] font-medium leading-none text-white">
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
              className="w-full min-w-0 bg-transparent px-4 font-sans text-[17px] font-medium uppercase tracking-wider text-obsidian outline-none placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-obsidian/40"
            />
          </label>
        ) : (
          <div className="grid gap-2.5 sm:grid-cols-2">
            <SelectField
              label="Generation"
              value={gen}
              onChange={(v) => {
                setGen(v as Generation);
                setVariant("");
              }}
            >
              {Object.entries(GENERATIONS).map(([k, g]) => (
                <option key={k} value={k}>{g.label}</option>
              ))}
            </SelectField>
            <SelectField label="Variant" value={variant} onChange={setVariant}>
              <option value="">Choose variant</option>
              {GENERATIONS[gen].variants.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </SelectField>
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
                className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-1.5 py-1 text-center font-sans text-[11.5px] font-medium leading-[1.2] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-racing min-[375px]:text-[12.5px] sm:text-[13.5px] ${
                  on
                    ? "border-cta bg-white text-obsidian"
                    : "border-transparent bg-white/60 text-obsidian/80 hover:bg-white/80"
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
                {on && <Check size={16} aria-hidden className="hidden shrink-0 rounded-full bg-cta p-[3px] text-white sm:block" />}
                {s.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="mt-3 font-sans text-[13px] text-[#8a1c1c]">
          {error}
        </p>
      )}

      {sent ? (
        <p role="status" className="mt-4 rounded-lg bg-white/80 p-4 text-center font-sans text-[14px] leading-[1.5] text-obsidian">
          Thank you. We will confirm your engine code, price and warranty in writing.
        </p>
      ) : (
        <button type="submit" className="btn-cta mt-2.5 min-h-[48px] w-full py-2.5 text-center font-serif !text-[16px] min-[375px]:!text-[17px] sm:!text-[19px]">
          <span>{cta}</span> <ArrowRight size={18} aria-hidden className="shrink-0" />
        </button>
      )}

      <p className="mt-2.5 flex items-start justify-center gap-2 text-center font-sans text-[12px] leading-[1.5] sm:items-center sm:text-[13px]">
        <Info size={14} aria-hidden className="mt-[3px] shrink-0 sm:mt-0" />
        Final quote subject to engine identification and agreed scope.
      </p>
    </form>
  );
}