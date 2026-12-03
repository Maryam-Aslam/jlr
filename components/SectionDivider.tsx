/**
 * Layered curved section divider (same language as the hero divider):
 * shallow overlapping warm layers with one thin British Racing Green edge.
 * Drop it inside any `relative` section: <SectionDivider position="top" /> and/or
 * <SectionDivider position="bottom" />. Keep section content above it with `relative z-10`.
 */
export default function SectionDivider({ position }: { position: "top" | "bottom" }) {
  const gradId = `sd-warm-${position}`;
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 z-0 h-[26px] sm:h-[32px] lg:h-[38px] ${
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
        <path d="M0 54C280 18 540 84 880 48S1260 14 1440 28V110H0Z" fill="#E9E4E1" fillOpacity="0.9" />
        <path d="M0 72C320 42 640 94 960 64S1310 34 1440 44V110H0Z" fill="#F4F0EB" />
        <path d="M0 86C360 62 720 102 1040 76S1320 52 1440 58V110H0Z" fill={`url(#${gradId})`} />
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