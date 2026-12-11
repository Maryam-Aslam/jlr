import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";
import type { ModelData } from "./models";
import type { HeroDynamicData } from "@/components/Hero";
import type {
  EnginesGlanceDynamicData,
  GlanceInfoCard,
} from "@/components/EnginesGlance";
import type {
  PricesSectionDynamicData,
  PricesSectionRowItem,
} from "@/components/PricesSection";
import type { RebuildScopeDynamicData } from "@/components/RebuildScope";
import type { DefenderEngineSaleDynamicData } from "@/components/DefenderEngineSale";
import type { DefenderEngineCatalogueDynamicData } from "@/components/DefenderEngineCatalogue";
import type { FitmentAndRoutesDynamicData } from "@/components/FitmentAndRoutes";
import type { DefenderDiagnosticsAndCostsDynamicData } from "@/components/DefenderDiagnosticsAndCosts";
import type { LogisticsCoverageDynamicData } from "@/components/LogisticsCoverage";
import type { OrderAndDirectoryDynamicData } from "@/components/OrderAndDirectory";
import type { RelatedRepairsAndFaqsDynamicData } from "@/components/RelatedRepairsAndFaqs";
import { ENGINES, type EngineEntry } from "./engines";

export interface TemplateData {
  slug: string;
  title: string;
  description: string;
  hero: HeroDynamicData;
  glance: EnginesGlanceDynamicData;
  pricesSection: PricesSectionDynamicData;
  rebuildScope: RebuildScopeDynamicData;
  engineSale: DefenderEngineSaleDynamicData;
  engineCatalogue: DefenderEngineCatalogueDynamicData;
  fitmentAndRoutes: FitmentAndRoutesDynamicData;
  diagnosticsAndCosts: DefenderDiagnosticsAndCostsDynamicData;
  logisticsCoverage: LogisticsCoverageDynamicData;
  orderAndDirectory: OrderAndDirectoryDynamicData;
  relatedRepairsAndFaqs: RelatedRepairsAndFaqsDynamicData;
  contentHtml: string;
}

function safeImage(relPath: string, fallback: string): string {
  const normalized = relPath.startsWith("/") ? relPath : `/${relPath}`;
  const diskPath = path.join(process.cwd(), "public", ...normalized.split("/"));
  return fs.existsSync(diskPath) ? normalized : fallback;
}

type ModelImages = {
  heroCar: string; // Hero
  glanceStage: string; // EnginesGlance
  rebuildCar: string; // RebuildScope
  saleCar?: string; // DefenderEngineSale (falls back to heroCar)
  catalogueCar?: string; // DefenderEngineCatalogue (falls back to heroCar)
  repairsCar?: string; // RelatedRepairsAndFaqs (falls back to heroCar)
  variant90Car?: string; // OrderAndDirectory card 90
  variant110Car?: string; // OrderAndDirectory card 110
  variant130Car?: string; // OrderAndDirectory card 130
};

