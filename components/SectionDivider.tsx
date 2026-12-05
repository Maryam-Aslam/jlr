import { useId } from "react";

const LAYERS = {
  back: "M0 36C280 8 580 74 920 38S1270 10 1440 26V120H0Z",
  mid: "M0 62C330 30 650 92 990 58S1310 34 1440 46V120H0Z",
  front: "M0 86C360 58 720 104 1060 76S1340 56 1440 64V120H0Z",
};

export function SectionDivider({ position }: { position: "top" | "bottom" }) {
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
            <stop offset="0" stopColor="#F4EFE9" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#F8F4F0" stopOpacity="0.95" />
            <stop offset="1" stopColor="#F5F0EA" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path d={LAYERS.back} fill="#E4DDD5" fillOpacity="0.55" />
        <path d={LAYERS.mid} fill="#EFE9E2" fillOpacity="0.78" />
        <path d={LAYERS.front} fill={`url(#${gradId})`} />
      </svg>
    </div>
  );
}

export function CurvedInlineDivider({
  className = "my-8 sm:my-10 lg:my-12",
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `cid-warm-${uid}`;

  return (
    <div
      aria-hidden
      className={`pointer-events-none relative left-1/2 h-[48px] w-screen -translate-x-1/2 overflow-hidden sm:h-[64px] lg:h-[84px] ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#F4EFE9" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#F8F4F0" stopOpacity="0.95" />
            <stop offset="1" stopColor="#F5F0EA" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path d={LAYERS.back} fill="#E4DDD5" fillOpacity="0.52" />
        <path d={LAYERS.mid} fill="#EFE9E2" fillOpacity="0.75" />
        <path d={LAYERS.front} fill={`url(#${gradId})`} />
      </svg>
    </div>
  );
}

export default SectionDivider;