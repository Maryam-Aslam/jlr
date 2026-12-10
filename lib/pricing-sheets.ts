import fs from "node:fs";
import path from "node:path";

export interface PricingSheetManifestItem {
  sheetName: string;
  slug: string;
  file: string;
  rowCount: number;
}

const PRICING_DIR = path.join(process.cwd(), "src", "data", "pricing");

export function getPricingManifest(): PricingSheetManifestItem[] {
  const manifestPath = path.join(PRICING_DIR, "workbook-manifest.json");
  const raw = fs.readFileSync(manifestPath, "utf8");
  return JSON.parse(raw) as PricingSheetManifestItem[];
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
    const raw = fs.readFileSync(path.join(PRICING_DIR, meta.file), "utf8");
    return {
      meta,
      data: JSON.parse(raw) as unknown,
    };
  } catch {
    return null;
  }
}