const MODEL_IMAGES: Record<string, ModelImages> = {
  "land-rover-defender": {
    heroCar: "/images/front.png",
    glanceStage: "/images/Land-Rover-Defender-PNG-HD.png",
    rebuildCar: "/images/maintwo.png",
    variant90Car: "/images/first.png",
    variant110Car: "/images/second.png",
    variant130Car: "/images/third.png",
  },
  "range-rover-sport": {
    heroCar: "/images/range-rover-sport-front-angle.webp",
    glanceStage: "/images/range-rover-sport-black-front-angle.webp",
    rebuildCar: "/images/range-rover-sport-back.webp",
    saleCar: "/images/range-rover-sport-front.webp",
    variant90Car: "/images/range-rover-sport-front-angle.webp",
    variant110Car: "/images/range-rover-sport-black-front-angle.webp",
    variant130Car: "/images/range-rover-sport-back.webp",
  },

  "range-rover": {
    heroCar: "/images/range-rover-side.webp",
    glanceStage: "/images/range-rover-back.webp",
    rebuildCar: "/images/range-rover-front.webp",
    variant90Car: "/images/range-rover-front.webp",
    variant110Car: "/images/range-rover-side.webp",
    variant130Car: "/images/range-rover-back.webp",
  },

  "range-rover-evoque": {
    heroCar: "/images/evoque-se-front-angle.webp",
    glanceStage: "/images/evoque-side.webp",
    rebuildCar: "/images/evoque-s-back.webp",
    saleCar: "/images/evoque-front.webp",
    catalogueCar: "/images/evoque-s-front-angle.webp",
    repairsCar: "/images/evoque-se-back.webp",
    variant90Car: "/images/evoque-se-front-angle.webp",
    variant110Car: "/images/evoque-side.webp",
    variant130Car: "/images/evoque-se-back.webp",
  },

  "range-rover-velar": {
    heroCar: "/images/range-rover-velar-front-angle.webp",
    glanceStage: "/images/range-rover-velar-side.webp",
    rebuildCar: "/images/range-rover-velar-back.webp",
    saleCar: "/images/range-rover-velar-front.webp",
    variant90Car: "/images/range-rover-velar-front-angle.webp",
    variant110Car: "/images/range-rover-velar-side.webp",
    variant130Car: "/images/range-rover-velar-back.webp",
  },

  "land-rover-discovery-sport": {
    heroCar: "/images/discovery-sport-front-angle.webp",
    glanceStage: "/images/discovery-sport-side.webp",
    rebuildCar: "/images/discovery-sport-back.webp",
    saleCar: "/images/discovery-sport-front.webp",
    variant90Car: "/images/discovery-sport-front-angle.webp",
    variant110Car: "/images/discovery-sport-side.webp",
    variant130Car: "/images/discovery-sport-back.webp",
  },

  "land-rover-freelander": {
    heroCar: "/images/freelander-front-angle.webp",
    glanceStage: "/images/freelander-side.webp",
    rebuildCar: "/images/freelander-back.webp",
    saleCar: "/images/freelander-front.webp",
    variant90Car: "/images/freelander-front-angle.webp",
    variant110Car: "/images/freelander-side.webp",
    variant130Car: "/images/freelander-back.webp",
  },

  "land-rover-discovery": {
    heroCar: "/images/discovery-front-angle.webp",
    glanceStage: "/images/discovery-hse-front-angle.webp",
    rebuildCar: "/images/discovery-side.webp",
    saleCar: "/images/discovery-front.webp",
    catalogueCar: "/images/discovery-back.webp",
    variant90Car: "/images/discovery-front-angle.webp",
    variant110Car: "/images/discovery-hse-front-angle.webp",
    variant130Car: "/images/discovery-back.webp",
  },
};

const DEFAULT_IMAGES: ModelImages = {
  heroCar: "/images/front.png",
  glanceStage: "/images/Land-Rover-Defender-PNG-HD.png",
  rebuildCar: "/images/maintwo.png",
  variant90Car: "/images/first.png",
  variant110Car: "/images/second.png",
  variant130Car: "/images/third.png",
};

/**
- Finds the image set for a model OR any of its variants/generations.
- "land-rover-defender-d200" -> uses "land-rover-defender".
- Longest matching parent wins, so "land-rover-discovery-sport-d180"
- uses "land-rover-discovery-sport" (not "land-rover-discovery").
- Pass `parentSlug` when a variant's slug does not start with its model slug.
 */
export function findModelImages(slug: string, parentSlug?: string): ModelImages {
  if (parentSlug && MODEL_IMAGES[parentSlug]) return MODEL_IMAGES[parentSlug];
  if (MODEL_IMAGES[slug]) return MODEL_IMAGES[slug];
  const parent = Object.keys(MODEL_IMAGES)
    .filter((k) => slug.startsWith(`${k}-`))
    .sort((a, b) => b.length - a.length)[0];
  return parent ? MODEL_IMAGES[parent] : DEFAULT_IMAGES;
}

