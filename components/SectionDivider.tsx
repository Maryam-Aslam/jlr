import { useId } from "react";

/**
 * Layered curved section divider (matches HeroDivider language):
 * shallow overlapping warm layers (#E9E4E1, #F4F0EB, #F8F4F1 -> #F9F5F2)
 * with one thin British Racing Green (#0A3821) edge.
 */
export default function SectionDivider({ position }: { position: "top" | "bottom" }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `sd-warm-${position}-${uid}`;

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 z-0 h-[28px] sm:h-[36px] lg:h-[42px] ${
        position === "top" ? "-top-px" : "-bottom-px"
      }`}
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className={`h-full w-full ${position === "top" ? "-scale-y-100" : ""}`}
        fill="none"
      >
        <defs>
          <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#F4F0EB" />
            <stop offset="0.5" stopColor="#F8F4F1" />
            <stop offset="1" stopColor="#F9F5F2" />
          </linearGradient>
        </defs>
        <path
          d="M0 54C280 18 540 84 880 48S1260 14 1440 28V110H0Z"
          fill="#E9E4E1"
          fillOpacity="0.9"
        />
        <path
          d="M0 72C320 42 640 94 960 64S1310 34 1440 44V110H0Z"
          fill="#F4F0EB"
        />
        <path
          d="M0 86C360 62 720 102 1040 76S1320 52 1440 58V110H0Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M0 86C360 62 720 102 1040 76S1320 52 1440 58"
          stroke="#0A3821"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Full-bleed layered curved divider for splitting two sub-bands inside a section
 * (replaces straight horizontal lines).
 */
export function CurvedInlineDivider({ className = "my-8 sm:my-10 lg:my-12" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `cid-warm-${uid}`;

  return (
    <div
      aria-hidden
      className={`pointer-events-none relative left-1/2 h-[28px] w-screen -translate-x-1/2 overflow-hidden sm:h-[34px] lg:h-[40px] ${className}`}
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#F4F0EB" />
            <stop offset="0.5" stopColor="#F8F4F1" />
            <stop offset="1" stopColor="#F9F5F2" />
          </linearGradient>
        </defs>
        <path
          d="M0 44C280 12 540 74 880 42S1260 14 1440 28V110H0Z"
          fill="#E9E4E1"
          fillOpacity="0.65"
        />
        <path
          d="M0 66C320 38 640 88 960 58S1310 32 1440 42V110H0Z"
          fill="#F4F0EB"
          fillOpacity="0.75"
        />
        <path
          d="M0 82C360 58 720 98 1040 72S1320 48 1440 56V110H0Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.85"
        />
        <path
          d="M0 82C360 58 720 98 1040 72S1320 48 1440 56"
          stroke="#0A3821"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
