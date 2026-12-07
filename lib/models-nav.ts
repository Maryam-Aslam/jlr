export type ModelNavItem = {
  name: string;
  slug: string; // matches app/models/[slug]/page.tsx
  variants: string[];
  generations: string[];
};

export type BrandGroup = {
  brand: "Land Rover" | "Range Rover" | "Jaguar";
  models: ModelNavItem[];
};

export const MODELS_NAV: BrandGroup[] = [
  {
    brand: "Land Rover",
    models: [
      {
        name: "Defender",
        slug: "land-rover-defender",
        variants: ["D200", "D250", "D300", "D350", "P300", "P400", "P400e", "P525"],
        generations: ["Defender L663", "Defender L316"],
      },
      {
        name: "Discovery",
        slug: "land-rover-discovery",
        variants: ["SD4", "TD6", "D250", "D300", "Si6", "P300", "P360"],
        generations: ["Discovery 5 (L462)", "Discovery 4 (L319)"],
      },
      {
        name: "Discovery Sport",
        slug: "land-rover-discovery-sport",
        variants: ["TD4", "SD4", "D150", "D165", "D180", "D200", "P200", "P250", "P300e"],
        generations: ["Discovery Sport (L550)"],
      },
      {
        name: "Freelander",
        slug: "land-rover-freelander",
        variants: ["TD4", "SD4", "eD4", "Si6"],
        generations: ["Freelander 2 (L359)", "Freelander 1 (L314)"],
      },
    ],
  },
  {
    brand: "Range Rover",
    models: [
      {
        name: "Range Rover",
        slug: "range-rover",
        variants: ["D250", "D300", "D350", "P400", "P440e", "P510e", "P530", "P615"],
        generations: ["Range Rover L460", "Range Rover L405"],
      },
      {
        name: "Range Rover Sport",
        slug: "range-rover-sport",
        variants: ["SDV6", "SDV8", "D250", "D300", "D350", "P400", "P440e", "P530", "SVR"],
        generations: ["Range Rover Sport L461", "Range Rover Sport L494"],
      },
      {
        name: "Range Rover Evoque",
        slug: "range-rover-evoque",
        variants: ["D150", "D165", "D180", "D200", "P200", "P250", "P300", "P300e"],
        generations: ["Evoque L551", "Evoque L538"],
      },
      {
        name: "Velar",
        slug: "range-rover-velar",
        variants: [
          "D180", "D200", "D240", "D275", "D300",
          "P250", "P300", "P340", "P380", "P400", "P400e", "P550",
        ],
        generations: ["Velar L560"],
      },
    ],
  },
  {
    brand: "Jaguar",
    models: [
      {
        name: "E-Pace",
        slug: "jaguar-e-pace",
        variants: ["D150", "D165", "D180", "D200", "P200", "P250", "P300e"],
        generations: ["E-Pace X540"],
      },
      {
        name: "F-Pace",
        slug: "jaguar-f-pace",
        variants: ["D165", "D200", "D300", "P250", "P400", "P400e", "SVR 5.0 V8"],
        generations: ["F-Pace X761"],
      },
      {
        name: "F-Type",
        slug: "jaguar-f-type",
        variants: ["P300", "P380", "P450", "P575 R"],
        generations: ["F-Type X152"],
      },
      {
        name: "S-Type",
        slug: "jaguar-s-type",
        variants: ["2.7D V6", "3.0 V6", "4.2 V8", "4.2 R"],
        generations: ["S-Type X200"],
      },
      {
        name: "X-Type",
        slug: "jaguar-x-type",
        variants: ["2.0D", "2.2D", "2.5 V6", "3.0 V6"],
        generations: ["X-Type X400"],
      },
      {
        name: "XE",
        slug: "jaguar-xe",
        variants: ["D180", "D200", "P250", "P300"],
        generations: ["XE X760"],
      },
      {
        name: "XF",
        slug: "jaguar-xf",
        variants: ["D180", "D200", "D300", "P250", "P300"],
        generations: ["XF X260", "XF X250"],
      },
      {
        name: "XJ",
        slug: "jaguar-xj",
        variants: ["3.0D V6", "3.0 V6", "5.0 V8"],
        generations: ["XJ X351"],
      },
      {
        name: "XK",
        slug: "jaguar-xk",
        variants: ["4.2 V8", "5.0 V8", "XKR"],
        generations: ["XK X150"],
      },
    ],
  },
];