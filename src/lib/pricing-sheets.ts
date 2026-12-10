import fs from "node:fs";
import path from "node:path";

export interface PricingSheetManifestItem {
  sheetName: string;
  slug: string;
  file: string;
  rowCount: number;
}

const PRICING_DIR = path.join(process.cwd(), "src", "data", "pricing");

function parseJsonSafe<T>(filePath: string): T {
  const raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
  return JSON.parse(raw) as T;
}

export function getPricingManifest(): PricingSheetManifestItem[] {
  const manifestPath = path.join(PRICING_DIR, "workbook-manifest.json");
  return parseJsonSafe<PricingSheetManifestItem[]>(manifestPath);
}

export function getPricingSheetBySlug(slug?: string): {
  meta: PricingSheetManifestItem;
  data: unknown;
} | null {
  if (!slug || typeof slug !== "string") return null;
  const normalized = slug.toLowerCase();
  const meta = getPricingManifest().find((item) => item.slug === normalized);
  if (!meta) return null;

  try {
    const data = parseJsonSafe<unknown>(path.join(PRICING_DIR, meta.file));
    return {
      meta,
      data,
    };
  } catch {
    return null;
  }
}