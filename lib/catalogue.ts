export type Service = "rebuild" | "supply-fit" | "engine-only";

export const SERVICES: { id: Service; label: string }[] = [
  { id: "rebuild", label: "Engine rebuild" },
  { id: "supply-fit", label: "Supply & fit" },
  { id: "engine-only", label: "Engine only" },
];

/** Badge / variant catalogue (handover Section 06). Prices are confirmed per quote. */
export const GENERATIONS = {
  L316: {
    label: "L316 Old Defender (2012-2016)",
    variants: ["2.2 TDCi Puma"],
  },
  L663: {
    label: "L663 (2020-2026)",
    variants: [
      "D200 (2.0 diesel)",
      "D240 (2.0 diesel)",
      "D200 (3.0 I6 diesel)",
      "D250",
      "D300",
      "D350",
      "P300",
      "P400",
      "P400e",
      "P525 (5.0 V8)",
      "P425 (5.0 V8)",
      "Octa P635",
    ],
  },
} as const;

export type Generation = keyof typeof GENERATIONS;
