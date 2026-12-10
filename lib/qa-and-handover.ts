import fs from "node:fs";
import path from "node:path";

export interface QaHandoverManifestItem {
  sourceFile: string;
  jsonFile: string;
  extension: string;
  recordCount: number;
}

export interface QaHandoverDoc {
  slug: string;
  title: string;
  sourceFile: string;
  jsonFile: string;
  extension: string;
  recordCount: number;
  data: unknown;
}

const DATA_DIR = path.join(process.cwd(), "src", "data", "qa-and-handover");

function toSlug(jsonFile: string): string {
  return jsonFile.replace(/\.json$/i, "").toLowerCase();
}

function toTitle(sourceFile: string): string {
  return sourceFile.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
}

export function getQaHandoverManifest(): QaHandoverManifestItem[] {
  const manifestPath = path.join(DATA_DIR, "manifest.json");
  const raw = fs.readFileSync(manifestPath, "utf8");
  return JSON.parse(raw) as QaHandoverManifestItem[];
}

export function getAllQaHandoverDocs(): QaHandoverDoc[] {
  const manifest = getQaHandoverManifest();
  return manifest.map((item) => {
    const slug = toSlug(item.jsonFile);
    const fullPath = path.join(DATA_DIR, item.jsonFile);
    const raw = fs.readFileSync(fullPath, "utf8");
    return {
      slug,
      title: toTitle(item.sourceFile),
      sourceFile: item.sourceFile,
      jsonFile: item.jsonFile,
      extension: item.extension,
      recordCount: item.recordCount,
      data: JSON.parse(raw) as unknown,
    };
  });
}

export function getQaHandoverDocBySlug(slug?: string): QaHandoverDoc | null {
  if (!slug || typeof slug !== "string") return null;
  const normalized = slug.toLowerCase();
  return getAllQaHandoverDocs().find((doc) => doc.slug === normalized) ?? null;
}