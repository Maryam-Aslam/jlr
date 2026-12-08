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
  const diskPath = path.join(
    process.cwd(),
    "public",
    normalized.replace(/\//g, "\\")
  );
  return fs.existsSync(diskPath) ? normalized : fallback;
}

const MODEL_IMAGES: Record<
  string,
  { heroCar: string; glanceStage: string; rebuildCar: string }
> = {
  "land-rover-defender": {
    heroCar: "/images/front.png",
    glanceStage: "/images/Land-Rover-Defender-PNG-HD.png",
    rebuildCar: "/images/maintwo.png",
  },
  "range-rover-sport": {
    heroCar:
      "/images/range-rover-mk4-l405-l405-luxury-suv-2012-2022-new-aruba silver-range rover mk4 l405 l405 primary defining-45-angle-front-view.webp",
    glanceStage:
      "/images/range-rover-mk4-l405-l405-luxury-suv-2012-2022-new-aruba silver-range rover mk4 l405 l405 primary defining-45-angle-front-view.webp",
    rebuildCar:
      "/images/range rover-mk3 l322-l322-luxury suv-2002\u20132012-new-firenze red-range rover mk3 l322 l322 primar-flat-side-view.webp",
  },
  "range-rover": {
    heroCar:
      "/images/range-rover-mainline-classic-modern-range-rover-family-luxury-suv-1970-present-new-british racing green-range rover mainline classic modern-flat-side-view.webp",
    glanceStage:
      "/images/range-rover-mainline-classic-modern-range-rover-family-luxury-suv-1970-present-new-british racing green-range rover mainline classic modern-flat-side-view.webp",
    rebuildCar:
      "/images/range rover-mk1-classic range rover-luxury suv-1970\u20131996-new-eiger grey-range rover mk1 classic range ro-45-angle-front-view.webp",
  },
  "range-rover-evoque": {
    heroCar:
      "/images/land rover-range rover evoque-l551-compact luxury suv-2019\u2013present-expansion-yulong white-land rover range rover evoque l5-45-angle-front-view.webp",
    glanceStage:
      "/images/land rover-range rover evoque-l551-compact luxury suv-2019\u2013present-expansion-yulong white-land rover range rover evoque l5-45-angle-front-view.webp",
    rebuildCar:
      "/images/land-rover-range-rover-evoque-l551-r-dynamic-compact-luxury-suv-2019\u2013present-expansion-yulong white-land rover range rover evoque l551 r dynamic-flat-side-view.webp",
  },
  "land-rover-discovery-sport": {
    heroCar:
      "/images/land rover-discovery sport-l550-compact suv-2014\u2013present-expansion-estoril blue-land rover discovery sport l550-back-view.webp",
    glanceStage:
      "/images/land rover-discovery sport-l550-compact suv-2014\u2013present-expansion-estoril blue-land rover discovery sport l550-back-view.webp",
    rebuildCar: "/images/discovery-cutout.png",
  },
  "land-rover-discovery": {
    heroCar: "/images/discovery-cutout.png",
    glanceStage: "/images/discovery-cutout.png",
    rebuildCar: "/images/carfour.webp",
  },
};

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

  const rawImgs = MODEL_IMAGES[model.slug] ?? {
    heroCar: "/images/front.png",
    glanceStage: "/images/Land-Rover-Defender-PNG-HD.png",
    rebuildCar: "/images/maintwo.png",
  };

  const images = {
    heroCar: safeImage(rawImgs.heroCar, "/images/front.png"),
    glanceStage: safeImage(
      rawImgs.glanceStage,
      "/images/Land-Rover-Defender-PNG-HD.png"
    ),
    rebuildCar: safeImage(rawImgs.rebuildCar, "/images/maintwo.png"),
  };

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
      carImageSrc: images.heroCar,
      carImageAlt: model.title,
    },
    engineCatalogue: {
      modelName: model.title,
      carImageSrc: images.heroCar,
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
    },
    relatedRepairsAndFaqs: {
      modelName: model.title,
      heroCarSrc: images.heroCar,
      priceNote: priceNoteMatch ? stripMdLinks(priceNoteMatch[1]) : undefined,
    },
  };
}