/** Final, existence-checked image paths for every section. Use this on model AND variant pages. */
export function getModelImages(slug: string, parentSlug?: string) {
  const raw = findModelImages(slug, parentSlug);
  return {
    heroCar: safeImage(raw.heroCar, DEFAULT_IMAGES.heroCar),
    glanceStage: safeImage(raw.glanceStage, DEFAULT_IMAGES.glanceStage),
    rebuildCar: safeImage(raw.rebuildCar, DEFAULT_IMAGES.rebuildCar),
    saleCar: safeImage(raw.saleCar ?? raw.heroCar, DEFAULT_IMAGES.heroCar),
    catalogueCar: safeImage(raw.catalogueCar ?? raw.heroCar, DEFAULT_IMAGES.heroCar),
    repairsCar: safeImage(raw.repairsCar ?? raw.heroCar, DEFAULT_IMAGES.heroCar),
    variant90Car: safeImage(
      raw.variant90Car ?? raw.heroCar,
      DEFAULT_IMAGES.variant90Car ?? DEFAULT_IMAGES.heroCar
    ),
    variant110Car: safeImage(
      raw.variant110Car ?? raw.glanceStage,
      DEFAULT_IMAGES.variant110Car ?? DEFAULT_IMAGES.glanceStage
    ),
    variant130Car: safeImage(
      raw.variant130Car ?? raw.rebuildCar,
      DEFAULT_IMAGES.variant130Car ?? DEFAULT_IMAGES.rebuildCar
    ),
  };
}

function stripMdLinks(s: string): string {
  return s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .trim();
}

function getMarkdownSection(md: string, headingMatch: string): string {
  const lines = md.split(/\r?\n/);
  const targetIdx = lines.findIndex(
    (l) => /^##\s+/.test(l) && l.toLowerCase().includes(headingMatch.toLowerCase())
  );
  if (targetIdx === -1) return "";
  const out: string[] = [];
  for (let i = targetIdx + 1; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i])) break;
    out.push(lines[i]);
  }
  return out.join("\n");
}

function parseMdBullets(block: string): { label: string; text: string }[] {
  const items: { label: string; text: string }[] = [];
  for (const line of block.split(/\r?\n/)) {
    const m = line.match(/^\s*[-*]\s+\*\*([^*]+)\*\*:?\s*(.+)$/);
    if (m) {
      items.push({
        label: m[1].replace(/:\s*$/, "").trim(),
        text: stripMdLinks(m[2]),
      });
    }
  }
  return items;
}

function parseMdTableRows(block: string): string[][] {
  const rows: string[][] = [];
  for (const line of block.split(/\r?\n/)) {
    const t = line.trim();
    if (!t.startsWith("|") || /^\|[\s\-:|]+\|$/.test(t)) continue;
    const cells = t
      .slice(1, -1)
      .split("|")
      .map((c) => stripMdLinks(c));
    if (
      cells.length >= 2 &&
      cells[0].toLowerCase() !== "generation" &&
      cells[0].toLowerCase() !== "service"
    ) {
      rows.push(cells);
    }
  }
  return rows;
}

