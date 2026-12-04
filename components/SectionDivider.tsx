import { useId } from "react";

/**
 * Smooth architectural layered divider.
 * Three soft warm layers + one thin British Racing Green edge.
 * Height is moderate (not tall) so the curves stay visible instead of flattening.
 */
const LAYERS = {
  back: "M0 40C260 4 560 78 900 38S1260 4 1440 24V120H0Z",
  mid: "M0 66C320 28 660 96 980 60S1310 30 1440 44V120H0Z",
  front: "M0 90C360 58 720 108 1060 80S1330 54 1440 62V120H0Z",
};

export default function SectionDivider({ position }: { position: "top" | "bottom" }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `sd-warm-${position}-${uid}`;

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 z-0 h-[48px] sm:h-[64px] lg:h-[84px] ${
        position === "top" ? "-top-px" : "-bottom-px"
      }`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`h-full w-full ${position === "top" ? "-scale-y-100" : ""}`}
        fill="none"
      >
        <defs>
          <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#F2EDE7" />
            <stop offset="0.5" stopColor="#F7F2EE" />
            <stop offset="1" stopColor="#F9F5F2" />
          </linearGradient>
        </defs>
        <path d={LAYERS.back} fill="#DFD8D2" fillOpacity="0.75" />
        <path d={LAYERS.mid} fill="#ECE6E0" />
        <path d={LAYERS.front} fill={`url(#${gradId})`} />
        <path d={LAYERS.front.split("V")[0]} stroke="#0A3821" strokeWidth="1.75" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

/** Full-bleed version used between two parts inside a section. */
export function CurvedInlineDivider({ className = "my-8 sm:my-10 lg:my-12" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `cid-warm-${uid}`;

  return (
    <div
      aria-hidden
      className={`pointer-events-none relative left-1/2 h-[48px] w-screen -translate-x-1/2 overflow-hidden sm:h-[64px] lg:h-[84px] ${className}`}
    >
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-full" fill="none">
        <defs>
          <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#F2EDE7" />
            <stop offset="0.5" stopColor="#F7F2EE" />
            <stop offset="1" stopColor="#F9F5F2" />
          </linearGradient>
        </defs>
        <path d={LAYERS.back} fill="#DFD8D2" fillOpacity="0.7" />
        <path d={LAYERS.mid} fill="#ECE6E0" fillOpacity="0.85" />
        <path d={LAYERS.front} fill={`url(#${gradId})`} />
        <path d={LAYERS.front.split("V")[0]} stroke="#0A3821" strokeWidth="1.75" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}