function slugifyEngine(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeGeneration(gen: string): EngineEntry["generation"] {
  return gen.toUpperCase().includes("L316") ? "L316" : "L663";
}

function normalizeFuel(fuel: string): EngineEntry["fuel"] {
  const f = fuel.toLowerCase();
  if (f.includes("hybrid")) return "Hybrid";
  if (f.includes("petrol")) return "Petrol";
  return "Diesel";
}

function guessEngineImage(codeOrName: string): EngineEntry["image"] {
  const s = codeOrName.toLowerCase();
  const validImages = new Set(ENGINES.map((e) => e.image));

  const candidate =
    s.includes("204") || s.includes("i4") || s.includes("4-cylinder")
      ? "i4"
      : s.includes("306") || s.includes("i6") || s.includes("six")
        ? "i6"
        : s.includes("puma") || s.includes("2.2")
          ? "puma"
          : "new";

  if (validImages.has(candidate as EngineEntry["image"])) {
    return candidate as EngineEntry["image"];
  }

  return ENGINES[0].image;
}

function parsePricePair(raw: string): { rebuild: number; supplyFit: number } {
  const matches = Array.from(raw.matchAll(/£\s*([\d,]+)/g)).map((m) =>
    Number(m[1].replace(/,/g, ""))
  );
  return {
    rebuild: matches[0] ?? 5994,
    supplyFit: matches[1] ?? matches[0] ?? 6660,
  };
}

export function buildTemplateData(model: ModelData): TemplateData {
  const rawModel = model as ModelData & { contentMarkdown?: string };
  const md = rawModel.contentMarkdown || "";
  const html = model.contentHtml || "";
  const $ = cheerio.load(html);

  const mdH1 = md.match(/^#\s+(.+)$/m)?.[1]?.trim();
  const mdFirstPara = md
    .split(/\r?\n\r?\n/)
    .map((p) => p.trim())
    .find(
      (p) =>
        p &&
        !p.startsWith("#") &&
        !p.startsWith("-") &&
        !p.startsWith("|") &&
        !p.startsWith(">") &&
        !p.startsWith("---")
    );

  const firstParagraph = stripMdLinks(
    mdFirstPara || $("p").first().text().trim()
  );
  const h1Text = stripMdLinks(mdH1 || $("h1").first().text().trim());

  const glanceMd = getMarkdownSection(md, "at a glance");
  const directoryMd = getMarkdownSection(md, "by year, generation");
  const pricesMd = getMarkdownSection(md, "rebuild and supply & fit prices");
  const rebuildCostMd = getMarkdownSection(md, "engine rebuild cost");
  const supplyFitMd = getMarkdownSection(
    md,
    "replacement engine supply & fit cost"
  );

  const glancePara = glanceMd
    .split(/\r?\n\r?\n/)
    .map((p) => stripMdLinks(p))
    .find((p) => p && !p.startsWith("-") && !p.startsWith("|"));

  const glanceBullets = parseMdBullets(glanceMd);
  const icons: GlanceInfoCard["icon"][] = ["engine", "engine", "body", "pin"];
  const infoCards: GlanceInfoCard[] = glanceBullets.slice(0, 4).map((b, idx) => ({
    icon: icons[idx] ?? "engine",
    title: b.label,
    text: b.text,
  }));

  const tableRows = parseMdTableRows(directoryMd);
  const parsedEngines: EngineEntry[] = tableRows
    .filter((cells) => cells.length >= 6)
    .map((cells, idx) => {
      const [generation, years, name, code, fuel, priceCol] = cells;
      const { rebuild, supplyFit } = parsePricePair(priceCol);
      return {
        slug: `${slugifyEngine(`${generation}-${code}-${name}`)}-${idx}`,
        name,
        detail: `${generation} (${years})`,
        generation: normalizeGeneration(generation),
        years,
        fuel: normalizeFuel(fuel),
        code: code || "TBC",
        image: guessEngineImage(`${code} ${name}`),
        rebuild,
        supplyFit,
      };
    });

  const fitmentMatch = directoryMd.match(/\*\*Fitment note:\*\*\s*(.+)/i);
  const fitmentNote = fitmentMatch ? stripMdLinks(fitmentMatch[1]) : undefined;

  const rebuildBullets = parseMdBullets(rebuildCostMd);
  const supplyBullets = parseMdBullets(supplyFitMd);
  const priceBullet = supplyBullets.find((b) =>
    b.label.toLowerCase().startsWith("price")
  );
  const priceRangeMatch = priceBullet?.text.match(/(£[\d,\s]+[–-]\s*£[\d,\s]+)/);

  const priceTableRows = parseMdTableRows(pricesMd);
  const rebuildRow = priceTableRows.find((r) =>
    r[0]?.toLowerCase().includes("rebuild")
  );
  const supplyRow = priceTableRows.find((r) =>
    r[0]?.toLowerCase().includes("supply")
  );

  const appRows: PricesSectionRowItem[] = priceTableRows
    .filter(
      (r) =>
        r.length >= 4 &&
        !r[0].toLowerCase().startsWith("engine rebuild") &&
        !r[0].toLowerCase().startsWith("supply & fit") &&
        !r[0].toLowerCase().startsWith("engine only")
    )
    .map((r) => ({
      app: r[0],
      sub: null,
      years: r[1] || "",
      rebuild: r[2] || "On registration",
      supply: r[3] || "On registration",
    }));

  const priceNoteMatch = pricesMd.match(/\*\*Price note:\*\*\s*(.+)/i);

  const images = getModelImages(model.slug);

  return {
    slug: model.slug,
    title: model.title,
    description: model.description || firstParagraph,
    contentHtml: html,
    hero: {
      eyebrow: `${model.title} Engine Specialists`,
      title: h1Text || `${model.title} Replacement Engines for Sale`,
      intro:
        model.description ||
        firstParagraph ||
        `Billericay JLR engine specialists. We rebuild, supply and fit, and source engines for every ${model.title}.`,
      carSrc: images.heroCar,
      carAlt: `${model.title} in an architectural studio`,
    },
    glance: {
      modelName: model.title,
      overviewSummary: glancePara || firstParagraph,
      stageImageSrc: images.glanceStage,
      stageImageAlt: `${model.title} showcase view`,
      infoCards: infoCards.length ? infoCards : undefined,
      engines: parsedEngines.length ? parsedEngines : ENGINES,
      fitmentNote,
    },
    pricesSection: {
      modelName: model.title,
      rebuildPrice:
        rebuildRow?.[1] ??
        (priceRangeMatch ? priceRangeMatch[1].trim() : undefined),
      rebuildWarranty: rebuildRow?.[2],
      supplyFitPrice:
        supplyRow?.[1] ??
        (priceRangeMatch ? priceRangeMatch[1].trim() : undefined),
      supplyFitWarranty: supplyRow?.[2],
      rows: appRows.length ? appRows : undefined,
      priceNote: priceNoteMatch ? stripMdLinks(priceNoteMatch[1]) : undefined,
    },
    rebuildScope: {
      modelName: model.title,
      carImageSrc: images.rebuildCar,
      carImageAlt: `${model.title} replacement engine vehicle`,
      scopeItems: rebuildBullets.length ? rebuildBullets : undefined,
      supplyItems: supplyBullets.length
        ? supplyBullets.filter((b) => !b.label.toLowerCase().startsWith("price"))
        : undefined,
      supplyPrice: priceRangeMatch ? priceRangeMatch[1].trim() : undefined,
    },
    engineSale: {
      modelName: model.title,
      carImageSrc: images.saleCar,
      carImageAlt: model.title,
    },
    engineCatalogue: {
      modelName: model.title,
      carImageSrc: images.catalogueCar,
      carImageAlt: `${model.title} replacement engine catalogue`,
      priceNote: priceNoteMatch ? stripMdLinks(priceNoteMatch[1]) : undefined,
    },
    fitmentAndRoutes: {
      modelName: model.title,
      priceNote: priceNoteMatch ? stripMdLinks(priceNoteMatch[1]) : undefined,
    },
    diagnosticsAndCosts: {
      modelName: model.title,
    },
    logisticsCoverage: {
      modelName: model.title,
      topBannerAlt: `Green ${model.title} on a UK rural road`,
      priceNote: priceNoteMatch ? stripMdLinks(priceNoteMatch[1]) : undefined,
    },
    orderAndDirectory: {
      modelName: model.title,
      vehicleImages: {
        "90": images.variant90Car,
        "110": images.variant110Car,
        "130": images.variant130Car,
      },
    },
    relatedRepairsAndFaqs: {
      modelName: model.title,
      heroCarSrc: images.repairsCar,
      priceNote: priceNoteMatch ? stripMdLinks(priceNoteMatch[1]) : undefined,
    },
  };
}